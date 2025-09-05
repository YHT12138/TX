import { ListView } from "../../component/ui/list/ListView";
import { ShopLO } from "../../config/ShopLO";
import { ShopWorkLO } from "../../config/ShopWorkLO";
import { ConfigMgr } from "../../core/manager/ConfigMgr";
import { TimerManager } from "../../core/manager/TimerManager";
import { UIMgr } from "../../core/manager/UIMgr";
import { PopMgr } from "../../core/popMessage/PopMgr";
import { RefClass } from "../../extension/basecore/RefDecorator";
import { UILayerType } from "../../extension/view/types/UILayerType";
import { ColorCostBtnComponent } from "../common/component/ColorCostBtnComponent";
import { ResourceBarComponent } from "../common/component/ResourceBarComponent";
import { CommonTipsDialog } from "../common/view/CommonTipsDialog";
import { ShopConfig } from "./ShopConfig";
import { ShopModule } from "./ShopModule";
import { ShopModuleEventType } from "./types/ShopModuleEventType";
import { CommonButtonComponent } from "../common/component/CommonButtonComponent";
import { GameButton } from "../../extension/game/GameButton";
import { BtnEventType } from "../../extension/components/GameBtn/BtnEventType";
import { BuyInfo_Shop_S2C, RefreshGoodsByAD_Shop_C2S, ShopType_Shop_Enum, ShopWorkType_Shop_Enum } from "../../proxy/proto/ShopProto";
import { MODULE_Common_Enum } from "../../proxy/proto/CommonProto";
import { PublicBuyCostLO } from "../../config/PublicBuyCostLO";
import { BasePanel } from "../../core/view/compoment/BasePanel";
import { GameSpine } from "../../extension/game/GameSpine";
import { ScrollerListComponent } from "../../component/ui/list/ScrollerListComponent";
import { IShopUIItemData, ShopUIItem } from "./component/ShopUIItem";
import { HangUpModule } from "../hangup/HangUpModule";
import { RuneUnlockLO } from "../../config/RuneUnlockLO";
import { ITabBarItemData, TabBarComponent } from "../../component/ui/tabbar/TabBarComponent";
import { ShopMgr } from "./ShopMgr";
import { NoticeMgr } from "../notice/NoticeMgr";
import { NoticeType } from "../notice/NoticeType";
import { RefreshShopLO } from "../../config/RefreshShopLO";
import { VipLO } from "../../config/VipLO";
import { PlayerModule } from "../player/PlayerModule";
import { UIUtils } from "../../core/utils/UIUtils";
import { UserCacheMgr } from "../../core/userCache/UserCacheMgr";
import { List } from "../../extension/basecore/List";
import { ShopAutoBuyPanel } from "./ShopAutoBuyPanel";
import { UIEventType } from "../../extension/view/types/UIEventType";
import { ClassUtils } from "../../extension/utils/ClassUtils";
import { EntityDataLoader } from "../common/entites/EntityDataLoader";
import { ShopAutoBuyData } from "./component/ShopAutoBuyItem";
import { GameMgr } from "../../core/manager/GameMgr";
import { IEntityDataLoader } from "../common/entites/loader/IEntityDataLoader";
import { IEntityData } from "../common/entites/base/IEntityData";
import { TimeMgr } from "../../extension/time/TimeMgr";
import { ACTIVITY_ENTRANCE, ADV_FUNTION_NAME, PerformType } from "../../core/constant/ClientEnum";
import { SDKMgr } from "../../core/utils/SDKMgr";
import { ShopProxy } from "../../proxy/proxy/ShopProxy";
import { SDKMgrEvents } from "../../core/utils/SDKMgrEvents";
import { ConstLO } from "../../config/ConstLO";
import { MsgUtils } from "../../core/utils/MsgUtils";
import { ActivityModule } from "../activity/ActivityModule";
import { ActEntranceView } from "../activity/ActEntranceView";
import { EActivityType_Activity_Enum } from "../../proxy/proto/ActivityProto";
import { JumpMgr } from "../../core/manager/JumpMgr";
/**
 * @usage 通用刷新商店模板
 *
 * Oct 11, 2018 11:44 AM
 * @author CHLINXXOO <haolin.chen1991@gmail.com>
 */
@RefClass
export class ShopRefreshView extends BasePanel {

