
// module game {
//     /**
//      * 兑换数量
import { BaseItem } from "../../component/ui/item/BaseItem";
import { MultOptGroup } from "../../component/ui/item/MultOptGroup";
import { RefClass } from "../../extension/basecore/RefDecorator";
import { BasePanel } from "../../core/view/compoment/BasePanel";
import { ShopModule } from "./ShopModule";
import { BtnEventType } from "../../extension/components/GameBtn/BtnEventType";
import { MultOptGroupTypes } from "../../component/ui/item/MultOptGroupTypes";
import { EntityActionType } from "../common/entites/types/EntityActionType";
import { ShopLO } from "../../config/ShopLO";
import { ColorCostBtnComponent } from "../common/component/ColorCostBtnComponent";
import { ShopType_Shop_Enum } from "../../proxy/proto/ShopProto";
import { GeneralConfig } from "../../core/constant/GeneralConfig";
import { IEntityData } from "../common/entites/base/IEntityData";
import { List } from "../../extension/basecore/List";
import { CostList } from "../common/entites/base/CostList";
import { UIMgr } from "../../core/manager/UIMgr";
import { CommonTipsDialog } from "../common/view/CommonTipsDialog";
import { UILayerType } from "../../extension/view/types/UILayerType";
import { EEntityType_Common_Enum } from "../../proxy/proto/CommonProto";
import { EPropertyType_Property_Enum } from "../../proxy/proto/PropertyProto";


//      */
@RefClass
export class ShopBuyNumView extends BasePanel {

    private _lb_name: cc.Label;
    private _base_item: BaseItem;
    private _mult_opt_group: MultOptGroup;
    private _lb_buyCountTip: cc.Label;
    private _btn_buy: ColorCostBtnComponent;

    public type;

    public LIMITTYPE = {
        "1": "每天",
        "2": "每周",
        "3": "每月",
        "4": "每年",
        "5": "",
    }

    //自定义
    //proxy
    private shopProxy: ShopModule;
    public data: {
        shopConfig?: ShopLO,
        type?: ShopType_Shop_Enum,
        id?: number,
        grid?: number,
        costs: List<IEntityData>,
        doneCB?: Function,
        buyNum?: number,
        context?: any,
        countFun?: Function,
        leftNum?: number
        add10?: boolean // +10 替代 max
    };

    private doneCB: Function;
    private context: any;

    public curNum = 0;
    public maxNum = 0;
    public grid: number | undefined;

    public constructor() {
        super();
        this.skinName = "shop/prefabs/view/ShopBuyNumSkin";
        this.type = 1;
    }

    /**
* @description: 初始化
* @param root
*/
    public init(root: cc.Node) {
        super.init(root);

        this._lb_name = this.ResBase.getComponent("lb_name", cc.Label);
        this._base_item = this.ResBase.getComponent("base_item", BaseItem);
        this._mult_opt_group = this.ResBase.getComponent("mult_opt_group", MultOptGroup);
        this._lb_buyCountTip = this.ResBase.getComponent("lb_buyCountTip", cc.Label);
        this._btn_buy = this.ResBase.getComponent("btn_buy", ColorCostBtnComponent);
        this.shopProxy = ShopModule.Ins;

        this._base_item.actionType = EntityActionType.Detial;
    }

    protected addEvents() {

        this._btn_buy.addListener(BtnEventType.OnTouchTap, this.onBtnBuyTap, this)

        this._mult_opt_group.addListener(MultOptGroupTypes.NumberChanged, this.onOptNumChanged, this);
    }

    protected removeEvents() {
        this._mult_opt_group.removeListener(MultOptGroupTypes.NumberChanged, this.onOptNumChanged, this);
    
        this._btn_buy.removeListener(BtnEventType.OnTouchTap, this.onBtnBuyTap, this)
}


    private onOptNumChanged(target: MultOptGroup, ...args: any[]) {
        this.curNum = this._mult_opt_group.num;
        this.updatePrice()
    }

