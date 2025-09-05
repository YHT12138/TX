import { IListItem } from "../../../component/ui/list/ListView";
import { TimerManager } from "../../../core/manager/TimerManager";
import { BaseComponent } from "../../../extension/components/BaseComponent";
import { BtnEventType } from "../../../extension/components/GameBtn/BtnEventType";
import { GameButton } from "../../../extension/game/GameButton";
import { GameLabel } from "../../../extension/game/GameLabel";

import { GameSprite } from "../../../extension/game/GameSprite";



const { ccclass, property } = cc._decorator;

export interface TournamentBuffItemData {
    buffid: number;
    icon: string;
    buffDes: string;
    //持续时间
    timeout: number;

    //buff点击事件
    clickFun?(info: TournamentBuffItemData): void

    //buff结束了
    buffEndFun?: Function
}

@ccclass
export class TournamentBuffItem extends BaseComponent implements IListItem {


    @property(GameSprite)
    public Buff_Icon: GameSprite = undefined;

    @property(GameLabel)
    public TipLabel: GameLabel = undefined;

    index: number;

    private _timeInter: NodeJS.Timer = undefined;

    private _clearTime() {
        if (this._timeInter) {
            clearInterval(this._timeInter);
            this._timeInter = undefined;
        }
    }

    private _data: TournamentBuffItemData;

    public get data(): TournamentBuffItemData {
        return this._data;
    }
    public set data(data: TournamentBuffItemData) {
        this._clearTime();
        if (!data) return;
        this._data = data;
        this.Buff_Icon.source = this._data.icon;
        if (this._data.timeout) {
            let cur = TimerManager.Ins.getServerTime(false);
            let endTime = this._data.timeout;
            if (cur >= endTime) {
                this.TipLabel.node.active = false;
            }
            else {
                let leftTime = endTime - cur;
                this.TipLabel.string = TimerManager.Ins.getFormatBySecond3(leftTime);
                this._timeInter = setInterval(() => {
                    leftTime--;
                    this.TipLabel.string = TimerManager.Ins.getFormatBySecond3(leftTime);
                    if (leftTime <= 0) {
                        this._clearTime();
                        //buff结束了
                        if (this._data.buffEndFun) {
                            this._data.buffEndFun()
                        }
                    }
                }, 1000)
                this.TipLabel.node.active = true;
            }
        }
        else {
            this.TipLabel.node.active = false;
        }
    }


    protected onEnable(): void {
        this.node.on(cc.Node.EventType.TOUCH_END, this.closeFun, this);

    }

    protected onDisable(): void {
        this.node.off(cc.Node.EventType.TOUCH_END, this.closeFun, this);
        this._clearTime();
    }

    public closeFun() {
        if (this._data.clickFun) {
            this._data.clickFun(this._data);
        }
    }
}
