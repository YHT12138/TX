/*
 * @Descripttion:
 * @version:
 * @Author: yf
 * @Date: 2023-03-09 14:29:31
 * @LastEditors: yf
 * @LastEditTime: 2023-03-13 11:06:27
 */

import { ListView } from "../../../../component/ui/list/ListView";
import { UIMgr } from "../../../../core/manager/UIMgr";
import { RefClass } from "../../../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../../../extension/components/GameBtn/BtnEventType";
import { GameLabel } from "../../../../extension/game/GameLabel";
import { GameSprite } from "../../../../extension/game/GameSprite";
import { UILayerType } from "../../../../extension/view/types/UILayerType";
import { DoCommonOperationR_Activity_S2C, DoCommonOperation_Activity_C2S, GetCommonRewardR_Activity_S2C } from "../../../../proxy/proto/ActivityProto";
import { CommonButtonComponent } from "../../../common/component/CommonButtonComponent";
import { EntityDataParser } from "../../../common/entites/EntityDataParser";
import { MGFlyBirdMainComponent, MGFlyBirdMainComponentEvent } from "../../../min_game/games/MinGameFlyBird/components/MGFlyBirdMainComponent";
import { ActivityModule } from "../../ActivityModule";
import { ActivityBaseView } from "../../base/ActivityBaseView";
import { ActivityModuleEventType } from "../../types/ActivityModuleEventType";
import { ActView337EndView } from "../chess/ActView337EndView";
import { FlyTips } from "../flyMoon/FlyTips";


@RefClass
export class ActView3071 extends ActivityBaseView {
    private _scroll: cc.ScrollView;
    private _gp_reward: ListView;
    private _sp_mark_line: GameSprite;
    private _lb_maxScore: GameLabel;

    private _lb_curGrade: GameLabel;
    private _gp_game: MGFlyBirdMainComponent;
    private _btn_begin: CommonButtonComponent;

    private _tipsList: ListView;

    private _rewardCount = 0
    constructor() {
        super();
        this.skinName = 'activity/prefabs/views/3071/ActView3071';
    }

    init(root: cc.Node): void {
        super.init(root);

        this._scroll = this.ResBase.getComponent("scroll", cc.ScrollView);
        this._gp_reward = this.ResBase.getComponent("gp_reward", ListView);
        this._sp_mark_line = this.ResBase.getComponent("sp_mark_line", GameSprite);
        this._lb_maxScore = this.ResBase.getComponent("lb_maxScore", GameLabel);

        this._lb_curGrade = this.ResBase.getComponent("lb_curGrade", GameLabel);
        this._gp_game = this.ResBase.getComponent("gp_game", MGFlyBirdMainComponent);
        this._btn_begin = this.ResBase.getComponent("btn_begin", CommonButtonComponent);

        this._tipsList = this.ResBase.getComponent("tipsList", ListView);
        this._tipsList.setItemComponent(FlyTips);

    }

    public initRunData(args?: any): void {
        this._gp_game.resetGame()
        this._lb_curGrade.string = this._gp_game.getFlyCount() + ""
    }

    protected addEvents() {
        super.addEvents();
        this._btn_begin.addListener(BtnEventType.OnTouchTap, this._onBtnBeginTap, this)

        this._scroll.node.on("scrolling", this._onScroll, this);
        this._scroll.node.on("scroll-ended", this._onScroll, this);

        this._gp_game.addListener(MGFlyBirdMainComponentEvent.CrossObstacle, this._onCrossObstacle, this)
        this._gp_game.addListener(MGFlyBirdMainComponentEvent.End, this._onEnd, this)


        ActivityModule.Ins.addListener(ActivityModuleEventType.ON_OPE_CB, this.commonOperationHandle, this)
        ActivityModule.Ins.addListener(ActivityModuleEventType.DATA_UPDATE, this.onDataUpdate, this)
    }

