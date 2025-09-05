
import { RuneCombineLO } from "../../config/RuneCombineLO";
import { RuneLO } from "../../config/RuneLO";
import { RuneSuitLO } from "../../config/RuneSuitLO";
import { RuneUnlockLO } from "../../config/RuneUnlockLO";
import { UserCacheMgr } from "../../core/userCache/UserCacheMgr";
import { UnlockMgr } from "../../core/utils/UnlockMgr";
import { Dictionary } from "../../extension/basecore/Dictionary";
import { List } from "../../extension/basecore/List";
import { MVCRegister } from "../../extension/basecore/MVCRegister";
import { BaseModule } from "../../extension/module/BaseModule";
import { EEntityType_Common_Enum, MODULE_Common_Enum } from "../../proxy/proto/CommonProto";
import { Rune_GameDef_S2C } from "../../proxy/proto/GameDefProto";
import { RuneCombineCostType_Rune_Enum } from "../../proxy/proto/RuneProto";
import { RuneProxy } from "../../proxy/proxy/RuneProxy";
import { BagModule } from "../bag/BagModule";
import { EntityDataLoader } from "../common/entites/EntityDataLoader";
import { HangUpModule } from "../hangup/HangUpModule";
import { HangUpModuleEventType } from "../hangup/HangUpModuleEventType";
import { NoticeMgr } from "../notice/NoticeMgr";
import { NoticeType } from "../notice/NoticeType";
import { IRunesAllInfo } from "./HeroRuneSubView";
import { RuneModuleEventType } from "./types/RuneModuleEventType";





@MVCRegister
export class RuneModule extends BaseModule<RuneModuleEventType> {

    private static m_Ins: RuneModule;
    public static get Ins(): RuneModule {
        if (!this.m_Ins) {
            this.m_Ins = new RuneModule();
        }
        return this.m_Ins;
    }

    /**全部信息 */
    private _infos: Dictionary<string, Rune_GameDef_S2C> = new Dictionary();
    get runeList() {
        return this._infos.getValues();

    }

    /**护身符品质对应数量(用来确定技能) */
    private runeSkillTyep: Dictionary<number, number> = new Dictionary();
    /**护身符拥有的全部品质（选择界面需要知道全部的品质）*/
    getAllRuneType() {
        let a = this.runeSkillTyep.getKeys()
        a.sort((b, c) => {
            return b - c
        })

        return a
    }



    /**护身符拥有的全部等级（选择界面需要知道全部的等级）*/
    private _runeLevelArray = []
    get runeColorArray() {
        this._runeLevelArray.sort((a, b) => {
            return a - b
        })
        return this._runeLevelArray
    }

    //pos数据
    private heroRunesInfo: Map<number, Rune_GameDef_S2C> = new Map();
    /**所有pos数量*/
    private _allPosNum: number = 27
    get allPosNum() {
        return this._allPosNum
    }

    /**护身符类型及level对应的护身符code数组 */
    private _runeTypeLevelMap = new Dictionary<number, Dictionary<number, List<number>>>();

    /**是否已请求过模块数据 */
    private _requiredModuleData: boolean;

    /**是否跳过护身符合成红点 */
    private _isSkipCombineRed: boolean = false;

    onLoad(): void {
    }


    onEnterGame() {
        // this._getModuelData()
        this.cacheUseData()

        HangUpModule.Ins.addListener(HangUpModuleEventType.ChallengeInfoUpdate, this._getModuelData, this)
        this.addListener(RuneModuleEventType.EnterRuneCombineView, this._onEnterRuneCombineView, this);

        NoticeMgr.Ins.registerCB(NoticeType.RuneCombine, this.checkRuneCombineRed, this);
        // 护身符合成道具监听
        RuneCombineLO.store.foreach((code, cfg) => {
            let costs: number[][] = JSON.parse(cfg.costs);
            for (let i = 0; i < costs?.length; ++i) {
                let cost = costs[i];
                if (cost[0] == EEntityType_Common_Enum.EEntityTypeItem) {
                    BagModule.Ins.addItemListen(cost[1], this._refreshCombineRed, this);
                }
            }
        })

        this.loadCacheData();
    }

