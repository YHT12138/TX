/*
 * @Descripttion:
 * @version:
 * @Author: yf
 * @Date: 2022-10-08 16:32:37
 * @LastEditors: yf
 * @LastEditTime: 2023-09-13 14:20:12
 */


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
import { GameClub4399GuideView } from "../gameClub4399/GameClub4399GuideView";
import { CommunityWelfareGameClub } from "./CommunityWelfareGameClub";
import { CommunityWelfareGameKefu } from "./CommunityWelfareGameKefu";
import { CommunityWelfareGameSignAndTask } from "./CommunityWelfareGameSignAndTask";
import { CommunityWelfareGameVideo } from "./CommunityWelfareGameVideo";
import { CommunityWelfarePlayerGroupView } from "./CommunityWelfarePlayerGroupView";
import { CommunityWelfarePublic } from "./CommunityWelfarePublic";
import { CommunityWelfareCenter } from './CommunityWelfareCenter';
import { CommunityWelfareDouyin } from "./CommunityWelfareDouyin";
import { CommunityWelfareGameSign } from "./CommunityWelfareGameSign";
import { CommunityWelfareGameTask } from "./CommunityWelfareGameTask";
import { CommunityWelfareSidebarView } from "./CommunityWelfareSidebarView";
import { GameLabel } from "../../../extension/game/GameLabel";


@RefClass
export class CommunityWelfareEntrance extends BasePanel {
    private _tabBar: TabBarComponent;
    private _viewStack: ViewStackComponent;
    private _btn_close: CommonButtonComponent;
    private _btn_go: CommonButtonComponent;
    private _lb_title: GameLabel;
    private _curIndex = 0
    public constructor() {
        super()
        this.skinName = `communityWelfare/prefabs/CommunityWelfareEntrance`
    }
    public init(root: cc.Node) {
        super.init(root)

        this._tabBar = this.ResBase.getComponent("tabBar", TabBarComponent);
        this._viewStack = this.ResBase.getComponent("viewStack", ViewStackComponent);
        this._btn_close = this.ResBase.getComponent("btn_close", CommonButtonComponent);
        this._btn_go = this.ResBase.getComponent("btn_go", CommonButtonComponent);
        this._lb_title = this.ResBase.getComponent("lb_title", GameLabel);

        this._lb_title.string = SDKMgr.Ins.getPerformConfig(PerformType.CommunityWelfareEntrance, "社区福利");
    }

