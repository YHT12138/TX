import { ListView } from "../../component/ui/list/ListView";
import { PerformType } from "../../core/constant/ClientEnum";
import { TimerManager } from "../../core/manager/TimerManager";
import { UIMgr } from "../../core/manager/UIMgr";
import { SDKMgr } from "../../core/utils/SDKMgr";
import { BaseView } from "../../core/view/compoment/BaseView";
import { RefClass } from "../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../extension/components/GameBtn/BtnEventType";
import { GameButton } from "../../extension/game/GameButton";
import { GameLabel } from "../../extension/game/GameLabel";
import { ClassUtils } from "../../extension/utils/ClassUtils";
import { UIEventType } from "../../extension/view/types/UIEventType";
import { UILayerType } from "../../extension/view/types/UILayerType";
import { LoginMgr } from "../login/LoginMgr";
import { LoginMgrEventType } from "../login/types/LoginMgrEventType";
import { MinGameModule } from "../min_game/MinGameModule";
import { MinGameCache } from "../min_game/vos/MinGameCache";
import { IWatermelonMinGameEndViewData, WatermelonMinGameEndView } from "../watermelonMinGame/views/WatermelonMinGameEndView";
import { MiniTowerGameBackgroundComp } from "./components/MiniTowerGameBackgroundComp";
import { MiniTowerGameBlockComp } from "./components/MiniTowerGameBlockComp";
import { MiniTowerGameEvn } from "./components/MiniTowerGameEvn";
import { MiniTowerGameHookComp } from "./components/MiniTowerGameHookComp";
import { MiniTowerGameLineComp } from "./components/MiniTowerGameLineComp";
import { MiniTowerGameConst } from "./module/MiniTowerGameConst";
import { MiniTowerGameEventType, MiniTowerGameModule } from "./module/MiniTowerGameModule";

@RefClass
export class TowerGameMiniView extends BaseView {
    private _BG: MiniTowerGameBackgroundComp;
    private _gp_info: cc.Node;
    private _game: MiniTowerGameEvn;
    private _BtnStart: GameButton;

    private _Label: GameLabel;
    private LabelScoreH: GameLabel;

    private _Hook: MiniTowerGameHookComp;
    private _Block: cc.Node;
    private _Line: MiniTowerGameLineComp;
    private _LabelTime: GameLabel;
    private _skipBtn: GameButton;

    private _timer;
    private _score: number = 0;
    constructor() {
        super();
        this.skinName = 'MiniTowerGame/prefabs/MiniTowerGame';
    }

    init(root: cc.Node): void {
        super.init(root);

        this._gp_info = this.ResBase.getNode("gp_info");
        this._BG = this.ResBase.getComponent("BG", MiniTowerGameBackgroundComp);
        this._game = this.ResBase.getComponent("evn", MiniTowerGameEvn);
        this._BtnStart = this.ResBase.getComponent("BtnStart", GameButton);

        this._Hook = this.ResBase.getComponent("Hook", MiniTowerGameHookComp);
        this._Block = this.ResBase.getNode("Block");
        this._Line = this.ResBase.getComponent("Line", MiniTowerGameLineComp);

        this._Label = this.ResBase.getComponent("Label", GameLabel);
        this.LabelScoreH = this.ResBase.getComponent("LabelScoreH", GameLabel);
        this._LabelTime = this.ResBase.getComponent("LabelTime", GameLabel);
        this._skipBtn = this.ResBase.getComponent("skipBtn", GameButton);
    }

    public initRunData(args?: any): void {
        this.initGame();
    }

    protected addEvents(): void {
        super.addEvents();
        this._BtnStart.addListener(BtnEventType.OnTouchTap, this.onStart, this);
        this._skipBtn.addListener(BtnEventType.OnTouchTap, this._onSkipBtnClick, this);

        MiniTowerGameModule.Ins.addListener(MiniTowerGameEventType.GAME_OVER, this.commonOperationHandle_17, this)
        MiniTowerGameModule.Ins.addListener(MiniTowerGameEventType.TOWER_GAME, this.updateTop, this)

        UIMgr.Ins.addListener(UIEventType.Close, this._onResultViewClose, this);
    }

    protected removeEvents(): void {
        super.removeEvents();
        this._BtnStart.removeListener(BtnEventType.OnTouchTap, this.onStart, this);
        this._skipBtn.removeListener(BtnEventType.OnTouchTap, this._onSkipBtnClick, this);

        MiniTowerGameModule.Ins.removeListener(MiniTowerGameEventType.GAME_OVER, this.commonOperationHandle_17, this)
        MiniTowerGameModule.Ins.removeListener(MiniTowerGameEventType.TOWER_GAME, this.updateTop, this)

        UIMgr.Ins.removeListener(UIEventType.Close, this._onResultViewClose, this);

        MiniTowerGameModule.Ins.gameEnd();
        MiniTowerGameModule.Ins.setVariable(MiniTowerGameConst.bgImgOffset, (this._BG.node.height - this.root.height) / 2);
    }

