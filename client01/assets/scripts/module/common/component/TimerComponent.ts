/*
 * @Author: your name
 * @Date: 2021-07-15 14:15:24
 * @LastEditTime: 2022-03-02 17:43:02
 * @LastEditors: yf
 * @Description: In User Settings Edit
 * @FilePath: /client_v2_4/assets/scripts/module/main/MainButtonComponent.ts
 */

import { BaseComponent } from "../../../extension/components/BaseComponent";
import { TimerManager } from "../../../core/manager/TimerManager";

const { ccclass, property } = cc._decorator;

/**
 * @description: 倒计时组件 包含设置一个时间自动倒  时间到了调取回调和隐藏某个节点 timer的自动管理
 */
@ccclass
export class TimerComponent extends BaseComponent {
    @property(cc.Node)
    private node_time: cc.Node = undefined;

    @property(cc.Label)
    private lb_time: cc.Label = undefined;

    private timer: NodeJS.Timer
    private _leftTime = -1
    private _endFunc: Function = undefined
    private _target: any = undefined
    private _showType: number = 1
    public showNode() {
        this.node_time && (this.node_time.active = true)
    }
    public hideNode() {
        this.node_time && (this.node_time.active = false)
    }

    public setLeftTime(leftTime = 0, endFunc: Function = undefined, target: any = undefined, showType: number = 1) {
        if (this.timer) {
            clearInterval(this.timer)
            this.timer = undefined
        }
        if (leftTime >= 0) {
            this._leftTime = leftTime
            this._endFunc = endFunc
            this._target = target
            this.timer = setInterval(() => { this.updateTimeLb() }, 1000)
            this._showType = showType
            this.updateTimeLb()
        } else {
            this.hideNode()
        }
    }

    public stop() {
        if (this.timer) {
            clearInterval(this.timer)
            this.timer = undefined
        }
    }

    public updateTimeLb() {
        if (this.lb_time && this._leftTime >= 0) {
            this.lb_time.string = TimerManager.Ins[`getFormatBySecond${this._showType}`](this._leftTime)
        }
        if (this._leftTime < 0) {
            if (this.timer) {
                clearInterval(this.timer)
                this.timer = undefined
            }
            if (this._endFunc) {
                this._endFunc.call(this._target)
            }
        }
        this._leftTime--
    }


    onEnable() {
        if (this._leftTime >= 0 && !this.timer) {
            this.timer = setInterval(() => { this.updateTimeLb() }, 1000)
            this.updateTimeLb()
        }
    }

    onDisable() {
        if (this.timer) {
            clearInterval(this.timer)
            this.timer = undefined
        }
        this._leftTime = -1
        this._endFunc = undefined
        this._target = undefined
        this._showType = 1
    }

    public onDestroy() {
        if (this.timer) {
            clearInterval(this.timer)
            this.timer = undefined
        }
        this._leftTime = -1
        this._endFunc = undefined
        this._target = undefined
        this._showType = 1

    }
}
