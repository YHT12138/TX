import { ListView } from "../../../component/ui/list/ListView";
import { ITabBarItemData, TabBarComponent } from "../../../component/ui/tabbar/TabBarComponent";
import { PerformType } from "../../../core/constant/ClientEnum";
import { TimerManager } from "../../../core/manager/TimerManager";
import { UIMgr } from "../../../core/manager/UIMgr";
import { PopMgr } from "../../../core/popMessage/PopMgr";
import { UserCacheMgr } from "../../../core/userCache/UserCacheMgr";
import { ReportType } from "../../../core/utils/enum/ReportTypeEnum";
import { LanguageUtils } from "../../../core/utils/LanguageUtils";
import { SDKMgr } from "../../../core/utils/SDKMgr";
import { UIUtils } from "../../../core/utils/UIUtils";
import { List } from "../../../extension/basecore/List";
import { RefClass } from "../../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../../extension/components/GameBtn/BtnEventType";
import { GameButton } from "../../../extension/game/GameButton";
import { RoleSpine } from "../../../extension/game/RoleSpine";
import { ClassUtils } from "../../../extension/utils/ClassUtils";
import UIAnimationScale from "../../../extension/view/animations/UIAnimationScale";
import { UIEventType } from "../../../extension/view/types/UIEventType";
import { EActivityType_Activity_Enum } from "../../../proxy/proto/ActivityProto";
import { EEntityType_Common_Enum } from "../../../proxy/proto/CommonProto";
import { CommonModule } from "../../common/CommonModule";
import { CommonButtonComponent } from "../../common/component/CommonButtonComponent";
import { EntityDataLoader } from "../../common/entites/EntityDataLoader";
import { EntityDataParser } from "../../common/entites/EntityDataParser";
import { HeroDataLoader } from "../../common/entites/loader/HeroDataLoader";
import { CommonRewardView } from "../../common/entites/view/CommonRewardView";
import { CommonModuleEventType } from "../../common/types/CommonModuleEventType";
import { HeroDynamicModel } from "../../hero/HeroDynamicModel";
import { RechargeMgr } from "../../recharge/RechargeMgr";
import { RechargeModule } from "../../recharge/RechargeMoudle";
import { ActivityModule } from "../ActivityModule";
import { ActivityBasePanel } from "../base/ActivityBasePanel";
import { ActView345Comp, ActView345CompData } from "../component/ActView345Comp";
import { Act2DataType } from "../types/ActivityClientEnum";
import { ActivityModuleEventType } from "../types/ActivityModuleEventType";

@RefClass
export class ActView345 extends ActivityBasePanel {
    private _heroDynamicModel: HeroDynamicModel;
    private _tabbar_main: TabBarComponent;
    private _tabbar_item: GameButton;
    private _rewards_list: ListView;
    private _closeBtn: CommonButtonComponent;
    private _buyBtn: CommonButtonComponent;

    private _dayMapReward = {};
    /** tabbar的index */
    private _curTabBarIndex = undefined;
    private rewardsList: Array<ActView345CompData> = [];

    constructor() {
        super();
        this.skinName = "activity/prefabs/views/ActView345";
    }

    init(root: cc.Node) {
        super.init(root);
        this._heroDynamicModel = this.ResBase.getComponent("heroDynamicModel", HeroDynamicModel);
        this._tabbar_main = this.ResBase.getComponent("tabbar_main", TabBarComponent);
        this._tabbar_item = this.ResBase.getComponent("tabbar_item", GameButton);
        this._rewards_list = this.ResBase.getComponent("rewards_list", ListView);
        this._closeBtn = this.ResBase.getComponent("closeBtn", CommonButtonComponent);
        this._buyBtn = this.ResBase.getComponent("buyBtn", CommonButtonComponent);

        //审核服配置 屏蔽首充
		if (!SDKMgr.Ins.getPerformConfig(PerformType.isShenhe, false)) {
            this._rewards_list.setItemComponent(ActView345Comp);
        }
      
        this._heroDynamicModel.isSpecial = true
        this._heroDynamicModel.code = 41000101;
        this._tabbar_main.enabled = false;
    }

