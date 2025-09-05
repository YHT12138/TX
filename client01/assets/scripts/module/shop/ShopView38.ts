import { ListView } from "../../component/ui/list/ListView";
import { ShopLO } from "../../config/ShopLO";
import { ShopWorkLO } from "../../config/ShopWorkLO";
import { ConfigMgr } from "../../core/manager/ConfigMgr";
import { UIMgr } from "../../core/manager/UIMgr";
import { PopMgr } from "../../core/popMessage/PopMgr";
import { RefClass } from "../../extension/basecore/RefDecorator";
import { UILayerType } from "../../extension/view/types/UILayerType";
import { ResourceBarComponent } from "../common/component/ResourceBarComponent";
import { CommonTipsDialog } from "../common/view/CommonTipsDialog";
import { ShopConfig } from "./ShopConfig";
import { ShopModule } from "./ShopModule";
import { ShopModuleEventType } from "./types/ShopModuleEventType";
import { CommonButtonComponent } from "../common/component/CommonButtonComponent";
import { GameButton } from "../../extension/game/GameButton";
import { BtnEventType } from "../../extension/components/GameBtn/BtnEventType";
import { BuyInfo_Shop_S2C, ShopType_Shop_Enum, ShopWorkType_Shop_Enum } from "../../proxy/proto/ShopProto";
import { PublicBuyCostLO } from "../../config/PublicBuyCostLO";
import { BasePanel } from "../../core/view/compoment/BasePanel";
import { GameSpine, MODEL_QUALITY } from "../../extension/game/GameSpine";
import { ScrollerListComponent } from "../../component/ui/list/ScrollerListComponent";
import { IShopUIItemData, ShopUIItem } from "./component/ShopUIItem";
import { HangUpModule } from "../hangup/HangUpModule";
import { RuneUnlockLO } from "../../config/RuneUnlockLO";
import { RefreshShopLO } from "../../config/RefreshShopLO";
import { ResPathUtils } from "../../core/utils/ResPathUtils";
/**
 * @usage 通用刷新商店模板
 *
 * Oct 11, 2018 11:44 AM
 * @author CHLINXXOO <haolin.chen1991@gmail.com>
 */
@RefClass
export class ShopView38 extends BasePanel {

    // public heroModel!: HeroDynamicModel;
    public gp_sub !: cc.Node;
    public list_items !: ListView;
    public resourceBar !: ResourceBarComponent;
    public _shopList: ScrollerListComponent<IShopUIItemData>;
    public gp_btn !: cc.Node;
    public btn_help !: CommonButtonComponent;
    public img_back !: GameButton;
    
    private collect: any[] = [];

    //自定义

    private onCloseCB: any
    private workType: number;
    private curShopType;
    private curWorkType;

    //proxy
    public shopProxy: ShopModule;

    public constructor() {
        super();
        this.skinName = "shop/prefabs/view/ShopView38";
        // this.isOpaque = true;
    }

    public onClose() {
        super.onClose();
    }

    public init(root: cc.Node) {
        super.init(root);

        this.shopProxy = ShopModule.Ins;
        this.gp_sub = this.ResBase.getNode("gp_sub") as cc.Node;
        this.list_items = this.ResBase.getComponent("list_items", ListView) as ListView;
        this._shopList = this.ResBase.getComponent("list_items", ScrollerListComponent) as ScrollerListComponent<IShopUIItemData>;
        this._shopList.setItemComponent(ShopUIItem);
        this.resourceBar = this.ResBase.getComponent("resourceBar", ResourceBarComponent) as ResourceBarComponent;
        this.gp_btn = this.ResBase.getNode("gp_btn") as cc.Node;
        this.btn_help = this.ResBase.getComponent("btn_help", CommonButtonComponent) as CommonButtonComponent;
        this.img_back = this.ResBase.getComponent("img_back", GameButton) as GameButton;
        // this.heroModel = this.ResBase.getComponent("heroModel", HeroDynamicModel) as HeroDynamicModel;

        let spine = this.ResBase.getComponent("heroModel", GameSpine);
        spine.qualityLevel = MODEL_QUALITY.HIGH;
        spine.source = ResPathUtils.getModelPath("HML_01/HML_01")
        spine.node.scale = 0.64
        spine.play("daiji", true);

        this._firstUpdate = true;
    }

    public initRunData(args?: any) {
        // console.log("刷新", args)
        let shopType = args.shopType;
        this._updateView()
    }


    private _updateView() {
        if (this.shopProxy.curShopInfo) {
            this.curShopType = this.shopProxy.curShopInfo.type;
            this.curWorkType = ShopWorkLO.get(this.curShopType).workType;
            this.updateList();
        } else {
            //无数据
        }

    }



    protected addEvents() {
        this.img_back.addListener(BtnEventType.OnTouchTap, this.onCloseBtn, this);
        ShopModule.Ins.addListener(ShopModuleEventType.SHOP_INFO_UPDATE, this._updateViewCB, this);
        // this.heroModel.model = "hero_105_01";
    }

