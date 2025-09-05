
/**扫雷模块 */

import { AbyssMazeEventLO } from "../../config/AbyssMazeEventLO";
import { EntranceTimeLO } from "../../config/EntranceTimeLO";
import { HeroLO } from "../../config/HeroLO";
import { JumpMgr } from "../../core/manager/JumpMgr";
import { TimerManager } from "../../core/manager/TimerManager";
import { UnlockMgr } from "../../core/utils/UnlockMgr";
import { Dictionary } from "../../extension/basecore/Dictionary";
import { List } from "../../extension/basecore/List";
import { MVCRegister } from "../../extension/basecore/MVCRegister";
import { BaseModule } from "../../extension/module/BaseModule";
import { AbyssMazeHeroInfo_AbyssMazeHero_S2C } from "../../proxy/proto/AbyssMazeHeroProto";
import { AbyssMazeGameStatus_AbyssMaze_Enum, AbyssMazeGridType_AbyssMaze_Enum, AbyssMazeInfo_AbyssMaze_S2C, GridInfo_AbyssMaze_S2C } from "../../proxy/proto/AbyssMazeProto";
import { EBattleType_Battle_Enum } from "../../proxy/proto/BattleProto";
import { MODULE_Common_Enum } from "../../proxy/proto/CommonProto";
import { Hero_GameDef_S2C } from "../../proxy/proto/GameDefProto";
import { AbyssMazeHeroProxy } from "../../proxy/proxy/AbyssMazeHeroProxy";
import { AbyssMazeProxy } from "../../proxy/proxy/AbyssMazeProxy";
import { BattleMgr } from "../battle/BattleMgr";
import { BattleModule } from "../battle/BattleModule";
import { BattleModuleConfig } from "../battle/vos/BattleModuleConfig";
import { HangUpModule } from "../hangup/HangUpModule";
import { HangUpModuleEventType } from "../hangup/HangUpModuleEventType";
import { NoticeMgr } from "../notice/NoticeMgr";
import { NoticeType } from "../notice/NoticeType";

export enum MineClearanceModuleEventType {

    /**下一关 */
    NextLevel,

    /**打boss */
    battleBoss,

    /**拿奖励 */
    getReward,

    /**敲地板 */
    KnockFloor,

    /**假上阵 */
    fakePutOn,
    /**普通假下阵 */
    fakePutDown,
    /**假继承 */
    fakeExtend,

    /**更新英雄 */
    updateHeroList,
    /**布阵列表数据改变 */
    updateFormationList,

    /** 进入玩法成功 */
    enterSuccsee,

    /**更新场景数字 */
    updateMapNum,
    /**boss出现 */
    bossFind

}



@MVCRegister
export class MineClearanceModule extends BaseModule<MineClearanceModuleEventType> {

    private static m_Ins: MineClearanceModule;
    public static get Ins(): MineClearanceModule {
        if (!this.m_Ins) {
            this.m_Ins = new MineClearanceModule();
        }
        return this.m_Ins;
    }

    // 上阵英雄
    private heroInPos: List<Hero_GameDef_S2C> = new List<Hero_GameDef_S2C>();
    /**地图数据 */
    private mapDic: Dictionary<number, GridInfo_AbyssMaze_S2C> = new Dictionary<number, GridInfo_AbyssMaze_S2C>()
    /**是否已请求过模块数据 */
    private _requiredModuleData: boolean;

    /**是不是地雷格子，是的话记录谁被扣血了 */
    public isMazeGrid: boolean = false
    /**谁被扣血了，有且只有一个 */
    public mazeBloodPos: number = undefined
    /**扣血具体数量 */
    public mazeBloodNum: number = undefined



    private _moduleData: AbyssMazeInfo_AbyssMaze_S2C = undefined

    /**第一次进入游戏 */
    public _isFirstEnter = false

    getModuleData() {
        return this._moduleData
    }