    private _refreshCombineRed(): void {
        NoticeMgr.Ins.updateNotice(NoticeType.RuneCombine);
    }





    /**存一些数据 */
    cacheUseData() {
        //防止后面该配置
        this._runeLevelArray = []
        RuneLO.store.foreach((key, value) => {
            let type = value.type
            let level = value.level
            if (!this.runeSkillTyep.getValue(type)) {
                this.runeSkillTyep.setValue(type, 0)
            }

            if (!this._runeLevelArray.includes(level)) {
                this._runeLevelArray.push(level);
            }

            let levelDic = this._runeTypeLevelMap.getValue(type);
            if (!levelDic) {
                levelDic = new Dictionary<number, List<number>>();
                this._runeTypeLevelMap.add(type, levelDic);
            }
            let codeList = levelDic.getValue(level);
            if (!codeList) {
                codeList = new List<number>();
                levelDic.add(level, codeList);
            }
            codeList.push(value.code);
        })

        for (let i = 1; i < this._allPosNum + 1; i++) {
            this.heroRunesInfo.set(i, null)
        }
    }

    onExitGame(): void {
        this.resetHeroRuneInfo()
        this._requiredModuleData = false;
        HangUpModule.Ins.removeListener(HangUpModuleEventType.ChallengeInfoUpdate, this._getModuelData, this)
        this.removeListener(RuneModuleEventType.EnterRuneCombineView, this._onEnterRuneCombineView, this);
        this._infos.clear()
        this._runeLevelArray = []
        this.heroRunesInfo.clear()
        this.runeSkillTyep.clear()
        this._isSkipCombineRed = false;
        this._runeTypeLevelMap.clear();

        NoticeMgr.Ins.removeCB(NoticeType.RuneCombine);
        // 护身符合成道具监听
        RuneCombineLO.store.foreach((code, cfg) => {
            let costs: number[][] = JSON.parse(cfg.costs);
            for (let i = 0; i < costs?.length; ++i) {
                let cost = costs[i];
                if (cost[0] == EEntityType_Common_Enum.EEntityTypeItem) {
                    BagModule.Ins.removeItemListen(cost[1], this._refreshCombineRed, this);
                }
            }
        })
    }

    private _onEnterRuneCombineView(): void {
        if (!this._isSkipCombineRed) {
            let red = this.checkRuneCombineRed();
            if (red) {
                this._isSkipCombineRed = true;
                this.dispatchEvent(RuneModuleEventType.RuneCombineSkipUpdate);
                this.saveCacheData();
            }
        }
    }

    onUpdateData(): void {
        // this._requiredModuleData = false;
        // this._getModuelData()
    }

    /**处理护身符奖励 */
    updateRewrdAndCostItem(info, dispatchEvent = true) {
        if (info && info.uuid) {
            let find = false
            let list = this._infos.getValues();
            for (let i = 0; i < list.length; i++) {
                let value = list[i];
                if (value.uuid == info.uuid) {
                    find = true
                    let num = value.num
                    let addNum = info.num
                    value.num = num + addNum
                    break
                }
            }
            if (!find) this._infos.setValue(info.uuid, info)
            if (this._infos[info.uuid].num <= 0) {
                this._infos.remove(info.uuid)
            }
            dispatchEvent && this.dispatchEvent(RuneModuleEventType.RuneListUpdate);
            NoticeMgr.Ins.updateNotice(NoticeType.RuneCombine);
        }

    }



    /**重置位置数据 */
    resetHeroRuneInfo() {
        this.heroRunesInfo.forEach((value, key) => {
            this.heroRunesInfo.set(key, null)
        })
    }

    /**拿数据 */
    private _getModuelData(): void {
        if (!this._requiredModuleData) {
            RuneProxy.Ins.GetRuneInfoRequest([])
            this._requiredModuleData = true;
        }
    }






