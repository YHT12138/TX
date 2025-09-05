
import { AgentConfig } from "../../AgentConfig";
import { PerformType } from "../../core/constant/ClientEnum";
import { JumpMgr } from "../../core/manager/JumpMgr";
import { TimerManager } from "../../core/manager/TimerManager";
import { SDKMgr } from "../../core/utils/SDKMgr";
import { MVCRegister } from "../../extension/basecore/MVCRegister";
import { BaseModule } from "../../extension/module/BaseModule";
import { EActivityType_Activity_Enum } from "../../proxy/proto/ActivityProto";
import { MODULE_Common_Enum } from "../../proxy/proto/CommonProto";
import { ActivityModule } from "../activity/ActivityModule";
import { ActivityModuleEventType } from "../activity/types/ActivityModuleEventType";
import { BagModule } from "../bag/BagModule";
import { NoticeMgr } from "../notice/NoticeMgr";
import { NoticeType } from "../notice/NoticeType";
import { PlayerModule } from "../player/PlayerModule";
import { PlayerModuleEventType } from "../player/types/PlayerModuleEventType";
import { RechargeMgr } from "./RechargeMgr";
import { RechargeModuleEventType } from "./types/RechargeModuleEventType";
import { PurchaseVO } from "./vos/PurchaseVO";
import { RechargeInfo } from "./vos/RechargeInfo";

@MVCRegister
export class RechargeModule extends BaseModule<RechargeModuleEventType> {


    public goodList = [];
    public rechar_list = [];
    //订阅
    public subscription;

    private _vouchersCode = 34800001;
    private _vouchersInfo
    private _open2: boolean = false;

    public get vouchersCode(): number {
        return this._vouchersCode;
    }

    public get vouchersInfo(): any {
        return this._vouchersInfo
    }

    private static _ins: RechargeModule;
    public static get Ins(): RechargeModule {
        if (!this._ins) {
            this._ins = new RechargeModule();
        }
        return this._ins;
    }

    private constructor() {
        super();

        this.purchaseInfo = undefined;
        // NoticeManager.setChildType(NT.VIP_MAIN, [NT.VIP_GIFT])
        // NoticeManager.setChildType(NT.VIP_ENTRANCE, [NT.VIP_GIFT])
        // NoticeManager.registerCB(NT.VIP_GIFT, this.checkVipGiftNotice, this)

    }

    onLoad(): void { };

    onEnterGame(): void {
        this._open2 = false;
        //审核服配置 屏蔽充值界面
        if (!SDKMgr.Ins.getPerformConfig(PerformType.isShenhe, false)) {
            JumpMgr.Ins.addModuleJumpConfig(MODULE_Common_Enum.Recharge, RechargeMgr.Ins.openRechargeView)
        }
        PlayerModule.Ins.addListener(PlayerModuleEventType.VipExpUpdate, this._updateVip, this)
        ActivityModule.Ins.addListener(ActivityModuleEventType.INFOS_UPDATE, this.onDataUpdate, this)
        this._updateVip()
    };

    onExitGame(): void {
        this._open2 = false;
        this.goodList = []
        this.rechar_list = []
        //审核服配置 屏蔽充值界面
        if (!SDKMgr.Ins.getPerformConfig(PerformType.isShenhe, false)) {
            JumpMgr.Ins.remoModuleJumpConfig(MODULE_Common_Enum.Recharge, RechargeMgr.Ins.openRechargeView)
        }
        PlayerModule.Ins.removeListener(PlayerModuleEventType.VipExpUpdate, this._updateVip, this)
        ActivityModule.Ins.removeListener(ActivityModuleEventType.INFOS_UPDATE, this.onDataUpdate, this)
    };

    onUpdateData(): void {
        // TimeMgr.Ins.callLater(5, () => {
        //     this._updateVip()
        // })
    }

    private _updateVip() {
        NoticeMgr.Ins.updateNotice(NoticeType.ALL_ACTIVITY[EActivityType_Activity_Enum.VipPrivilege], EActivityType_Activity_Enum.VipPrivilege)
        if (!this._open2) {
            this._open2 = this.isRechargeVouchersOpen();
            if (this._open2) {
                this.dispatchEvent(RechargeModuleEventType.RechargeActivityChanged);
            }
        }
    }

    private onDataUpdate() {
        this._updateVip();

        let info = ActivityModule.Ins.getInfo(EActivityType_Activity_Enum.Vouchers);
        if (info) {
            this._vouchersInfo = JSON.parse(info.config)
            this.dispatchEvent(RechargeModuleEventType.RechargeActivityChanged, EActivityType_Activity_Enum.Vouchers)
        } else {
            this._vouchersInfo = undefined;
        }
    }