    protected removeEvents() {
        super.removeEvents();
        this._btn_begin.removeListener(BtnEventType.OnTouchTap, this._onBtnBeginTap, this)

        this._scroll.node.off("scrolling", this._onScroll, this);
        this._scroll.node.off("scroll-ended", this._onScroll, this);

        this._gp_game.removeListener(MGFlyBirdMainComponentEvent.CrossObstacle, this._onCrossObstacle, this)
        this._gp_game.removeListener(MGFlyBirdMainComponentEvent.End, this._onEnd, this)

        ActivityModule.Ins.removeListener(ActivityModuleEventType.ON_OPE_CB, this.commonOperationHandle, this)
        ActivityModule.Ins.removeListener(ActivityModuleEventType.DATA_UPDATE, this.onDataUpdate, this)
    }

    public updateView(params?: any): void {
        super.updateView(params);

        let info = this.info;
        let data = this.data;
        if (!info || !data) return;

        this._gp_game.resetGame()

        let config = this.info.config
        let len = config[0].length;
        this._rewardCount = config[0][len - 1][1];

        this._updateTopInfo();
        this._lb_curGrade.string = this._gp_game.getFlyCount() + ""
        this._tipsList.node.x = -this._tipsList.node.width / 2
        this._btn_begin.node.x = 0
    }



    private _updateTopInfo(): void {
        this._lb_maxScore.string = (this.data.hGrade || 0).toString();

        //说明
        let config = this.info.config
        this._tipsList.dataProvider = config[1][0];
        //奖励
        let rewards = []
        for (let i = 0; i < config[0].length; i++) {
            let p = config[0][i];
            rewards.push({
                reward: { type: p[2][0][0], code: p[2][0][1], num: p[2][0][2] },
                mark: p[1]
            })
        }

        this._gp_reward.dataProvider = rewards;
        setTimeout(() => {
            //手动偏移
            let t = this.data.hGrade || 0;
            let allWidth = this._scroll.content.width;
            let w = this._scroll.node.width
            let x = this._scroll.content.x;
            let offset = this._scroll.getScrollOffset();
            let curX = t / this._rewardCount * allWidth - 100;
            let offsetX = curX - (w * 0.5);

            this._scroll.scrollToOffset(cc.v2(Math.max(curX, 0), offset.y))

            this._onScroll();
        }, 100)
    }

    private _onScroll() {
        let t = this.data.hGrade || 0;

        let allWidth = this._scroll.content.width;
        let w = this._scroll.node.width
        let x = this._scroll.content.x;
        let offset = this._scroll.getScrollOffset();


        let curX = t / this._rewardCount * allWidth;
        let curW = curX + offset.x;
        curW = Math.max(curW, 0);
        curW = Math.min(curW, w + 47);
        this._sp_mark_line.node.width = curW;

        // console.log("滚动改过",  t, allWidth, w, x, offset.x);
    }

    public commonOperationHandle(source: any, args: any[]) {
        let code = args && args[0][0].code
        if (!code || code != this.code) return
        let s2c: DoCommonOperationR_Activity_S2C | GetCommonRewardR_Activity_S2C = args[1]
        EntityDataParser.Ins.handleClientRewardAndCost(s2c.clientReward, (<any>s2c).clientCost, false);
        let param = {
            reward: s2c.clientReward,
            unit: i18n`关`,
            num: this._gp_game.getFlyCount()
        }
        UIMgr.Ins.open(ActView337EndView, UILayerType.View, param)
    }

    private _onCrossObstacle() {
        this._lb_curGrade.string = this._gp_game.getFlyCount() + ""
    }

    private _onEnd() {
        this._gp_game.pauseGame()
        let param: DoCommonOperation_Activity_C2S = {
            code: this.code,
            jsonArgs: JSON.stringify({ grade: this._gp_game.getFlyCount() })
        }
        ActivityModule.Ins.doCommonOperation(param);
    }

    private _onBtnBeginTap() {
        this._gp_game.startGame()
        this._tipsList.node.x = -99999999
        this._btn_begin.node.x = -99999999
    }
}