import { ScrollerListComponent } from "../../../../component/ui/list/ScrollerListComponent";
import { ShopLO } from "../../../../config/ShopLO";
import { ShopWorkLO } from "../../../../config/ShopWorkLO";
import { BasePanel } from "../../../../core/view/compoment/BasePanel";
import { RefClass } from "../../../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../../../extension/components/GameBtn/BtnEventType";
import { GameButton } from "../../../../extension/game/GameButton";
import { ResourceBarComponent } from "../../../common/component/ResourceBarComponent";
import { IShopUIItemData, ShopUIItem } from "../../../shop/component/ShopUIItem";
import { ShopModule } from "../../../shop/ShopModule";
import { ShopModuleEventType } from "../../../shop/types/ShopModuleEventType";


@RefClass
export class MidAutumnStoreView extends BasePanel {
    public gp_sub !: cc.Node;

    public resourceBar !: ResourceBarComponent;
    public _shopList: ScrollerListComponent<IShopUIItemData>;


    public lb_time !: cc.Label;

    public img_back !: GameButton;


    private collect: any[] = [];


    //自定义
    public refreshShopRefreshDt: number
    public refreshLimit: number
    public time_dt: number;
    public scheCountLeft: any;

    private onCloseCB: any
    private workType: number;
    private curShopType;
    private _curIndex: number = -1;

    //proxy
    public shopProxy: ShopModule;

    private _firstUpdate: boolean = false;


    public constructor() {
        super();
        this.skinName = 'activity/prefabs/views/MidAutumnStoreView'
    }



    public init(root: cc.Node) {
        super.init(root);
        this.shopProxy = ShopModule.Ins;
        this.gp_sub = this.ResBase.getNode("gp_sub") as cc.Node;

        this._shopList = this.ResBase.getComponent("list_items", ScrollerListComponent) as ScrollerListComponent<IShopUIItemData>;
        this._shopList.setItemComponent(ShopUIItem);
        this.resourceBar = this.ResBase.getComponent("resourceBar", ResourceBarComponent) as ResourceBarComponent;

        this.lb_time = this.ResBase.getComponent("lb_time", cc.Label) as cc.Label;

        this.img_back = this.ResBase.getComponent("img_back", GameButton) as GameButton;



        // let spine = this.ResBase.getComponent("heroModel", GameSpine);
        // spine.source = "shop/spine/shangdian_01/shangdian_01"
        // spine.play("daiji", true);

        this._firstUpdate = true;
    }



    public initRunData(args?: any) {

        this._updateView()
    }


    private _updateView() {
        if (this.shopProxy.curShopInfo) {
            this.curShopType = this.shopProxy.curShopInfo.type;

            let config = ShopWorkLO.get(this.curShopType)
            this.refreshShopRefreshDt = Number(config.reFreeRefreshTimesCD);
            this.refreshLimit = Number(config.maxFreeRefreshTimes);


            this.updateList();
        } else {
            //无数据
        }

    }

    protected addEvents() {
        this.img_back.addListener(BtnEventType.OnTouchTap, this.onCloseBtn, this);
        ShopModule.Ins.addListener(ShopModuleEventType.SHOP_INFO_UPDATE, this._updateViewCB, this)


    }

    protected removeEvents() {
        this.img_back.removeListener(BtnEventType.OnTouchTap, this.onCloseBtn, this);
        ShopModule.Ins.removeListener(ShopModuleEventType.SHOP_INFO_UPDATE, this._updateViewCB, this)
    }



    private _updateViewCB(target: ShopModule, args: any[]) {
        this._updateView();
    }

    public updateList() {
        let buyRecords = this.shopProxy.curShopInfo.buyRecords;

        let resourceBarData = [];




        // let hasCard = GameMVC.activityPy.hasWholeLifeCard()
        this.collect = []
        for (let item of buyRecords) {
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
                "effect": c.isSpecial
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


    protected onOpenAnimationCompleted() {
    }

    public perClose() {
        this.onCloseCB && this.onCloseCB()
    }

    public onCloseBtn() {
        this.close();
    }
}