

import { BaseItem } from "../../../component/ui/item/BaseItem";
import { ListView } from "../../../component/ui/list/ListView";
import { TimerManager } from "../../../core/manager/TimerManager";

import { UIMgr } from "../../../core/manager/UIMgr";
import { PopMgr } from "../../../core/popMessage/PopMgr";
import { LanguageUtils } from "../../../core/utils/LanguageUtils";
import { RefClass } from "../../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../../extension/components/GameBtn/BtnEventType";
import { GameSpine } from "../../../extension/game/GameSpine";
import { GameSprite } from "../../../extension/game/GameSprite";
import { EActivityType_Activity_Enum } from "../../../proxy/proto/ActivityProto";
import { CommonButtonComponent } from "../../common/component/CommonButtonComponent";
import { IEntityData } from "../../common/entites/base/IEntityData";
import { HeroDynamicModel } from "../../hero/HeroDynamicModel";
import { RechargeMgr } from "../../recharge/RechargeMgr";
import { RechargeModule } from "../../recharge/RechargeMoudle";
import { ActivityModule } from "../ActivityModule";
import { ActivityBasePanel } from "../base/ActivityBasePanel";
import { ActivityModuleEventType } from "../types/ActivityModuleEventType";


@RefClass
export class ActView32 extends ActivityBasePanel {
    private _rewardList: ListView;
    private _buyBtn: CommonButtonComponent;
    private _timeTxt: cc.Label;
    private _price_1: cc.Label;
    private _spine1: GameSpine;
    private _spine2: GameSpine;
    private _spine3: GameSpine;
    public code = EActivityType_Activity_Enum.NoRechargeGift
    public constructor() {
        super();
        this.skinName = "activity/prefabs/views/ActView32";
    }

    public init(root: cc.Node): void {
        super.init(root);
        this._rewardList = this.ResBase.getComponent("rewardList", ListView);
        this._rewardList.setItemComponent(BaseItem)
        this._buyBtn = this.ResBase.getComponent("buyBtn", CommonButtonComponent);
        this._timeTxt = this.ResBase.getComponent("timeTxt", cc.Label);
        this._price_1 = this.ResBase.getComponent("price_1", cc.Label);
        this._spine1 = this.ResBase.getComponent("spine1", GameSpine);
        this._spine2 = this.ResBase.getComponent("spine2", GameSpine);
        this._spine3 = this.ResBase.getComponent("spine3", GameSpine);
    }

    public addEvents(): void {
        super.addEvents();
        ActivityModule.Ins.addListener(ActivityModuleEventType.ON_OPE_CB, this.commonOperationHandle, this);

        ActivityModule.Ins.addListener(ActivityModuleEventType.DATA_UPDATE, this.dataUpdate, this);
        this._buyBtn.addListener(BtnEventType.OnTouchTap, this.btnFunc, this)
    }

    public removeEvents(): void {
        super.removeEvents();
        ActivityModule.Ins.removeListener(ActivityModuleEventType.ON_OPE_CB, this.commonOperationHandle, this);
        ActivityModule.Ins.removeListener(ActivityModuleEventType.DATA_UPDATE, this.dataUpdate, this);
        this._buyBtn.removeListener(BtnEventType.OnTouchTap, this.btnFunc, this)

    }
    initRunData() {
        this._spine1.play("ui_fudai_1", false, true)

        this._spine2.source = `activity/ui/16/spine/ui_fudai_2_01/ui_fudai_2_01`
        this._spine2.play("ui_fudai_2_01", true, true)

        this._spine3.source = `activity/ui/16/spine/ui_fudai_2_02/ui_fudai_2_02`
        this._spine3.play("ui_fudai_2_02", true, true)
    }

    public updateView(arg?): void {
        super.updateView(arg);
        let data = this.data
        let info = this.info
        let config = info.config
        let list: IEntityData[] = []
        config[0][2].forEach((value) => {
            let data: IEntityData = {
                type: value[0],
                code: value[1],
                num: value[2]
            }
            list.push(data)
        })
        this._rewardList.dataProvider = list
        let shopId = config[0][0]
        let a = RechargeModule.Ins.getGoodInfo(shopId)
        this._buyBtn.string = LanguageUtils.getInstance().getPriceTextByLan(a.price)
        this._price_1.string = i18n`超值${LanguageUtils.getInstance().getPriceTextByLan(a.price)}`
        this.decorateTimer_32(this._timeTxt)
    }


    protected decorateTimer_32(lb_time: cc.Label) {
        if (this.timer) {
            clearInterval(this.timer)
            this.timer = 0
        }

        let endDt = this.data.giftL[0].dt
        let serverTime = TimerManager.Ins.getServerTime()
        let leftTime = endDt - serverTime
        if (leftTime <= 0) {
            this.close()
        }
        lb_time.string = TimerManager.Ins.getFormatBySecond2(leftTime)
        this.timer = setInterval(() => {
            leftTime--
            lb_time.string = TimerManager.Ins.getFormatBySecond2(leftTime)
            if (leftTime <= 0) {
                this.close()
            }
        }, 1000)
    }

    dataUpdate(source: any, args: any[]) {
        let code = args[0]
        if (code == this.code) {
            let data = this.data
            if (!data || Object.keys(data).length == 0 || !data.giftL) {
              
                this.close()
                return
            }
            if (data?.targeted && data.targeted.length == data.giftL.length) {
              
                this.close()
                return
            }
            this.updateView()
        }
    }



    btnFunc() {
        let info = this.info
        let config = JSON.parse(info.content)
        let shopId = config[0][0]
        let goodInfo = RechargeModule.Ins.getGoodInfo(shopId)
        if (!goodInfo) {
            PopMgr.Ins.show(i18n("找不到商品信息"))
            return
        }
        let titleName = info.productName
        let ext = {
            activityType: this.code,
            code: config[0][1],
            productName: titleName,
            reward: config[0][2]
        }
        RechargeMgr.Ins.purchase(goodInfo, 2, config[0][1], JSON.stringify(ext), ext)
    }



}