    addEvents(): void {
        super.addEvents();

        this._buyBtn.addListener(BtnEventType.OnTouchTap, this._onTouchBuyHandler, this);
        this._closeBtn.addListener(BtnEventType.OnTouchTap, this.close, this);

        ActivityModule.Ins.addListener(ActivityModuleEventType.ON_OPE_CB, this._onViewOpen, this);
        ActivityModule.Ins.addListener(ActivityModuleEventType.DATA_UPDATE, this.onDataUpdate, this);

        // UIMgr.Ins.addListener(UIEventType.Close, this._onViewStackChange, this)
        CommonModule.Ins.addListener(CommonModuleEventType.CloseCommonRewardView, this._onRewardViewClose, this);
    }

    removeEvents(): void {
        super.removeEvents();

        this._buyBtn.removeListener(BtnEventType.OnTouchTap, this._onTouchBuyHandler, this);
        this._closeBtn.removeListener(BtnEventType.OnTouchTap, this.close, this);

        ActivityModule.Ins.removeListener(ActivityModuleEventType.ON_OPE_CB, this._onViewOpen, this);
        ActivityModule.Ins.removeListener(ActivityModuleEventType.DATA_UPDATE, this.onDataUpdate, this);

        // UIMgr.Ins.removeListener(UIEventType.Close, this._onViewStackChange, this)
        CommonModule.Ins.removeListener(CommonModuleEventType.CloseCommonRewardView, this._onRewardViewClose, this);
        this._curTabBarIndex = -1;
    }

    private _onTouchBuyHandler(): void {
        let goodId = this.info.config[0];
        let goodInfo = RechargeModule.Ins.getGoodInfo(goodId);
        if (!goodInfo) {
            PopMgr.Ins.show(i18n("找不到商品信息"));
            return;
        }
        if (!this.data.lDt) {
            let ext = {
                activityType: this.code,
                code: 1,
                productName: this.info.productName,
                reward: this.info.config[1]
            }
            RechargeMgr.Ins.purchase(goodInfo, 2, "1", JSON.stringify(ext), ext);
        } else {
            PopMgr.Ins.show(i18n("已购买"));
        }
    }

    updateView(args?: any): void {
        super.updateView(args);

        let info = this.info;
        let data = this.data;

        if (!info || !data) {
            console.error("没有活动数据,code:", this.code);
            return;
        }

        this.rewardsList = this.getRewardsList();
        this._rewards_list.dataProvider = this.rewardsList;
        this.initTabBar();
        this.updateBuyBtn();
    }

    private getRewardsList() {
        let config = this.info.config[1];
        let dataList = [];
        let buyDt = this.data.lDt;
        let day: number = 0;
        /** 购买后第几天 */
        if (buyDt != 0) {
            day = Math.ceil((TimerManager.Ins.getServerTime() - buyDt) / 86400)
        }

        for (let i = 0; i < config.length; i++) {
            let curData = config[i];
            this._dayMapReward[curData[0]] = curData[1];
            let isReceive: boolean = false;
            let isCanReceive: boolean = false;
            switch (curData[0]) {
                case 1:
                    isCanReceive = day >= 1 && !!this.data.lDt
                    isReceive = !!this.data.oneisget;
                    break;
                case 2:
                    isCanReceive = day >= 2 && !!this.data.lDt
                    isReceive = !!this.data.twoisget;
                    break;
                case 3:
                    isCanReceive = day >= 3 && !!this.data.lDt
                    isReceive = !!this.data.threeisget;
                    break;
            }
            let data = {
                day: curData[0],
                rewards: this._dayMapReward[curData[0]],
                isReceive: isReceive,
                isCanReceive: isCanReceive,
                code: this.code,
            };
            dataList.push(data);
        }
        return dataList;
    }

