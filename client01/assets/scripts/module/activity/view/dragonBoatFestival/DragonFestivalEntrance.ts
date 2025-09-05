

import { ListView } from "../../../../component/ui/list/ListView";
import { REWARD_STATUS } from "../../../../core/constant/ClientEnum";
import { GeneralConfig } from "../../../../core/constant/GeneralConfig";
import { UIMgr } from "../../../../core/manager/UIMgr";
import { PopMgr } from "../../../../core/popMessage/PopMgr";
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
import { CommonButtonComponent } from "../../../common/component/CommonButtonComponent";
import { EntityDataParser } from "../../../common/entites/EntityDataParser";
import { NoticeMgr } from "../../../notice/NoticeMgr";
import { NoticeType } from "../../../notice/NoticeType";
import { ActivityConfig } from "../../ActivityConfig";
import { ActivityModule } from "../../ActivityModule";
import { ActivityBaseView } from "../../base/ActivityBaseView";
import { ActivityModuleEventType } from "../../types/ActivityModuleEventType";
import { CommonTabbarEntrance } from "./commonTabbarEntrance";
/**
 * 端午节
 */
@RefClass
export class DragonFestivalEntrance extends ActivityBaseView {
    private _btn_1042: GameButton;
    private _btn_close: CommonButtonComponent;
    private _btn_1041: GameButton;
    private _btn_2019: GameButton;
    private _btn_2068: GameButton;
    private _btn_1043: GameButton;
    private _btn_2020: GameButton;
    private _btn_3016: GameButton;
    // private _btn_3016: GameButton;
    private _btn_3018: GameButton;
    private _btn_reset: GameButton;
    private _btn_378: GameButton;
    private _clickNode: cc.Node;
    private _gp_19_rewards: ListView;
    private _img_ax: GameSprite;
    private _box1: cc.Node;
    private _codeArr: number[] = [1042, 1041, 2019, 2020, 1043, 2068, 3016, 3018, 378]

    private _pos = [[-78, 91], [44, 123], [-180, 24], [8, 14], [115, 17], [211, -22], [-220, -96], [-144, -70], [69, -74], [170, -107]]
    private boxTween: cc.Tween[] = []
    private _onGp19ChildAddFunc = this._onGp19ChildAdd.bind(this)



    private axTween: cc.Tween
    public constructor() {
        super()
        this.skinName = 'activity/prefabs/views/dragonBoatFestival/dragonFestivalEntrance'
        this.isOpaque = true
    }
    public init(root: cc.Node) {
        super.init(root)
        this._btn_1042 = this.ResBase.getComponent("btn_10", GameButton);
        this._btn_close = this.ResBase.getComponent("btn_close", CommonButtonComponent);
        this._btn_1041 = this.ResBase.getComponent("btn_35006", GameButton);
        this._btn_2019 = this.ResBase.getComponent("btn_2019", GameButton);
        this._btn_2020 = this.ResBase.getComponent("btn_32010", GameButton);
        this._btn_1043 = this.ResBase.getComponent("btn_14029", GameButton);
        this._btn_2068 = this.ResBase.getComponent("btn_7040", GameButton);
        this._btn_3016 = this.ResBase.getComponent("btn_3016", GameButton);
        // this._btn_3016 = this.ResBase.getComponent("btn_3016", GameButton);
        this._btn_3018 = this.ResBase.getComponent("btn_3018", GameButton);
        this._btn_reset = this.ResBase.getComponent("btn_reset", GameButton);
        this._img_ax = this.ResBase.getComponent("img_ax", GameSprite);
        this._btn_378 = this.ResBase.getComponent("btn_378", GameButton);

        this._box1 = this.ResBase.getNode("box1");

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
        this._gp_19_rewards = this.ResBase.getComponent("gp_19_rewards", ListView);
        this._onGp19ChildAdd(this._gp_19_rewards.node.children[0])
        this._clickNode = this.ResBase.getNode("clickNode");

    }