    private _battleHeroDic: Dictionary<number, AbyssMazeHeroInfo_AbyssMazeHero_S2C> = new Dictionary<number, AbyssMazeHeroInfo_AbyssMazeHero_S2C>()
    /**道具，[剩余/全部] */
    private _mapPropDic: Dictionary<AbyssMazeGridType_AbyssMaze_Enum, number[]> = new Dictionary<AbyssMazeGridType_AbyssMaze_Enum, number[]>()

    getMapProp() {
        return this._mapPropDic
    }

    onLoad(): void {
    }


    onEnterGame() {
        this.clearInfo()
        this._requiredModuleData = false
        this._moduleData = undefined
        this.isMazeGrid = false
        this._isFirstEnter = true
        this.challageInfo()
        //战斗相关
        let newBattleConfig = new BattleModuleConfig();
        newBattleConfig.jumpFun = this._onBattleEndReturn.bind(this);
        newBattleConfig.name = i18n("怯之鬼");
        newBattleConfig.isModal = true

        // newBattleConfig.frameClass = 'MineBattleFrame';
        // newBattleConfig.viewPrefab = 'MineClearance/prefabs/mineBattleView'
        // newBattleConfig.getCampFightCap = (camp) => {
        // 	return ChampionLO.get(this.curChallengeId)?.fightCapacity ?? 0;
        // }
        BattleModule.Ins.setConfig(EBattleType_Battle_Enum.EBattleTypeAbyssMaze, newBattleConfig);
        BattleMgr.Ins.addListener(EBattleType_Battle_Enum.EBattleTypeAbyssMaze, this.battleStar, this);
        NoticeMgr.Ins.registerCB(NoticeType.AbyssMaze, this.abyssMazeRed, this)
        HangUpModule.Ins.addListener(HangUpModuleEventType.ChallengeInfoUpdate, this.challageInfo, this)

    }

    abyssMazeRed() {
        if (!this._moduleData) return false

        if (!UnlockMgr.Ins.checkPass(MODULE_Common_Enum.AbyssMaze, false).allow) {
            return false
        }

        if (this._moduleData.status == AbyssMazeGameStatus_AbyssMaze_Enum.End) {
            return false
        }


        let timeInf = JSON.parse(EntranceTimeLO.get(MODULE_Common_Enum.AbyssMaze).timeConfig)
        let curDate: Date = new Date(TimerManager.Ins.getServerTime(false) * 1000);
        let curDay = curDate.getDay() == 0 ? 7 : curDate.getDay();
        let timeIndex = undefined
        for (let i = 0; i < timeInf.length; i++) {
            let config = timeInf[i]
            if (config[2].includes(curDay)) {
                timeIndex = i
            }
        }
        if (timeIndex == undefined) {
            return false
        }

        if (this._moduleData.count > 0) {
            return true
        }
        else if (this._moduleData.curLayer > 0) {
            if (!this._isFirstEnter) {
                return false
            }
            let battle = this._battleHeroDic
            for (let j = 0; j < 5; j++) {
                let heroInfo = battle.getValue(j + 1)
                if (heroInfo && heroInfo.isAlive) {
                    return true
                }
            }
        }
        return false
    }

    onExitGame() {
        this.clearInfo()
        BattleModule.Ins.removeConfig(EBattleType_Battle_Enum.EBattleTypeAbyssMaze);
        BattleMgr.Ins.removeListener(EBattleType_Battle_Enum.EBattleTypeAbyssMaze, this.battleStar, this);
        NoticeMgr.Ins.removeCB(NoticeType.AbyssMaze)
        HangUpModule.Ins.removeListener(HangUpModuleEventType.ChallengeInfoUpdate, this.challageInfo, this)

    }

    private battleStar(target: any, args: any[]) {
        BattleMgr.Ins.startBattle(EBattleType_Battle_Enum.EBattleTypeAbyssMaze);
    }

    private _onBattleEndReturn(): void {
        JumpMgr.Ins.jumpTo(MODULE_Common_Enum.AbyssMaze);
    }

    clearInfo() {
        this._formationHeroDic.clear()
        this.heroInPos.clear()
        this._battleHeroDic.clear()
        this.mapDic.clear()
        this._mapPropDic.clear()
        this._requiredModuleData = false
        this._moduleData = undefined
        this.isMazeGrid = false
        this._isFirstEnter = false
    }

