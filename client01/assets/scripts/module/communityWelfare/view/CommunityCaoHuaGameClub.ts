/*
 * @Descripttion:
 * @version:
 * @Author: yf
 * @Date: 2022-10-08 16:32:37
 * @LastEditors: yf
 * @LastEditTime: 2023-09-13 14:20:12
 */


import { ITabBarItemData, TabBarComponent } from "../../../component/ui/tabbar/TabBarComponent";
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
import { CommunityWelfareGameClub } from "./CommunityWelfareGameClub";
import { CommunityWelfareGameSignAndTask } from "./CommunityWelfareGameSignAndTask";


/**
 * 草花游戏圈
 */
@RefClass
export class CommunityCaoHuaGameClub extends BasePanel {
    private _tabBar: TabBarComponent;
    private _viewStack: ViewStackComponent;
    private _btn_close: CommonButtonComponent;
    private _btn_go: CommonButtonComponent;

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
    }

    public initRunData() {
        let config: ITabBarItemData[] = []


        config.push({
            index: 0,
            icon: "communityWelfare/ui/auto/sq_btn_xuankuang2.png",
            iconSelect: "communityWelfare/ui/auto/sq_btn_xuankuang1.png",
            text: "游\n戏\n圈",
        })

        config.push({
            index: 8,
            icon: "communityWelfare/ui/auto/sq_btn_xuankuang2.png",
            iconSelect: "communityWelfare/ui/auto/sq_btn_xuankuang1.png",
            text: "论\n坛\n福\n利",
            notice: NoticeType.COMMUNITY_WELFARE_TASK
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
            case 8:
                this._viewStack.open(CommunityWelfareGameSignAndTask)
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