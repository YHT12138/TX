import { MsgUtils } from '../../../core/utils/MsgUtils';
import { BtnEventType } from '../../../extension/components/GameBtn/BtnEventType';
import { ComponentListener } from '../../../extension/eventListener/ComponentListener';
import { GameButton } from '../../../extension/game/GameButton';
import LongTouchButtonComponent from '../../../extension/game/LongTouchButtonComponent';
import { LongTouchEventType } from '../../../extension/components/GameBtn/LongTouchEventType';
import { MultOptGroupTypes } from './MultOptGroupTypes';
const { ccclass, property, menu } = cc._decorator;

@ccclass
@menu("通用/MultOptGroup(数量选择)")
export class MultOptGroup extends ComponentListener<MultOptGroupTypes, MultOptGroup> {

    @property(GameButton)
    minBtn?: GameButton = undefined;

    @property(GameButton)
    m10Btn?: GameButton = undefined;

    @property(GameButton)
    m1Btn?: GameButton = undefined;

    @property(GameButton)
    a1Btn?: GameButton = undefined;

    @property(GameButton)
    a10Btn?: GameButton = undefined;

    @property(GameButton)
    maxBtn?: GameButton = undefined;

    @property(cc.Label)
    tips?: cc.Label = undefined;

    @property(cc.EditBox)
    eidtBox?: cc.EditBox = undefined;

    @property(cc.Integer)
    add: number = 10;

    @property(cc.Integer)
    min: number = 1;

    private _num: number = 0;

    private _value: number = 0;

    private _max: number = 0;

    private _step: number = 1;

    private _funS10!: (target: GameButton, ...args: any[]) => void;
    private _funS1!: (target: GameButton, ...args: any[]) => void;
    private _funA1!: (target: GameButton, ...args: any[]) => void;
    private _funA10!: (target: GameButton, ...args: any[]) => void;
    private _funMin!: (target: GameButton, ...args: any[]) => void;
    private _funMax!: (target: GameButton, ...args: any[]) => void;

    private _decorateTipsFunc: () => string;

    m10LongTouch: LongTouchButtonComponent = undefined;
    m1LongTouch: LongTouchButtonComponent = undefined;
    a1LongTouch: LongTouchButtonComponent = undefined;
    a10LongTouch: LongTouchButtonComponent = undefined;


    private _maxTips: string = "已到达最大值"
    set maxTips(value: string) {
        this._maxTips = value
    }

    onLoad() {
        this._funS10 = (target: GameButton, ...args: any[]) => {
            this.num = this.num - this.add;
            // if(t == this.min){
            // MsgUtils.Ins.addMidMsg("已到达最小值");
            // }
        }

        this._funS1 = (target: GameButton, ...args: any[]) => {
            this.num = this.num - 1;
        }

        this._funA1 = (target: GameButton, ...args: any[]) => {
            this.num = this.num + 1;
        }

        this._funA10 = (target: GameButton, ...args: any[]) => {
            let t = this.num
            this.num = this.num + this.add;
            if (t == this.max && this.num == t) {
                MsgUtils.Ins.addMidMsg(i18n(this._maxTips));
            }
        }

        this._funMin = (target: GameButton, ...args: any[]) => {
            let t = this.num
            this.num = this.min;
            if (this.num == t) {
                MsgUtils.Ins.addMidMsg(i18n("已到达最小值"));
            }
        }

        this._funMax = (target: GameButton, ...args: any[]) => {
            let t = this.num
            this.num = this.max;
            if (this.num == t) {
                MsgUtils.Ins.addMidMsg(i18n(this._maxTips));
            }
        }

        this.m10LongTouch = this.m10Btn.getComponent(LongTouchButtonComponent);
        this.m1LongTouch = this.m1Btn.getComponent(LongTouchButtonComponent);
        this.a1LongTouch = this.a1Btn.getComponent(LongTouchButtonComponent);
        this.a10LongTouch = this.a10Btn.getComponent(LongTouchButtonComponent);
    }

    start() {
        // [3]

        this.updateUI()
    }

