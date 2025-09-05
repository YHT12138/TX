
import { BaseComponent } from '../../../extension/components/BaseComponent';
import { BaseItem } from '../../../component/ui/item/BaseItem';
import { IListItem } from '../../../component/ui/list/ListView';
import { SHOP_NOT_ALLOW_TIPS } from '../../../core/constant/ClientEnum';
import { PopMgr } from '../../../core/popMessage/PopMgr';
import { UIUtils } from '../../../core/utils/UIUtils';
import { ShopItemUnlockType_Shop_Enum } from '../../../proxy/proto/ShopProto';
import { EntityDataLoader } from '../../common/entites/EntityDataLoader';
import { ShopModule } from '../ShopModule';
const { ccclass, property } = cc._decorator;

@ccclass
export class ShopUIItem2 extends BaseComponent implements IListItem {

    @property(cc.Node)
    gp_baseitem: cc.Node = undefined;

    @property(cc.Node)
    gp_discount: cc.Node = undefined;

    @property(cc.Label)
    blb_discount: cc.Label = undefined;

    @property(cc.Sprite)
    img_discount: cc.Sprite = undefined;

    @property(cc.Sprite)
    img_zhe: cc.Sprite = undefined;

    // public costIconAndNum: customui.CommonIconWithNum;


    public index: number = 0;

    public baseItem: BaseItem;
    public price: number
    public leftNum: number;
    public cost: any
    public unlock: boolean = true
    public unlockType: number


    private _isStart: boolean = false;
    private _data: any;

    onLoad() {
        this._isStart = false;
        // ShopUIItemSkin2
        this.baseItem = this.gp_baseitem.getComponent(BaseItem) as BaseItem;
    }

    start() {
        // [3]
        this._isStart = true;
        this.dataChanged();
    }

    private onClick() {
        if (this.leftNum <= 0) {
            PopMgr.Ins.show(i18n("该商品已无兑换次数"))
        } else if (!this.unlock) {
            PopMgr.Ins.show(SHOP_NOT_ALLOW_TIPS[this.unlockType]);
        } else {

            if (EntityDataLoader.Ins.checkEnough([[this.cost[0], this.cost[1], this.price]], true)) {
                // UIMgr.Ins.show()
                // game.AppFacade.getInstance().showSubView(ShopyMediator.N, ShopyMediator.SV.SHOP_BUY_NUM,
                //         {
                //             shopConfig: this.data.data,
                //             type: this.data.shopType,
                //             grid: this.data.grid,
                //             doneCB: this.data.customCB || (this.data.data && this.data.data.customCB),
                //             leftNum: this.leftNum
                //         });
                // }
            }
        }
    }

    public dataChanged() {


        if (this._data && this._isStart) {

            let data = this.data.data;
            let item = JSON.parse(data.reward)[0]

            this.baseItem.data = { type: item[0], code: item[1], num: item[2] };
            let buyNum = this.data.buyNum != undefined ? this.data.buyNum : ShopModule.Ins.getPurchasedNum(data.id, this.data.grid);

            // 折扣系数计算
            let percentage = 100;
            let discount = JSON.parse(data.discount);
            for (let i = 0; i < discount.length; i++) {
                if (buyNum >= discount[i][0] - 1 && buyNum < discount[i][1]) {
                    percentage = discount[i][2];
                    break;
                } else if (buyNum >= discount[i][0] - 1 && discount[i][1] == 0) {
                    percentage = discount[i][2];
                    break;
                }
            }

            // 剩余可兑换数量
            let maxNum = ShopModule.Ins.getMaxNum(data.id)
            this.leftNum = maxNum - buyNum;
            if (this.leftNum <= 0) {
                UIUtils.setGrey(this.node, true)
            } else {
                UIUtils.setGrey(this.node, false)
            }

            // 折扣显示
            if (data.discountDisplay == 1) {
                if (percentage == 100) {
                    this.gp_discount.active = false
                } else {
                    this.gp_discount.active = true
                    this.blb_discount.string = `${percentage / 10}`;
                }
            } else {
                this.gp_discount.active = false
            }

            // 价格            // 货币图标
            this.cost = JSON.parse(data.costs)[0]
            let price = this.cost[2]
            this.price = price * percentage / 100;

            // this.costIconAndNum.updateItem({ style: CommonIconStyle.RIGHT, cost: this.cost, showEnough: false })
            // this.costIconAndNum.blb_num.x -= 5
            // this.costIconAndNum.blb_num.scaleX = this.costIconAndNum.blb_num.scaleY = 0.8
            // this.costIconAndNum.img_icon.scaleX = this.costIconAndNum.img_icon.scaleY = 0.8
            // this.costIconAndNum.img_icon.x = 5
            // TODO  解锁条件
            let unlockC = JSON.parse(data.unlock);
            this.unlockType = unlockC[0]
            switch (this.unlockType) {
                case ShopItemUnlockType_Shop_Enum.None: {
                    break
                }
            }
        }
    }

    public set data(data: any) {
        this._data = data;
        this.dataChanged();
    }

    get isSelect(): boolean {
        return this._data.isSelect;
    }

    set isSelect(value: boolean) {
        this._data.isSelect = value
        this.dataChanged();
    }

    onEnable() {
        this.node.on(cc.Node.EventType.TOUCH_END, this.onClick, this);
    }

    onDisable() {
        this.node.off(cc.Node.EventType.TOUCH_END, this.onClick, this);
    }
}