    // public heroModel!: HeroDynamicModel;
    public gp_sub !: cc.Node;
    public list_items !: ListView;
    public resourceBar !: ResourceBarComponent;
    public _shopList: ScrollerListComponent<IShopUIItemData>;
    public gp_btn !: cc.Node;
    public lb_refresh_left !: cc.Label;
    public lb_time !: cc.Label;
    public btn_help !: CommonButtonComponent;
    public img_back !: GameButton;
    private btn_refresh: ColorCostBtnComponent;
    private _tabbar: TabBarComponent;
    private _gp_autoBuy: cc.Node;
    private _check_autoBuy: cc.Toggle;
    private _btn_autoBuy: CommonButtonComponent;
    private collect: any[] = [];

    //自定义
    public refreshShopRefreshDt: number
    public refreshLimit: number

    public maxADRefreshTimes: number;
    public ADRefreshShopCD: number;

    public time_dt: number;
    public scheCountLeft: any;

    private onCloseCB: any
    private curShopType;
    private curWorkType;
    private _curIndex: number = -1;
    private isOpenAutoBuyFlag: boolean = false;
    private autoBuyFlag: boolean = false;

    //proxy
    public shopProxy: ShopModule;

    private timerId: number = -1;
    private autoBuyList: List<BuyInfo_Shop_S2C>;
    public constructor() {
        super();
        this.skinName = "shop/prefabs/view/ShopRefreshViewSkin";
        this.curDay = -1;
        // this.isOpaque = true;
    }

    public onClose() {
        if (this.timerId > 0) {
            TimeMgr.Ins.remove(this.timerId);
        }
        super.onClose();
    }

    public init(root: cc.Node) {
        super.init(root);

        this.shopProxy = ShopModule.Ins;
        this.gp_sub = this.ResBase.getNode("gp_sub") as cc.Node;
        this.list_items = this.ResBase.getComponent("list_items", ListView) as ListView;
        this._shopList = this.ResBase.getComponent("list_items", ScrollerListComponent) as ScrollerListComponent<IShopUIItemData>;
        this._shopList.setItemComponent(ShopUIItem);
        this._tabbar = this.ResBase.getComponent("tabbar", TabBarComponent);
        this.resourceBar = this.ResBase.getComponent("resourceBar", ResourceBarComponent) as ResourceBarComponent;
        this.gp_btn = this.ResBase.getNode("gp_btn") as cc.Node;
        this.lb_refresh_left = this.ResBase.getComponent("lb_refresh_left", cc.Label) as cc.Label;
        this.lb_time = this.ResBase.getComponent("lb_time", cc.Label) as cc.Label;
        this.btn_help = this.ResBase.getComponent("btn_help", CommonButtonComponent) as CommonButtonComponent;
        this.img_back = this.ResBase.getComponent("img_back", GameButton) as GameButton;
        // this.heroModel = this.ResBase.getComponent("heroModel", HeroDynamicModel) as HeroDynamicModel;
        this.btn_refresh = this.ResBase.getComponent("btn_refresh", ColorCostBtnComponent) as ColorCostBtnComponent;

        this._gp_autoBuy = this.ResBase.getNode("gp_autoBuy");
        this._check_autoBuy = this.ResBase.getComponent("check_autoBuy", cc.Toggle);
        this._btn_autoBuy = this.ResBase.getComponent("btn_autoBuy", CommonButtonComponent);

        // 2024年7月16日 屏蔽动画
        // let spine = this.ResBase.getComponent("heroModel", GameSpine);
        // spine.source = "shop/spine/shangdian_01/shangdian_01"
        // spine.play("daiji", true);
        
        this.initTabbar();
        this._firstUpdate = true;
    }

    protected shopConfig = [
        { shopType: ShopType_Shop_Enum.ShopTypeRefresh, name: i18n("黑市商店"), icon: "hd_icon_hssd", icon_se: "hd_icon_hssd_se"},
        { shopType: ShopType_Shop_Enum.ShopTypeMystery, name: i18n("神秘商店"), icon: "hd_icon_smsd", icon_se: "hd_icon_smsd_se" },
        // 2024年6月24日 屏蔽皮肤商店
        // { shopType: ShopType_Shop_Enum.ShopTypeDerma, name: i18n("皮肤商店"), icon: "hd_icon_pfsd" },
        { shopType: ShopType_Shop_Enum.ShopTypeHonour, name: i18n("荣耀商店"), icon: "hd_icon_rysd", icon_se: "hd_icon_rysd_se" },
        // { shopType: ShopType_Shop_Enum.ShopTypeEliminationArena, name: i18n("鬼杀商店"), icon: "wsdh_icon_wzbk" },
    ]