    onEnable() {
        this._maxTips = i18n("已到达最大值")

        if (this.minBtn) {
            this.minBtn.addListener(BtnEventType.OnTouchTap, this._funMin, this);
        }
        if (this.m10Btn) {
            this.m10Btn.addListener(BtnEventType.OnTouchTap, this._funS10, this);
            if (this.m10LongTouch) {
                this.m10LongTouch.addListener(LongTouchEventType.OnTouching, this._funS10, this);
            }
        }
        if (this.m1Btn) {
            this.m1Btn.addListener(BtnEventType.OnTouchTap, this._funS1, this);
            if (this.m1LongTouch) {
                this.m1LongTouch.addListener(LongTouchEventType.OnTouching, this._funS1, this);
            }
        }
        if (this.a1Btn) {
            this.a1Btn.addListener(BtnEventType.OnTouchTap, this._funA1, this);
            if (this.a1LongTouch) {
                this.a1LongTouch.addListener(LongTouchEventType.OnTouching, this._funA1, this);
            }
        }
        if (this.a10Btn) {
            this.a10Btn.addListener(BtnEventType.OnTouchTap, this._funA10, this);
            if (this.a10LongTouch) {
                this.a10LongTouch.addListener(LongTouchEventType.OnTouching, this._funA10, this);
            }
        }
        if (this.maxBtn) {
            this.maxBtn.addListener(BtnEventType.OnTouchTap, this._funMax, this);
        }
        if (this.eidtBox) {
            this.eidtBox.node.on("text-changed", this._onInputChange, this);
            this.eidtBox.node.on("editing-did-ended", this._onInputEnd, this);
        }
    }


    onDisable() {
        this._maxTips = i18n("已到达最大值")

        if (this.minBtn) {
            this.minBtn.removeListener(BtnEventType.OnTouchTap, this._funMin, this);
        }
        if (this.m10Btn) {
            this.m10Btn.removeListener(BtnEventType.OnTouchTap, this._funS10, this);
            if (this.m10LongTouch) {
                this.m10LongTouch.removeListener(LongTouchEventType.OnTouching, this._funS10, this);
            }
        }
        if (this.m1Btn) {
            this.m1Btn.removeListener(BtnEventType.OnTouchTap, this._funS1, this);
            if (this.m1LongTouch) {
                this.m1LongTouch.removeListener(LongTouchEventType.OnTouching, this._funS1, this);
            }
        }
        if (this.a1Btn) {
            this.a1Btn.removeListener(BtnEventType.OnTouchTap, this._funA1, this);
            if (this.a1LongTouch) {
                this.a1LongTouch.removeListener(LongTouchEventType.OnTouching, this._funA1, this);
            }
        }
        if (this.a10Btn) {
            this.a10Btn.removeListener(BtnEventType.OnTouchTap, this._funA10, this);
            if (this.a10LongTouch) {
                this.a10LongTouch.removeListener(LongTouchEventType.OnTouching, this._funA10, this);
            }
        }
        if (this.maxBtn) {
            this.maxBtn.removeListener(BtnEventType.OnTouchTap, this._funMax, this);
        }
        if (this.eidtBox) {
            this.eidtBox.node.off("text-changed", this._onInputChange, this);
            this.eidtBox.node.off("editing-did-ended", this._onInputEnd, this);
        }
    }


    public get num(): number {
        return this._num;
    }

    public set num(n: number) {
        let t = Math.max(this.min, n)
        t = Math.min(this.max, t)

        if (this._num != t) {
            this._num = t;
            this.updateUI()
            this.dispatchEvent(MultOptGroupTypes.NumberChanged, this.num)
        }
    }

    public get step(): number {
        return this._step;
    }

    public set step(n: number) {
        this._step = n;
        this.updateUI()
    }

    public get max(): number {
        return this._max;
    }

    public set max(n: number) {
        this._max = n;
        this.updateUI();
    }

    public get decorateTipsFunc() {
        return this._decorateTipsFunc;
    }

    public set decorateTipsFunc(func: () => string) {
        this._decorateTipsFunc = func;
        this.updateUI();
    }

    updateUI() {
        let tips = this.decorateTipsFunc ? this.decorateTipsFunc() : `${this.num}`;
        if (this.tips) {
            this.tips.string = tips;
        }

        if (this.eidtBox) {
            this.eidtBox.string = tips;
        }
    }

    private _onInputChange(): void {
        let input = this.eidtBox.string;
        let filterStr = input.replace(/\D*/g, "");
        this.eidtBox.string = filterStr;
    }

    private _onInputEnd(): void {
        let value = Number(this.eidtBox.string);
        if (value > this.max) {
            value = this.max
        }
        this.num = value ?? 1;
        this.updateUI();
    }
}