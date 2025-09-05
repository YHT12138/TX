import { GashaponEntryLO } from "../../config/GashaponEntryLO";
import { GashaponTimesLO } from "../../config/GashaponTimesLO";
import { HeroLO } from "../../config/HeroLO";
import { REWARD_STATUS } from "../../core/constant/ClientEnum";
import { GeneralConfig } from "../../core/constant/GeneralConfig";
import { JumpMgr } from "../../core/manager/JumpMgr";
import { UIMgr } from "../../core/manager/UIMgr";
import { MVCRegister } from "../../extension/basecore/MVCRegister";
import { BaseModule } from "../../extension/module/BaseModule";
import { UILayerType } from "../../extension/view/types/UILayerType";
import { EEntityType_Common_Enum, GashaponSubType_Common_Enum, GashaponType_Common_Enum, MODULE_Common_Enum } from "../../proxy/proto/CommonProto";
import { SReward_GameDef_S2C } from "../../proxy/proto/GameDefProto";
import { GashaponInfo_Gashapon_S2C, MakeGashaponR_Gashapon_S2C, MakeGashapon_Gashapon_C2S } from "../../proxy/proto/GashaponProto";
import { EPropType_Prop_Enum } from "../../proxy/proto/PropProto";
import { GashaponProxy } from "../../proxy/proxy/GashaponProxy";
import { BagModule } from "../bag/BagModule";
import { CommonModule } from "../common/CommonModule";
import { IEntityDataLoader } from "../common/entites/loader/IEntityDataLoader";
import { ItemDataLoader } from "../common/entites/loader/ItemDataLoader";
import { OnRewardGetOrderType } from "../common/types/OnRewardGetOrderType";
import { OrderCommendType } from "../common/types/OrderCommendType";
import { HeroModule } from "../hero/HeroModule";
import { NoticeMgr } from "../notice/NoticeMgr";
import { NoticeType } from "../notice/NoticeType";
import { GashaponMainView } from "./GashaponMainView";
import { GashaponResultView } from "./GashaponResultView";
import { EGashaEventType } from "./type/EGashaEventType";
import { GashaponConfig } from "./type/GashaConfig";

@MVCRegister
export class GashaponModule extends BaseModule<EGashaEventType> {

    private static m_Ins: GashaponModule;
    public static get Ins(): GashaponModule {
        if (!this.m_Ins) {
            this.m_Ins = new GashaponModule();
        }
        return this.m_Ins;
    }

    private _infos: GashaponInfo_Gashapon_S2C[] = []
    get infos(): GashaponInfo_Gashapon_S2C[] {
        return this.infos
    }
    private constructor() {
        super();
    }

    public temData: {
        s2c: MakeGashaponR_Gashapon_S2C,
        c2s: MakeGashapon_Gashapon_C2S,
        skipEffect: boolean,
        effectPlayDone?: boolean,
    } = undefined

    onLoad() { }

    onEnterGame() {
        JumpMgr.Ins.addModuleJumpConfig(MODULE_Common_Enum.HeroGaCha, this.jumpToHighGashaView);
        JumpMgr.Ins.addModuleJumpConfig(MODULE_Common_Enum.StarDoor, this.jumpToStarDoorView);

        CommonModule.Ins.addOrderCommend(OrderCommendType.OnRewardGet, {
            order: OnRewardGetOrderType.GashaResult,
            judgeFunc: this.hasResultNotShow,
            judgeFuncThisObj: this,
            commendFunc: this.showResultPanel,
            commendFuncThisObj: this
        })

        this.initConfig()
        NoticeMgr.Ins.setChildType(NoticeType.GashaponAndTormaker, NoticeType.gashapon);
        NoticeMgr.Ins.setChildType(NoticeType.gashapon, [NoticeType.gashapon1, NoticeType.gashapon10])
        NoticeMgr.Ins.registerCB(NoticeType.gashapon1, this.gashapon1Redpoint, this)
        NoticeMgr.Ins.registerCB(NoticeType.gashapon10, this.gashapon10Redpoint, this)


        let gashaConfig = GashaponConfig['High']
        let config = GashaponEntryLO.get(gashaConfig.Once)
        let list = (config.itemCosts).entites
        list.forEach((value, index) => {
            BagModule.Ins.addItemListen(value.entity.code, this.updateRedPoint, this)
        })

        this.requestInfo()

    }

    /**请求数据 */
    requestInfo() {
        GashaponProxy.Ins.GetUserGashaponInfoRequest({ type: GashaponType_Common_Enum.High }, [])
    }

    updateRedPoint() {
        NoticeMgr.Ins.updateNotice(NoticeType.gashapon1)
        NoticeMgr.Ins.updateNotice(NoticeType.gashapon10)

    }