    public initRunData() {
        let config: ITabBarItemData[] = []
        if (SDKMgr.Ins.getPerformConfig(PerformType.CommunityWelfareKefu, false))
            config.push({
                index: 10,
                icon: "communityWelfare/ui/auto/sq_btn_xuankuang2.png",
                iconSelect: "communityWelfare/ui/auto/sq_btn_xuankuang1.png",
                text: "加\n群\n福\n利",
                notice: NoticeType.COMMUNITY_KeFu
            })


        if (!SDKMgr.Ins.getPerformConfig(PerformType.isIndependentGameClub, false) && SDKMgr.Ins.getPerformConfig(PerformType.CommunityWelfareGameClub, true)) {
            //有独立游戏圈就屏蔽游戏圈
            config.push({
                index: 0,
                icon: "communityWelfare/ui/auto/sq_btn_xuankuang2.png",
                iconSelect: "communityWelfare/ui/auto/sq_btn_xuankuang1.png",
                text: "游\n戏\n圈",
            })
        }





        if (SDKMgr.Ins.getPerformConfig(PerformType.CommunityWelfareCenterImg, "")) {
            config.push({
                index: 1,
                icon: "communityWelfare/ui/auto/sq_btn_xuankuang2.png",
                iconSelect: "communityWelfare/ui/auto/sq_btn_xuankuang1.png",
                text: "福\n利\n中\n心",
            })
        }
        if (SDKMgr.Ins.getPerformConfig(PerformType.CommunityWelfarePublic, true)) {
            config.push({
                index: 2,
                icon: "communityWelfare/ui/auto/sq_btn_xuankuang2.png",
                iconSelect: "communityWelfare/ui/auto/sq_btn_xuankuang1.png",
                text: "公\n众\n号",
            })
        }
        if (SDKMgr.Ins.getPerformConfig(PerformType.CommunityWelfareDouyinImg, false))
            config.push({
                index: 3,
                icon: "communityWelfare/ui/auto/sq_btn_xuankuang2.png",
                iconSelect: "communityWelfare/ui/auto/sq_btn_xuankuang1.png",
                text: "官\n方\n抖\n音"
            })
        if (SDKMgr.Ins.getPerformConfig(PerformType.CommunityWelfareVideo, true))
            config.push({
                index: 4,
                icon: "communityWelfare/ui/auto/sq_btn_xuankuang2.png",
                iconSelect: "communityWelfare/ui/auto/sq_btn_xuankuang1.png",
                text: "视\n频\n号"
            })

        if (SDKMgr.Ins.getPerformConfig(PerformType.CommunityWelfareSign, true) && !SDKMgr.Ins.getPerformConfig(PerformType.CommunityWelfareSignAndTask, false))
            config.push({
                index: 5,
                icon: "communityWelfare/ui/auto/sq_btn_xuankuang2.png",
                iconSelect: "communityWelfare/ui/auto/sq_btn_xuankuang1.png",
                text: "签\n到\n活\n动",
                notice: NoticeType.COMMUNITY_WELFARE_SIGN
            })
        if (SDKMgr.Ins.getPerformConfig(PerformType.CommunityWelfareTask, true) && !SDKMgr.Ins.getPerformConfig(PerformType.CommunityWelfareSignAndTask, false))
            config.push({
                index: 6,
                icon: "communityWelfare/ui/auto/sq_btn_xuankuang2.png",
                iconSelect: "communityWelfare/ui/auto/sq_btn_xuankuang1.png",
                text: "福\n利\n活\n动",
                notice: NoticeType.COMMUNITY_WELFARE_TASK
            })


        if (SDKMgr.Ins.getPerformConfig(PerformType.CommunityWelfareSPlayerGroup, false))
            config.push({
                index: 7,
                icon: "communityWelfare/ui/auto/sq_btn_xuankuang2.png",
                iconSelect: "communityWelfare/ui/auto/sq_btn_xuankuang1.png",
                text: "玩\n家\n群"

            })
        if (SDKMgr.Ins.getPerformConfig(PerformType.CommunityWelfareSignAndTask, false))
            config.push({
                index: 8,
                icon: "communityWelfare/ui/auto/sq_btn_xuankuang2.png",
                iconSelect: "communityWelfare/ui/auto/sq_btn_xuankuang1.png",
                text: "论\n坛\n福\n利",
                notice: NoticeType.COMMUNITY_WELFARE_TASK
            })

        if (SDKMgr.Ins.getPerformConfig(PerformType.CommunityWelfareCollectGuide, false))
            config.push({
                index: 9,
                icon: "communityWelfare/ui/auto/sq_btn_xuankuang2.png",
                iconSelect: "communityWelfare/ui/auto/sq_btn_xuankuang1.png",
                text: "指\n引\n添\n加",
            })

        if (SDKMgr.Ins.getPerformConfig(PerformType.CommunityWelfareSidebar, false))
            config.push({
                index: 11,
                icon: "communityWelfare/ui/auto/sq_btn_xuankuang2.png",
                iconSelect: "communityWelfare/ui/auto/sq_btn_xuankuang1.png",
                text: "侧\n边\n栏",
            })


        this._curIndex = -1
        this._tabBar.currentIndex = config[0]?.index ?? -1
        this._tabBar.setData(config)


        this._onTabbarTap(this._tabBar.currentIndex)
    }


    private _onTabbarTap(index: number) {
        if (index == this._curIndex) return
        switch (index) {
            case 0:
                this._viewStack.open(CommunityWelfareGameClub)
                break
            case 1:
                this._viewStack.open(CommunityWelfareCenter)
                break
            case 2:
                this._viewStack.open(CommunityWelfarePublic)
                break
            case 3:
                this._viewStack.open(CommunityWelfareDouyin)
                break
            case 4:
                this._viewStack.open(CommunityWelfareGameVideo)
                break
            case 5:
                this._viewStack.open(CommunityWelfareGameSign)
                break
            case 6:
                this._viewStack.open(CommunityWelfareGameTask)
                break
            case 7:
                this._viewStack.open(CommunityWelfarePlayerGroupView)
                break

            case 8:
                this._viewStack.open(CommunityWelfareGameSignAndTask)
                break
            case 9:
                this._viewStack.open(GameClub4399GuideView)
                break
            case 10:
                this._viewStack.open(CommunityWelfareGameKefu)
                break
            case 11:
                this._viewStack.open(CommunityWelfareSidebarView)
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
        if (UIMgr.Ins.getTopView(UILayerType.View).name != "CommunityWelfareEntrance" || UIMgr.Ins.isOpen(PowerSaveDescView)) {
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