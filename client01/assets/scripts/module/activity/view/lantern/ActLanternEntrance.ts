/*
 * @Descripttion:
 * @version:
 * @Author: yf
 * @Date: 2022-08-29 13:41:46
 * @LastEditors: yf
 * @LastEditTime: 2023-01-12 16:50:24
 */

import { REWARD_STATUS } from "../../../../core/constant/ClientEnum";
import { GeneralConfig } from "../../../../core/constant/GeneralConfig";
import { PopMgr } from "../../../../core/popMessage/PopMgr";
import { ResPathUtils } from "../../../../core/utils/ResPathUtils";
import { RefClass } from "../../../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../../../extension/components/GameBtn/BtnEventType";
import { GameButton } from "../../../../extension/game/GameButton";
import { GameSprite } from "../../../../extension/game/GameSprite";
import { DoCommonOperationR_Activity_S2C, EActivityType_Activity_Enum, GetCommonRewardR_Activity_S2C } from "../../../../proxy/proto/ActivityProto";
import { CommonButtonComponent } from "../../../common/component/CommonButtonComponent";
import { EntityDataParser } from "../../../common/entites/EntityDataParser";
import { NoticeMgr } from "../../../notice/NoticeMgr";
import { NoticeType } from "../../../notice/NoticeType";
import { ActivityModule } from "../../ActivityModule";
import { ActivityBaseView } from "../../base/ActivityBaseView";
import { ActivityModuleEventType } from "../../types/ActivityModuleEventType";

@RefClass
export class ActLanternEntrance extends ActivityBaseView {
    private _btn_19: GameButton;
    private _gp_19_rewards: GameButton;
    private _btn_20: GameButton;
    private _btn_7006: GameButton;
    private _btn_7010: GameButton;
    private _btn_18: GameButton;
    private _btn_17: GameButton;
    private _btn_close: CommonButtonComponent;
    private _btn_1016: GameButton;
    private _btn_68: GameButton;
    private _btn_43: GameButton;


    private boxTween: cc.Tween[] = []
    private boxPos: number[][] = []

    public constructor() {
        super()
        this.skinName = "activity/prefabs/views/lantern/ActLanternEntrance"
        this.isOpaque = true
    }
    public init(root: cc.Node) {
        super.init(root)
        this._btn_19 = this.ResBase.getComponent("btn_19", GameButton);
        this._gp_19_rewards = this.ResBase.getComponent("gp_19_rewards", GameButton);
        this._btn_20 = this.ResBase.getComponent("btn_20", GameButton);
        this._btn_7006 = this.ResBase.getComponent("btn_7006", GameButton);
        this._btn_7010 = this.ResBase.getComponent("btn_7010", GameButton);
        this._btn_18 = this.ResBase.getComponent("btn_18", GameButton);
        this._btn_17 = this.ResBase.getComponent("btn_17", GameButton);
        this._btn_close = this.ResBase.getComponent("btn_close", CommonButtonComponent);
        this._btn_68 = this.ResBase.getComponent("btn_68", GameButton);

        this._btn_1016 = this.ResBase.getComponent("btn_1016", GameButton);

        this._btn_43 = this.ResBase.getComponent("btn_43", GameButton);
    }

    public initRunData() {
    }

    public updateView(params?) {
        // this._updateAx()
        this._updateRewards()
        this._updateLanternBg()

        //this._btn_1016.node.active = ActivityModule.Ins.isOpen(EActivityType_Activity_Enum.LanternNewRole)
    }

    private _updateRewards() {
        let info = ActivityModule.Ins.getInfo(EActivityType_Activity_Enum.LanternPray)
        let config = info.config
        let data = ActivityModule.Ins.getData(EActivityType_Activity_Enum.LanternPray)
        let rewards: number[][] = data.rewards || []

        //for (let i = 0; i < 11; i++) {
            let child = this._gp_19_rewards.node.children[0]
            if (child) {
                let img_bg = child.getComponent(GameSprite)
                let img_fuzi = child.children[0].getComponent(GameSprite)
                let img_icon = child.children[1].getComponent(GameSprite)
                // let img_qipao = child.children[2].getComponent(GameSprite)
                let e = rewards[0]
                if (e) {
                    img_icon.node.active = true
                    let config = GeneralConfig.getEntityConfigByCode(e[0], e[1])
                    //img_icon.source = ResPathUtils.getShuzhiPath(config.icon)
                } else {
                    img_icon.node.active = false
                    img_icon.source = ""
                }
            }
        //}

    }

