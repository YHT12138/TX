import { ListView } from "../../../../component/ui/list/ListView";
import { UIMgr } from "../../../../core/manager/UIMgr";
import { RefClass } from "../../../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../../../extension/components/GameBtn/BtnEventType";
import { GameButton } from "../../../../extension/game/GameButton";
import { GameLabel } from "../../../../extension/game/GameLabel";
import { UILayerType } from "../../../../extension/view/types/UILayerType";
import { DoCommonOperationR_Activity_S2C, GetCommonRewardR_Activity_S2C } from "../../../../proxy/proto/ActivityProto";
import { EntityDataParser } from "../../../common/entites/EntityDataParser";
import { ActivityModule } from "../../ActivityModule";
import { ActivityBaseView } from "../../base/ActivityBaseView";
import { ActivityModuleEventType } from "../../types/ActivityModuleEventType";
import { ActView337EndView } from "../chess/ActView337EndView";
import { FlyTips } from "../flyMoon/FlyTips";
import { ActViewTowerEvn } from "./ActViewTowerEvn";
import { BackgroundComp } from "./BackgroundComp";
import { BlockComp } from "./BlockComp";
import { HookComp } from "./HookComp";
import { LineComp } from "./LineComp";
import { TowerGameConst } from "./TowerGameConst";
import { ActView1071EventType, TowerGame } from "./TowerGameModule";



@RefClass
export class ActView1071 extends ActivityBaseView {
    private _BG: BackgroundComp;
    private _gp_info: cc.Node;
    private _game: ActViewTowerEvn;
    private _BtnStart: GameButton;
    private _LabelTimes: GameLabel;
    private _TipsList: ListView;

    private _Label: GameLabel;
    private LabelScoreH: GameLabel;
    private sp_mark_line: cc.Node;
    private scroll: cc.ScrollView;
    private gp_reward: ListView;

    private _Hook: HookComp;
    private _Block: cc.Node;
    private _Line: LineComp;

    private allConfig: any;
    private totleMark: number = 1;

    constructor() {
        super();
        this.skinName = 'activity/prefabs/views/TowerGame/ActViewTowerGame';
    }

    init(root: cc.Node): void {
        super.init(root);

        this._gp_info = this.ResBase.getNode("gp_info");
        this._BG = this.ResBase.getComponent("BG", BackgroundComp);
        this._game = this.ResBase.getComponent("evn", ActViewTowerEvn);
        this._BtnStart = this.ResBase.getComponent("BtnStart", GameButton);
        this._LabelTimes = this.ResBase.getComponent("LabelTimes", GameLabel);
        this._TipsList = this.ResBase.getComponent("TipsList", ListView);
        this._TipsList.setItemComponent(FlyTips);

        this._Hook = this.ResBase.getComponent("Hook", HookComp);
        this._Block = this.ResBase.getNode("Block");
        this._Line = this.ResBase.getComponent("Line", LineComp);

        this._Label = this.ResBase.getComponent("Label", GameLabel);
        this.LabelScoreH = this.ResBase.getComponent("LabelScoreH", GameLabel);
        this.sp_mark_line = this.ResBase.getNode("sp_mark_line");
        this.scroll = this.ResBase.getComponent("scroll", cc.ScrollView);
        this.gp_reward = this.ResBase.getComponent("gp_reward", ListView);
    }

    public initRunData(args?: any): void {
        this.initGame();
    }

    protected addEvents(): void {
        super.addEvents();
        this._BtnStart.addListener(BtnEventType.OnTouchTap, this.onStart, this);

        this.scroll.node.on("scrolling", this.onScroll, this);
        this.scroll.node.on("scroll-ended", this.onScroll, this);

        ActivityModule.Ins.addListener(ActivityModuleEventType.ON_OPE_CB, this.commonOperationHandle_17, this)
        TowerGame.Ins.addListener(ActView1071EventType.TOWER_GAME, this.updateTop, this)
        ActivityModule.Ins.addListener(ActivityModuleEventType.DATA_UPDATE, this.onDataUpdate, this)
    }