    //护身符入口红点
    checkOneHeroHaveRuneCanUp(heroUuid: string) {
        let allRunes = this.getHeroRunes(heroUuid)
        let runes = this._infos.getValues()
        let challageId = HangUpModule.Ins.challengeInfo.sectionId;
        let runeLock = RuneUnlockLO.store
        for (let j = 1; j <= runeLock.length; j++) {
            let value = runeLock[j]
            let pos = value.pos
            if (challageId > value.condition) {
                //已经解锁的
                if (!allRunes.runeInfo.get(pos)) {
                    //空
                    let runeTyoe = value.type
                    for (let i = 0; i < runes.length; i++) {
                        let info = runes[i];
                        if (!info.heroUuid) {
                            //空护身符
                            let runeConfig = RuneLO.get(info.code)
                            if (runeConfig.type == runeTyoe) {
                                return true
                            }
                        }
                    }

                }
            }

        }
        return false

    }

    /**有没有可上阵的护身符 */
    checkOneRuneBaseItemHaveRedpoint(pos: number) {
        let runeConfig = RuneUnlockLO.get(pos);
        let type = runeConfig.type
        let a = this._infos.getValues()
        for (let i = 0; i < a.length; i++) {
            let info = a[i];
            if (!info.heroUuid) {
                let rune = RuneLO.get(info.code)
                if (rune.type == type) {
                    return true
                }
            }
        }
        return false
    }


    /**
     * 
     * @param heroUuid 拿到英雄身上的所有护身符数据
     */
    getHeroRunes(heroUuid: string): IRunesAllInfo {
        this.resetHeroRuneInfo()
        this._infos.foreach((key, value) => {
            if (value.heroUuid && value.heroUuid == heroUuid) {
                this.heroRunesInfo.set(value.pos, value)
            }
        })
        let data: IRunesAllInfo = {
            runeInfo: this.heroRunesInfo,
        }
        return data
    }

    /**
     * 
     * @param info 更新某个铭文数据
     */
    updateRune(info: Rune_GameDef_S2C) {
        if (info && info.uuid) {
            if (info.num > 0) {
                this._infos.setValue(info.uuid, info);
            }
            else {
                this._infos.remove(info.uuid);
            }
        }
    }

    /**
     * 
     * @param list 列表更新数据
     */
    updateRuneByList(list: List<Rune_GameDef_S2C>, event?: RuneModuleEventType, args?) {
        if (list && list.length > 0) {
            list.forEach((value) => {
                this.updateRune(value)
            })
            event && this.dispatchEvent(event, args)
            NoticeMgr.Ins.updateNotice(NoticeType.RuneCombine);
        }
    }


    /**重置数量 */
    resetRuneSkillType() {

        let values = this.runeSkillTyep.getKeys();
        values.forEach((value) => {
            if (this.runeSkillTyep.getValue(value)) {
                this.runeSkillTyep.setValue(value, 0)
            }
        })
    }




    /**获取某个铭文数据 */
    public getRuneByUuid(uuid: string): Rune_GameDef_S2C {
        return this._infos.getValue(uuid);
    }


    /**计算可合成护身符数量 */
    public calculateCompoundNum(code: number): number {
        let cfg = RuneCombineLO.get(code);
        if (cfg) {
            let costs: [type: RuneCombineCostType_Rune_Enum, condition: number[]][] = JSON.parse(cfg.costsRune);
            if (costs?.length) {
                let num = Number.MAX_SAFE_INTEGER;
                costs.forEach((cost) => {
                    let type = cost[0];
                    let condition = cost[1];
                    let haveNum = 0;
                    if (type == RuneCombineCostType_Rune_Enum.Code) {
                        if (condition[0] == EEntityType_Common_Enum.EEntityTypeRune) {
                            let code = condition[1];
                            haveNum = this.getBagRuneNumByCode(code);
                        }
                    } else if (type == RuneCombineCostType_Rune_Enum.TypeLevel) {
                        let type = condition[0];
                        let level = condition[1];
                        haveNum = this.getBagRuneNumByTypeAndLevel(type, level);
                    }
                    
                    let needNum = condition[2];
                    let combineNum = Math.floor(haveNum / needNum);
                    num = Math.min(num, combineNum);
                })
                let costItems: number[][] = JSON.parse(cfg.costs);
                costItems.forEach((cost) => {
                    let loader = EntityDataLoader.Ins.getDataLoaderByTypeCode(cost[0], cost[1]);
                    let combineNum = Math.floor(loader.hasNum / cost[2]);
                    num = Math.min(num, combineNum);
                })
                return num;
            }
        }
        return 0;
    }