    private initTabBar() {
        let dataList = [];
        this._curTabBarIndex = -1;
        let colorAttr = ['#ffffff', '#ffffff', '#ffffff'];

        for (let i = this.rewardsList.length - 1; i >= 0; i--) {
            let curData = this.rewardsList[i];
            let fontColor: string = undefined;
            if (curData.isCanReceive) {
                fontColor = curData.isReceive ? colorAttr[0] : colorAttr[1]
            } else {
                fontColor = colorAttr[2];
            }
            if (curData.isCanReceive && !curData.isReceive) {
                this._curTabBarIndex = i;
            }
            let data: ITabBarItemData = {
                icon: 'activity/ui/2/sc_img_xiaokuang',
                text: (curData.isCanReceive && !curData.isReceive) ? i18n("点击下方领取") : i18n`第${i18n(TimerManager.Ins.num2weekDay[curData.day])}天领取`,
                index: i,
                notAllowTap: true,
                isSelected: i == this._curTabBarIndex,
                fontFixedColor: fontColor,
                foreground: 'activity/ui/2/sc_img_xiaokuangxz'
            };
            dataList.push(data);
        }
        this._tabbar_main.currentIndex = this._curTabBarIndex;
        this._tabbar_main.setData(dataList.reverse());
        // this._tabbar_main.onItemSelectCallback = this.tabBarTapFunc.bind(this);
    }

    private updateBuyBtn() {
        let buyDt = this.data.lDt;

        let config = this.info.config;
        let goodInfo = RechargeModule.Ins.getGoodInfo(config[0]);

        if (buyDt) {
            UIUtils.setGrey(this._buyBtn.node, true);
            this._buyBtn.label.string = i18n`已购买`;
        } else {
            UIUtils.setGrey(this._buyBtn.node, false);
            if (goodInfo) {
                this._buyBtn.label.string = LanguageUtils.getInstance().getPriceTextByLan(goodInfo.price);
            } else {
                PopMgr.Ins.show(i18n("找不到商品信息"));
            }
        }
    }

    private _onViewOpen(source: any, args: any[]): void {
        super.commonOperationHandle(source, args);
    }


    private _checkCanClose(): boolean {
        let data = this.data;
        let allReceiveFlag: boolean = !!data.oneisget && !!data.twoisget && !!data.threeisget;
        if (allReceiveFlag && data.lDt) return true
        else return false
    }

    private _doFakeCloseAnim(): void {
        this.isClickMaskerToClose = false;
        this.root.getComponent(UIAnimationScale).doClose(() => {
            UIUtils.setNodeRenderAble(this.root, false);
        });
    }

    private _doFakeOpenAnim(): void {
        this.isClickMaskerToClose = true;
        UIUtils.setNodeRenderAble(this.root, true);
        this.root.getComponent(UIAnimationScale).doOpen(undefined);
    }

    private _onRewardViewClose(): void {
        // 首冲事件
        SDKMgr.Ins.nodeRecord(ReportType.FirstRecharge);
        if (this._checkCanClose()) {
            this.close();
            ActivityModule.Ins.openViewByCode(EActivityType_Activity_Enum.CareerGift);
        } else {
            // this._doFakeOpenAnim();
            this.updateView();
        }
    }

    protected onClose(): void {
        super.onClose();
        let data = this.data
        let cache = UserCacheMgr.Ins.getData<{ isOpenActView2: boolean }>("ActView345");
        if (data?.lDt && !cache) {
            UserCacheMgr.Ins.saveData("ActView345", { isOpenActView2: true });
            if (ActivityModule.Ins.isOpen(EActivityType_Activity_Enum.CareerGift)) {
                ActivityModule.Ins.openViewByCode(EActivityType_Activity_Enum.CareerGift);
            }
        }
    }

}