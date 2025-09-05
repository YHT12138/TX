/*
 * @Descripttion: 
 * @version: 
 * @Author: yf
 * @Date: 2022-08-29 13:41:46
 * @LastEditors: yf
 * @LastEditTime: 2022-09-06 20:27:37
 */

import { removeListener } from "process";
import { ListView } from "../../../../component/ui/list/ListView";
import { ShopWorkLO } from "../../../../config/ShopWorkLO";
import { GeneralConfig } from "../../../../core/constant/GeneralConfig";
import { UIMgr } from "../../../../core/manager/UIMgr";
import { ResPathUtils } from "../../../../core/utils/ResPathUtils";
import { IChosenItemDataInfo } from "../../../../core/view/interfaces/IChosenItemDataInfo";
import { RefClass } from "../../../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../../../extension/components/GameBtn/BtnEventType";
import { GameButton } from "../../../../extension/game/GameButton";
import { GameSprite } from "../../../../extension/game/GameSprite";
import { EaseType } from "../../../../extension/view/types/EaseType";
import { UILayerType } from "../../../../extension/view/types/UILayerType";
import { EaseUtils } from "../../../../extension/view/utils/EaseUtils";
import { DoCommonOperationR_Activity_S2C, EActivityType_Activity_Enum, GetCommonRewardR_Activity_S2C } from "../../../../proxy/proto/ActivityProto";
import { SelectFilterItemDataComponent } from "../../../bag/view/SelectFilterItemDataComponent";
import { CommonButtonComponent } from "../../../common/component/CommonButtonComponent";
import { EntityDataParser } from "../../../common/entites/EntityDataParser";
import { NoticeMgr } from "../../../notice/NoticeMgr";
import { NoticeType } from "../../../notice/NoticeType";
import { ShopModule } from "../../../shop/ShopModule";
import { ActivityModule } from "../../ActivityModule";
import { ActivityBaseView } from "../../base/ActivityBaseView";
import { ActivityModuleEventType } from "../../types/ActivityModuleEventType";
import { MidAutumnStoreView } from "../flyMoon/MidAutumnStoreView";

@RefClass
export class ActMidAutumnEntrance extends ActivityBaseView {
    private _btn_19: GameButton;
    private _gp_19_rewards: ListView;
    private _btn_20: GameButton;
    private _btn_7006: GameButton;
    private _btn_7010: GameButton;
    private _btn_18: GameButton;
    private _btn_17: GameButton;
    private _btn_close: CommonButtonComponent;
    private _btn_store: GameButton;
    private _img_ax: GameSprite;
    private _btn_1016: GameButton;
    private _btn_68: GameButton;
    private _storeIcon: cc.Node;


    //private _pos = [[-78, 91], [44, 123], [-195, 24], [8, 14], [115, 17], [211, -22], [-245, -96], [-144, -70], [69, -74], [170, -107]]
    private _pos = [[0, 0]]
    private axTween: cc.Tween
    private boxTween: cc.Tween[] = []
    private _onGp19ChildAddFunc = this._onGp19ChildAdd.bind(this)