    protected initTabbar() {
        let data: ITabBarItemData[] = [];

        for (let i = 0; i < this.shopConfig.length; i++) {
            let config = this.shopConfig[i];
            data.push({ index: i, text: config.name, icon: `shop/ui/${config.icon}`, backgroundSelected: `shop/ui/${config.icon_se}`});//, background: "shop/ui/huodong_img_yqdi1" 
        }

        this._tabbar.setData(data);
    }

    private _updateTab(index: number, data?: ITabBarItemData) {
        if (this._curIndex != index && index < this.shopConfig.length) {
            this._curIndex = index;
            let shopType = this.shopConfig[index].shopType
            ShopMgr.Ins.openByType({ shopType: shopType });
        }
    }


    public initRunData(args?: any) {
        // console.log("刷新", args)
        let shopType = args.shopType;
        let targetIndex = 0;
        for (let i = 0; i < this.shopConfig.length; i++) {
            const c = this.shopConfig[i];
            if (shopType == c.shopType) {
                targetIndex = i;
                break;
            }
        }
        this._curIndex = targetIndex;
        this._tabbar.setIndex(targetIndex, false);

        this._updateView()
    }


    protected _updateView() {
        if (this.shopProxy.curShopInfo) {
            this.curShopType = this.shopProxy.curShopInfo.type;
            this.curWorkType = ShopWorkLO.get(this.curShopType).workType;
            this.autoBuyFlag = this.shopProxy.curShopInfo.autoBuyInfo.autoSwitch;

            if (this.curShopType == ShopType_Shop_Enum.ShopTypeRefresh) {
                let t = ShopModule.Ins.getShopCache(this.curShopType);
                let sec = new Date().getTime() / 1000;
                let str = TimerManager.Ins.getFormatBySecond4(sec);
                if (t == undefined || t != str) {
                    ShopModule.Ins.setShopCache(this.curShopType, str);
                    NoticeMgr.Ins.updateNotice(NoticeType.SHOP_ShopTypeRefresh);
                }
            }

            this.initButton();
            let config = ShopWorkLO.get(this.curShopType)
            this.refreshShopRefreshDt = Number(config.reFreeRefreshTimesCD);
            this.refreshLimit = Number(config.maxFreeRefreshTimes);
            this.ADRefreshShopCD = Number(ConstLO.get("ADRefreshShopCD").constValue)
            this.maxADRefreshTimes = Number(config.maxADRefreshTimes);

            this.refreshBtnUpdate()
            this.updateSche()

            if (this.curShopType == ShopType_Shop_Enum.ShopTypeHeroSpirit || this.curShopType == ShopType_Shop_Enum.ShopTypeNationalDay
            ) {//|| this.curShopType == ShopType_Shop_Enum.ShopTypeThanksGiving

            }
            this.updateList();
            this.initAutoBuy();
            if (this.curShopType == ShopType_Shop_Enum.ShopTypeRefresh) {
                this.timerId = TimeMgr.Ins.callFew(() => {
                    this.timerId = -1;
                    this.checkPassDay();
                })
            }
        } else {
            //无数据
        }

    }



    protected addEvents() {
        this.img_back.addListener(BtnEventType.OnTouchTap, this.onCloseBtn, this);
        this.btn_refresh.addListener(BtnEventType.OnTouchTap, this.onBtnRresh, this);
        this._btn_autoBuy.addListener(BtnEventType.OnTouchTap, this.onOpenAutoBuy, this);
        this._check_autoBuy.node.on("toggle", this.toggleCallBack, this);
        // this.list_otherShop.node.on(ListEvent.ListItemTouched, this._onTabbarItemTap, this);
        this._tabbar.onItemSelectCallback = this._updateTab.bind(this);
        ShopModule.Ins.addListener(ShopModuleEventType.SHOP_INFO_UPDATE, this._updateViewCB, this);
        // this.heroModel.model = "hero_105_01";
        SDKMgr.Ins.addListener(SDKMgrEvents.AdWatchDone, this._advPlayFinish, this)
    }