    protected removeEvents() {
        this.img_back.removeListener(BtnEventType.OnTouchTap, this.onCloseBtn, this);
        // this.btn_next.node.off(cc.Node.EventType.TOUCH_END, this._onPageViewNext, this);
        // this.btn_close.node.off(cc.Node.EventType.TOUCH_END, this.close, this);
        // this.list_otherShop.node.off(ListEvent.ListItemTouched, this._onTabbarItemTap, this);
        ShopModule.Ins.removeListener(ShopModuleEventType.SHOP_INFO_UPDATE, this._updateViewCB, this)
    }


    private onDiscount() {
        UIMgr.Ins.open(CommonTipsDialog, UILayerType.View, {
            commonTips: i18n`兑换终生卡可享受鬼市商人额外8折优惠`,
            btnStyle: { cancel: CommonTipsDialog.BTN_STYLE.CANCEL, confirm: CommonTipsDialog.BTN_STYLE.GOTO },
            clickCB: (ret) => {
                if (ret.type == 1) {
                    this.hide()
                    // GameMVC.activityMed.showViewByCode(EActivityType_Activity_Enum.MonthCard)
                }
            }
        })
    }
    private buyCount() {
        let curBuyCount = this.shopProxy.curShopInfo.buyCount;

        let moduleId = (<any>ShopConfig.ShopInfo[this.shopProxy.curShopInfo.type]).moduleId
        let costInfo: PublicBuyCostLO = ConfigMgr.publicBuyCostConfig(moduleId, curBuyCount)
        if (!costInfo) {
            console.warn(`t_public_buy_cost里当前兑换次数${curBuyCount}的${moduleId}找不到配置`)
            PopMgr.Ins.show(i18n("暂时无法兑换"))
            return
        }
        // if (costInfo.costs.checkEnough(false)) {
        let costs = []
        costInfo.costs.entites.forEach(e => {
            costs.push([e.type, e.code, e.num])
        })
        UIMgr.Ins.open(CommonTipsDialog, UILayerType.View, {
            costTips: i18n("，刷新一次商店吗"),
            source: "heishishop",
            cost: costs,
            // vipLeftCount: canBuyCount,
            clickCB: (ret) => {
                if (ret.type === 1) {
                    if (costInfo.costs.checkEnough(false)) {
                        this.shopProxy.buyRefreshCount(this.curShopType, () => {
                            PopMgr.Ins.show(i18n("刷新成功"))
                            // if (this.curShopType == ShopType_Shop_Enum.ShopTypeRefresh && this.isOpenAutoBuyFlag)
                            //     ShopModule.Ins.BuyGoodsBatch(this.curShopType, this.autoBuyList);
                        });
                    } else {
                        PopMgr.Ins.show(i18n("刷新所需货币不足"))
                    }
                }
            }
        })

    }

    private _firstUpdate: boolean = false;
    public updateList() {
        let buyRecords = this.shopProxy.curShopInfo.buyRecords;

        let resourceBarData = [];

        // let hasCard = GameMVC.activityPy.hasWholeLifeCard()
        this.collect = []
        for (let item of buyRecords) {

            if (this.curWorkType == ShopWorkType_Shop_Enum.FreeAndBuyRefresh
                || this.curWorkType == ShopWorkType_Shop_Enum.NoneGridRefresh) {
                let sectionId = HangUpModule.Ins.challengeInfo?.sectionId || 0;
                let refreshConfig = RefreshShopLO.get(item.id);
                if (refreshConfig && refreshConfig.showUnlock && sectionId <= refreshConfig.showUnlock) {
                    continue;
                }
            }
            let c = ShopLO.get(item.id)
            this.collect.push({
                "alterOptiId": item.id,
                "data": c,
                "shopType": this.curShopType,
                "vo": item,
                "grid": item.grid,
                "isPopup": c.isPopup,
                "buyNum": item.num,
                "hasWholeLifeCard": false,
                "effect": c.isSpecial,
                "add10": true
            })

            let cost = c.costs.entites[0];
            let found = false;
            for (let j = 0; j < resourceBarData.length; j++) {
                const element = resourceBarData[j];
                if (element[0] == cost.type && element[1] == cost.code) {
                    found = true;
                    break;
                }
            }
            if (!found) {
                resourceBarData.push([cost.type, cost.code, 0])
            }

        }


        this.collect.sort((a, b) => {
            return a["grid"] - b["grid"]
        })


        if (this._firstUpdate) {
            // this._shopList.replaceAll(this.collect);
            this._shopList.dataProvider = this.collect
            setTimeout(() => {
                this.gp_sub.getComponent(cc.ScrollView).scrollToTop();
            }, 100)
            this._firstUpdate = false;
        } else {
            // this.list_items.reSetDataProvider = this.collect;
            this._shopList.replaceAll(this.collect);
        }

        this.resourceBar.setData({
            data: resourceBarData
        })

    }

    private _updateViewCB(target: ShopModule, args: any[]) {
        this._updateView();
    }



    checkRuneIsOpen() {
        let a = HangUpModule.Ins.challengeInfo.sectionId
        return a > RuneUnlockLO.get(1).condition
    }


    public perClose() {
        this.onCloseCB && this.onCloseCB()
    }

    public onCloseBtn() {
        this.close();
    }
}