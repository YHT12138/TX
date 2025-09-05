import { UIMgr } from "../../../../core/manager/UIMgr";
import { Mathf } from "../../../../extension/basecore/Mathf";
import { RandomUtils } from "../../../../extension/utils/RandomUtils";
import { UILayerType } from "../../../../extension/view/types/UILayerType";

/**
 * @description: 金币掉落动画对象，加速抛物线
 */
export class BattleCoinTweener {

    private _root:cc.Node;
    private _t:number = 0;
    private _startPos:cc.Vec3;
    private _endPos:cc.Vec3;
    private _upPos:cc.Vec3;
    private _toRotate:number;
    private _startScale:number;
    private _diffScale:number;

    private readonly MinHeight:number = 180;

    /**
     * @description: 初始化动画数据
     * @param {cc} root 动画对象
     * @param {cc} power 力度
     */
    public constructor(root:cc.Node, power:number, toScale:number = 1) {
        this._root = root;

        this._startPos = this._root.position;
        this._endPos = cc.v3(this._startPos.x + power * RandomUtils.getPlusOrMinus(), this._startPos.y + power * RandomUtils.getPlusOrMinus() * 0.2)
        let maxY = Math.max(this._root.y, this._endPos.y);
        let upPower = Math.max(power * 2, this.MinHeight * 2);
        this._upPos = cc.v3(this._root.x + (this._endPos.x - this._root.x) * 0.5, maxY + upPower);
        this._toRotate = (360 + RandomUtils.getRandomInt(0, 15)) * (this._endPos.x > this._startPos.x ? -1 : 1);
        this._startScale = this._root.scale;
        this._diffScale = toScale - this._root.scale;
    }

    public stopAllActions() {
        cc.Tween.stopAllByTarget(this);
    }
   
    /**
     * @description: 临时曲线时间轴
     * @return {*}
     */
    public get t():number {
        return this._t;
    }
    public set t(value:number) {
        this._t = value;

        let now = Mathf.bezier2(this._startPos, this._upPos, this._endPos, value);
        this._root.angle = this._toRotate * value;
        this._root.position = now;
        this._root.scale = this._startScale + this._diffScale * value;
    }

    /**
     * @description: 位置引用
     */
    public get position():cc.Vec3 {
        return this._root.position;
    }
    public set position(value:cc.Vec3) {
        this._root.position = value;
    }

    /**
     * @description: 旋转引用
     */
     public get angle():number {
        return this._root.angle;
    }
    public set angle(value:number) {
        this._root.angle = value;
    }

    /**
     * @description: 缩放引用
     */    
    public get scale():number {
        return this._root.scale;
    }
    public set scale(value:number) {
        this._root.scale = value;
    }

    public get isValid():boolean {
        return this._root.isValid;
    }

    public get root():cc.Node {
        return this._root;
    }

    public destroy() {
        this.stopAllActions();
        if (this._root != null) {
            this._root.destroy();
            this._root = null;
            this._startPos = null;
            this._endPos = null;
            this._upPos = null;
        }
    }
}