    clearInfo1() {
        this._formationHeroDic.clear()
        this.heroInPos.clear()
        this._battleHeroDic.clear()
        this.mapDic.clear()
        this._mapPropDic.clear()
        this._requiredModuleData = false
        this.isMazeGrid = false
        this._isFirstEnter = false
    }

    /**请求数据 */
    challageInfo() {
        if (!this._requiredModuleData && UnlockMgr.Ins.checkPass(MODULE_Common_Enum.AbyssMaze, false).allow && this.isArrTime()) {
            AbyssMazeHeroProxy.Ins.GetAbyssMazeHeroInfoRequest()
            AbyssMazeProxy.Ins.GetAbyssMazeInfoRequest()
            this._requiredModuleData = true
        }
    }

    isArrTime() {
        let timeInf = JSON.parse(EntranceTimeLO.get(MODULE_Common_Enum.AbyssMaze).timeConfig)
        let curDate: Date = new Date(TimerManager.Ins.getServerTime(false) * 1000);
        let curDay = curDate.getDay() == 0 ? 7 : curDate.getDay();
        for (let i = 0; i < timeInf.length; i++) {
            let config = timeInf[i]
            if (config[2].includes(curDay)) {
                return true
            }
        }
        return false
    }

    onUpdateData() {
        this.clearInfo1();
        this.challageInfo()
    }

    /**更新地图数据 */
    updateMapInfo(mapInfo: AbyssMazeInfo_AbyssMaze_S2C, Event?: MineClearanceModuleEventType, args?: any) {
        this._moduleData = mapInfo
        this.mapDic.clear()
        this._mapPropDic.clear()
        if (mapInfo.gridInfos && mapInfo.gridInfos.length > 0) {
            let boss = [0, 0];
            let mine = [0, 0]
            let box = [0, 0]
            mapInfo?.gridInfos.forEach((value) => {
                this.mapDic.setValue(value.pos, value)
                let Eventid = value.eventId
                let type = AbyssMazeEventLO.get(Eventid).type;
                if (type == AbyssMazeGridType_AbyssMaze_Enum.Mine) {
                    mine[1]++
                    if (value.isTurn) mine[0]++
                }
                else if (type == AbyssMazeGridType_AbyssMaze_Enum.Boss) {
                    boss[1]++
                    if (value.isPass) boss[0]++
                }
                else if (type == AbyssMazeGridType_AbyssMaze_Enum.TreasureChest) {
                    box[1]++
                    if (value.isPass) box[0]++
                }
            })
            this._mapPropDic.setValue(AbyssMazeGridType_AbyssMaze_Enum.Boss, boss)
            this._mapPropDic.setValue(AbyssMazeGridType_AbyssMaze_Enum.Mine, mine)
            this._mapPropDic.setValue(AbyssMazeGridType_AbyssMaze_Enum.TreasureChest, box)

        }


        if (Event != undefined) {
            this.dispatchEvent(Event, args)
        }
        NoticeMgr.Ins.updateNotice(NoticeType.AbyssMaze)
    }



    /**更新战斗英雄数据 */
    updateBattleHero(list: List<AbyssMazeHeroInfo_AbyssMazeHero_S2C>, event?: MineClearanceModuleEventType) {
        this.mazeBloodPos = undefined
        this.mazeBloodNum = undefined
        if (list) {
            list.forEach((value) => {
                if (value.hero.pos != 0) {
                    let preData = this._battleHeroDic.getValue(value.hero.pos)
                    if (this.isMazeGrid && preData && (preData.bloodvolume > value.bloodvolume)) {
                        this.mazeBloodPos = value.hero.pos
                        this.mazeBloodNum = Math.abs(preData.bloodvolume - value.bloodvolume)
                    }
                    this._battleHeroDic.setValue(value.hero.pos, value)
                }
            })
        }
        if (event != undefined) {
            this.dispatchEvent(event)
        }
        NoticeMgr.Ins.updateNotice(NoticeType.AbyssMaze)

    }