    private _updateLanternBg() {

        let info = ActivityModule.Ins.getInfo(EActivityType_Activity_Enum.LanternPray)
        let config = info.config
        let data = ActivityModule.Ins.getData(EActivityType_Activity_Enum.LanternPray)


        let cdCodeL = data.cdCodeL || []

        let bestCode = 0
        let minCd = Number.MAX_SAFE_INTEGER
        for (let index in config[1]) {
            let item = config[1][index]
            let code = item[0]
            let cd = item[1]

            let status = REWARD_STATUS.UNAVAILABLE
            if (cdCodeL.indexOf(code) >= 0) {
                status = REWARD_STATUS.AVAILABLE
            }

            if (status == REWARD_STATUS.AVAILABLE) {
                if (cd < minCd) {
                    bestCode = code
                    minCd = cd
                }
            }

        }

        let imgSource = `activity/ui/lantern/entrance/auto/common_icon_dadenglong${bestCode}.png`
        //for (let i = 0; i < 11; i++) {
            // let child = this._gp_19_rewards.node.children[0]
            // if (child) {
            //     let img_bg = child.getComponent(GameSprite)
            //     img_bg.source = imgSource
            // }
        //}
    }

    private _onDataChange(source: ActivityModule, args: any[]) {
        let code = args[0]
        if (code == EActivityType_Activity_Enum.LanternPray) {
            this._updateRewards()
            this._updateLanternBg()
        } else if (code == EActivityType_Activity_Enum.LanternNewRole) {
            //this._btn_1016.node.active = ActivityModule.Ins.isOpen(EActivityType_Activity_Enum.LanternNewRole)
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
        this._btn_43.addListener(BtnEventType.OnTouchTap, this._openStore, this)
        this._btn_68.addListener(BtnEventType.OnTouchTap, this._onBtn68Tap, this)


        this._gp_19_rewards.getComponent(GameButton).addListener(BtnEventType.OnTouchTap, this._onBtn19RewardTap, this)

        ActivityModule.Ins.addListener(ActivityModuleEventType.DATA_UPDATE, this._onDataChange, this)
        ActivityModule.Ins.addListener(ActivityModuleEventType.ON_OPE_CB, this.commonOperationHandle, this)

        NoticeMgr.Ins.addNoticeListener(NoticeType.ALL_ACTIVITY[EActivityType_Activity_Enum.LanternDailyCommonTask], this._btn_20.node.children[0], { x: 25, y: 70 })
        NoticeMgr.Ins.addNoticeListener(NoticeType.ALL_ACTIVITY[EActivityType_Activity_Enum.LanternCommonTask], this._btn_7010.node.children[0], { x: 25, y: 70 })
        NoticeMgr.Ins.addNoticeListener(NoticeType.ALL_ACTIVITY[EActivityType_Activity_Enum.TangYuanEating], this._btn_18.node.children[0], { x: 25, y: 70 })
        NoticeMgr.Ins.addNoticeListener(NoticeType.ALL_ACTIVITY[EActivityType_Activity_Enum.SnowmanJump], this._btn_17.node.children[0], { x: 25, y: 70 })
        NoticeMgr.Ins.addNoticeListener(NoticeType.ALL_ACTIVITY[EActivityType_Activity_Enum.LanternTimeLimitGift], this._btn_7006.node.children[0], { x: 25, y: 70 })
        NoticeMgr.Ins.addNoticeListener(NoticeType.ALL_ACTIVITY[EActivityType_Activity_Enum.LanternDailyLogin], this._btn_68.node.children[0], { x: 25, y: 70 })
        NoticeMgr.Ins.addNoticeListener(NoticeType.ALL_ACTIVITY[EActivityType_Activity_Enum.LanternFestivalEnvoy], this._btn_43.node.children[0], { x: 25, y: 70 })
        NoticeMgr.Ins.addNoticeListener(NoticeType.ALL_ACTIVITY[EActivityType_Activity_Enum.ChristmasWeekCard], this._btn_1016.node.children[0], { x: 25, y: 70 })


        if (this.boxTween.length <= 0) {
            //for (let i = 0; i < 11; i++) {
                let child = this._gp_19_rewards.node.children[0]
                if (child) {
                    let img_icon = child.children[1]
                    let tween = cc.tween(img_icon).to(1.2, { y: img_icon.y - 7 }).to(1.2, { y: img_icon.y + 7 }).union().repeatForever()
                    this.boxTween.push(tween)
                }
            //}
        }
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
        this._btn_43.removeListener(BtnEventType.OnTouchTap, this._openStore, this)
        this._btn_68.removeListener(BtnEventType.OnTouchTap, this._onBtn68Tap, this)

        this._gp_19_rewards.getComponent(GameButton).removeListener(BtnEventType.OnTouchTap, this._onBtn19RewardTap, this)

        ActivityModule.Ins.removeListener(ActivityModuleEventType.DATA_UPDATE, this._onDataChange, this)
        ActivityModule.Ins.removeListener(ActivityModuleEventType.ON_OPE_CB, this.commonOperationHandle, this)

        NoticeMgr.Ins.removeNoticeListener(NoticeType.ALL_ACTIVITY[EActivityType_Activity_Enum.LanternDailyCommonTask])
        NoticeMgr.Ins.removeNoticeListener(NoticeType.ALL_ACTIVITY[EActivityType_Activity_Enum.LanternCommonTask])
        NoticeMgr.Ins.removeNoticeListener(NoticeType.ALL_ACTIVITY[EActivityType_Activity_Enum.TangYuanEating])
        NoticeMgr.Ins.removeNoticeListener(NoticeType.ALL_ACTIVITY[EActivityType_Activity_Enum.SnowmanJump])
        NoticeMgr.Ins.removeNoticeListener(NoticeType.ALL_ACTIVITY[EActivityType_Activity_Enum.LanternTimeLimitGift])
        NoticeMgr.Ins.removeNoticeListener(NoticeType.ALL_ACTIVITY[EActivityType_Activity_Enum.LanternDailyLogin])
        NoticeMgr.Ins.removeNoticeListener(NoticeType.ALL_ACTIVITY[EActivityType_Activity_Enum.LanternFestivalEnvoy])
        NoticeMgr.Ins.removeNoticeListener(NoticeType.ALL_ACTIVITY[EActivityType_Activity_Enum.ChristmasWeekCard])

        this.boxTween.forEach(e => {
            e.stop()
        })
    }

    private _openStore() {
        // let shopType = 36
        // ShopModule.Ins.getShopInfo(shopType, () => {
        //     let shopWorkConfig = ShopWorkLO.get(shopType)
        //     if (shopWorkConfig) {
        //         UIMgr.Ins.open(MidAutumnStoreView, UILayerType.View, { workType: shopWorkConfig.workType });
        //     }
        // });
        ActivityModule.Ins.openViewByCode(EActivityType_Activity_Enum.LanternFestivalEnvoy)
    }

    private _onBtn17Tap() {
        ActivityModule.Ins.openViewByCode(EActivityType_Activity_Enum.SnowmanJump);
    }

    private _onBtn18Tap() {
        ActivityModule.Ins.openViewByCode(EActivityType_Activity_Enum.TangYuanEating)
    }

    private _onBtn19Tap() {
        ActivityModule.Ins.openViewByCode(EActivityType_Activity_Enum.LanternPray)
    }
    private _onBtn19RewardTap() {
        let info = ActivityModule.Ins.getInfo(EActivityType_Activity_Enum.LanternPray)
        let data = ActivityModule.Ins.getData(EActivityType_Activity_Enum.LanternPray)
        let rewards: number[][] = data.rewards || []
        if (Object.keys(rewards).length <= 0) {
            PopMgr.Ins.show(`当前无奖励`)
            return
        }

        ActivityModule.Ins.getCommonReward({
            code: EActivityType_Activity_Enum.LanternPray,
        })
    }
    private _onBtn20Tap() {
        ActivityModule.Ins.openViewByCode(EActivityType_Activity_Enum.LanternDailyCommonTask)
    }

    private _onBtn7010Tap() {
        ActivityModule.Ins.openViewByCode(EActivityType_Activity_Enum.LanternCommonTask)
    }

    private _onBtn7006Tap() {
        ActivityModule.Ins.openViewByCode(EActivityType_Activity_Enum.LanternTimeLimitGift)
    }

    private _onBtn1016Tap() {
        ActivityModule.Ins.openViewByCode(EActivityType_Activity_Enum.ChristmasWeekCard)
    }


    public commonOperationHandle(source: any, args: any[]) {
        let code = args && args[0][0].code
        if (!code || code != EActivityType_Activity_Enum.LanternPray) return
        let s2c: DoCommonOperationR_Activity_S2C | GetCommonRewardR_Activity_S2C = args[1]
        EntityDataParser.Ins.handleClientRewardAndCost(s2c.clientReward, (<any>s2c).clientCost, true);
    }

    destroy() {
        super.destroy()


        this.boxTween.forEach(e => {
            e.stop()
        })
        this.boxTween = []
    }


    private _onBtn68Tap() {
        ActivityModule.Ins.openViewByCode(EActivityType_Activity_Enum.LanternDailyLogin)
    }
}