    public constructor() {
        super()
        this.skinName = "activity/prefabs/views/midAutumn/actMidAutumnEntrance"
        this.isOpaque = true
    }
    public init(root: cc.Node) {
        super.init(root)
        this._btn_19 = this.ResBase.getComponent("btn_19", GameButton);
        this._gp_19_rewards = this.ResBase.getComponent("gp_19_rewards", ListView);
        this._btn_20 = this.ResBase.getComponent("btn_20", GameButton);
        this._btn_7006 = this.ResBase.getComponent("btn_7006", GameButton);
        this._btn_7010 = this.ResBase.getComponent("btn_7010", GameButton);
        this._btn_18 = this.ResBase.getComponent("btn_18", GameButton);
        this._btn_17 = this.ResBase.getComponent("btn_17", GameButton);
        this._btn_close = this.ResBase.getComponent("btn_close", CommonButtonComponent);
        this._img_ax = this.ResBase.getComponent("img_ax", GameSprite);
        this._btn_68 = this.ResBase.getComponent("btn_68", GameButton);

        this._btn_1016 = this.ResBase.getComponent("btn_1016", GameButton);
        this._gp_19_rewards.setItemComponent(SelectFilterItemDataComponent)
        this._btn_store = this.ResBase.getComponent("btn_store", GameButton);


        this._storeIcon = this.ResBase.getNode("storeIcon");

        this.axTween = cc.tween(this._img_ax.node).repeatForever(
            cc.tween(this._img_ax.node)
                .set({ rotation: 0, scale: 1 })
                .parallel(
                    cc.tween(this._img_ax.node)
                        .to(0.15, { scale: 1.3 }, EaseUtils.GetEaseData(EaseType.OutBack))
                        .to(0.25, { scale: 1 }, EaseUtils.GetEaseData(EaseType.OutBack))
                        .delay(0.8),
                    cc.tween(this._img_ax.node)
                        .delay(0.4)
                        .to(0.05, { rotation: 20 })
                        .to(0.1, { rotation: -5 })
                        .to(0.1, { rotation: 20 })
                        .to(0.1, { rotation: -5 })
                        .to(0.05, { rotation: 0 })
                        .delay(0.4)
                )
        )
        this._onGp19ChildAdd(this._gp_19_rewards.node.children[0])

    }

    public initRunData() {
    }

    public updateView(params?) {
        // this._updateAx()
        this._updateRewards()

        this._btn_1016.node.active = ActivityModule.Ins.isOpen(EActivityType_Activity_Enum.HalloweenWeekCard)
    }

    private _updateRewards() {
        let info = ActivityModule.Ins.getInfo(EActivityType_Activity_Enum.CutDownTrees)
        let config = info.config
        let data = ActivityModule.Ins.getData(EActivityType_Activity_Enum.CutDownTrees)
        let rewards: number[][] = data.rewards || []

        let arr: IChosenItemDataInfo[] = []

        for (let index in rewards) {
            if ((+index) > this._pos.length)
                continue
            let e = rewards[index]
            let config = GeneralConfig.getEntityConfigByCode(e[0], e[1])
            arr.push({
                iconSource: ResPathUtils.getShuzhiPath(config.icon),
                vo: undefined,
            })
        }

        this._gp_19_rewards.dataProvider = arr
    }

    // private _updateAx() {
    //     let info = ActivityModule.Ins.getInfo(EActivityType_Activity_Enum.CutDownTrees)
    //     let config = info.config
    //     let data = ActivityModule.Ins.getData(EActivityType_Activity_Enum.CutDownTrees)

    //     let cdCodeL = data.cdCodeL || []

    //     let axImgSource = ""
    //     let minCd = Number.MAX_SAFE_INTEGER
    //     for (let index in config[1]) {
    //         let item = config[1][index]
    //         let code = item[0]
    //         let cd = item[1]
    //         let icon = item[4]

    //         let status = REWARD_STATUS.UNAVAILABLE
    //         if (cdCodeL.indexOf(code) >= 0) {
    //             status = REWARD_STATUS.AVAILABLE
    //         }

    //         if (status == REWARD_STATUS.AVAILABLE) {
    //             if (cd < minCd) {
    //                 minCd = cd
    //                 axImgSource = icon
    //             }
    //         }
    //     }
    //     if (axImgSource) {
    //         this._img_ax.source = `activity/ui/midAutumn/${axImgSource}`;
    //     }
    // }


    private _onDataChange(source: ActivityModule, args: any[]) {
        let code = args[0]
        if (code == EActivityType_Activity_Enum.CutDownTrees) {
            // this._updateAx()
            this._updateRewards()
        } else if (code == EActivityType_Activity_Enum.HalloweenWeekCard) {
            this._btn_1016.node.active = ActivityModule.Ins.isOpen(EActivityType_Activity_Enum.HalloweenWeekCard)
        }
    }