    protected removeEvents(): void {
        super.removeEvents();
        this._BtnStart.removeListener(BtnEventType.OnTouchTap, this.onStart, this);

        this.scroll.node.off("scrolling", this.onScroll, this);
        this.scroll.node.off("scroll-ended", this.onScroll, this);

        ActivityModule.Ins.removeListener(ActivityModuleEventType.ON_OPE_CB, this.commonOperationHandle_17, this)
        TowerGame.Ins.removeListener(ActView1071EventType.TOWER_GAME, this.updateTop, this)
        ActivityModule.Ins.removeListener(ActivityModuleEventType.DATA_UPDATE, this.onDataUpdate, this)

        TowerGame.Ins.gameEnd();
        TowerGame.Ins.setVariable(TowerGameConst.bgImgOffset, (this._BG.node.height - this.root.height) / 2);
    }

    public updateView(params?: any): void {
        super.updateView(params);

        let info = this.info;
        let data = this.data;
        if (!info || !data) return;

        TowerGame.Ins.code = this.code;
        this._Label.string = i18n`今日最高`;

        this.allConfig = JSON.parse(info.content);
        let len = this.allConfig[0].length;
        this.totleMark = this.allConfig[0][len - 1][1];

        this._updateTopInfo();
        // this.LabelScoreH.string = `${TowerGame.Ins.getVariable(TowerGameConst.successCount)}`;

        if (!TowerGame.Ins.getVariable(TowerGameConst.gameStartNow)) {
            this._gp_info.active = true;
        } else {
            this.playGame();
        }
    }

    /** 初始化游戏 */
    private initGame() {
        TowerGame.Ins.gameEnd();
        const self = this;
        const game = TowerGame.Ins;

        game.setVariable(TowerGameConst.blockCount, 0);
        game.setVariable(TowerGameConst.successCount, 0);
        game.setVariable(TowerGameConst.failedCount, 0);
        /** bg */
        // 设置高度
        game.setVariable(TowerGameConst.EvnHeight, this._BG.node.height);
        this._BG.offsetHeight = this.root.height;
        /** block */
        game.setVariable(TowerGameConst.blockWidth, this._Block.width);
        game.setVariable(TowerGameConst.blockHeight, this._Block.height);
        /** line */
        game.setVariable(TowerGameConst.lineWidth, this._Line.node.width);
        game.setVariable(TowerGameConst.lineInitialOffset, -(this.root.height / 2 - 165));
        this._Line.instanceY = -(this.root.height / 2 - 165);
        /** hook */
        game.setVariable(TowerGameConst.ropeHeight, this._Hook.node.height);

        this._Hook.compData = {
            hookHeight: this._Hook.node.height,
            EvnHeight: this._BG.node.height
        };
        this._Block.getComponent(BlockComp).compData = {
            blockWidth: this._Block.width,
            blockHeight: this._Block.height,
            ropeHeight: this._Hook.node.height,
            EvnHeight: this._BG.node.height
        }
    }

    /** 游戏开始 */
    private onStart() {
        this._gp_info.active = false;
        this.initGame();
        this.playGame();
    }

    /** 游戏进行 */
    private playGame() {
        this._game.startGame();
        this._Label.string = i18n`当前层数`;
        this.LabelScoreH.string = `0`;
    }

    private _updateTopInfo(): void {
        this.LabelScoreH.string = (this.data.hGrade || 0).toString();

        //说明
        this._TipsList.dataProvider = this.allConfig[1][0];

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

    private onScroll() {
        let t = this.data.hGrade || 0;

        let allWidth = this.scroll.content.width;
        let w = this.scroll.node.width
        let x = this.scroll.content.x;
        let offset = this.scroll.getScrollOffset();


        let curX = t / this.totleMark * allWidth;
        let curW = curX + offset.x;
        curW = Math.max(curW, 0);
        curW = Math.min(curW, w + 47);
        this.sp_mark_line.width = curW;

        // console.log("滚动改过",  t, allWidth, w, x, offset.x);
    }

    public commonOperationHandle_17(source: any, args: any[]) {
        let code = args && args[0][0].code
        if (!code || code != this.code) return
        let s2c: DoCommonOperationR_Activity_S2C | GetCommonRewardR_Activity_S2C = args[1]
        EntityDataParser.Ins.handleClientRewardAndCost(s2c.clientReward, (<any>s2c).clientCost, false);
        let a = {
            reward: s2c.clientReward,
            unit: i18n`层`,
            num: TowerGame.Ins.getVariable(TowerGameConst.successCount)
        }
        UIMgr.Ins.open(ActView337EndView, UILayerType.View, a)
    }

    public updateTop(source: any, args: any[]) {
        let code = args && args[0]
        if (!code || code != this.code) return
        this.LabelScoreH.string = (args[1] || 0).toString();
    }
}