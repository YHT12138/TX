import { off } from "process";
import { ListView } from "../../../../component/ui/list/ListView";
import { UIMgr } from "../../../../core/manager/UIMgr";
import { RefClass } from "../../../../extension/basecore/RefDecorator"
import { BtnEventType } from "../../../../extension/components/GameBtn/BtnEventType";
import { GameButton } from "../../../../extension/game/GameButton";
import { GameLabel } from "../../../../extension/game/GameLabel";
import { GameSprite } from "../../../../extension/game/GameSprite";
import { UILayerType } from "../../../../extension/view/types/UILayerType";
import { DoCommonOperationR_Activity_S2C, DoCommonOperation_Activity_C2S, EActivityType_Activity_Enum, GetCommonRewardR_Activity_S2C } from "../../../../proxy/proto/ActivityProto";
import { CommonButtonComponent } from "../../../common/component/CommonButtonComponent";
import { EntityDataParser } from "../../../common/entites/EntityDataParser";
import { ActivityModule } from "../../ActivityModule";
import { ActivityBaseView } from "../../base/ActivityBaseView";
import { ActivityModuleEventType } from "../../types/ActivityModuleEventType";
import { ActView337EndView } from "../chess/ActView337EndView";
import { FlyTips } from "../flyMoon/FlyTips";
import { JumpViewComp, JumpViewGameState } from "./JumpViewComp";



@RefClass
export class ActView71 extends ActivityBaseView {
    private _bg_111: GameSprite;

    private button_start: GameButton;
    private LabelScoreH: GameLabel;
    private node_power: cc.Node;
    private game_info: cc.Node;
    private sp_mark_line: cc.Node;
    private _TipsList: ListView;

    private scroll: cc.ScrollView;
    private gp_reward: ListView;

    private allConfig: any;
    private totleMark: number = 1;
    private _playing: boolean = false;
    private game: JumpViewComp;

    private _curScore = 0

    private _close_btn: CommonButtonComponent;

    public init(root: cc.Node): void {
        super.init(root)

        this.node_power = this.ResBase.getNode("node_power");
        this.sp_mark_line = this.ResBase.getNode("sp_mark_line");
        this.LabelScoreH = this.ResBase.getComponent("LabelScoreH", GameLabel);
        this.gp_reward = this.ResBase.getComponent("gp_reward", ListView);
        this.game_info = this.ResBase.getNode("game_info");

        this.scroll = this.ResBase.getComponent("scroll", cc.ScrollView);
        this.button_start = this.ResBase.getComponent("BtnStart", GameButton);
        this._TipsList = this.ResBase.getComponent("TipsList", ListView);
        this._TipsList.setItemComponent(FlyTips);
        this.game = this.ResBase.getComponent("jumpGameView", JumpViewComp);
        this._bg_111 = this.ResBase.getComponent("bg_111", GameSprite);
        this._close_btn = this.ResBase.getComponent("close_btn", CommonButtonComponent);
    }

    constructor() {
        super()
        this.skinName = 'activity/prefabs/views/jumpGame/jumpGameView'
    }

    public initRunData(args?: any): void {
    }

    updateView(params?: any) {
        super.updateView(params);

        let info = this.info;
        let data = this.data;
        if (!info || !data) return;

        this.allConfig = JSON.parse(info.content);
        let bgImg = this.allConfig[1][7] || 'sdj_bg_tyt';
        this._bg_111.source = `activity/ui/71/ui/${bgImg}`;

        let len = this.allConfig[0].length;
        this.totleMark = this.allConfig[0][len - 1][1];

        if (params && params.activityCode) {
            //新游戏
            this._playing = false;
        }

        console.log("开始", info, this.allConfig, data);

        if (!this._playing) {
            this.game_info.active = true;
            this.game.outGame();
            this.updateInfo();
        } else {
            this.game_info.active = false;
            this.playGame();
        }
        this.game.game_start(this.allConfig[1], this.finish.bind(this));
        this.game.gameType = JumpViewGameState.over

    }

    public onDataUpdate(source: any, args: any[]) {
        let code = args && args[0];
        if (!code || code != this.code) return;

        this.myUpdata();

    }



    myUpdata() {

        let info = this.info;
        let data = this.data;
        if (!info || !data) return;

        this.allConfig = JSON.parse(info.content);

        let len = this.allConfig[0].length;
        this.totleMark = this.allConfig[0][len - 1][1];



        console.log("开始", info, this.allConfig, data);

        if (!this._playing) {
            this.game_info.active = true;
            this.game.outGame();
            this.updateInfo();
        } else {
            this.game_info.active = false;
            this.playGame();
        }
        // this.game.game_start(this.allConfig[1], this.finish.bind(this));
        this.game.gameType = JumpViewGameState.over
    }


