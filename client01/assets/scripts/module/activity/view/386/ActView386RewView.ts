import { BaseItem } from "../../../../component/ui/item/BaseItem";
import { ScrollerListComponent } from "../../../../component/ui/list/ScrollerListComponent";
import { ActivityElementLO } from "../../../../config/ActivityElementLO";
import { GeneralConfig } from "../../../../core/constant/GeneralConfig";
import { PopMgr } from "../../../../core/popMessage/PopMgr";
import { LanguageUtils } from "../../../../core/utils/LanguageUtils";
import { ResPathUtils } from "../../../../core/utils/ResPathUtils";
import { RefClass } from "../../../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../../../extension/components/GameBtn/BtnEventType";
import { GameButton } from "../../../../extension/game/GameButton";
import { GameLabel } from "../../../../extension/game/GameLabel";
import { GameSprite } from "../../../../extension/game/GameSprite";
import { EActivityType_Activity_Enum } from "../../../../proxy/proto/ActivityProto";
import { CommonButtonComponent } from "../../../common/component/CommonButtonComponent";
import { IEntityData } from "../../../common/entites/base/IEntityData";
import { HeroDynamicModel } from "../../../hero/HeroDynamicModel";
import { RechargeMgr } from "../../../recharge/RechargeMgr";
import { RechargeModule } from "../../../recharge/RechargeMoudle";
import { ActivityModule } from "../../ActivityModule";
import { ActivityBasePanel } from "../../base/ActivityBasePanel";




@RefClass
export class ActView386RewView extends ActivityBasePanel {
    private _gp_top: cc.Node;
    private _gp_allRewards: ScrollerListComponent<IEntityData>;
    private _gp_bottom: cc.Node;
    private _gp_rewards: ScrollerListComponent<IEntityData>;
    private _btn_buy: CommonButtonComponent;
    private _lb_title: GameLabel;
    private _lb_titleTip: GameLabel;

    private _lb_time: cc.Label;
    private _heroDynamicModel: HeroDynamicModel;
    private _img_bg: GameSprite;

    private _useLb_1: cc.Label;

    private _closeBtn: GameButton;

    public constructor() {
        super()
        this.skinName = `activity/prefabs/views/ActView123RewardView`
    }

    protected init(root: cc.Node, needFullScreen?: boolean): void {
        super.init(root)
        this._gp_top = this.ResBase.getNode("gp_top");
        this._gp_allRewards = this.ResBase.getComponent("gp_allRewards", ScrollerListComponent);
        this._gp_bottom = this.ResBase.getNode("gp_bottom");
        this._gp_rewards = this.ResBase.getComponent("gp_rewards", ScrollerListComponent);
        this._btn_buy = this.ResBase.getComponent("btn_buy", CommonButtonComponent);

        this._lb_time = this.ResBase.getComponent("lb_time", cc.Label);

        this._heroDynamicModel = this.ResBase.getComponent("heroDynamicModel", HeroDynamicModel);
        this._useLb_1 = this.ResBase.getComponent("useLb_1", cc.Label);

        this._lb_title = this.ResBase.getComponent("lb_title", GameLabel);
        this._lb_titleTip = this.ResBase.getComponent("lb_titleTip", GameLabel);
        this._img_bg = this.ResBase.getComponent("img_bg", GameSprite);

        this._gp_allRewards.setItemComponent(BaseItem)
        this._gp_rewards.setItemComponent(BaseItem)

        this._heroDynamicModel.node.scale = 0.62

        this._closeBtn = this.ResBase.getComponent("closeBtn", GameButton);
    }


