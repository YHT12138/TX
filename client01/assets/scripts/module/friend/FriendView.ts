import { AgentConfig } from "../../AgentConfig";
import { ScrollerListComponent } from "../../component/ui/list/ScrollerListComponent";
import { ITabBarItemData, TabBarComponent } from "../../component/ui/tabbar/TabBarComponent";
import { ConstLO } from "../../config/ConstLO";
import { CAN_LEVEL_TO_MODULEID, PerformType } from "../../core/constant/ClientEnum";
import { UIMgr } from "../../core/manager/UIMgr";
import { DeviceUtils } from "../../extension/utils/DeviceUtils";
import { ResPathUtils } from "../../core/utils/ResPathUtils";
import { SDKMgr } from "../../core/utils/SDKMgr";
import { CmdType } from "../../core/utils/sdks/SdkInterface";
import { BasePanel } from "../../core/view/compoment/BasePanel";
import { ViewStackComponent } from "../../core/view/compoment/ViewStackComponent";
import { RefClass } from "../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../extension/components/GameBtn/BtnEventType";
import { UIEventType } from "../../extension/view/types/UIEventType";
import { UILayerType } from "../../extension/view/types/UILayerType";
import { PlayerInfoProxy } from "../../proxy/proxy/PlayerInfoProxy";
import { CommonButtonComponent } from "../common/component/CommonButtonComponent";
import { FriendPetMainPanel } from "../friendPet/FriendPetMainPanel";
import { NoticeType } from "../notice/NoticeType";
import { PlayerModule } from "../player/PlayerModule";
import { TeamFormationModule } from "../teamFormation/TeamFormationModule";
import { FriendMainSubView } from "./subviews/FriendMainSubView";
import { FriendViewType } from "./types/FriendViewType";

@RefClass
export class FriendView extends BasePanel {
    private _tabbar: ScrollerListComponent<any>;
    private _btn_close: CommonButtonComponent;
    private _subViewContent: ViewStackComponent;

    private _curViewType: FriendViewType;
    private dataProvider = []


    public constructor() {
        super()
        this.skinName = `friend/prefabs/friendView`;
    }

    public init(root: cc.Node) {
        super.init(root);
        this._tabbar = this.ResBase.getComponent("item", ScrollerListComponent);
        this._btn_close = this.ResBase.getComponent("btn_close", CommonButtonComponent);
        this._subViewContent = this.ResBase.getComponent("subViewContent", ViewStackComponent);
    }

    //在此处初始化界面数据
    public initRunData(): void {
        let arr = [
            {
                icon: "friend/ui/renwu_btn1.png",
                iconSelect: "friend/ui/renwu_btn1_se.png",
                index: FriendViewType.Friend,
                notice: NoticeType.Friend_Gift,
                isSelected: true,
                text: "我的好友",
            },
            {
                icon: "friend/ui/renwu_btn1.png",
                iconSelect: "friend/ui/renwu_btn1_se.png",
                index: FriendViewType.Can,
                notice: NoticeType.Friend_Can,
                text: "抢物资",
            },
            {
                icon: "friend/ui/renwu_btn1.png",
                iconSelect: "friend/ui/renwu_btn1_se.png",
                index: FriendViewType.Pet,
                notice: NoticeType.FriendPet,
                text: "奴役",
            },
            {
                icon: "friend/ui/renwu_btn1.png",
                iconSelect: "friend/ui/renwu_btn1_se.png",
                index: FriendViewType.Recommend,
                text: "推荐好友",
            },
            {
                icon: "friend/ui/renwu_btn1.png",
                iconSelect: "friend/ui/renwu_btn1_se.png",
                index: FriendViewType.Request,
                notice: NoticeType.Friend_Request,
                text: "申请列表",
            },
        ]

        if (DeviceUtils.Ins.IsXyx && SDKMgr.Ins.getPerformConfig(PerformType.OneToOneShare, false)) {
            let text = "微信好友"
            if (AgentConfig.Ins.AGENT_CODE == "qq_xyx") {
                text = "QQ好友"
            }
            arr.push({
                icon: "friend/ui/renwu_btn1_se.png",
                iconSelect: "friend/ui/renwu_btn1.png",
                index: FriendViewType.WxGame,
                notice: undefined,
                text: text,
            })
        }
        this.dataProvider = arr
        this._tabbar.dataProvider = arr;
        this._curViewType = FriendViewType.Friend
    }

    public updateView(params?: any): void {
        switch (this._curViewType) {
            case FriendViewType.Friend:
            case FriendViewType.Can:
            case FriendViewType.Recommend:
            case FriendViewType.Request:
            case FriendViewType.WxGame:
                this._subViewContent.open(FriendMainSubView, { viewType: this._curViewType });
                break;
            case FriendViewType.Pet:
                this._subViewContent.open(FriendPetMainPanel);
                break;
        }
    }


