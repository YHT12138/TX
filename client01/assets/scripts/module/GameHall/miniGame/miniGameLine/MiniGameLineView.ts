
import { PerformType } from "../../../../core/constant/ClientEnum";
import { TimerManager } from "../../../../core/manager/TimerManager";
import { UIMgr } from "../../../../core/manager/UIMgr";
import { SDKMgr } from "../../../../core/utils/SDKMgr";
import { BaseView } from "../../../../core/view/compoment/BaseView";
import { RefClass } from "../../../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../../../extension/components/GameBtn/BtnEventType";
import { GameButton } from "../../../../extension/game/GameButton";
import { UILayerType } from "../../../../extension/view/types/UILayerType";
import { EMiniGameType_Common_Enum, MODULE_Common_Enum } from "../../../../proxy/proto/CommonProto";
import { CommonButtonComponent } from "../../../common/component/CommonButtonComponent";

import { ICommonTipsDialogData, CommonTipsDialog } from "../../../common/view/CommonTipsDialog";
import { GameHallModule, GameHallModuleEventType } from "../../GameHallModule";
import { IMiniGameResultViewData, MiniGameResultView } from "../../MiniGameResultView";
import { MiniGameLineViewComponent } from "./MiniGameLineViewComponent";

@RefClass
export class MiniGameLineView extends BaseView {

    private button_close: GameButton;
    private viewComponent: MiniGameLineViewComponent;
    private _btn_tips: cc.Node;

    private levelId: number;

    public init(root: cc.Node): void {
        super.init(root)
        this.viewComponent = this.ResBase.Root.getComponent(MiniGameLineViewComponent);
        this.button_close = this.ResBase.getComponent("btn_close", GameButton);

        this._btn_tips = this.ResBase.getNode("btn_tips");
    }

    constructor() {
        super()
        this.skinName = 'MiniGameLine/prefabs/miniGameLineView'
    }

    public initRunData(levelId: number): void {
        this._startTime = TimerManager.Ins.getServerTime();
        this.levelId = levelId;
        this.viewComponent.initLevel(levelId, undefined);

        this._btn_tips.active = (SDKMgr.Ins.getPerformConfig(PerformType.AdvFunction, 0) == 1);

    }



    addEvents() {
        this.button_close.addListener(BtnEventType.OnTouchTap, this.onClickClose, this);
        GameHallModule.Ins.addListener(GameHallModuleEventType.OnLineSuccess, this.onSuccess, this);
        GameHallModule.Ins.addListener(GameHallModuleEventType.OnLineFail, this.onFail, this);
    }

    removeEvents() {
        this.button_close.removeListener(BtnEventType.OnTouchTap, this.onClickClose, this);
        GameHallModule.Ins.removeListener(GameHallModuleEventType.OnLineSuccess, this.onSuccess, this);
        GameHallModule.Ins.removeListener(GameHallModuleEventType.OnLineFail, this.onFail, this);

    }

    onSuccess() {
        this.onResult(true);
    }


    onFail() {
        this.onResult(false);
    }

    private _startTime: number = 0

    onResult(isPass: boolean) {

        if (isPass) {
            let end = TimerManager.Ins.getServerTime()
            let useTime = end - this._startTime
            GameHallModule.Ins.passMiniGame(EMiniGameType_Common_Enum.MineGameLine, this.levelId, useTime)
        } else {
            let data: IMiniGameResultViewData = {
                level: this.levelId,
                gameType: EMiniGameType_Common_Enum.MineGameLine,
                isWin: isPass,
                rewards: undefined
            }
            UIMgr.Ins.open(MiniGameResultView, UILayerType.View, data);
        }
        this.close()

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