/*
 * @Author: yg
 * @Date: 2022/08/05
 * @Description: 仆从抓捕成功界面
 */

import { BasePanel } from "../../../core/view/compoment/BasePanel";
import { RefClass } from "../../../extension/basecore/RefDecorator";
import { GameSpine } from "../../../extension/game/GameSpine";
import { TimeMgr } from "../../../extension/time/TimeMgr";
import { HeroDynamicModel } from "../../hero/HeroDynamicModel";
import { HorseSummonerItemComp } from "../../horse/comp/HorseSummonerItemComp";
import { HorseModule } from "../../horse/HorseModule";

export interface IFriendPetArrestSuccPanelData {
    playerName: string;
}

@RefClass
export class FriendPetArrestSuccPanel extends BasePanel {
    private _playerName: cc.Label;
    private _closeTips: cc.Label;
    private _model: HorseSummonerItemComp;

    private _leftTime: number;
    private _timer: number;

    public constructor() {
        super();
        this.skinName = "friendPet/prefabs/friendPetArrestSuccPanel";
    }

    public init(root: cc.Node): void {
        super.init(root);
        this._playerName = this.ResBase.getComponent("playerName", cc.Label);
        this._closeTips = this.ResBase.getComponent("closeTips", cc.Label);
        this._model = this.ResBase.getComponent("model", HorseSummonerItemComp);
    }

    protected addEvents(): void {
        super.addEvents();
    }

    protected removeEvents(): void {
        super.removeEvents();
    }

    public updateView(arg?: IFriendPetArrestSuccPanelData): void {
        super.updateView(arg);

        this._clearTimer();
        this.isClickMaskerToClose = false;
        this._playerName.string = arg.playerName;
        this.isClickMaskerToClose = true;

		this._model.setData(0);

        this._leftTime = 60;
        this._countDown();
        this._timer = TimeMgr.Ins.callInterval(1, this._countDown.bind(this));
    }

    private _countDown(): void {
        this._leftTime--;
        this._closeTips.string = i18n`点击空白区域关闭(${this._leftTime}s)`;
        if (this._leftTime <= 0) {
            this._clearTimer();
            this.close();
        }
    }

    private _clearTimer(): void {
        if (this._timer) {
            TimeMgr.Ins.remove(this._timer);
            this._timer = undefined;
        }
    }

    protected onClose(): void {
        super.onClose();
        this._clearTimer();
    }
}