    protected removeEvents() {
        this.img_back.removeListener(BtnEventType.OnTouchTap, this.onCloseBtn, this);
        this._tabbar.onItemSelectCallback = undefined;
        this.btn_refresh.removeListener(BtnEventType.OnTouchTap, this.onBtnRresh, this);
        this._btn_autoBuy.removeListener(BtnEventType.OnTouchTap, this.onOpenAutoBuy, this);
        this._check_autoBuy.node.off("toggle", this.toggleCallBack, this);
        // this.btn_next.node.off(cc.Node.EventType.TOUCH_END, this._onPageViewNext, this);
        // this.btn_close.node.off(cc.Node.EventType.TOUCH_END, this.close, this);
        // this.list_otherShop.node.off(ListEvent.ListItemTouched, this._onTabbarItemTap, this);

        if (this.scheCountLeft) {
            clearInterval(this.scheCountLeft)
            this.scheCountLeft = undefined
        }

        ShopModule.Ins.removeListener(ShopModuleEventType.SHOP_INFO_UPDATE, this._updateViewCB, this)
        SDKMgr.Ins.removeListener(SDKMgrEvents.AdWatchDone, this._advPlayFinish, this)
    }

    private onBtnRresh() {
        if (this.shopProxy.curShopInfo.count > 0) {

            UIMgr.Ins.open(CommonTipsDialog, UILayerType.View, {
                commonTips: i18n`本次可免费刷新商品，是否进行刷新？`,
                btnStyle: { cancel: CommonTipsDialog.BTN_STYLE.CANCEL, confirm: CommonTipsDialog.BTN_STYLE.CONFIRM },
                clickCB: (ret) => {
                    if (ret.type == 1) {
                        this.shopProxy.refeshShop(this.curShopType, () => {
                            PopMgr.Ins.show(i18n("刷新成功"))
                            // if (this.curShopType == ShopType_Shop_Enum.ShopTypeRefresh && this.isOpenAutoBuyFlag)
                            // ShopModule.Ins.BuyGoodsBatch(this.curShopType, this.autoBuyList);
                        });
                    }
                },
                clickLabAd: (ret) => {
                    // UIMgr.Ins.open(ActEntranceView, UILayerType.View, { entrance: ACTIVITY_ENTRANCE.COMMON7 });
                    ActivityModule.Ins.openViewByCode(EActivityType_Activity_Enum.WholeLifeCard);
                }
            })
        } else {
            this.buyCount();
        }
    }

    private onOpenAutoBuy() {
        if (this.isOpenAutoBuyFlag) {
            let refreshShopConfig = RefreshShopLO.store;
            let arr = []
            for (let index in refreshShopConfig) {
                let item = refreshShopConfig[index];
                if (item.shopType == this.curShopType) {
                    let c = ShopLO.get(item.id);
                    arr.push({
                        "alterOptiId": item.id,
                        "data": c,
                        "shopType": this.curShopType,
                        "grid": item.grid,
                        "hasWholeLifeCard": false,
                    })
                }
            }
            UIMgr.Ins.open(ShopAutoBuyPanel, UILayerType.View, { info: arr });
        } else {
            let nextVip: number = 0;
            for (let i = PlayerModule.Ins.playerVip.vipLevel + 1; i < VipLO.store.length - 1; i++) {
                if (VipLO.get(i).shopAutoBuy > 0) {
                    nextVip = i;
                    break;
                }
            }
            PopMgr.Ins.show(i18n`VIP等级${nextVip}可解锁`);
        }
    }

