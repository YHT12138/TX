
import { BaseComponent } from '../../../extension/components/BaseComponent';
import { BaseItem } from '../../../component/ui/item/BaseItem';
import { IListItem } from '../../../component/ui/list/ListView';
import { ShopLO } from '../../../config/ShopLO';
import { BTN_COLOR, SHOP_ITEM_BG_FRAME_COLOR, SHOP_NOT_ALLOW_TIPS } from '../../../core/constant/ClientEnum';
import { TimerManager } from '../../../core/manager/TimerManager';
import { UIMgr } from '../../../core/manager/UIMgr';
import { PopMgr } from '../../../core/popMessage/PopMgr';
import { BtnEventType } from '../../../extension/components/GameBtn/BtnEventType';
import { GameSprite } from '../../../extension/game/GameSprite';
import { UILayerType } from '../../../extension/view/types/UILayerType';
import { ShopItemUnlockType_Shop_Enum, ShopType_Shop_Enum } from '../../../proxy/proto/ShopProto';
import { ColorCostBtnComponent } from '../../common/component/ColorCostBtnComponent';
import { CostList } from '../../common/entites/base/CostList';
import { EntityActionType } from '../../common/entites/types/EntityActionType';
import { ShopBuyNumView } from '../ShopBuyNumView';
import { ShopModule } from '../ShopModule';
import { ItemDataLoader } from '../../common/entites/loader/ItemDataLoader';
import { EEntityType_Common_Enum } from '../../../proxy/proto/CommonProto';
import { HeroDermaModule } from '../../hero_derma/HeroDermaModule';
import { SummonerSkinModule } from '../../summoner/SummonerSkinModule';
import { BagModule } from '../../bag/BagModule';
const { ccclass, property } = cc._decorator;

export interface IShopUIItemData { }


@ccclass
export class ShopUIItem extends BaseComponent implements IListItem {

    @property(cc.Node)
    baseItemNode: cc.Node = undefined;

    @property(cc.Node)
    gp_time: cc.Node = undefined;

    @property(cc.Label)
    lb_time: cc.Label = undefined;

    @property(cc.Node)
    gp_effect: cc.Node = undefined;

    @property(cc.Node)
    gp_discount: cc.Node = undefined;

    @property(cc.Label)
    blb_discount: cc.Label = undefined;

    @property(cc.Label)
    lab_name: cc.Label = undefined;

    @property(cc.Node)
    node_purchase: cc.Node = undefined;

    @property(GameSprite)
    frame: GameSprite = undefined;

    @property(cc.Label)
    lb_limit: cc.Label = undefined;

    public index: number = 0;

    public price: number
    public leftNum: number;
    public costs: CostList;
    public unlock: boolean = true
    public unlockType: number

    private cacheData: any

    public timer

    private _isStart: boolean = false;
    private _data: any;

    private baseItem: BaseItem;
    private btn_purchase: ColorCostBtnComponent;

    private shopProxy: ShopModule;


    onLoad() {
        this._isStart = false;
        // ShopUIItemSkin
        this.baseItem = this.baseItemNode.getComponent(BaseItem) as BaseItem;
        this.btn_purchase = this.node_purchase.getComponent(ColorCostBtnComponent) as ColorCostBtnComponent;
        if (this.cacheData) {
            this.data = this.cacheData
        }
    }

    start() {
        // [3]
        this._isStart = true;
        this.dataChanged();
    }

    private purchase() {
        if (this.data.buyFunc) {
            this.data.buyFunc()
        } else {
            if (this.leftNum <= 0) {
                PopMgr.Ins.show(i18n("该商品已无兑换次数"))
            } else if (!this.unlock) {
                PopMgr.Ins.show(SHOP_NOT_ALLOW_TIPS[this.unlockType]);
            } else {
                if (this.costs.checkEnough(true)) {
                    let viewType = UILayerType.View
                    if (this.data.shopType == ShopType_Shop_Enum.ShopTypeNihility) {
                        viewType = UILayerType.Tooltip
                    }
                    UIMgr.Ins.open(ShopBuyNumView, viewType, {
                        shopConfig: this.data.data,
                        type: this.data.shopType,
                        costs: this.costs.entites,
                        id: this.data.data.id,
                        grid: this.data.grid,
                        add10: this.data.add10,
                        doneCB: this.data.customCB || (this.data.data && this.data.data.customCB),
                        leftNum: this.leftNum
                    });
                }
            }
        }
    }

    private _itemID: number = 0;