    onExitGame() {
        JumpMgr.Ins.remoModuleJumpConfig(MODULE_Common_Enum.HeroGaCha, this.jumpToHighGashaView);
        JumpMgr.Ins.remoModuleJumpConfig(MODULE_Common_Enum.StarDoor, this.jumpToStarDoorView);

        this._infos = []
        this.temData = undefined
        CommonModule.Ins.removeOrderCommend(OrderCommendType.OnRewardGet, {
            order: OnRewardGetOrderType.GashaResult,
            judgeFunc: this.hasResultNotShow,
            judgeFuncThisObj: this,
            commendFunc: this.showResultPanel,
            commendFuncThisObj: this
        })

        NoticeMgr.Ins.removeCB(NoticeType.gashapon1)
        NoticeMgr.Ins.removeCB(NoticeType.gashapon10)

        let gashaConfig = GashaponConfig['High']
        let config = GashaponEntryLO.get(gashaConfig.Once)
        let list = (config.itemCosts).entites
        list.forEach((value, index) => {
            BagModule.Ins.removeItemListen(value.entity.code, this.updateRedPoint, this)
        })

    }

    onUpdateData(): void {
    }


    initConfig() {
        let config = GashaponEntryLO.store
        for (let index in GashaponConfig) {
            let item = GashaponConfig[index]
            let type = item.Type
            if (!item.Once) {
                config.foreach((key, c) => {
                    if (item.Once) return
                    if (c.type == type && c.times == 1) {
                        item.Once = c.code
                    }
                })
            }
            if (!item.Ten) {
                config.foreach((key, c) => {
                    if (item.Ten) return
                    if (c.type == type && c.times == 10) {
                        item.Ten = c.code
                    }
                })
            }
        }
    }

    public updateInfo(info: GashaponInfo_Gashapon_S2C) {
        let find = false
        this._infos.forEach((e, index) => {
            if (e.type == info.type) {
                find = true
                this._infos[index] = info
            }
        })
        if (!find) this._infos.push(info)
        this.dispatchEvent(EGashaEventType.INFO_UPDATE)
        this.updateRedPoint()
    }

    public getInfoByType(type: number) {
        let ret: GashaponInfo_Gashapon_S2C = undefined
        this._infos.forEach(e => {
            if (e.type == type)
                ret = e
        })
        return ret
    }

    public getAllRewardFunc(type: GashaponType_Common_Enum) {
        GashaponProxy.Ins.GetTimesRewardsRequest({ type: type, code: 0 }, [])

    }

    jumpToHighGashaView() {
        CommonModule.Ins.switchMainState(MODULE_Common_Enum.Risk, true);
        UIMgr.Ins.open(GashaponMainView, UILayerType.View, { type: GashaponType_Common_Enum.High })
    }

    jumpToStarDoorView() {
        CommonModule.Ins.switchMainState(MODULE_Common_Enum.Risk, true);
        UIMgr.Ins.open(GashaponMainView, UILayerType.View, { type: GashaponType_Common_Enum.Race, race: GashaponSubType_Common_Enum.Fire })
    }


    hasResultNotShow() {
        if (this.temData && this.temData.effectPlayDone)
            return true
        return false
    }

    showResultPanel() {
        if (this.temData) {
            let data = this.temData
            this.temData = undefined
            UIMgr.Ins.open(GashaponResultView, UILayerType.View, { s2c: data.s2c, c2s: data.c2s, skipEffect: data.skipEffect })
        }

    }

    public loadCacheData() {

    }

    public saveCacheData() {
    }

    /**检查碎片是否是由英雄转换来的 */
    checkChipIsChangeHero(rewardLoader: IEntityDataLoader) {

        if (rewardLoader.type == EEntityType_Common_Enum.EEntityTypeItem) {
            let itemLoader = rewardLoader as ItemDataLoader;
            if (itemLoader.config.type == EPropType_Prop_Enum.EPropTypeChip && itemLoader.color >= 6) {
                //碎片找英雄
                let heroCode = itemLoader.effectData.pool[0][1];
                let heroConfig = HeroLO.get(heroCode);
                if (HeroModule.Ins.containsHeroInHistroy(heroCode)) {
                    //英雄找碎片
                    let chipRewards = JSON.parse(heroConfig.chipRewards)[0]
                    if (chipRewards[0] == rewardLoader.type && chipRewards[1] == rewardLoader.code && chipRewards[2] == rewardLoader.num) {
                        itemLoader.isChange = true
                        return
                    }
                }
            }
            itemLoader.isChange = false
        }

    }

    public getGashaponMaxTimes(type: number): number {
        let num = 0;
        GashaponTimesLO.store.foreach((key, value) => {
            if (value.type == type) {
                num = Math.max(value.times, num)
            }
        })
        return num;
    }


    //------------招募红点--------------//


    /**
     * 招募一次红点
     */
    gashapon1Redpoint() {
        let gashaConfig = GashaponConfig['High']
        let info = GashaponModule.Ins.getInfoByType(gashaConfig.Type)
        if (info && info.freeTimes > 0) return true
        // let config = GashaponEntryLO.get(gashaConfig.Once)
        // let itemCosts = config.itemCosts
        // if (itemCosts && itemCosts.checkEnough(false)) return true
        return false
    }

    /**
     * 招募10次红点
     */
    gashapon10Redpoint() {
        return false

        let gashaConfig = GashaponConfig['High']
        let config = GashaponEntryLO.get(gashaConfig.Ten)
        let itemCosts = config.itemCosts
        if (itemCosts && itemCosts.checkEnough(false)) return true
        return false
    }
}