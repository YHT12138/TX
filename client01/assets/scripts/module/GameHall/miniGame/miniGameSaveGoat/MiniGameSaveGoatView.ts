
//1
import { UIMgr } from "../../../../core/manager/UIMgr";
import { RefClass } from "../../../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../../../extension/components/GameBtn/BtnEventType";
import { GameButton } from "../../../../extension/game/GameButton";
import { UILayerType } from "../../../../extension/view/types/UILayerType";
import { EMiniGameType_Common_Enum } from "../../../../proxy/proto/CommonProto";
import { GameHallModule, GameHallModuleEventType } from "../../GameHallModule";
import { BaseView } from "../../../../core/view/compoment/BaseView";
import { MiniGameSaveGoatViewComponent } from "./MiniGameSaveGoatViewComponent";
import { Global } from "./Global";
import { MiniGameSaveGoatGetTipsView } from "./MiniGameSaveGoatGetTipsView";
import { TimerManager } from "../../../../core/manager/TimerManager";
import { MiniGameResultView, IMiniGameResultViewData } from "../../MiniGameResultView";
import { PerformType } from "../../../../core/constant/ClientEnum";
import { SDKMgr } from "../../../../core/utils/SDKMgr";

@RefClass
export class MiniGameSaveGoatView extends BaseView {

    private button_close: GameButton;

    private buttonRestart: GameButton;
    private buttonTips: GameButton;

    private saveGoatViewComponent: MiniGameSaveGoatViewComponent;
    private levelId: number;

    public init(root: cc.Node): void {

        super.init(root)


        this.button_close = this.ResBase.getComponent("btn_close", GameButton);
        this.buttonRestart = this.ResBase.getComponent("btn_restart", GameButton);
        this.buttonTips = this.ResBase.getComponent("btn_tips", GameButton);

        this.saveGoatViewComponent = this.ResBase.Root.getComponent(MiniGameSaveGoatViewComponent);
        this.saveGoatViewComponent.init();
    }



    constructor() {
        super()
        this.skinName = 'miniGameSaveGoat/prefabs/miniGameSaveGoatView'
    }

    public initRunData(levelId: number): void {

        this.levelId = levelId;
        Global.globalScale = 1;
        this.hasShownTips = false;
        this.saveGoatViewComponent.initLevel(levelId, undefined);

        this.buttonTips.node.active = (SDKMgr.Ins.getPerformConfig(PerformType.AdvFunction, 0) == 1);
    }

    addEvents() {
        this.button_close.addListener(BtnEventType.OnTouchTap, this.onClickClose, this);
        this.buttonRestart.addListener(BtnEventType.OnTouchTap, this.restartGame, this);
        this.buttonTips.addListener(BtnEventType.OnTouchTap, this.requestTips, this);

        GameHallModule.Ins.addListener(GameHallModuleEventType.OnSaveGoatSuccess, this.onSuccess, this);
        GameHallModule.Ins.addListener(GameHallModuleEventType.OnSaveGoatFail, this.onFail, this);
        GameHallModule.Ins.addListener(GameHallModuleEventType.OnSaveGoatReady, this.onStart, this);

        //@ts-ignore
        this.root._worldMatDirty = true

    }

    removeEvents() {
        this.button_close.removeListener(BtnEventType.OnTouchTap, this.onClickClose, this);
        this.buttonRestart.removeListener(BtnEventType.OnTouchTap, this.restartGame, this);
        this.buttonTips.removeListener(BtnEventType.OnTouchTap, this.requestTips, this);

        GameHallModule.Ins.removeListener(GameHallModuleEventType.OnSaveGoatSuccess, this.onSuccess, this);
        GameHallModule.Ins.removeListener(GameHallModuleEventType.OnSaveGoatFail, this.onFail, this);
        GameHallModule.Ins.removeListener(GameHallModuleEventType.OnSaveGoatReady, this.onStart, this);

    }

    onStart() {
        this._startTime = TimerManager.Ins.getServerTime()
    }

    onSuccess() {
        this.hasShownTips = false;
        this.onResult(true);
    }

    onFail() {
        this.hasShownTips = false;
        this.onResult(false);
    }

    private _startTime: number = 0
    onResult(isPass: boolean) {
        if (isPass) {
            let end = TimerManager.Ins.getServerTime()
            let useTime = end - this._startTime
            GameHallModule.Ins.passMiniGame(EMiniGameType_Common_Enum.ProtectSheep, this.levelId, useTime)
        } else {
            let data: IMiniGameResultViewData = {
                level: this.levelId,
                gameType: EMiniGameType_Common_Enum.ProtectSheep,
                isWin: isPass,
                rewards: undefined
            }
            UIMgr.Ins.open(MiniGameResultView, UILayerType.View, data);
        }
        this.close()
    }

    private hasShownTips: boolean = false;

    requestTips() {

        if (SDKMgr.Ins.getPerformConfig(PerformType.AdvFunction, 0) == 1) {

            if (!this.hasShownTips) {
                UIMgr.Ins.open(MiniGameSaveGoatGetTipsView, UILayerType.View);
            } else {
                this.saveGoatViewComponent.showTips();
            }
        }

    }

    restartGame() {
        this.hasShownTips = false;
        this.saveGoatViewComponent.restartGame();
    }

    private onClickClose() {
        this.close();
    }

}