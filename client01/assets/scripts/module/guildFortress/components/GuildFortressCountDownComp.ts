/*
 * @Author: yg
 * @Date: 2023/05/25
 * @Description: 堡垒战倒计时组件
 */

import { TimerManager } from "../../../core/manager/TimerManager";
import { BaseComponent } from "../../../extension/components/BaseComponent";
import { TimeMgr } from "../../../extension/time/TimeMgr";

const { ccclass, property } = cc._decorator;

@ccclass
export class GuildFortressCountDownComp extends BaseComponent {
    private _endCb: () => any;
    private _progressCb: (leftTime: number) => any;

    private _timer: number = 0;

    public setEndCb(cb: () => any): void {
        this._endCb = cb;
    }

    public setProgressCb(cb: (leftTime: number) => any): void {
        this._progressCb = cb;
    }

    public setTxt(txt: string): void {
        if (!this.node?.isValid) return;

        let label = this.node.getComponent(cc.Label);
        if (!label?.isValid) return;

        this.clearCountDown();

        label.string = txt;
    }

    public startCountDown(leftTime: number): void {
        if (!this.node?.isValid) {
            this._clear();
            return;
        }

        let label = this.node.getComponent(cc.Label);
        if (!label?.isValid) {
            this._clear();
            return;
        }

        this.clearCountDown();

        label.string = TimerManager.Ins.getFormatBySecond1(Math.max(leftTime, 0));
        if (leftTime > 0) {
            // 组件自身的schedule好像不太准，这里换自己的定时器
            this._timer = TimeMgr.Ins.callInterval(1, () => {
                leftTime--;
                label.string = TimerManager.Ins.getFormatBySecond1(Math.max(leftTime, 0));
                this._progressCb?.(leftTime);
                if (leftTime <= 0) {
                    this._endCb?.();
                    this.clearCountDown();
                }
            })
        } else {
            this._endCb?.();
        }
    }

    public clearCountDown(): void {
        if (this._timer) {
            TimeMgr.Ins.remove(this._timer);
            this._timer = 0;
        }
    }

    public onEnable(): void {
        
    }

    public onDisable(): void {
        this._clear();
    }

    private _clear(): void {
        this.clearCountDown();
        this._endCb = null;
        this._progressCb = null;
    }
}