    private updateMultOptGroup(cur: number, step: number = 1) {
        this._mult_opt_group.max = this.maxNum;
        this._mult_opt_group.num = cur;
        this.curNum = this._mult_opt_group.num;
        this.updatePrice()

        if (this.data.add10) {
            this._mult_opt_group.a10Btn.node.active = true;
            this._mult_opt_group.maxBtn.node.active = false;
        }
        else {
            this._mult_opt_group.a10Btn.node.active = false;
            this._mult_opt_group.maxBtn.node.active = true;
        }
    }

    private buyFunction() {
        if (this.doneCB) {
            this.doneCB.call(this.context, {
                type: this.data.type,
                id: this.data.id,
                num: this.curNum
            })
        } else {
            ShopModule.Ins.buy(this.data.type, this.data.id, this.curNum, this.grid);
        }
    }

    private onBtnBuyTap() {
        // let cost = this.data.costs[0];
        
        // // 如果用点券即弹窗确认
        // if (cost.type == EEntityType_Common_Enum.EEntityTypeMoney && 
        //     cost.code == EPropertyType_Property_Enum.EPropertyTypeDiamond) {     // 判断消耗物是点券
        //     let params = {
        //         clickCB: (ret: { type: number }) => {
        //             if (ret.type) {
        //                 this.buyFunction();
        //             }
        //         },
        //         costTips: `兑换？`,
        //         cost: [[cost.type, cost.code, this._btn_buy.cost.num]]
        //     }
        //     UIMgr.Ins.open(CommonTipsDialog, UILayerType.View, params);
        // }
        // else {
        //     this.buyFunction();
        // }

        this.buyFunction();
    }

    private updatePrice() {
        let cost = this.data.costs[0];
        if (this.data.countFun) {
            let moneyInfo = this.data.countFun(this.curNum)
            this._btn_buy.cost = {
                type: cost.type,
                code: cost.code,
                num: moneyInfo.total
            }
        } else {
            let moneyInfo = this.shopProxy.calPriceInfoById(this.data.id, this.curNum);
            let totalMoney = moneyInfo.unitPrice * this.curNum
            this._btn_buy.cost = {
                type: cost.type,
                code: cost.code,
                num: totalMoney
            }
        }
    }

    public updateView(pData: any) {

        if (pData.type != undefined) {
            this.type = pData.type;
            //设置类型；
        }
        if (pData.grid != undefined) {
            this.grid = pData.grid;
        } else {
            this.grid = undefined;
        }

        // chl 自定义callback
        if (pData.doneCB) this.doneCB = pData.doneCB

        this.data = pData;
        console.log("当前数据", pData);
        // chl shop表和shopgame表的reward字段不统一
        let reward = undefined
        if (this.data.shopConfig) {
            reward = this.data.shopConfig.reward.entites.get(0)
        }

        let buyNum = pData.buyNum ? pData.buyNum : this.shopProxy.getPurchasedNum(this.data.id, this.grid);
        if (buyNum <= 0) {
            buyNum = 1;
        }

        if (reward) {
            this._base_item.data = { type: reward.type, code: reward.code, num: reward.num };
            let config = GeneralConfig.getEntityConfigByCode(reward.type, reward.code)
            this._lb_name.string = `${config.name}`;
        } else {
            this._base_item.node.active = false
        }

        let cost = this.data.costs[0];
        this._btn_buy.cost = cost;
        this._btn_buy.string = i18n("兑换");
        
        let limit = this.data.shopConfig?.limit
        if (limit[0]) {
            this._lb_buyCountTip.node.active = false
            let limitType = i18n(this.LIMITTYPE[limit[0]])
            let limitTimes = limit[1] - buyNum
            this._lb_buyCountTip.string = `${limitType}${pData.limitTip || i18n("限购次数")}${limitTimes}`
        } else {
            this._lb_buyCountTip.node.active = false
        }

        this.maxNum = this.shopProxy.calPriceInfoById(this.data.id).num
        this.maxNum = this.maxNum || buyNum;
        if (pData.leftNum && pData.leftNum < this.maxNum) {
            this.maxNum = pData.leftNum;
        }

        if (pData.buyNum) {
            this.updateMultOptGroup(pData.buyNum);

        }
        else {
            this.updateMultOptGroup(1);

        }

    }

}