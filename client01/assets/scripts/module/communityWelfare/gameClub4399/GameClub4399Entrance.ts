


import { ITabBarItemData, TabBarComponent } from "../../../component/ui/tabbar/TabBarComponent";
import { PerformType } from "../../../core/constant/ClientEnum";
import { UIMgr } from "../../../core/manager/UIMgr";
import { SDKMgr } from "../../../core/utils/SDKMgr";
import { BasePanel } from "../../../core/view/compoment/BasePanel"
import { ViewStackComponent } from "../../../core/view/compoment/ViewStackComponent";
import { RefClass } from "../../../extension/basecore/RefDecorator"
import { BtnEventType } from "../../../extension/components/GameBtn/BtnEventType";
import { UIEventType } from "../../../extension/view/types/UIEventType";
import { UILayerType } from "../../../extension/view/types/UILayerType";
import { CommonButtonComponent } from "../../common/component/CommonButtonComponent";
import { PowerSaveDescView } from "../../login/PowerSaveDescView";
import { NoticeType } from "../../notice/NoticeType";
import { CommunityWelfareGameClub } from "../view/CommunityWelfareGameClub";
import { CommunityWelfareGameSign } from "../view/CommunityWelfareGameSign";
import { CommunityWelfareGameTask } from "../view/CommunityWelfareGameTask";
import { GameClub4399GuideView } from "./GameClub4399GuideView";
import { GameClub4399MainView } from "./GameClub4399MainView";




@RefClass
export class GameClub4399Entrance extends BasePanel {


    private _tabBar: TabBarComponent;
    private _viewStack: ViewStackComponent;

    private _btn_close: CommonButtonComponent;
    private _btn_go: CommonButtonComponent;

    private _curIndex = 0
    public constructor() {
        super()
        this.skinName = 'communityWelfare/prefabs/GameClub4399Entrance'
    }
    public init(root: cc.Node) {
        super.init(root)

        this._tabBar = this.ResBase.getComponent("tabBar", TabBarComponent);
        this._viewStack = this.ResBase.getComponent("viewStack", ViewStackComponent);
        this._btn_close = this.ResBase.getComponent("btn_close", CommonButtonComponent);
        this._btn_go = this.ResBase.getComponent("btn_go", CommonButtonComponent);
    }

    public initRunData() {
        let config: ITabBarItemData[] = [{
            index: 0,
            icon: "communityWelfare/ui/auto/sq_btn_xuankuang2.png",
            iconSelect: "communityWelfare/ui/auto/sq_btn_xuankuang1.png",
            text: "首\n页",
        }]

        config.push({
            index: 1,
            icon: "communityWelfare/ui/auto/sq_btn_xuankuang2.png",
            iconSelect: "communityWelfare/ui/auto/sq_btn_xuankuang1.png",
            text: "首\n次\n加\n入",
        })



        config.push({
            index: 2,
            icon: "communityWelfare/ui/auto/sq_btn_xuankuang2.png",
            iconSelect: "communityWelfare/ui/auto/sq_btn_xuankuang1.png",
            text: "签\n到\n活\n动",
            notice: NoticeType.COMMUNITY_WELFARE_SIGN
        })



        config.push({
            index: 3,
            icon: "communityWelfare/ui/auto/sq_btn_xuankuang2.png",
            iconSelect: "communityWelfare/ui/auto/sq_btn_xuankuang1.png",
            text: "任\n务",
            notice: NoticeType.COMMUNITY_WELFARE_TASK
        })

        config.push({
            index: 4,
            icon: "communityWelfare/ui/auto/sq_btn_xuankuang2.png",
            iconSelect: "communityWelfare/ui/auto/sq_btn_xuankuang1.png",
            text: "指\n引\n添\n加",
        })


        this._curIndex = -1
        this._tabBar.currentIndex = 0
        this._tabBar.setData(config)


        this._onTabbarTap(0)
    }


    private _onTabbarTap(index: number) {
        if (index == this._curIndex) return
        switch (index) {
            case 0:
                this._viewStack.open(GameClub4399MainView)
                break
            case 1:
                this._viewStack.open(CommunityWelfareGameClub)
                break
            case 2:
                this._viewStack.open(CommunityWelfareGameSign)
                break
            case 3:
                this._viewStack.open(CommunityWelfareGameTask)
                break
            case 4:
                this._viewStack.open(GameClub4399GuideView)

                break
        }
    }

    addEvents() {
        this._tabBar.onItemSelectCallback = this._onTabbarTap.bind(this)
        this._btn_close.addListener(BtnEventType.OnTouchTap, this.close, this)

        UIMgr.Ins.addListener(UIEventType.Open, this._onViewStackChange, this)
        UIMgr.Ins.addListener(UIEventType.Close, this._onViewStackChange, this)

    }


    removeEvents() {
        this._tabBar.onItemSelectCallback = undefined
        this._btn_close.removeListener(BtnEventType.OnTouchTap, this.close, this)

        UIMgr.Ins.removeListener(UIEventType.Open, this._onViewStackChange, this)
        UIMgr.Ins.removeListener(UIEventType.Close, this._onViewStackChange, this)

    }

    private _onViewStackChange() {
        if (UIMgr.Ins.getTopView(UILayerType.View).name != "GameClub4399Entrance" || UIMgr.Ins.isOpen(PowerSaveDescView)) {
            SDKMgr.Ins.sdk.cmd({
                type: "updateGameClubButton",
                visible: false
            })
        } else {
            //几个子界面都实现了这个方法
            (<any>this._viewStack.getCurView()).updateBtn()
        }
    }


    onOpenAnimationCompleted() {
        super.onOpenAnimationCompleted()
        let pos = this._btn_go.node.convertToWorldSpaceAR(new cc.Vec2(-this._btn_go.node.width / 2, this._btn_go.node.height / 2))
        SDKMgr.Ins.sdk.cmd({
            type: "initGameClubButton",
            x: pos.x,
            y: pos.y,
        })
    }

    hide() {
        super.hide()
        SDKMgr.Ins.sdk.cmd({
            type: "updateGameClubButton",
            visible: false
        })
    }
}