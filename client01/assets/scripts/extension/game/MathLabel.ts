/*
 * @Author: yf
 * @Date: 2021-07-23 13:56:33
 * @LastEditTime: 2021-08-26 14:35:53
 * @LastEditors: yf
 * @Description: 2.3.6上运行未发现像2.3.5一样的报错 但没重写string的赋值似乎也没啥用
 * @FilePath: /client_v2_4/assets/scripts/module/common/component/GameLabel.ts
 */

import { Mathf } from "../basecore/Mathf";
import { EaseType } from "../view/types/EaseType";
import { EaseUtils } from "../view/utils/EaseUtils";
import { GameLabel } from "./GameLabel";
const { ccclass, executeInEditMode, property, menu } = cc._decorator

@ccclass
@executeInEditMode
@menu("通用/MathLabel(数字动画)")
export class MathLabel extends GameLabel {

    private _value: number = 0;
    private _tempValue: number = 0;
    private _valueTween: cc.Tween;
    private _isInit: boolean = false;
    private _isInteger: boolean = true;


    @property
    private _prefix: string = "";
    @property({ type: cc.String, tooltip: "前缀" })
    public get prefix(): string {
        return this._prefix;
    }
    public set prefix(value: string) {
        if (this._prefix == value)
            return;

        this._prefix = value;
        this.updateLebel();
    }

    @property
    private _suffix: string = "";
    @property({ type: cc.String, tooltip: "后缀" })
    public get suffix(): string {
        return this._suffix;
    }
    public set suffix(value: string) {
        if (this._suffix == value)
            return;

        this._suffix = value;
        this.updateLebel();
    }

    @property
    private _delay: number = 0;
    @property({ type: cc.Float, tooltip: "动画延迟" })
    public get delay(): number {
        return this._delay;
    }
    public set delay(value: number) {
        this._delay = value;
    }

    @property
    private _duration: number = 0.2;
    @property({ type: cc.Float, tooltip: "动画时间" })
    public get duration(): number {
        return this._duration;
    }
    public set duration(value: number) {
        this._duration = value;
    }

    @property
    private _decimalLen: number = 2;
    @property({ type: cc.Float, tooltip: "浮点数精度(保留小数)" })
    public get decimalLen(): number {
        return this._decimalLen;
    }
    public set decimalLen(value: number) {
        this._decimalLen = value;
    }


    private updateLebel() {
        let value = 0;
        if (this.decimalLen <= 0) {
            value = Math.floor(this._tempValue);
        } else {
            if (this._isInteger) {
                value = Mathf.round(this._tempValue, 0);
            } else {
                value = Mathf.round(this._tempValue, this.decimalLen);
            }

        }

        let str = this._prefix + value + this._suffix;
        if (this.string != str) {
            this.string = str;
        }
    }

    public get value(): number {
        return this._value;
    }
    public set value(value: number) {
        if (!this._isInit) {
            this._isInit = true;
            this._value = value;
            this._tempValue = this._value;
            this._isInteger = Mathf.isInteger(this._value) && Mathf.isInteger(value);
            this.updateLebel();
            return;
        }


        if (this._value != value) {
            this._isInteger = Mathf.isInteger(this._value) && Mathf.isInteger(value);
            this._value = value;
            this.startValueTween();
            return;
        }
    }

    private get tempValue(): number {
        return this._tempValue;
    }
    private set tempValue(value: number) {
        this._tempValue = value;
        this.updateLebel();
    }

    private startValueTween() {
        this.stopValueTween();

        this._valueTween = cc.tween(this);
        if (this.delay > 0) {
            this._valueTween.delay(this.delay);
        }

        this._valueTween.to(this.duration, { tempValue: this._value }, EaseUtils.GetEaseData(EaseType.OutCirc));
        this._valueTween.start();
    }

    public onEnable(): void {
        super.onEnable();
    }
    public onDisable(): void {
        this.stopValueTween();
        // this.string = this._value?.toString();
        this._tempValue = this._value;
        this.updateLebel();
        super.onDisable();

    }

    private stopValueTween() {
        if (this._valueTween != null) {
            this._valueTween.stop();
            this._valueTween = null;
        }
    }
}