    addEvents() {
        super.addEvents()
        this._btn_close.addListener(BtnEventType.OnTouchTap, this.close, this)
        this._btn_17.addListener(BtnEventType.OnTouchTap, this._onBtn17Tap, this)
        this._btn_18.addListener(BtnEventType.OnTouchTap, this._onBtn18Tap, this)
        this._btn_7010.addListener(BtnEventType.OnTouchTap, this._onBtn7010Tap, this)
        this._btn_7006.addListener(BtnEventType.OnTouchTap, this._onBtn7006Tap, this)
        this._btn_20.addListener(BtnEventType.OnTouchTap, this._onBtn20Tap, this)
        this._btn_19.addListener(BtnEventType.OnTouchTap, this._onBtn19Tap, this)
        this._btn_1016.addListener(BtnEventType.OnTouchTap, this._onBtn1016Tap, this)
        this._btn_store.addListener(BtnEventType.OnTouchTap, this._openStore, this)
        this._btn_68.addListener(BtnEventType.OnTouchTap, this._onBtn68Tap, this)


        this._gp_19_rewards.getComponent(GameButton).addListener(BtnEventType.OnTouchTap, this._onBtn19RewardTap, this)

        ActivityModule.Ins.addListener(ActivityModuleEventType.DATA_UPDATE, this._onDataChange, this)
        ActivityModule.Ins.addListener(ActivityModuleEventType.ON_OPE_CB, this.commonOperationHandle, this)

        NoticeMgr.Ins.addNoticeListener(NoticeType.ALL_ACTIVITY[EActivityType_Activity_Enum.DailyCommonTask], this._btn_20.node, { x: 20, y: 75 })
        NoticeMgr.Ins.addNoticeListener(NoticeType.ALL_ACTIVITY[EActivityType_Activity_Enum.FlashCapsuleHigh7010], this._btn_7010.node, { x: 20, y: 75 })
        NoticeMgr.Ins.addNoticeListener(NoticeType.ALL_ACTIVITY[EActivityType_Activity_Enum.MoonCakeEating], this._btn_18.node, { x: 20, y: 75 })
        NoticeMgr.Ins.addNoticeListener(NoticeType.ALL_ACTIVITY[EActivityType_Activity_Enum.Activity5017], this._btn_17.node, { x: 20, y: 75 });
        NoticeMgr.Ins.addNoticeListener(NoticeType.ALL_ACTIVITY[EActivityType_Activity_Enum.TimeLimitGift7006], this._btn_7006.node, { x: 20, y: 75 })
        NoticeMgr.Ins.addNoticeListener(NoticeType.ALL_ACTIVITY[EActivityType_Activity_Enum.DailyLogin], this._btn_68.node, { x: 20, y: 75 })
        NoticeMgr.Ins.addNoticeListener(NoticeType.ALL_ACTIVITY[2043], this._storeIcon, { x: 20, y: 75 })
        this._gp_19_rewards.node.on(cc.Node.EventType.CHILD_ADDED, this._onGp19ChildAddFunc, this)

        this.axTween && this.axTween.start()
        this.boxTween.forEach(e => {
            e.start()
        })
    }

    removeEvents() {
        super.removeEvents()
        this._btn_close.removeListener(BtnEventType.OnTouchTap, this.close, this)
        this._btn_17.removeListener(BtnEventType.OnTouchTap, this._onBtn17Tap, this)
        this._btn_18.removeListener(BtnEventType.OnTouchTap, this._onBtn18Tap, this)
        this._btn_7010.removeListener(BtnEventType.OnTouchTap, this._onBtn7010Tap, this)
        this._btn_7006.removeListener(BtnEventType.OnTouchTap, this._onBtn7006Tap, this)
        this._btn_20.removeListener(BtnEventType.OnTouchTap, this._onBtn20Tap, this)
        this._btn_19.removeListener(BtnEventType.OnTouchTap, this._onBtn19Tap, this)
        this._btn_1016.removeListener(BtnEventType.OnTouchTap, this._onBtn1016Tap, this)
        this._btn_store.removeListener(BtnEventType.OnTouchTap, this._openStore, this)
        this._btn_68.removeListener(BtnEventType.OnTouchTap, this._onBtn68Tap, this)

        this._gp_19_rewards.getComponent(GameButton).removeListener(BtnEventType.OnTouchTap, this._onBtn19RewardTap, this)

        ActivityModule.Ins.removeListener(ActivityModuleEventType.DATA_UPDATE, this._onDataChange, this)
        ActivityModule.Ins.removeListener(ActivityModuleEventType.ON_OPE_CB, this.commonOperationHandle, this)

        NoticeMgr.Ins.removeNoticeListener(NoticeType.ALL_ACTIVITY[EActivityType_Activity_Enum.DailyCommonTask])
        NoticeMgr.Ins.removeNoticeListener(NoticeType.ALL_ACTIVITY[EActivityType_Activity_Enum.FlashCapsuleHigh7010])
        NoticeMgr.Ins.removeNoticeListener(NoticeType.ALL_ACTIVITY[EActivityType_Activity_Enum.MoonCakeEating])
        NoticeMgr.Ins.removeNoticeListener(NoticeType.ALL_ACTIVITY[EActivityType_Activity_Enum.Activity5017]);
        NoticeMgr.Ins.removeNoticeListener(NoticeType.ALL_ACTIVITY[EActivityType_Activity_Enum.TimeLimitGift7006])
        NoticeMgr.Ins.removeNoticeListener(NoticeType.ALL_ACTIVITY[EActivityType_Activity_Enum.DailyLogin])
        NoticeMgr.Ins.removeNoticeListener(NoticeType.ALL_ACTIVITY[2043])


        this._gp_19_rewards.node.off(cc.Node.EventType.CHILD_ADDED, this._onGp19ChildAddFunc, this)

        this.axTween && this.axTween.stop()
        this.boxTween.forEach(e => {
            e.stop()
        })
    }