    public updateView(params?) {

        //一键注册
        this._codeArr.forEach((va) => {
            let code = va
            let btn: GameButton = this[`_btn_${code}`]
            let node = btn.node.children[0].children[1]
            NoticeMgr.Ins.addNoticeListener(NoticeType.ALL_ACTIVITY[code], node)

        })

        this._updateRewards()
        //@ts-ignore
        let open = ActivityModule.Ins.isOpen(3016)
        this._btn_3016.node.active = open
        // this._box1.active = open


    }


    private _onDataChange(source: ActivityModule, args: any[]) {
        let code = args[0] ?? undefined
        if (code == 2019) {
            this._updateRewards()
        }
        else if(code==3016){
            //@ts-ignore
            let open = ActivityModule.Ins.isOpen(3016)
            this._btn_3016.node.active = open
        }
    }

    addEvents() {
        super.addEvents()
        ActivityModule.Ins.addListener(ActivityModuleEventType.DATA_UPDATE, this._onDataChange, this)
        ActivityModule.Ins.addListener(ActivityModuleEventType.ON_OPE_CB, this._commonOperationHandle, this)

        this._btn_close.addListener(BtnEventType.OnTouchTap, this.close, this)
        this._btn_378.addListener(BtnEventType.OnTouchEnd, this._onBtn378Tap, this)

        this._btn_1042.addListener(BtnEventType.OnTouchEnd, this._onBtn1042Tap, this)
        this._btn_1041.addListener(BtnEventType.OnTouchEnd, this._onBtn1041Tap, this)
        this._btn_2019.addListener(BtnEventType.OnTouchEnd, this._onBtn2019Tap, this)
        this._btn_2068.addListener(BtnEventType.OnTouchEnd, this._onBtn2068Tap, this)
        this._btn_1043.addListener(BtnEventType.OnTouchEnd, this._onBtn1043Tap, this)
        this._btn_2020.addListener(BtnEventType.OnTouchEnd, this._onBtn2020Tap, this)
        this._btn_3016.addListener(BtnEventType.OnTouchEnd, this._onBtn3016Tap, this)
        // this._btn_3016.addListener(BtnEventType.OnTouchEnd, this._onBtn3016Tap, this)
        this._btn_3018.addListener(BtnEventType.OnTouchEnd, this._onBtn3018Tap, this)
        this._btn_reset.addListener(BtnEventType.OnTouchEnd, this._onBtnResetTap, this)
        this._gp_19_rewards.node.on(cc.Node.EventType.TOUCH_END, this._onBtn19RewardTap, this)
        this._gp_19_rewards.node.on(cc.Node.EventType.CHILD_ADDED, this._onGp19ChildAddFunc, this)

        this._clickNode.on(cc.Node.EventType.TOUCH_END, this._onBtn2019Tap, this)

        let node = this._btn_reset.node.children[0].children[1]
        NoticeMgr.Ins.addNoticeListener(NoticeType.RESETENTRANCE, node)

        this.axTween && this.axTween.start()
        this.boxTween.forEach(e => {
            e.start()
        })

    }