    private toggleCallBack() {
        ShopModule.Ins.setAutoBuySwitch(this.curShopType, this._check_autoBuy.isChecked);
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

    public initButton() {

        let Image_fresh = this.ResBase.getNode("Image_fresh")
        if (this.curShopType == ShopType_Shop_Enum.ShopTypeRefresh) {
            Image_fresh.active = true
            this.btn_help.node.active = false
        } else {
            Image_fresh.active = false;
        }
    }

    public updateSche() {
        let stop = false
        if (this.shopProxy.curShopInfo.count <= 0) {
            let left = TimerManager.Ins.getLeftTime([24, 0, 0]);
            if (left > 0) {
                this.lb_time.string = TimerManager.Ins.getFormatBySecond1(left)
                if (!this.scheCountLeft) {
                    this.lb_time.node.active = true
                    this.scheCountLeft = setInterval(() => {
                        let left = TimerManager.Ins.getLeftTime([24, 0, 0]);
                        if (left > 0) {
                            this.lb_time.string = TimerManager.Ins.getFormatBySecond1(left)
                        } else {
                            this.lb_time.node.active = false
                            clearInterval(this.scheCountLeft)
                            this.scheCountLeft = undefined
                        }
                    }, 1000)
                }
            } else {
                stop = true
            }
        } else
            stop = true

        if (stop) {
            this.lb_refresh_left.node.y = 0;
            this.lb_time.node.active = false
            if (this.scheCountLeft) {
                clearInterval(this.scheCountLeft)
            }

            this.scheCountLeft = undefined
        } else {
            this.lb_refresh_left.node.y = 14;
        }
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


        let adConfig = undefined;
        if (SDKMgr.Ins.getPerformConfig(PerformType.AdvFunction, 0) == 1) {
            if (this.shopProxy.curShopInfo.adRefreshTimes < this.maxADRefreshTimes) {
                //看广告
                adConfig = {
                    endTime: this.shopProxy.curShopInfo.adRefreshDt + this.ADRefreshShopCD,
                    tip: "免费刷新",
                    btn_lb: `次数${this.maxADRefreshTimes - this.shopProxy.curShopInfo.adRefreshTimes}/${this.maxADRefreshTimes}`
                }
            }
        }

        if(PlayerModule.Ins.playerVip.vipLevel < VipLO.store.length - 2){
            let vipData = VipLO.get(PlayerModule.Ins.playerVip.vipLevel)
            if(curBuyCount + 1 > vipData.refreshShopTimes){
                UIMgr.Ins.open(CommonTipsDialog, UILayerType.View, {
                    commonTips: i18n`当前刷新次数已用完，提升VIP等级可增加次数！`,
                    btnStyle: { cancel: CommonTipsDialog.BTN_STYLE.CANCEL, confirm: CommonTipsDialog.BTN_STYLE.GOTO },
                    clickCB: (ret) => {
                        if(ret.type == 1){
                            // 前往VIP
                            ActivityModule.Ins.openViewByCode(EActivityType_Activity_Enum.VipPrivilege);
                        }
                    }
                })
                return
            }
        }

        UIMgr.Ins.open(CommonTipsDialog, UILayerType.View, {
            costTips: i18n("，刷新一次商店吗"),
            source: "heishishop",
            cost: costs,
            noCancelBtn: adConfig != undefined,
            adConfig: adConfig,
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
                        PopMgr.Ins.show(i18n("刷新所需勾玉不足"))
                    }
                } else if (ret.type == 3) {

                    if (adConfig) {
                        let leftTime = this.shopProxy.curShopInfo.adRefreshDt + this.ADRefreshShopCD - TimerManager.Ins.getServerTime();
                        if (leftTime > 0) {
                            MsgUtils.Ins.addMidMsg('正在冷却中，请稍后')
                            return;
                        }

                        if (this.shopProxy.curShopInfo.adRefreshTimes >= this.maxADRefreshTimes) {
                            MsgUtils.Ins.addMidMsg('今日次数已用完')
                            return;
                        }
                    }

                    if (ActivityModule.Ins.haveMonthCard) {
                        this._advPlayFinish(null, [{ ad_position: ADV_FUNTION_NAME.ShopRefreshCount }]);
                        return;
                    }
                    SDKMgr.Ins.sdk.playAds({ ad_position: ADV_FUNTION_NAME.ShopRefreshCount });
                }
            },
            clickLabAd: (ret) => {
                // UIMgr.Ins.open(ActEntranceView, UILayerType.View, { entrance: ACTIVITY_ENTRANCE.COMMON7 });
                ActivityModule.Ins.openViewByCode(EActivityType_Activity_Enum.WholeLifeCard);
            }
        })

    }


    private _advPlayFinish(target: any, args: any[]) {

        let params = args[0];
        let key = params["ad_position"];
        if (key == ADV_FUNTION_NAME.ShopRefreshCount) {
            let c2s = new RefreshGoodsByAD_Shop_C2S();
            c2s.type = this.curShopType;
            ShopProxy.Ins.RefreshGoodsByADRequest(c2s, [c2s]);
        }
    }


    private _firstUpdate: boolean = false;
    public updateList() {
        let buyRecords = this.shopProxy.curShopInfo.buyRecords;

        let resourceBarData = [];

        let limitTips: string = '';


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
            if (this.curShopType == ShopType_Shop_Enum.ShopTypeHonour) {
                if (c && c.limit && c.limit.length > 0) {
                    let one = c.limit.get(0)
                    let a = {
                        0: "无限购",
                        1: "每天限购",
                        2: "每周限购",
                        3: "每月限购",
                        4: "每年限购",
                        5: "生涯限购",
                        6: "排位赛赛季限购",
                    }
                    limitTips = i18n(a[one])
                }
            }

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
                "limitTips": limitTips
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

    private initAutoBuy() {
        if (this.curShopType == ShopType_Shop_Enum.ShopTypeRefresh) {
            this._gp_autoBuy.active = true;
            this.isOpenAutoBuyFlag = !!VipLO.get(PlayerModule.Ins.playerVip.vipLevel)?.shopAutoBuy;
            this._check_autoBuy.node.active = this.isOpenAutoBuyFlag;
            //默认不勾选
            this._check_autoBuy.isChecked = false
            if (this.isOpenAutoBuyFlag) {
                UIUtils.setGrey(this._btn_autoBuy.node, false);
            } else {
                UIUtils.setGrey(this._btn_autoBuy.node, true);
            }
            this._check_autoBuy.isChecked = this.autoBuyFlag;
        } else {
            this._gp_autoBuy.active = false;
        }

    }

    private _updateViewCB(target: ShopModule, args: any[]) {
        this._updateView();
    }



    checkRuneIsOpen() {
        let a = HangUpModule.Ins.challengeInfo.sectionId
        return a > RuneUnlockLO.get(1).condition
    }


    private refreshBtnUpdate() {
        let shopinfo = this.shopProxy.curShopInfo;

        if (shopinfo.count <= 0) {
            let curBuyCount = shopinfo.buyCount;
            let moduleId = (<any>ShopConfig.ShopInfo[this.shopProxy.curShopInfo.type]).moduleId || MODULE_Common_Enum.ShopMystical
            let costInfo = ConfigMgr.publicBuyCostConfig(moduleId, curBuyCount)
            this.btn_refresh.string = i18n("刷新")
            this.lb_refresh_left.string = i18n("刷新时间");
            this.btn_refresh.cost = costInfo.costs[0];
        } else {
            this.btn_refresh.string = i18n("免费刷新")
            this.lb_refresh_left.string = i18n("免费刷新");
            this.btn_refresh.cost = undefined;
        }

        // this.lb_refresh_left.string = `今日剩余刷新次数:${this.refreshLimit - shopinfo.buyCount}次`
    }

    protected onOpenAnimationCompleted() {
    }

    public perClose() {
        this.onCloseCB && this.onCloseCB()
    }

    public onCloseBtn() {
        this.close();
    }

    private curDay: number;
    private checkPassDay() {
        if (this.autoBuyFlag && this.curShopType == ShopType_Shop_Enum.ShopTypeRefresh && this.isOpenAutoBuyFlag) {
            this.autoBuyList = new List<BuyInfo_Shop_S2C>();
            let arr = this.shopProxy.curShopInfo.autoBuyInfo.autoBuyIds;
            let costArr = [];
            for (let i = 0; i < this.collect.length; i++) {
                let temp = this.collect[i];
                let costItem: IEntityDataLoader = temp.data.costs.entites;
                costArr.push({
                    type: costItem[0].type,
                    code: costItem[0].code,
                    num: costItem[0].num
                })
            }
            /** 消耗道具去重 */
            let obj = {};
            costArr = costArr.reduce(function (item, next) {
                obj[next.code] ? '' : obj[next.code] = true && item.push(next);
                return item;
            }, []);

            let costHash = {}
            for (let j = 0; j < costArr.length; j++) {
                let costTemp = costArr[j]
                let costEntityDataLoader = EntityDataLoader.Ins.getDataLoader(costTemp);
                costHash[costTemp.code] = costTemp;
                costHash[costTemp.code].num = costEntityDataLoader.hasNum;
            }

            for (let k = 0; k < this.collect.length; k++) {
                let goodsData = this.collect[k];
                let costItem: IEntityDataLoader = goodsData.data.costs.entites;
                let costConfig = [[costItem[0].type, costItem[0].code, costItem[0].num]];
                let buyNum = goodsData.buyNum != undefined ? goodsData.buyNum : ShopModule.Ins.getPurchasedNum(goodsData.data.id, goodsData.grid);

                // 剩余可兑换数量
                let maxNum = this.shopProxy.getMaxNum(goodsData.data.id)
                let leftNum = maxNum - buyNum;
                if (arr.indexOf(goodsData.alterOptiId) != -1 && costHash[costItem[0].code] && costHash[costItem[0].code].num >= costItem[0].num && leftNum > 0) {
                    costHash[costItem[0].code].num -= costItem[0].num;
                    let data: BuyInfo_Shop_S2C = {
                        id: goodsData.alterOptiId,
                        num: 1,
                        grid: goodsData.grid
                    }
                    this.autoBuyList.push(data);
                }
            }
            if (this.shopProxy.curShopInfo.autoBuyInfo.autoBuyDt == 0)
                ShopModule.Ins.BuyGoodsBatch(this.curShopType, this.autoBuyList);
        }
    }
}