import { SoulJadeLO } from "../../config/SoulJadeLO";
import { SoulJadeUnlockLO } from "../../config/SoulJadeUnlockLO";
import { UserCacheMgr } from "../../core/userCache/UserCacheMgr";
import { UnlockMgr } from "../../core/utils/UnlockMgr";
import { Dictionary } from "../../extension/basecore/Dictionary";
import { List } from "../../extension/basecore/List";
import { MVCRegister } from "../../extension/basecore/MVCRegister";
import { BaseModule } from "../../extension/module/BaseModule";
import { EEntityType_Common_Enum, MODULE_Common_Enum } from "../../proxy/proto/CommonProto";
import { SoulJade_GameDef_S2C } from "../../proxy/proto/GameDefProto";
import { SoulJadeProxy } from "../../proxy/proxy/SoulJadeProxy";
import { BagModule } from "../bag/BagModule";
import { EntityDataLoader } from "../common/entites/EntityDataLoader";
import { HangUpModule } from "../hangup/HangUpModule";
import { HangUpModuleEventType } from "../hangup/HangUpModuleEventType";
import { NoticeMgr } from "../notice/NoticeMgr";
import { NoticeType } from "../notice/NoticeType";
import { SoulJadeModuleEventType, ISoulJadeAllInfo } from "./types/SoulJadeModuleEventType";





@MVCRegister
export class SoulJadeModule extends BaseModule<SoulJadeModuleEventType> {

    private static m_Ins: SoulJadeModule;
    public static get Ins(): SoulJadeModule {
        if (!this.m_Ins) {
            this.m_Ins = new SoulJadeModule();
        }
        return this.m_Ins;
    }

    /**全部信息 */
    private _infos: Dictionary<string, SoulJade_GameDef_S2C> = new Dictionary();
    get soulJadeList() {
        return this._infos.getValues();

    }

    //pos数据
    private heroSoulJadesInfo: Map<number, SoulJade_GameDef_S2C> = new Map();

    /**所有pos数量*/
    private _allPosNum: number = 5
    get allPosNum() {
        return this._allPosNum
    }

    /**是否已请求过模块数据 */
    private _requiredModuleData: boolean;

    onLoad(): void {
    }


    onEnterGame() {
        // this._getModuelData()
        this.cacheUseData()

        HangUpModule.Ins.addListener(HangUpModuleEventType.ChallengeInfoUpdate, this._getModuelData, this)

        this.loadCacheData();
    }



    /**存一些数据 */
    cacheUseData() {
        //防止后面该配置
        // this._soulJadeLevelArray = []

        for (let i = 1; i < this._allPosNum + 1; i++) {
            this.heroSoulJadesInfo.set(i, null)
        }
    }

    onExitGame(): void {
        this.resetHeroSoulJadeInfo()
        this._requiredModuleData = false;
        HangUpModule.Ins.removeListener(HangUpModuleEventType.ChallengeInfoUpdate, this._getModuelData, this)
        this._infos.clear()
        this.heroSoulJadesInfo.clear()

    }

    private soulJadeType: Dictionary<number, number> = new Dictionary();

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
            dispatchEvent && this.dispatchEvent(SoulJadeModuleEventType.SoulJadeListUpdate);
        }

    }



    /**重置位置数据 */
    resetHeroSoulJadeInfo() {
        this.heroSoulJadesInfo.forEach((value, key) => {
            this.heroSoulJadesInfo.set(key, null)
        })
    }

    /**拿数据 */
    private _getModuelData(): void {
        if (!this._requiredModuleData) {
            console.log("获取魂玉信息!!!!!")
            SoulJadeProxy.Ins.GetSoulJadeInfoRequest([])
            this._requiredModuleData = true;
        }
    }


    //魂玉入口红点
    checkOneHeroHaveSoulJadeCanUp(heroUuid: string) {
        let allSoulJades = this.getHeroSoulJades(heroUuid)
        let soulJades = this._infos.getValues()
        let challageId = HangUpModule.Ins.challengeInfo.sectionId;
        let soulJadeLock = SoulJadeUnlockLO.store
        for (let j = 1; j <= soulJadeLock.length; j++) {
            let value = soulJadeLock[j]
            let pos = value.pos
            if (challageId > value.condition) {
                //已经解锁的
                if (!allSoulJades.soulJadeInfo.get(pos)) {
                    //空
                    for (let i = 0; i < soulJades.length; i++) {
                        let info = soulJades[i];
                        if (!info.heroUuid) {
                            return true
                        }
                    }

                }
            }
        }
        return false
    }

    /**有没有可上阵的护身符 */
    checkOneSoulJadeBaseItemHaveRedpoint(pos: number) {
        let a = this._infos.getValues()
        for (let i = 0; i < a.length; i++) {
            let info = a[i];
            if (!info.heroUuid) {
                return true
            }
        }
        return false
    }


    /**
     * 
     * @param heroUuid 拿到英雄身上的所有魂玉数据
     */
    getHeroSoulJades(heroUuid: string): ISoulJadeAllInfo {
        this.resetHeroSoulJadeInfo()
        this._infos.foreach((key, value) => {
            if (value.heroUuid && value.heroUuid == heroUuid) {
                this.heroSoulJadesInfo.set(value.pos, value)
            }
        })
        let data: ISoulJadeAllInfo = {
            soulJadeInfo: this.heroSoulJadesInfo,
        }
        return data
    }

    /**
     * 
     * @param info 更新某个数据
     */
    updateSoulJade(info: SoulJade_GameDef_S2C) {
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
    updateSoulJadeByList(list: List<SoulJade_GameDef_S2C>, event?: SoulJadeModuleEventType, args?) {
        if (list && list.length > 0) {
            list.forEach((value) => {
                this.updateSoulJade(value)
            })
            event && this.dispatchEvent(event, args)
        }
    }


    /**获取某个数据 */
    public getSoulJadeByUuid(uuid: string): SoulJade_GameDef_S2C {
        return this._infos.getValue(uuid);
    }

    /**获取某个魂玉的拥有数量，忽略已穿戴的 */
    public getBagSoulJadeNumByCode(code: number): number {
        let num = 0;
        this._infos.foreach((uuid, info) => {
            if (!info.heroUuid && info.code == code) {
                num += info.num;
            }
        })
        return num;
    }


    public loadCacheData(): void {

    }

    public saveCacheData() {

    }
}

