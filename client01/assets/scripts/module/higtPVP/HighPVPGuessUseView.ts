import { BaseItem } from "../../component/ui/item/BaseItem";
import { MultOptGroup } from "../../component/ui/item/MultOptGroup";
import { MultOptGroupTypes } from "../../component/ui/item/MultOptGroupTypes";
import { ListView } from "../../component/ui/list/ListView";
import { ConstLO } from "../../config/ConstLO";
import { PopMgr } from "../../core/popMessage/PopMgr";
import { BasePanel } from "../../core/view/compoment/BasePanel";
import { RefClass } from "../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../extension/components/GameBtn/BtnEventType";
import { EEntityType_Common_Enum } from "../../proxy/proto/CommonProto";
import { ColorCostBtnComponent } from "../common/component/ColorCostBtnComponent";

import { ResourceBarComponent } from "../common/component/ResourceBarComponent";
import { IEntityData } from "../common/entites/base/IEntityData";





export interface HighPVPGuessUseViewData {
    max: number
    clickFun(useData: HighPVPGuessUseViewData, num: number): Function,
    playerId: number,
    uuid: string,
    curNum: number
}


@RefClass
export class HighPVPGuessUseView extends BasePanel {
    private _lb_name: cc.Label;
    private _mult_opt_group: MultOptGroup;
    private _lb_buyCountTip: cc.Label;
    private _btn_buy: ColorCostBtnComponent;
    private _gp_rewards: ListView;
    private _bigTittle: cc.Label;
    private _base_item: BaseItem;

    private _resourceBar: ResourceBarComponent;

    public curNum = 1;
    public maxNum = 0;


    private _data: HighPVPGuessUseViewData = undefined


    public constructor() {
        super();
        this.skinName = 'highPVP/prefab/guessUseView'
    }


    public init(root: cc.Node) {
        super.init(root);
        this._lb_name = this.ResBase.getComponent("lb_name", cc.Label);
        this._mult_opt_group = this.ResBase.getComponent("mult_opt_group", MultOptGroup);
        this._lb_buyCountTip = this.ResBase.getComponent("lb_buyCountTip", cc.Label);
        this._btn_buy = this.ResBase.getComponent("btn_buy", ColorCostBtnComponent);
        this._gp_rewards = this.ResBase.getComponent("gp_rewards", ListView);
        this._bigTittle = this.ResBase.getComponent("bigTittle", cc.Label);
        this._resourceBar = this.ResBase.getComponent("resourceBar", ResourceBarComponent);
        this._base_item = this.ResBase.getComponent("base_item", BaseItem);

    }


    updateView(args: HighPVPGuessUseViewData) {
        let con = ConstLO.get('EliminationArenaBetMaxNum')?.constValue
        let maxUse = args.max
        if (con) {
            maxUse = JSON.parse(con)
        }



        this._data = args
        this._mult_opt_group.a10Btn.node.active = true
        this._mult_opt_group.node.x = -36
        this.maxNum = Math.min(maxUse, args.max)
        this.curNum = args.curNum ?? 1
        this.updateMultOptGroup()

        this.updatePrice()
    }





    protected addEvents() {

        this._btn_buy.addListener(BtnEventType.OnTouchTap, this.onBtnBuyTap, this)

        this._mult_opt_group.addListener(MultOptGroupTypes.NumberChanged, this.onOptNumChanged, this);


    }

    protected removeEvents() {
        this._btn_buy.removeListener(BtnEventType.OnTouchTap, this.onBtnBuyTap, this)

        this._mult_opt_group.removeListener(MultOptGroupTypes.NumberChanged, this.onOptNumChanged, this);

    }


    private onBtnBuyTap() {
        let curNum = this._mult_opt_group.num;
        if (curNum <= 0) {
            PopMgr.Ins.show('筹码不足')

            return
        }

        if (this._data.max >= curNum) {
            if (this._data.clickFun) {
                this._data.clickFun(this._data, curNum)
                this.close()
            }
        }
        else {
            PopMgr.Ins.show('筹码不足')
        }

    }

    private onOptNumChanged(target: MultOptGroup, ...args: any[]) {
        this.curNum = this._mult_opt_group.num;
        this.updatePrice()
    }

    updatePrice() {

        let cost: IEntityData = {
            type: EEntityType_Common_Enum.EEntityTypeItem,
            code: 30000300,
            num: this.curNum
        }
        this._base_item.data = cost

        this._btn_buy.cost = cost
        this._btn_buy.string = '下注'

        this._btn_buy.costNum.node.color = cc.Color.WHITE

    }

    updateMultOptGroup() {
        this._mult_opt_group.max = this.maxNum;
        this._mult_opt_group.num = this.curNum;
        this.curNum = this._mult_opt_group.num;
        this.updatePrice()
    }
}