    getBattleHeroList() {
        return this._battleHeroDic
    }


    /**拿到地图数据 */
    getMapInfo() {
        return this.mapDic
    }

    ////////////////////////////////////////////////////////////////英雄布阵////////////////////////////////////////////////////////////////////////////////

    /**布阵时候英雄数据列表 */
    private _formationHeroDic: Dictionary<string, Hero_GameDef_S2C> = new Dictionary<string, Hero_GameDef_S2C>()

    /**拿到布阵数据列表 */
    getFormationList() {
        let list = this._formationHeroDic.getValues();
        list.sort((infoA, infoB) => {
            let heroLOA = HeroLO.get(infoA.code);
            let heroLOB = HeroLO.get(infoB.code);
            if (infoA.pos != infoB.pos) return infoA.pos && infoB.pos ? infoA.pos - infoB.pos : infoB.pos - infoA.pos;
            if (heroLOA.color != heroLOB.color) return heroLOB.color - heroLOA.color;
            if (infoA.level != infoB.level) return infoB.level - infoA.level;
            if (infoA.starLevel != infoB.starLevel) return infoB.starLevel - infoA.starLevel;
            return infoA.code - infoB.code;
        });
        return list
    }
    /**清空布阵数据列表 */
    clearFormationList() {
        this._formationHeroDic.clear()
    }


    /**全量更新 */
    updateAllFormationListList(list: List<AbyssMazeHeroInfo_AbyssMazeHero_S2C>) {
        this._formationHeroDic.clear()
        if (list && list.length > 0) {
            list.forEach((value) => {
                this._formationHeroDic.setValue(value.hero.uuid, value.hero)
            })
        }

        this.dispatchEvent(MineClearanceModuleEventType.updateFormationList)
    }
    /**通过uuid拿到布阵列表的数据 */
    getFormationHeroByUUid(uuid: string) {
        return this._formationHeroDic.getValue(uuid)
    }

    /**清除服务端数据，重新生成英雄列表 */
    clearProxy() {
        // if (this._formationHeroDic.length > 0) {

        //     this.dispatchEvent(MineClearanceModuleEventType.updateFormationList)
        //     return
        // }
        AbyssMazeHeroProxy.Ins.ClearHeroListRequest()
    }

    /**更新假列表数据 */
    updatePosList(list: List<AbyssMazeHeroInfo_AbyssMazeHero_S2C>, Event: MineClearanceModuleEventType, putDownList?) {
        this.heroInPos.clear()
        if (this.mapDic.length > 0) {
            this._battleHeroDic.clear()
            list.forEach((value) => {
                if (value.hero.pos != 0) {
                    this._battleHeroDic.setValue(value.hero.pos, value)
                }
            })
            this.dispatchEvent(MineClearanceModuleEventType.updateHeroList)
        }
        else {
            list.forEach((value) => {
                if (value.hero.pos != 0) {
                    this.heroInPos.push(value.hero)
                }
                this._formationHeroDic.setValue(value.hero.uuid, value.hero)
            })
        }
        Event && this.dispatchEvent(Event, putDownList)
    }

}

    // /**深拷贝防止影响原数据 */
    // deepClone(obj) {
    //     // 定义一个变量 并判断是数组还是对象
    //     var objClone = Array.isArray(obj) ? [] : {}
    //     if (obj && typeof obj === 'object' && obj != null) {
    //         // 判断obj存在并且是对象类型的时候 因为null也是object类型，所以要单独做判断
    //         for (var key in obj) {
    //             // 循环对象类型的obj
    //             if (obj.hasOwnProperty(key)) {
    //                 // 判断obj中是否存在key属性
    //                 if (obj[key] && typeof obj[key] === 'object') {
    //                     // 判断如果obj[key]存在并且obj[key]是对象类型的时候应该深拷贝，即在堆内存中开辟新的内存
    //                     objClone[key] = this.deepClone(obj[key])
    //                 } else {
    //                     // 否则就是浅复制
    //                     objClone[key] = obj[key]
    //                 }
    //             }
    //         }
    //     }
    //     return objClone
    // }

