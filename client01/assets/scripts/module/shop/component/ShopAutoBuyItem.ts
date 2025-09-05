import { BaseItem } from "../../../component/ui/item/BaseItem";
import { IListItem } from "../../../component/ui/list/ListView";
import { ShopLO } from "../../../config/ShopLO";
import { BaseComponent } from "../../../extension/components/BaseComponent";
import { GameLabel } from "../../../extension/game/GameLabel";
import { ShopType_Shop_Enum } from "../../../proxy/proto/ShopProto";
import { IResourseBarItemData, ResourseBarItemComponent } from "../../common/component/ResourceBarItemComponent";
import { IEntityData } from "../../common/entites/base/IEntityData";
import { EntityDataLoader } from "../../common/entites/EntityDataLoader";
import { IEntityDataLoader } from "../../common/entites/loader/IEntityDataLoader";
import { EntityActionType } from "../../common/entites/types/EntityActionType";

const { ccclass, property } = cc._decorator;

export interface ShopAutoBuyData {
    id: number; //商品id
    reward: IEntityData; // 奖励
    cost: IResourseBarItemData; // 消耗
    check: boolean; // 是否勾选自动购买
    index: number; // index索引
    btnFunc: Function; // 点击勾选框回调
    grid: number; // 格子id
    shopType: ShopType_Shop_Enum; // 商店类型
    hasWholeLifeCard: boolean;
    data: ShopLO;
}
@ccclass
export class ShopAutoBuyItem extends BaseComponent implements IListItem {
    @property(cc.Node)
    public scaleItem: cc.Node = undefined;
    @property(GameLabel)
    public item_name: GameLabel = undefined;
    @property(cc.Node)
    public costBar: cc.Node = undefined;
    @property(cc.Toggle)
    public check_autoBuy: cc.Toggle = undefined;
    @property(cc.Node)
    public gp_discount: cc.Node = undefined;
    @property(GameLabel)
    public blb_discount: GameLabel = undefined;

    public index: number = 0;
    private baseItem: BaseItem;
    private resourceBar: ResourseBarItemComponent;

    private _isStart: boolean = false;
    private _data: ShopAutoBuyData;
    set data(data: ShopAutoBuyData) {
        this._data = data;
        this._update();
    }

    onLoad() {
        // 默认不勾选
        this.check_autoBuy.isChecked = false;
        this._isStart = false;
        this.baseItem = this.scaleItem.getComponent(BaseItem) as BaseItem;
        this.resourceBar = this.costBar.getComponent(ResourseBarItemComponent) as ResourseBarItemComponent;
    }

    start() {
        this._isStart = true;
        this._update();
    }

    onEnable() {
        this.check_autoBuy.node.on("toggle", this.toggleCallBack, this);
    }

    onDisable() {
        this.check_autoBuy.node.off("toggle", this.toggleCallBack, this);
    }

    private _update() {
        if (this._data && this._isStart) {
            let data = this._data;
            let loader = EntityDataLoader.Ins.getDataLoader(data.reward);
            if (loader) {
                this.baseItem.node.active = true;
                this.baseItem.actionType = EntityActionType.Detial;
                this.baseItem.data = data.reward;
                this.item_name.node.active = true;
                this.item_name.string = loader.name;
            } else {
                this.baseItem.node.active = false;
                this.item_name.node.active = false;
            }
            let costItem: IResourseBarItemData = {
                type: data.cost.type,
                code: data.cost.code,
                num: data.cost.num,
                showEnough: false
            }
            this.check_autoBuy.isChecked = data.check;
            this.resourceBar.setData(costItem);
            this.check_autoBuy.isChecked = data.check;

            // 折扣系数直接读表
            let discount = 100;
            let wholeLife = data.hasWholeLifeCard && data.data.wholeLifeDiscountDisplay
            if (wholeLife) {
                if (data.data.wholeLifeDiscountDisplay > 0) {
                    discount = data.data.wholeLifeDiscountDisplay
                }
            } else if (data.data.discountDisplay) {
                if (data.data.discountReview > 0) {
                    discount = data.data.discountReview
                }
            }
            if (discount != 100) {
                this.gp_discount.active = true
                this.blb_discount.string = i18n`${discount / 10}折`;
            } else {
                this.gp_discount.active = false
            }
        }
    }

    private toggleCallBack() {
        if (this._data.btnFunc) {
            this._data.btnFunc(this._data.index, this.check_autoBuy.isChecked);
        }
    }
}