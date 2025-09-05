/*
 * @Descripttion:
 * @version:
 * @Author: yf
 * @Date: 2022-10-08 16:32:37
 * @LastEditors: yf
 * @LastEditTime: 2023-09-12 16:57:51
 */


import { ITabBarItemData, TabBarComponent } from "../../../component/ui/tabbar/TabBarComponent";
import { PerformType } from "../../../core/constant/ClientEnum";
import { SDKMgr } from "../../../core/utils/SDKMgr";
import { BasePanel } from "../../../core/view/compoment/BasePanel";
import { ViewStackComponent } from "../../../core/view/compoment/ViewStackComponent";
import { RefClass } from "../../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../../extension/components/GameBtn/BtnEventType";
import { EActivityType_Activity_Enum } from "../../../proxy/proto/ActivityProto";
import { CommonButtonComponent } from "../../common/component/CommonButtonComponent";
import { NoticeType } from "../../notice/NoticeType";
import { CommunityWelfareModule } from "../CommunityWelfareModule";
import { LiveSteamGameInfo } from "./LiveSteamGameInfo";
import { LiveSteamGameOffice } from "./LiveSteamGameOffice";
import { LiveSteamGameTask } from "./LiveSteamGameTask";


@RefClass
export class GameLiveSteamEntrance extends BasePanel {
    private _tabBar: TabBarComponent;
    private _viewStack: ViewStackComponent;
    private _btn_close: CommonButtonComponent;
    private _btn_go: CommonButtonComponent;

    private _curIndex = 0
    public constructor() {
        super()
        this.skinName = `communityWelfare/prefabs/LiveSteamEntrance`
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

        if (!SDKMgr.Ins.getPerformConfig(PerformType.LiveSteamCloseTask, false)) {
            config.push({
                index: 0,
                icon: "communityWelfare/ui/auto/sq_btn_xuankuang2.png",
                iconSelect: "communityWelfare/ui/auto/sq_btn_xuankuang1.png",
                text: "直\n播\n活\n动",
            })

            config.push({
                index: 1,
                icon: "communityWelfare/ui/auto/sq_btn_xuankuang2.png",
                iconSelect: "communityWelfare/ui/auto/sq_btn_xuankuang1.png",
                text: "直\n播\n任\n务",
                notice: NoticeType.ALL_ACTIVITY[EActivityType_Activity_Enum.LiveTask]
            })
        }

        if (CommunityWelfareModule.Ins.noticeId) {
            config.push({
                index: 2,
                icon: "communityWelfare/ui/auto/sq_btn_xuankuang2.png",
                iconSelect: "communityWelfare/ui/auto/sq_btn_xuankuang1.png",
                text: "官\n方\n直\n播\n间",
            })
        }

        this._curIndex = -1
        if (!SDKMgr.Ins.getPerformConfig(PerformType.LiveSteamCloseTask, false)) {
            this._tabBar.currentIndex = 0
        } else {
            this._tabBar.currentIndex = 2
        }

        this._tabBar.setData(config)


        this._onTabbarTap(this._tabBar.currentIndex)
    }


    private _onTabbarTap(index: number) {
        if (index == this._curIndex) return
        switch (index) {
            case 0:
                this._viewStack.open(LiveSteamGameInfo)
                break
            case 1:
                this._viewStack.open(LiveSteamGameTask)
                break
            case 2:
                this._viewStack.open(LiveSteamGameOffice)
                break

        }
    }

    addEvents() {
        this._tabBar.onItemSelectCallback = this._onTabbarTap.bind(this)
        this._btn_close.addListener(BtnEventType.OnTouchTap, this.close, this)
    }


    removeEvents() {
        this._tabBar.onItemSelectCallback = undefined
        this._btn_close.removeListener(BtnEventType.OnTouchTap, this.close, this)
    }

}