    /**通过类型和等级获取护身符code数组 */
    public getCodesByTypeAndLevel(type: number, level: number): number[] {
        let levelDic = this._runeTypeLevelMap.getValue(type);
        if (levelDic?.length) {
            let codeList = levelDic.getValue(level);
            return codeList?.getArray() ?? [];
        }
        return [];
    }

    /**获取某个护身符的拥有数量，忽略已穿戴的 */
    public getBagRuneNumByCode(code: number): number {
        let num = 0;
        this._infos.foreach((uuid, info) => {
            if (!info.heroUuid && info.code == code) {
                num += info.num;
            }
        })
        return num;
    }

    /**获取对应类型和等级的护身符拥有数量，忽略已穿戴的 */
    public getBagRuneNumByTypeAndLevel(type: number, level: number): number {
        let num = 0;
        this._infos.foreach((uuid, info) => {
            if (!info.heroUuid) {
                let cfg = RuneLO.get(info.code);
                if (cfg.type == type && cfg.level == level) {
                    num += info.num;
                }
            }
        })
        return num;
    }

    /**护身符合成红点 */
    public checkRuneCombineRed(): boolean {
        if (!this._isSkipCombineRed && UnlockMgr.Ins.checkPass(MODULE_Common_Enum.RuneCombine, false).allow) {
            let allCfgs = RuneCombineLO.store;
            for (let i = 0; i < allCfgs.length; ++i) {
                let code = allCfgs.getKeyByIndex(i);
                if (this.calculateCompoundNum(code) > 0) {
                    return true;
                }
            }
        }
        return false;
    }

    public loadCacheData(): void {
        let cacheData = UserCacheMgr.Ins.getTodayData('RuneCombineSkipRed') as { isSkip: boolean };
        let skip = !!cacheData?.isSkip;
        if (skip != this._isSkipCombineRed) {
            this._isSkipCombineRed = skip;
            NoticeMgr.Ins.updateNotice(NoticeType.RuneCombine);
            this.dispatchEvent(RuneModuleEventType.RuneCombineSkipUpdate);
        }
    }

    public saveCacheData() {
        UserCacheMgr.Ins.saveTodayData("RuneCombineSkipRed", { isSkip: this._isSkipCombineRed });
        NoticeMgr.Ins.updateNotice(NoticeType.RuneCombine);
    }
}


    // /**获得英雄技能数据 */（改版弃用了）
    // getHeroRuneSkill(runes: Array<Rune_GameDef_S2C>): RuneSuitLO {
    //     if (runes.length < 6) return null
    //     let minLevel = 10000;
    //     //全部重置为0，统计数量
    //     this.resetRuneSkillType()
    //     //找最新等级，并且统计品质数量
    //     runes.forEach((value) => {
    //         let runeConfig = RuneLO.get(value.code);
    //         let type = runeConfig.type;
    //         let curNum = this.runeSkillTyep.getValue(type)
    //         this.runeSkillTyep.remove(type)
    //         this.runeSkillTyep.setValue(type, ++curNum)
    //         if (value.level < minLevel) {
    //             minLevel = value.level
    //         }
    //     })
    //     //  红绿蓝（type：123）  对应数组的012位置
    //     let indexMactchColor = {
    //         0: 1,
    //         1: 2,
    //         2: 3
    //     }

    //     let suitInfo = RuneSuitLO.store.getValues();
    //     for (let i = 0; i < suitInfo.length; i++) {
    //         let oneSuitRune = suitInfo[i];
    //         if (oneSuitRune.level === minLevel) {
    //             let suit = JSON.parse(oneSuitRune.suit);
    //             let hasNum = 0
    //             suit.forEach((value, index) => {
    //                 let indexColor = indexMactchColor[index];
    //                 if (value == this.runeSkillTyep.getValue(indexColor)) {
    //                     hasNum++;
    //                 }
    //             })
    //             if (hasNum >= suit.length) {
    //                 return oneSuitRune
    //             }
    //         }
    //     }

    // }