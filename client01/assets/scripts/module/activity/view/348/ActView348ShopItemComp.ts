import { BaseItem } from "../../../../component/ui/item/BaseItem";
import { IListItem } from "../../../../component/ui/list/ListView";
import { BTN_COLOR, SHOP_ITEM_BG_FRAME_COLOR } from "../../../../core/constant/ClientEnum";
import { PopMgr } from "../../../../core/popMessage/PopMgr";
import { BaseComponent } from "../../../../extension/components/BaseComponent";
import { BtnEventType } from "../../../../extension/components/GameBtn/BtnEventType";
import { GameSprite } from "../../../../extension/game/GameSprite";
import { ColorCostBtnComponent } from "../../../common/component/ColorCostBtnComponent";
import { IEntityData } from "../../../common/entites/base/IEntityData";
import { EntityDataLoader } from "../../../common/entites/EntityDataLoader";

const { ccclass, property } = cc._decorator;


export interface ActView348ShopItemCompData {
    cost: IEntityData
    shop: IEntityData
    cur: number
    max: number
    info: string
    /**折扣，读配置的 */
    dis: number
    btnFunc: (data: any) => any
}


@ccclass
export class ActView348ShopItemComp extends BaseComponent implements IListItem {

    @property(cc.Node)
    baseItemNode: cc.Node = undefined;

    @property(cc.Label)
    blb_discount: cc.Label = undefined;

    @property(cc.Label)
    lab_name: cc.Label = undefined;

    @property(cc.Label)
    limitLb: cc.Label = undefined;

    @property(cc.Node)
    node_purchase: cc.Node = undefined;

    @property(GameSprite)
    frame: GameSprite = undefined;


    public index: number = 0;
    private _data: ActView348ShopItemCompData;
    get data() {
        return this._data
    }
    public set data(data: ActView348ShopItemCompData) {
        this._data = data;
        this.dataChanged();
    }



    private _isStart: boolean = false;
    private baseItem: BaseItem;
    private btn_purchase: ColorCostBtnComponent;


    onLoad() {
        this._isStart = false;
        this.baseItem = this.baseItemNode.getComponent(BaseItem) as BaseItem;
        this.btn_purchase = this.node_purchase.getComponent(ColorCostBtnComponent) as ColorCostBtnComponent;
    }

    start() {
        this._isStart = true;
        this.dataChanged();
    }

    private purchase() {

        if (this._data.cur >= this._data.max) {
            PopMgr.Ins.show(i18n('该商品已无兑换次数'))
        }
        else {
            let need = EntityDataLoader.Ins.getDataLoader(this.btn_purchase.cost)
            if (need.hasNum >= need.num) {
                this.buyFunction()
            }
            else {
                PopMgr.Ins.show(need.name + i18n('不足'))
            }

        }
    }


    buyFunction() {
        if (this.data.btnFunc) {
            this.data.btnFunc(this._data)
        }
    }

    public dataChanged() {
        if (this._data && this._isStart) {
            //消耗
            this.btn_purchase.cost = this._data.cost
            let itemLoader = EntityDataLoader.Ins.getDataLoader(this._data.shop);
            //名字
            this.lab_name.string = itemLoader.name
            //折扣
            if (this._data.dis) {
                this.blb_discount.node.parent.active = true
                this.blb_discount.string = i18n`${this._data.dis}折`

            }
            else {
                this.blb_discount.node.parent.active = false

            }




            //限购
            if (this._data.cur != undefined && this._data.max != undefined) {
                this.limitLb.string = `${this._data.cur}/${this._data.max}`
                this.limitLb.node.active = true
            }
            else {
                this.limitLb.node.active = false
            }

            this.baseItem.data = this._data.shop
            this.baseItem.frame.node.active = false
            this.frame.source = SHOP_ITEM_BG_FRAME_COLOR[itemLoader.color];
            if (this._data.cur >= this._data.max) {
                this.btn_purchase.string = i18n("已兑换")
                this.btn_purchase.color = BTN_COLOR.GRAY
            }
            else {
                this.btn_purchase.string = i18n("兑换")
                this.btn_purchase.color = BTN_COLOR.YELLOW
            }

        }
    }



    onEnable() {
        this.btn_purchase.addListener(BtnEventType.OnTouchTap, this.purchase, this);

    }

    onDisable() {
        this.btn_purchase.removeListener(BtnEventType.OnTouchTap, this.purchase, this);

    }
}