    public updateView(params?: any): void {
        super.updateView(params)

        let info = this.info
        let data = this.data
        if (!info || !data) return

        let orderCode = data.orderCode || 1

        let rewardsCanGet = []
        let rewardsWaitGet = []

        let allConfig = info.config[0];
        let curConfig = allConfig[orderCode - 1]

        let goodId = data.rechargeLevel
        let rewardConfigs = curConfig[4]
        this._useLb_1.string = i18n`直升${curConfig[6]}级`
        let curId = data.level

        let targeted: {
            level: number,
            isFreeTarget: boolean,
            isBuyTarget: boolean,
        }[] = data.targeted || []

        rewardConfigs.forEach((c) => {
            let condition = c[0]
            let rewards = c[2]
            let some = c[1]
            if (condition <= curId + curConfig[6]) {
                rewardsCanGet = GeneralConfig.rewardsAdd(rewardsCanGet, rewards)
                if (condition > curId) {
                    rewardsCanGet = GeneralConfig.rewardsAdd(rewardsCanGet, some)
                }

            } else {
                rewardsWaitGet = GeneralConfig.rewardsAdd(rewardsWaitGet, rewards)
            }
        })

        if (rewardsCanGet.length == 0) {
            //0级
            this._gp_bottom.active = false
            this._gp_top.active = true
            this._gp_top.y = -130

        } else if (rewardsWaitGet.length == 0) {
            //满级了
            this._gp_top.active = false
            this._gp_bottom.active = true
            this._gp_bottom.y = -130


        } else {
            this._gp_top.active = true
            this._gp_bottom.active = true
            this._gp_top.y = -214
            this._gp_bottom.y = -57

        }

        this._gp_allRewards.dataProvider = GeneralConfig.convertRewardList(rewardsWaitGet)
        this._gp_rewards.dataProvider = GeneralConfig.convertRewardList(rewardsCanGet)

        let goodInfo = RechargeModule.Ins.getGoodInfo(goodId)
        if (goodInfo) {
            if (params && params.isGo) {
                this._btn_buy.string = i18n('前往')
            }
            else {
                this._btn_buy.string = LanguageUtils.getInstance().getPriceTextByLan(goodInfo.price)
            }
        }
        else {
            this._btn_buy.string = i18n`商品Id错误`
        }
        this.decorateTimer(this._lb_time)

        this.decorateTitle(this._lb_title)
        this._lb_titleTip.string = i18n`解锁${this._lb_title.string}全部内容悬赏`


        {
            let config = ActivityElementLO.get(this.code)
            if (config) {
                let c = JSON.parse(config.element)
                this._img_bg.source = ResPathUtils.getActivityExtPath(EActivityType_Activity_Enum.ExperienceWarOrder, c[1][0])
                let model = c[2][0]
                this._heroDynamicModel.model = ResPathUtils.getModelPath(`${model}/${model}`);
            } else {
                this._img_bg.source = ResPathUtils.getActivityExtPath(EActivityType_Activity_Enum.ExperienceWarOrder, "llzl_img_zldk")
                let model = "WZT_01"
                this._heroDynamicModel.model = ResPathUtils.getModelPath(`${model}/${model}`);
            }
        }
    }

    private buy() {

        if (this._btn_buy.string == i18n('前往')) {
            this.close()
            ActivityModule.Ins.openViewByCode(this.code)
            return
        }

        let info = this.info
        let orderCode = this.data.orderCode || 1
        let allConfig = info.config

        let goodId = this.data.rechargeLevel

        let goodInfo = RechargeModule.Ins.getGoodInfo(goodId)
        if (goodInfo) {
            let ext = {
                activityType: this.code,
                code: orderCode,
                productName: this.info.productName,
            }
            RechargeMgr.Ins.purchase(goodInfo, 2, orderCode + "", JSON.stringify(ext), ext)
            this.close()
        }
        else PopMgr.Ins.show(i18n`找不到商品信息`);
    }

    private _onClickCloseBtn() {
        this.close();
    }

    addEvents(): void {
        super.addEvents()
        this._btn_buy.addListener(BtnEventType.OnTouchTap, this.buy, this)
        this._closeBtn.addListener(BtnEventType.OnTouchTap, this._onClickCloseBtn, this);

    }

    removeEvents(): void {
        super.removeEvents()
        this._btn_buy.removeListener(BtnEventType.OnTouchTap, this.buy, this)
        this._closeBtn.removeListener(BtnEventType.OnTouchTap, this._onClickCloseBtn, this);

    }
}