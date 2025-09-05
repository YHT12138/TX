
//1
import { PerformType } from "../../../../core/constant/ClientEnum";
import { TimerManager } from "../../../../core/manager/TimerManager";
import { UIMgr } from "../../../../core/manager/UIMgr";
import { SDKMgr } from "../../../../core/utils/SDKMgr";
import { BaseView } from "../../../../core/view/compoment/BaseView";
import { RefClass } from "../../../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../../../extension/components/GameBtn/BtnEventType";
import { GameButton } from "../../../../extension/game/GameButton";
import { UILayerType } from "../../../../extension/view/types/UILayerType";
import { EMiniGameType_Common_Enum } from "../../../../proxy/proto/CommonProto";
import { CommonTipsDialog, ICommonTipsDialogData } from "../../../common/view/CommonTipsDialog";
import { GameHallModule, GameHallModuleEventType } from "../../GameHallModule";
import { MiniGameResultView, IMiniGameResultViewData } from "../../MiniGameResultView";
import MiniGameMatch3ViewComponent from "./MiniGameMatch3ViewComponent";

@RefClass
export class MiniGameMatch3View extends BaseView {


    private button_close: GameButton;

    private _buttons: cc.Node;

    private currentLevel: number = 1;
    private viewComponent: MiniGameMatch3ViewComponent;

    //计算时间
    private _startTime: number = 0



    public init(root: cc.Node): void {
        super.init(root)
        this.button_close = this.ResBase.getComponent("btn_close", GameButton);
        this.viewComponent = this.ResBase.Root.getComponent(MiniGameMatch3ViewComponent);
        this._buttons = this.ResBase.getNode("buttons");

    }

    constructor() {
        super()
        this.skinName = 'MiniGameMatch3/prefabs/miniGameMatch3View'
    }

    public initRunData(levelId?: number): void {
        this.currentLevel = levelId;
        this.viewComponent.initLevel(levelId, undefined);
        this.viewComponent.reset();
        this.viewComponent.onGameStart();

        this._buttons.active = (SDKMgr.Ins.getPerformConfig(PerformType.AdvFunction, 0) == 1);

    }

    onLose() {
        this.onResult(false);
    }

    onWin() {
        this.onResult(true);
    }

    onResult(isPass: boolean) {

        if (isPass) {
            let end = TimerManager.Ins.getServerTime()
            let useTime = end - this._startTime
            GameHallModule.Ins.passMiniGame(EMiniGameType_Common_Enum.Alpaca, this.currentLevel, useTime)
        } else {
            let data: IMiniGameResultViewData = {
                level: this.currentLevel,
                gameType: EMiniGameType_Common_Enum.Alpaca,
                isWin: isPass,
                rewards: undefined
            }

            UIMgr.Ins.open(MiniGameResultView, UILayerType.View, data);
        }
        this.close()
    }

    private _startGameTime() {
        this._startTime = TimerManager.Ins.getServerTime()
    }

    addEvents() {
        this.button_close.addListener(BtnEventType.OnTouchTap, this.onClickClose, this);
        GameHallModule.Ins.addListener(GameHallModuleEventType.OnMatch3Success, this.onWin, this);
        GameHallModule.Ins.addListener(GameHallModuleEventType.OnMatch3Fail, this.onLose, this);
        GameHallModule.Ins.addListener(GameHallModuleEventType.OnMatch3Ready, this._startGameTime, this)
    }

    removeEvents() {
        this.button_close.removeListener(BtnEventType.OnTouchTap, this.onClickClose, this);
        GameHallModule.Ins.removeListener(GameHallModuleEventType.OnMatch3Success, this.onWin, this);
        GameHallModule.Ins.removeListener(GameHallModuleEventType.OnMatch3Fail, this.onLose, this);
        GameHallModule.Ins.removeListener(GameHallModuleEventType.OnMatch3Ready, this._startGameTime, this)

    }


    private onClickClose() {
        if (!this.viewComponent.hasPlayed) {
            this.close();
        } else {
            let params: ICommonTipsDialogData = {
                commonTips: "当前正在进行游戏，是否退出？\n退出后将清空游戏进度",
                clickCB: (ret) => {
                    if (ret.type == 1) {
                        this.close();
                    }
                },
            }
            UIMgr.Ins.open(CommonTipsDialog, UILayerType.View, params);
        }
    }
}