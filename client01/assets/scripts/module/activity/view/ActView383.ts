/*
 * @Descripttion:
 * @version:
 * @Author: yf
 * @Date: 2023-08-09 10:37:53
 * @LastEditors: yf
 * @LastEditTime: 2023-08-16 10:17:08
 */

import { VoidDungeonLO } from "../../../config/VoidDungeonLO";
import { VoidDungeonPoolLO } from "../../../config/VoidDungeonPoolLO";
import { UIMgr } from "../../../core/manager/UIMgr";
import { Dictionary } from "../../../extension/basecore/Dictionary";
import { RefClass } from "../../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../../extension/components/GameBtn/BtnEventType";
import { GameLabel } from "../../../extension/game/GameLabel";
import { GameSprite } from "../../../extension/game/GameSprite";
import { UILayerType } from "../../../extension/view/types/UILayerType";
import { CommonButtonComponent } from "../../common/component/CommonButtonComponent";
import { HandBookHeroDetailView } from "../../hand_book/HandBookHeroDetailView";
import { HeroModule } from "../../hero/HeroModule";
import { HeroVoidChallengeLevelPanel } from "../../hero/heroVoid/HeroVoidChallengeLevelPanel";
import { ActivityModule } from "../ActivityModule";
import { ActivityBaseView } from "../base/ActivityBaseView";
import { ActivityModuleEventType } from "../types/ActivityModuleEventType";

@RefClass
export class ActView383 extends ActivityBaseView {
    private _im_bg: GameSprite;
    private _btn_handbook: CommonButtonComponent;
    private _lb_time: GameLabel;
    private _btn_1: CommonButtonComponent;
    private _btn_2: CommonButtonComponent;
    private _im_notice1: GameSprite;
    private _im_notice2: GameSprite;
    private _lb_entrance1: GameLabel;
    private _lb_entrance2: GameLabel;

    public constructor() {
        super();
        this.skinName = "activity/prefabs/views/ActView383";
    }

    public init(root: cc.Node): void {
        super.init(root);
        this._im_bg = this.ResBase.getComponent("im_bg", GameSprite);
        this._btn_handbook = this.ResBase.getComponent("btn_handbook", CommonButtonComponent);
        this._lb_time = this.ResBase.getComponent("lb_time", GameLabel);
        this._btn_1 = this.ResBase.getComponent("btn_1", CommonButtonComponent);
        this._btn_2 = this.ResBase.getComponent("btn_2", CommonButtonComponent);

        this._im_notice1 = this.ResBase.getComponent("im_notice1", GameSprite);
        this._im_notice2 = this.ResBase.getComponent("im_notice2", GameSprite);

        this._lb_entrance1 = this.ResBase.getComponent("lb_entrance1", GameLabel);
        this._lb_entrance2 = this.ResBase.getComponent("lb_entrance2", GameLabel);
    }

    public addEvents() {
        super.addEvents();
        this._btn_1.addListener(BtnEventType.OnTouchTap, this._onBtn1Tap, this)
        this._btn_2.addListener(BtnEventType.OnTouchTap, this._onBtn2Tap, this)

        this._btn_handbook.addListener(BtnEventType.OnTouchTap, this._onBtnHandbookTap, this)

        ActivityModule.Ins.addListener(ActivityModuleEventType.ON_OPE_CB, this.commonOperationHandle, this);
        ActivityModule.Ins.addListener(ActivityModuleEventType.DATA_UPDATE, this.onDataUpdate, this);

    }

    public removeEvents() {
        super.removeEvents();
        this._btn_1.removeListener(BtnEventType.OnTouchTap, this._onBtn1Tap, this)
        this._btn_2.removeListener(BtnEventType.OnTouchTap, this._onBtn2Tap, this)
        this._btn_handbook.removeListener(BtnEventType.OnTouchTap, this._onBtnHandbookTap, this)

        ActivityModule.Ins.removeListener(ActivityModuleEventType.ON_OPE_CB, this.commonOperationHandle, this);
        ActivityModule.Ins.removeListener(ActivityModuleEventType.DATA_UPDATE, this.onDataUpdate, this);

    }

    public updateView(arg?: any): void {
        super.updateView(arg);


        this.decorateTimer(this._lb_time)

        let info = this.info
        let config = info.config

        this._im_bg.source = `activity/ui/383/${config[0]}`
        this._btn_1.icon.source = `activity/ui/383/auto/${config[1][0]}`
        this._btn_2.icon.source = `activity/ui/383/auto/${config[2][0]}`
        this._lb_entrance1.string = config[1][2] || "试 炼"
        this._lb_entrance2.string = config[2][2] || "试 炼"

        {
            let type = info.config[1][1]
            let voidDungeonConfig = VoidDungeonLO.store
            let hasGet = HeroModule.Ins.voidDungeonInfo.info?.dungeonRewardDt || (new Dictionary())
            let notice = false
            voidDungeonConfig.foreach((key, value) => {
                if (notice) return
                if (value.type == type) {
                    if (!hasGet.getValue(value.id)) {
                        notice = true
                    }
                }
            })
            this._im_notice1.node.active = notice
        }
        {
            let type = info.config[2][1]
            let voidDungeonConfig = VoidDungeonLO.store
            let hasGet = HeroModule.Ins.voidDungeonInfo.info?.dungeonRewardDt || (new Dictionary())
            let notice = false
            voidDungeonConfig.foreach((key, value) => {
                if (notice) return
                if (value.type == type) {
                    if (!hasGet.getValue(value.id)) {
                        notice = true
                    }
                }
            })
            this._im_notice2.node.active = notice
        }

        if (arg && arg.lastBattleId) {
            let config = VoidDungeonLO.get(arg.lastBattleId)
            if (config) {
                UIMgr.Ins.open(HeroVoidChallengeLevelPanel, UILayerType.View, { type: config.type })
            }
        }

    }


    private _onBtnHandbookTap() {
        let info = this.info
        let type1 = info.config[2][1]
        let type2 = info.config[1][1]
        let voidDungeonConfig = VoidDungeonLO.store

        let voidHeroid = []
        voidDungeonConfig.foreach((key, value) => {
            if (value.type == type1 || value.type == type2) {
                if (voidHeroid.indexOf(value.voidHeroid) < 0) {
                    voidHeroid.push(value.voidHeroid)
                }
            }
        })
        let data = []
        voidHeroid.forEach(id => {
            let config = VoidDungeonPoolLO.get(id)
            data.push({
                code: config.code,
                type: 2,
            })
        })
        UIMgr.Ins.open(HandBookHeroDetailView, UILayerType.View, { mutilData: data })
    }

    private _onBtn1Tap() {
        let type = this.info.config[1][1]
        UIMgr.Ins.open(HeroVoidChallengeLevelPanel, UILayerType.View, { type: type })
    }

    private _onBtn2Tap() {
        let type = this.info.config[2][1]
        UIMgr.Ins.open(HeroVoidChallengeLevelPanel, UILayerType.View, { type: type })
    }
}