import { BaseItem } from "../../../../component/ui/item/BaseItem";
import { ListView } from "../../../../component/ui/list/ListView";
import { COLOR_2_FONT_COLOR } from "../../../../core/constant/ClientEnum";
import { TimerManager } from "../../../../core/manager/TimerManager";
import { ConfigUtils } from "../../../../core/utils/ConfigUtils";
import { RefClass } from "../../../../extension/basecore/RefDecorator";
import { BasePanel } from "../../../../core/view/compoment/BasePanel";
import { MultOptGroup } from "../../../../component/ui/item/MultOptGroup";
import { GeneralConfig } from "../../../../core/constant/GeneralConfig";
import { CommonButtonComponent } from "../../component/CommonButtonComponent";
import { MultOptGroupTypes } from "../../../../component/ui/item/MultOptGroupTypes";
import { GameSprite } from "../../../../extension/game/GameSprite";
import { EntityDataLoader } from "../EntityDataLoader";
import { IEntityDataLoader } from "../loader/IEntityDataLoader";
import { ItemTypeLO } from "../../../../config/ItemTypeLO";
import { EEntityType_Common_Enum } from "../../../../proxy/proto/CommonProto";
import { ResPathUtils } from "../../../../core/utils/ResPathUtils";

@RefClass
export class ItemBuyView extends BasePanel {
    private _base_item: BaseItem;
    private _lb_name: cc.Label;
    private _lb_dt: cc.Label;
    private _lb_num: cc.Label;
    private _img_tier_icon: GameSprite;
    private _lb_sub_name: cc.Label;
    private _lb_desc: cc.Label;
    private _lb_limit: cc.Label;
    private _lb_tips: cc.Label;
    private _gp_reward: ListView;
    private _mult_opt_group: MultOptGroup;
    private _btn_ope: CommonButtonComponent;

    private _data?: {
        type: number,
        code: number,
        expiredDt: number,
        config: IEntityDataLoader
    } = {
            type: 0,
            code: 0,
            expiredDt: 0,
            config: undefined
        };

    private args: {
        rewards: number[][],
        costs: number[][],
        canMaxBuyCount: number,
        hasBuyCount: number,
        btnLabel: string,
        costTip: string,
        limitTip: string,
        ext: any,
        buyFunc: Function
    }

    public constructor() {
        super()
        this.skinName = ResPathUtils.getPrefabPath(`view/entites/detai/itemBuyPanel`)
    }

    /**
     * @description: 初始化
     * @param root
     */
    public init(root: cc.Node) {
        super.init(root);
        this._base_item = this.ResBase.getComponent("base_item", BaseItem);
        this._lb_name = this.ResBase.getComponent("lb_name", cc.Label);
        this._lb_dt = this.ResBase.getComponent("lb_dt", cc.Label);
        this._lb_num = this.ResBase.getComponent("lb_num", cc.Label);
        this._img_tier_icon = this.ResBase.getComponent("img_tier_icon", GameSprite);
        this._lb_sub_name = this.ResBase.getComponent("lb_sub_name", cc.Label);
        this._lb_desc = this.ResBase.getComponent("lb_desc", cc.Label);
        this._lb_limit = this.ResBase.getComponent("lb_limit", cc.Label);
        this._lb_tips = this.ResBase.getComponent("lb_tips", cc.Label);
        this._gp_reward = this.ResBase.getComponent("gp_reward", ListView);
        this._mult_opt_group = this.ResBase.getComponent("mult_opt_group", MultOptGroup);
        this._btn_ope = this.ResBase.getComponent("btn_ope", CommonButtonComponent);
    }


    public updateView(args: any) {
        super.updateView(args);

        if (args) this.args = args

        let reward = this.args.rewards[0]
        this._data.config = EntityDataLoader.Ins.getDataLoaderByTypeCode(reward[0], reward[1])

        this.decorateCommonInfo()

        this.updateBuyCosts();
    }

    protected addEvents() {
        this._btn_ope.node.on(cc.Node.EventType.TOUCH_END, this.onBtnOpeTap, this);
        this._mult_opt_group.addListener(MultOptGroupTypes.NumberChanged, this.onOptNumChanged, this);
    }

    protected removeEvents() {
        this._btn_ope.node.off(cc.Node.EventType.TOUCH_END, this.onBtnOpeTap, this);
        this._mult_opt_group.removeListener(MultOptGroupTypes.NumberChanged, this.onOptNumChanged, this);
        this.args = null
    }


    private decorateCommonInfo() {

        this._lb_name.string = this._data.config.name
        this._lb_desc.string = this._data.config.desc

        if (this._data.config.name == i18n("令状等级"))
            this._lb_num.node.active = false

        if (this._data) {
            this._base_item.loader = this._data.config;
            this._base_item.isShowNumLabel = false;
        }

        let itemTypeConfig = this._data.type == EEntityType_Common_Enum.EEntityTypeItem && ItemTypeLO.get(this._data.config.type)
        this._lb_sub_name.string = itemTypeConfig?.desc || "";

        this._lb_num.string = i18n`数量：${1} `;
        let color = this._data.config.color;
        this._lb_name.node.color.fromHEX("0x" + (color && COLOR_2_FONT_COLOR[color] ? COLOR_2_FONT_COLOR[color] : "ffffff"));
        this.updateExpireTime();

        if (this.args.costTip) {
            this._lb_tips.node.active = true
            this._lb_tips.string = this.args.costTip
        } else {
            this._lb_tips.node.active = false
        }
        if (this.args.limitTip) {
            this._lb_limit.node.active = true
            this._lb_limit.string = this.args.limitTip
        } else {
            this._lb_limit.node.active = false
        }

        this._btn_ope.label.string = this.args.btnLabel ? this.args.btnLabel : i18n("兑换")
        this._mult_opt_group.max = this.args.canMaxBuyCount
        this._mult_opt_group.num = 1
    }

    private updateBuyCosts() {
        if (this.args.costs) {
            let costs = this.args.costs
            let batchNum = this._mult_opt_group.num
            let ret = GeneralConfig.convertRewardList(costs)
            ret.forEach(e => {
                e.num *= batchNum
            })
            this._gp_reward.dataProvider = ret;
            this._gp_reward.node.active = true;
        }
    }

    private onOptNumChanged(target: MultOptGroup, ...args: any[]) {
        this._lb_num.string = i18n`数量：${this._mult_opt_group.num} `;
        this.updateBuyCosts();
    }


    private updateExpireTime() {

        if (this._data.expiredDt && this._data.expiredDt > 0) {
            this._lb_dt.node.active = true
            let dt = this._data.expiredDt - TimerManager.Ins.getServerTime()
            let day = Math.ceil(dt / 86400)
            this._lb_dt.string = i18n`有效期：${day > 1 ? day : (i18n("今"))} 天`
        } else {
            this._lb_dt.node.active = false
        }
    }

    public onBtnOpeTap() {
        if (this.args && this.args.buyFunc) {
            this.args.buyFunc({
                ext: this.args.ext,
                num: this._mult_opt_group.num
            });
            this.close()
        }
    }

}