    protected addEvents(): void {
        this._btn_close.addListener(BtnEventType.OnTouchTap, this.close, this);
        this._tabbar.addItemTouchEvent(this.onItemTap, this)

        UIMgr.Ins.addListener(UIEventType.Open, this._onViewOpen, this);
        UIMgr.Ins.addListener(UIEventType.Close, this._onViewClose, this);

        //拉取全部数据
        for (let i = 0; i < 5; i++) {
            let moduleId = CAN_LEVEL_TO_MODULEID[i + 1];
            TeamFormationModule.Ins.getTeamInfoByModuleId(moduleId);
        }

        this._showWxAuthBtn();
    }

    protected removeEvents(): void {
        this._btn_close.removeListener(BtnEventType.OnTouchTap, this.close, this);
        this._tabbar.removeItemTouchEvent(this.onItemTap, this)

        UIMgr.Ins.removeListener(UIEventType.Open, this._onViewOpen, this);
        UIMgr.Ins.removeListener(UIEventType.Close, this._onViewClose, this);

        this._hideWxAuthBtn();
    }

    private _onViewOpen(target: UIMgr, args: any[]): void {
        let topView = UIMgr.Ins.getTopView(UILayerType.View);
        if (topView.name != "FriendView") {
            this._hideWxAuthBtn();
        }
    }
    private _onViewClose(target: UIMgr, args: any[]): void {
        let topView = UIMgr.Ins.getTopView(UILayerType.View);
        if (topView.name == "FriendView") {
            this._showWxAuthBtn();
        }
    }

    onItemTap(args: any, index: number, data: any) {
        if (this._curViewType == data.index) return
        let curIndex = 0
        this.dataProvider.forEach((e, index) => {
            if (e.index == this._curViewType)
                curIndex = index
        })
        let curData = this.dataProvider[curIndex]
        if (curData) {
            curData.isSelected = false
        }
        this._tabbar.updateItem(curIndex, curData)
        this._curViewType = data.index

        this.dataProvider.forEach((e, index) => {
            if (e.index == this._curViewType)
                curIndex = index
        })
        curData = this.dataProvider[curIndex]
        if (curData) {
            curData.isSelected = true
        }
        this._tabbar.updateItem(curIndex, curData)
        this.updateView()
    }



    private _showWxAuthBtn() {
        // if (SDKMgr.Ins.getPerformConfig(PerformType.ForUseWxAvatar, false)) {
        //     let itemWidth = this._tabbar.tabItemNode.width;
        //     let itemHeight = this._tabbar.tabItemNode.height;
        //     let x = 0;
        //     let mid = (this._tabbar.data.length + 1) / 2;
        //     // 第几个item
        //     let target = 4;
        //     let y = (mid - target) * itemHeight;
        //     let worldPos = this._tabbar.node.convertToWorldSpaceAR(new cc.Vec2(x - itemWidth / 2, y + itemHeight / 2));
        //     SDKMgr.Ins.sdk.cmd({
        //         type: CmdType.AuthUserInfo,
        //         pos: { x: worldPos.x, y: worldPos.y },
        //     }, (ret: any) => {
        //         if (ret) {
        //             if (ret.fromTap) {
        //                 this._tabbar.setIndex(FriendViewType.Recommend);
        //             }

        //             let avatar = JSON.parse(ConstLO.get("DefaultAvatar").constValue)[0]
        //             let curAvatar = PlayerModule.Ins.playerInfo.avatar
        //             if (ret.avatarUrl) {
        //                 if (curAvatar.indexOf("http") >= 0) {
        //                     //微信头像 不一样改
        //                     if (ret.avatarUrl != curAvatar)
        //                         PlayerInfoProxy.Ins.ChangeAvatarRequest({
        //                             avatar: ret.avatarUrl || "",
        //                         }, [])
        //                 } else {
        //                     //自家头像 是默认头像改
        //                     if (curAvatar == avatar)
        //                         PlayerInfoProxy.Ins.ChangeAvatarRequest({
        //                             avatar: ret.avatarUrl || "",
        //                         }, [])
        //                 }
        //             }
        //         } else {
        //             // PopMgr.Ins.show(`玩家未授权获取微信头像`)
        //         }
        //     })
        // }
    }

    private _hideWxAuthBtn() {
        if (SDKMgr.Ins.getPerformConfig(PerformType.ForUseWxAvatar, false)) {
            SDKMgr.Ins.sdk.cmd({
                type: CmdType.AuthUserInfo,
                close: true
            })
        }
    }

    protected onClose(): void {
        super.onClose();
        this._curViewType = undefined;
    }

    public destroy(): void {
        if (this._subViewContent != null) {
            this._subViewContent.dispose();
            this._subViewContent = null;
        }

        super.destroy();
    }
}