    public dataChanged() {

        if (this._data && this._isStart) {

            let data = this.data.data as ShopLO;
            if (this._itemID != data.id) {
                this._itemID = data.id;
                this.shopProxy = ShopModule.Ins;
                let item = data.reward.entites;
                this.baseItem.data = item[0];
                this.baseItem.actionType = EntityActionType.Detial;
                this.baseItem.touchEnable = true;
                this.lab_name.string = data.name;

                this.baseItem.frame.node.active = false;

                this.frame.source = SHOP_ITEM_BG_FRAME_COLOR[item[0].color];
            }


            let buyNum = this.data.buyNum != undefined ? this.data.buyNum : ShopModule.Ins.getPurchasedNum(data.id, this.data.grid);

            // 剩余可兑换数量
            let maxNum = this.shopProxy.getMaxNum(data.id)
            this.leftNum = maxNum - buyNum;

            this._checkSkinHasGet()

            if (this.leftNum <= 0) {
                // UIUtils.setGrey(this.node, true)
                this.btn_purchase.string = i18n("已兑换")
                this.node_purchase.getComponent(ColorCostBtnComponent).color = BTN_COLOR.SHOP_DAILY2
            } else {
                this.node_purchase.getComponent(ColorCostBtnComponent).color = BTN_COLOR.SHOP_DAILY1
                this.btn_purchase.string = i18n("兑 换")
                // UIUtils.setGrey(this.node, false)
            }

            // 折扣系数直接读表
            let discount = 100;
            let wholeLife = this.data.hasWholeLifeCard && data.wholeLifeDiscountDisplay
            if (wholeLife) {
                if (data.wholeLifeDiscountReview > 0) {
                    discount = data.wholeLifeDiscountReview
                }
            } else if (data.discountDisplay) {
                if (data.discountReview > 0) {
                    discount = data.discountReview
                }
            }

            if (!this.data.hideDiscount && discount != 100) {
                this.gp_discount.active = true

                // let lan = game.LanguageUtils.getInstance().getLanguage();
                // if(lan == "en"|| lan == "ko" || lan == "gko"){
                // this.blb_discount.text = `${(10 - discount/10)*10}%`;
                // console.log("this.blb_discount.text"+this.blb_discount.text)
                // }else{
                this.blb_discount.string = i18n`${discount / 10}折`;
                // }

            } else {
                this.gp_discount.active = false
            }

            // 价格
            this.costs = wholeLife ? data.wholeLifeCosts : data.costs;
            let cost = this.costs.entites[0];
            this.price = cost.num;


            // 货币图标
            this.btn_purchase.cost = cost;

            // TODO  解锁条件
            let unlockC = data.unlock;
            this.unlockType = unlockC[0]
            switch (this.unlockType) {
                case ShopItemUnlockType_Shop_Enum.None: {
                    break
                }
            }

            if (this.timer) clearInterval(this.timer)
            if (data.endDt) {
                this.gp_time.active = true
                let endDt = data.endDt
                let updateFun = () => {
                    let serverTime = TimerManager.Ins.getServerTime()
                    if (endDt > serverTime) {
                        this.lb_time.string = TimerManager.Ins.getFormatBySecond1(endDt - serverTime)
                    } else {
                        this.lb_time.string = i18n("已结束")
                    }
                }
                updateFun()
                this.timer = setInterval(() => {
                    updateFun()
                }, 1000)
            } else {
                this.gp_time.active = false
            }

            if (this.data.effect) {
                if (this.gp_effect.children.length <= 0) {
                    // DragonBoneTools.playOnce({
                    //     effectName: "common_choukagaojiekuang",
                    //     parent: this.gp_effect,
                    //     loop: true
                    // })
                }
            } else {
                if (this.gp_effect.children.length > 0) {
                    this.gp_effect.removeAllChildren()
                }
            }

            // 限购提醒文本
            if (this.lb_limit) {
                if (this._data.limitTips && data.limit.get(0) != 0) {
                    this.lb_limit.string = `${this.data.limitTips}:${buyNum}/${maxNum}`;
                } else {
                    this.lb_limit.string = '';
                }
            }
        }
    }


    private _checkSkinHasGet() {
        if (this.baseItem.data.type == EEntityType_Common_Enum.EEntityTypeItem) {
            let loader = this.baseItem.loader as ItemDataLoader
            if (BagModule.Ins.checkSkinHasGet(loader)) {
                this.leftNum = 0
            }
        }
    }

    public set data(data: any) {
        this._data = data;
        this.dataChanged();
    }

    public get data() {
        return this._data;
    }

    get isSelect(): boolean {
        return this._data.isSelect;
    }

    set isSelect(value: boolean) {
        this._data.isSelect = value
        this.dataChanged();
    }

    onEnable() {
        this.btn_purchase.addListener(BtnEventType.OnTouchTap, this.purchase, this);
    }

    onDisable() {
        this.btn_purchase.removeListener(BtnEventType.OnTouchTap, this.purchase, this);
    }
}