    private _openStore() {
        //@ts-ignore
        ActivityModule.Ins.openViewByCode(2043)
        // let shopType = 36
        // ShopModule.Ins.getShopInfo(shopType, () => {
        //     let shopWorkConfig = ShopWorkLO.get(shopType)
        //     if (shopWorkConfig) {
        //         UIMgr.Ins.open(MidAutumnStoreView, UILayerType.View, { workType: shopWorkConfig.workType });
        //     }
        // });
    }

    private _onGp19ChildAdd(child: cc.Node) {
        let index = this._gp_19_rewards.node.children.length
        let pos = this._pos[index] || this._pos[0]
        child.x = pos[0]
        child.y = pos[1]

        let t = cc.tween(child).to(0.4, { y: pos[1] + 10 }).to(0.4, { y: pos[1] }).union().repeatForever()
        this.boxTween.push(t)
        t.start()
    }

    private _onBtn17Tap() {
        ActivityModule.Ins.openViewByCode(EActivityType_Activity_Enum.Activity5017);
    }

    private _onBtn18Tap() {
        ActivityModule.Ins.openViewByCode(EActivityType_Activity_Enum.MoonCakeEating)
    }

    private _onBtn19Tap() {
        ActivityModule.Ins.openViewByCode(EActivityType_Activity_Enum.CutDownTrees)
    }
    private _onBtn19RewardTap() {
        ActivityModule.Ins.getCommonReward({
            code: EActivityType_Activity_Enum.CutDownTrees,
        })
    }
    private _onBtn20Tap() {
        ActivityModule.Ins.openViewByCode(EActivityType_Activity_Enum.DailyCommonTask)
    }

    private _onBtn7010Tap() {
        ActivityModule.Ins.openViewByCode(EActivityType_Activity_Enum.FlashCapsuleHigh7010)
    }

    private _onBtn7006Tap() {
        ActivityModule.Ins.openViewByCode(EActivityType_Activity_Enum.TimeLimitGift7006)
    }

    private _onBtn1016Tap() {
        ActivityModule.Ins.openViewByCode(EActivityType_Activity_Enum.HalloweenWeekCard)
    }

    public commonOperationHandle(source: any, args: any[]) {
        let code = args && args[0][0].code
        if (!code || code != EActivityType_Activity_Enum.CutDownTrees) return
        let s2c: DoCommonOperationR_Activity_S2C | GetCommonRewardR_Activity_S2C = args[1]
        EntityDataParser.Ins.handleClientRewardAndCost(s2c.clientReward, (<any>s2c).clientCost, true);
    }

    destroy() {
        super.destroy()

        this.axTween && this.axTween.stop()
        this.axTween = undefined

        this.boxTween.forEach(e => {
            e.stop()
        })
        this.boxTween = []
    }


    private _onBtn68Tap() {
        ActivityModule.Ins.openViewByCode(EActivityType_Activity_Enum.DailyLogin)
    }
}