    removeEvents() {
        super.removeEvents()
        ActivityModule.Ins.removeListener(ActivityModuleEventType.DATA_UPDATE, this._onDataChange, this)
        ActivityModule.Ins.removeListener(ActivityModuleEventType.ON_OPE_CB, this._commonOperationHandle, this)
        this._btn_close.removeListener(BtnEventType.OnTouchTap, this.close, this)
        this._btn_378.removeListener(BtnEventType.OnTouchEnd, this._onBtn378Tap, this)

        this._btn_1042.removeListener(BtnEventType.OnTouchEnd, this._onBtn1042Tap, this)
        this._btn_1041.removeListener(BtnEventType.OnTouchEnd, this._onBtn1041Tap, this)
        this._btn_2019.removeListener(BtnEventType.OnTouchEnd, this._onBtn2019Tap, this)
        this._btn_2068.removeListener(BtnEventType.OnTouchEnd, this._onBtn2068Tap, this)
        this._btn_1043.removeListener(BtnEventType.OnTouchEnd, this._onBtn1043Tap, this)
        this._btn_2020.removeListener(BtnEventType.OnTouchEnd, this._onBtn2020Tap, this)
        this._btn_3016.removeListener(BtnEventType.OnTouchEnd, this._onBtn3016Tap, this)
        // this._btn_3016.removeListener(BtnEventType.OnTouchEnd, this._onBtn3016Tap, this)
        this._btn_3018.removeListener(BtnEventType.OnTouchEnd, this._onBtn3018Tap, this)
        this._btn_reset.removeListener(BtnEventType.OnTouchEnd, this._onBtnResetTap, this)
        this._gp_19_rewards.node.off(cc.Node.EventType.TOUCH_END, this._onBtn19RewardTap, this)
        this._clickNode.off(cc.Node.EventType.TOUCH_END, this._onBtn2019Tap, this)


        this._gp_19_rewards.node.off(cc.Node.EventType.CHILD_ADDED, this._onGp19ChildAddFunc, this)


        NoticeMgr.Ins.removeNoticeListener(NoticeType.RESETENTRANCE)
        this._codeArr.forEach((va) => {
            NoticeMgr.Ins.removeNoticeListener(NoticeType.ALL_ACTIVITY[va])
        })
        this.axTween && this.axTween.stop()
        this.boxTween.forEach(e => {
            e.stop()
        })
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
    private _onBtn1042Tap() {
        //@ts-ignore
        ActivityModule.Ins.openViewByCode(1042)
    }

    private _onBtn378Tap() {
        ActivityModule.Ins.openViewByCode(EActivityType_Activity_Enum.SweetAndSalty)
    }

    private _onBtn1041Tap() {
        //@ts-ignore
        ActivityModule.Ins.openViewByCode(1041)
    }

    private _onBtn2019Tap() {
        //@ts-ignore
        ActivityModule.Ins.openViewByCode(2019)
    }
    private _onBtn2068Tap() {
        //@ts-ignore
        ActivityModule.Ins.openViewByCode(2068)
    }
    private _onBtn1043Tap() {
        //@ts-ignore
        ActivityModule.Ins.openViewByCode(1043)
    }
    private _onBtn2020Tap() {
        //@ts-ignore
        ActivityModule.Ins.openViewByCode(2020)
    }
    private _onBtn3016Tap() {
        //@ts-ignore
        ActivityModule.Ins.openViewByCode(3016)
    }
    // private _onBtn3016Tap() {
    //     //@ts-ignore
    //     ActivityModule.Ins.openViewByCode(3016)
    // }
    private _onBtn3018Tap() {
        //@ts-ignore
        ActivityModule.Ins.openViewByCode(3018)
    }

    private _onBtnResetTap() {

        let codeArr = [1361, 3338]
        UIMgr.Ins.open(CommonTabbarEntrance, UILayerType.View, { codeArr: codeArr })
    }

    private _updateRewards() {

        //@ts-ignore
        let data = ActivityModule.Ins.getData(2019)
        if (!data) {
            return
        }
        let rewards: number[][] = data.rewards || []

        let arr: IChosenItemDataInfo[] = []

        for (let index in rewards) {
            if ((+index) >= this._pos.length)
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

    destroy() {
        super.destroy()

        this.axTween && this.axTween.stop()
        this.axTween = undefined

        this.boxTween.forEach(e => {
            e.stop()
        })
        this.boxTween = []
    }

    private _onBtn19RewardTap() {

        //@ts-ignore
        let data = ActivityModule.Ins.getData(2019)
        let rewards: number[][] = []
        if (data && data.rewards) {
            rewards = data.rewards
        }

        if (Object.keys(rewards).length <= 0) {
            PopMgr.Ins.show(`当前无粽子奖励`)
            return
        }

        ActivityModule.Ins.getCommonReward({
            code: 2019,
        })
    }

    private _commonOperationHandle(source: any, args: any[]) {
        let code = args && args[0][0].code
        if (!code || code != 2019) return
        let s2c: DoCommonOperationR_Activity_S2C | GetCommonRewardR_Activity_S2C = args[1]
        EntityDataParser.Ins.handleClientRewardAndCost(s2c.clientReward, (<any>s2c).clientCost, true);
    }




}