    public updateView(params?: any): void {
        super.updateView(params);

        this._Label.string = i18n`当前层数`;
        let time: number = MiniTowerGameModule.Ins.getVariable(MiniTowerGameConst.gameTime, 1);
        this._LabelTime.string = TimerManager.Ins.getFormatBySecond3(time * 60);
        let fakeGame = SDKMgr.Ins.getPerformConfig(PerformType.FakeGame, "");
        if (fakeGame !== null || fakeGame !== undefined || fakeGame !== '') {
            this._skipBtn.node.active = true;
        } else {
            this._skipBtn.node.active = false;
        }
        this.LabelScoreH.string = `0`;
        if (!MiniTowerGameModule.Ins.getVariable(MiniTowerGameConst.gameStartNow)) {
            this._gp_info.active = true;
        } else {
            this.playGame();
        }
    }

    /** 初始化游戏 */
    private initGame() {
        MiniTowerGameModule.Ins.gameEnd();
        const self = this;
        const game = MiniTowerGameModule.Ins;

        // 游玩时间 ｜｜ 积分限制
        game.setVariable(MiniTowerGameConst.gameTime, 3); // 分钟
        game.setVariable(MiniTowerGameConst.threshold, 10); //积分

        game.setVariable(MiniTowerGameConst.blockCount, 0);
        game.setVariable(MiniTowerGameConst.successCount, 0);
        game.setVariable(MiniTowerGameConst.failedCount, 0);
        /** bg */
        // 设置高度
        game.setVariable(MiniTowerGameConst.EvnHeight, this._BG.node.height);
        this._BG.offsetHeight = this.root.height;
        /** block */
        game.setVariable(MiniTowerGameConst.blockWidth, this._Block.width);
        game.setVariable(MiniTowerGameConst.blockHeight, this._Block.height);
        /** line */
        game.setVariable(MiniTowerGameConst.lineWidth, this._Line.node.width);
        game.setVariable(MiniTowerGameConst.lineInitialOffset, -(this.root.height / 2 - 165));
        this._Line.instanceY = -(this.root.height / 2 - 165);
        /** hook */
        game.setVariable(MiniTowerGameConst.ropeHeight, this._Hook.node.height);

        this._Hook.compData = {
            hookHeight: this._Hook.node.height,
            EvnHeight: this._BG.node.height
        };
        this._Block.getComponent(MiniTowerGameBlockComp).compData = {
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
        this.createTimer();
    }

    public commonOperationHandle_17() {
        let params: IWatermelonMinGameEndViewData = {
            num: this._score,
            enterMainGame: false
        }
        UIMgr.Ins.open(WatermelonMinGameEndView, UILayerType.View, params);
        MinGameModule.Ins.minGameCache = this._score;
    }

    public updateTop(source: any, args: any[]) {
        this.LabelScoreH.string = (args[0] || 0).toString();
        this._score = args[0] || 0;
    }

    /** 创建计时器 */
    private createTimer() {
        if (this._timer) {
            clearInterval(this._timer);
            this._timer = 0;
        }

        let minTime: number = MiniTowerGameModule.Ins.getVariable(MiniTowerGameConst.gameTime, 1);
        let time: number = minTime * 60;
        let leftTime = time;
        this._LabelTime.string = TimerManager.Ins.getFormatBySecond3(leftTime);
        this._timer = setInterval(() => {
            leftTime--;
            this._LabelTime.string = TimerManager.Ins.getFormatBySecond3(leftTime);
            // 时间结束后游戏结束
            if (leftTime < 1) {
                MiniTowerGameModule.Ins.addFailedCount();
                if (this._timer) {
                    clearInterval(this._timer);
                    this._timer = 0;
                }
            }
        }, 1000);
    }

    protected onClose(): void {
        super.onClose();
        if (this._timer) {
            clearInterval(this._timer);
            this._timer = 0;
        }
    }

    private _onResultViewClose(target: UIMgr, args: [string]): void {
        let className = args[0];
        if (className && className == ClassUtils.getClassName(WatermelonMinGameEndView)) {
            this.updateView();
        }
    }

    private _onSkipBtnClick(): void {
        this.close();
        this._score = 0;
        LoginMgr.Ins.dispatchEvent(LoginMgrEventType.EnterMainGame);
    }
}