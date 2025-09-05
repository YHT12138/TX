import { BaseItem } from "../../../component/ui/item/BaseItem";
import { ScrollerListComponent } from "../../../component/ui/list/ScrollerListComponent";
import { GeneralConfig } from "../../../core/constant/GeneralConfig";
import { JumpMgr } from "../../../core/manager/JumpMgr";
import { PopMgr } from "../../../core/popMessage/PopMgr";
import { LanguageUtils } from "../../../core/utils/LanguageUtils";
import { RefClass } from "../../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../../extension/components/GameBtn/BtnEventType";
import { GameButton } from "../../../extension/game/GameButton";
import { GameLabel } from "../../../extension/game/GameLabel";
import { GameSprite } from "../../../extension/game/GameSprite";
import { TimeMgr } from "../../../extension/time/TimeMgr";
import { EActivityType_Activity_Enum } from "../../../proxy/proto/ActivityProto";
import { MODULE_Common_Enum } from "../../../proxy/proto/CommonProto";
import { ChampionModule } from "../../champion/ChampionModule";
import { CommonButtonComponent } from "../../common/component/CommonButtonComponent";
import { IEntityData } from "../../common/entites/base/IEntityData";
import { HeroDynamicModel } from "../../hero/HeroDynamicModel";
import { RechargeMgr } from "../../recharge/RechargeMgr";
import { RechargeModule } from "../../recharge/RechargeMoudle";
import { ActivityModule } from "../ActivityModule";
import { ActivityBasePanel } from "../base/ActivityBasePanel";


@RefClass
export class ActView26RewardView extends ActivityBasePanel {

    private _heroDynamicModel: HeroDynamicModel;
    private _gp_allRewards: ScrollerListComponent<IEntityData>;
    private _btn_buy: CommonButtonComponent;

    private _closeBtn: GameButton;
    private _lb_title: GameLabel;
    private _lb1: GameLabel;
    private _lb2: GameLabel;
    private _lb3: GameLabel;
    public code = EActivityType_Activity_Enum.ChampionWarOrder;

    public constructor() {
        super()
        this.skinName = `activity/prefabs/views/ActView26RewardView`
    }

    protected init(root: cc.Node, needFullScreen?: boolean): void {
        super.init(root)

        this._heroDynamicModel = this.ResBase.getComponent("heroDynamicModel", HeroDynamicModel);
        this._gp_allRewards = this.ResBase.getComponent("gp_allRewards", ScrollerListComponent);
        this._btn_buy = this.ResBase.getComponent("btn_buy", CommonButtonComponent);

        this._closeBtn = this.ResBase.getComponent("closeBtn", GameButton);

        this._gp_allRewards.setItemComponent(BaseItem)

        this._heroDynamicModel.code = 41000301
        this._heroDynamicModel.node.scale = 0.62;
        this._lb_title = this.ResBase.getComponent("lb_title", GameLabel);
        this._lb1 = this.ResBase.getComponent("lb1", GameLabel);
        this._lb2 = this.ResBase.getComponent("lb2", GameLabel);
        this._lb3 = this.ResBase.getComponent("lb3", GameLabel);
    }


    public updateView(params?: any): void {
        super.updateView(params)
        if (this.code == EActivityType_Activity_Enum.CanyonWarOrder) {
            this._lb_title.string = i18n('无限战令');
            this._lb2.string = i18n('无限列车');
            this._lb1.string = i18n('解锁无限战令全部内容');
            this._lb3.string = i18n('达到指定关卡可领取');
        }
        else if (EActivityType_Activity_Enum.ChampionWarOrder) {
            this._lb_title.string = i18n('鬼屋战令');
            this._lb2.string = i18n('鼓屋敷');
            this._lb1.string = i18n('解锁鬼屋战令全部内容');
            this._lb3.string = i18n('达到指定层数可领取');

        }

        let info = this.info
        let data = this.data
        if (!info || !data) return
        if (Object.keys(data).length == 0) {
            return
        }

        let orderCode = data.orderCode || 1

        let allRewards = []

        let allConfig = info.config
        let curConfig = allConfig.find((e) => {
            return e[0] == orderCode;
        });

        let goodId = data.rechargeLevel
        let rewardConfigs = curConfig[4]

        rewardConfigs.forEach((c) => {
            let rewards = c[2]
            allRewards = GeneralConfig.rewardsAdd(allRewards, rewards)
        })

        this._gp_allRewards.dataProvider = GeneralConfig.convertRewardList(allRewards)

        let goodInfo = RechargeModule.Ins.getGoodInfo(goodId)
        if (goodInfo) {
            if (params) {
                this._btn_buy.string = i18n('前往')
            }
            else {
                this._btn_buy.string = LanguageUtils.getInstance().getPriceTextByLan(goodInfo.price)
            }
        }
        else {
            this._btn_buy.string = i18n`商品Id错误`
        }
    }

    private buy() {
        if (this._btn_buy.string == i18n('前往')) {
            this.close()
            JumpMgr.Ins.jumpTo(MODULE_Common_Enum.Champion)
            TimeMgr.Ins.callFew(() => {
                ActivityModule.Ins.openViewByCode(this.code)
            });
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