    public updateGooldList(data) {

        this.goodList = [];
        this.rechar_list = data.recharge_list || [];
        for (let key in data.list) {
            var info = data.list[key];
            info.id = info.code_id
            info.buy_num = this.hasBuyByCodeID(info.id) ? 1 : 0
            this.goodList.push(info);
            // if(info.id != 8 && info.id != 9){
            //     if (!mark[info["productid"]]){
            //         names.push(info["productid"])
            //         mark[info["productid"]] = true
            //     }
            // }

            if (info.module_id == 10102) {
                // this._vouchersCode = info.reward
            }
        }

        // console.log("updateGoodListBySDK0",  names);
        // Utils.SDKMgr.cmd({
        //     type: "productInfo",
        //     data: names,
        // })
        this.dispatchEvent(RechargeModuleEventType.GoodListUpdated);
    }


    public _purchaseInfo?: PurchaseVO;
    public get purchaseInfo(): PurchaseVO | undefined {
        return this._purchaseInfo;
    }

    public set purchaseInfo(info: PurchaseVO | undefined) {
        this._purchaseInfo = info;
    }

    public getRechargeInfo(): RechargeInfo {
        return PlayerModule.Ins.playerVip.rechargeInfo;
    }


    public getGoodInfo(goodid) {
        for (let index in this.goodList) {
            let item = this.goodList[index]
            if (item.id == goodid)
                return item
        }
        return undefined
    }
    public getMonthCardInfoById(goodid) {
        for (let index in this.goodList) {
            let item = this.goodList[index]
            if (item.id == goodid)
                return item
        }
        return undefined
    }

    //新首充 奖励领完消失
    public isFirstRechargeOpen(): boolean {
        // let acProxy = <ActivityPy>game.AppFacade.getInstance().retrieveProxy(ActivityPy.N);
        // let info = acProxy.allActivityData[EActivityType.SecondGiftBag]
        // if (info) {
        //     if (info.data) {
        //         return info.data.targeted.length < 2 && acProxy.isOpen(EActivityType.SecondGiftBag)
        //     } else {
        //         return false
        //     }
        // } else {
        return false;
        // }
    }

    //新首充 奖励领完消失
    public isFirstRechargeOpenAndFirstGift(): boolean {
        // let acProxy = <ActivityPy>game.AppFacade.getInstance().retrieveProxy(ActivityPy.N);
        // let info = acProxy.allActivityData[EActivityType.SecondGiftBag]
        // if (info) {
        //     if (info.data) {
        //         return info.data.targeted.length <= 0 && acProxy.isOpen(EActivityType.SecondGiftBag)
        //     } else {
        //         return false
        //     }
        // } else {
        return false;
        // }
    }

    public getGrowFund(code) {
        // let target = 0
        // switch (code) {
        //     case EActivityType_Activity_Enum.NewGrowFund:
        //         target = 401
        // }
        // if (!target) return undefined
        // for (let index in this.goodList) {
        //     let item = this.goodList[index]
        //     if (item.id == target) {
        //         return item
        //     }
        // }
        return undefined
    }

    public getGrowFundByID(target) {
        if (!target) return undefined
        for (let index in this.goodList) {
            let item = this.goodList[index]
            if (item.id == target) {
                return item
            }
        }
        return undefined
    }

    public hasBuyByCodeID(code) {
        if (this.rechar_list.indexOf(code) >= 0) {
            return true;
        } else {
            return false;
        }
    }

    public checkVipGiftNotice() {
        let playerVip = PlayerModule.Ins.playerVip;
        let curVipLevel = playerVip.vipLevel || 0
        for (let i = 1; i <= curVipLevel; i++) {
            if (!playerVip.vipGiftGot[i]) {
                return true
            }
        }
        return false
    }


    //大额充值开启？
    public isRechargeVouchersOpen(isInTime: boolean = false) {
        if (this._vouchersInfo) {
            if (AgentConfig.Ins.clientType == this._vouchersInfo[2] && PlayerModule.Ins.playerVip.rechargeInfo.totalMoney >= this._vouchersInfo[3]) {
                if (isInTime) {
                    let curT = TimerManager.Ins.getServerTime();
                    if (curT >= this._vouchersInfo[0] && curT <= this._vouchersInfo[1]) {
                        return true;
                    }
                } else {
                    return true;
                }
            }
        }
        return false;
    }

    /**
     * @description: 是否显示买金券的界面 只有特定客户端类型才有
     */
    public canShowVouchersBuyView() {
        // 2024年7月15日 屏蔽金券
        if(true){
            return false;
        }
        if (this._vouchersInfo) {
            if (AgentConfig.Ins.clientType == this._vouchersInfo[2] && PlayerModule.Ins.playerVip.rechargeInfo.totalMoney >= this._vouchersInfo[3]) {
                return true;
            }
        }
        return false;
    }
    /**
     * @description: 是否显示金券数量 有金券就行
     */
    public canShowVouchersNumBar() {
        if(true){
            return false;
        }
        if (this._vouchersInfo) {
            if (AgentConfig.Ins.clientType == this._vouchersInfo[2] && PlayerModule.Ins.playerVip.rechargeInfo.totalMoney >= this._vouchersInfo[3]) {
                return true;
            }
        }
        return BagModule.Ins.getItemNumByID(this._vouchersCode) > 0;
    }
}