    private updateInfo() {
        this.LabelScoreH.string = this.data.hGrade || 0;

        //说明
        this._TipsList.dataProvider = this.allConfig[1][6];

        //奖励

        let rewards = []
        for (let i = 0; i < this.allConfig[0].length; i++) {
            let p = this.allConfig[0][i];
            rewards.push({
                reward: { type: p[2][0][0], code: p[2][0][1], num: p[2][0][2] },
                mark: p[1]
            })
        }

        this.gp_reward.dataProvider = rewards;
        setTimeout(() => {
            //手动偏移
            let t = this.data.hGrade || 0;
            let allWidth = this.scroll.content.width;
            let w = this.scroll.node.width
            let x = this.scroll.content.x;
            let offset = this.scroll.getScrollOffset();
            let curX = t / this.totleMark * allWidth - 100;
            let offsetX = curX - (w * 0.5);

            this.scroll.scrollToOffset(cc.v2(Math.max(curX, 0), offset.y))

            this.onScroll();


        }, 100)

    }

    private playGame() {
        this.game.gameType = JumpViewGameState.play
    }

    private finish(ret: number) {

        // if(ret){
        // 	this._effect.source = "activity/ui/3017/spine/ui/ui_shijiebei_sl"
        // 	this._effect.play("ui_shijiebei_sl", false, true)
        // 	this._mark ++;
        // }else{
        // 	this._effect.source = "activity/ui/3017/spine/ui/ui_shijiebei_sb"
        // 	this._effect.play("ui_shijiebei_sb", false, true)
        // 	this._leftGold--;
        // }
        this._curScore = ret
        setTimeout(() => {
            this._playing = false;
            let a: DoCommonOperation_Activity_C2S = {
                code: this.code,
                jsonArgs: JSON.stringify({ grade: ret })
            }
            ActivityModule.Ins.doCommonOperation(a);
        }, 100)
    }

    addEvents() {
        super.addEvents()
        this._close_btn.addListener(BtnEventType.OnTouchEnd, this.close, this);
        this.button_start.addListener(BtnEventType.OnTouchTap, this.onStart, this);
        this.scroll.node.on("scrolling", this.onScroll, this);
        this.scroll.node.on("scroll-ended", this.onScroll, this);

        ActivityModule.Ins.addListener(ActivityModuleEventType.ON_OPE_CB, this.commonOperationHandle_17, this)
        ActivityModule.Ins.addListener(ActivityModuleEventType.DATA_UPDATE, this.onDataUpdate, this)
    }

    removeEvents() {
        super.removeEvents()
        this._close_btn.removeListener(BtnEventType.OnTouchEnd, this.close, this);
        this.button_start.removeListener(BtnEventType.OnTouchTap, this.onStart, this);
        this.scroll.node.off("scrolling", this.onScroll, this);
        this.scroll.node.off("scroll-ended", this.onScroll, this);

        ActivityModule.Ins.removeListener(ActivityModuleEventType.ON_OPE_CB, this.commonOperationHandle_17, this)
        ActivityModule.Ins.removeListener(ActivityModuleEventType.DATA_UPDATE, this.onDataUpdate, this)
    }

    private onScroll() {
        let t = this.data.hGrade || 0;

        let allWidth = this.scroll.content.width;
        let w = this.scroll.node.width
        let x = this.scroll.content.x;
        let offset = this.scroll.getScrollOffset();


        let curX = t / this.totleMark * allWidth;
        let curW = curX + offset.x - 17
        curW = Math.max(curW, 0);
        curW = Math.min(curW, w + 47);
        this.sp_mark_line.width = curW;

        // console.log("滚动改过",  t, allWidth, w, x, offset.x);
    }

    private onStart() {
        this.game.game_start(this.allConfig[1], this.finish.bind(this));
        this.game_info.active = false;
        this._playing = true;
        this.playGame();
    }

    public commonOperationHandle_17(source: any, args: any[]) {
        let code = args && args[0][0].code
        if (!code || code != this.code) return
        let s2c: DoCommonOperationR_Activity_S2C | GetCommonRewardR_Activity_S2C = args[1]
        EntityDataParser.Ins.handleClientRewardAndCost(s2c.clientReward, (<any>s2c).clientCost, false);
        let a = {
            reward: s2c.clientReward,

            num: this._curScore
        }
        UIMgr.Ins.open(ActView337EndView, UILayerType.View, a)
    }
}