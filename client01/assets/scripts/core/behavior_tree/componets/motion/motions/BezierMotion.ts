import { Mathf } from '../../../../../extension/basecore/Mathf';
import { RefClass } from '../../../../../extension/basecore/RefDecorator';
import { LogMgr } from '../../../../../extension/log/LogMgr';
import { EaseType } from '../../../../../extension/view/types/EaseType';
import { EaseUtils } from '../../../../../extension/view/utils/EaseUtils';
import { PosUtils } from '../../../../utils/PosUtils';
import { BaseMotion } from '../base/BaseMotion';
import { MotionEventTypes } from '../types/MotionEventTypes';

@RefClass
export class BezierMotion extends BaseMotion
{   

    private _sPos !: cc.Vec3;
    private _ePos !: cc.Vec3;
    private _p !: cc.Vec3;
    private _curP !: cc.Vec3;
    private _allTime: number = 0;
    private _pastTime: number = 0;
    private _easeFun:(k: number) => number;
    
    /**
     * @param {number} motionID
     * @param {Vec3} sPos 起始点
     * @param {Vec3} ePos 终点
     * @param {Vec3} p 控制点
     * @param {number} speed 速度
     * @param {EaseType} ease
     * @memberof BezierMotion
     */
     public init(motionID : number, sPos : cc.Vec3, ePos: cc.Vec3, p: cc.Vec3, speed: number, ease:EaseType = EaseType.Linear){
        super.init(motionID);
        this._sPos = PosUtils.Ins.impl(sPos);
        this._ePos = PosUtils.Ins.impl(ePos);
        this._p = PosUtils.Ins.impl(p);
        this._curP = PosUtils.Ins.impl(sPos);
        this._allTime = cc.Vec3.distance(ePos, sPos) * 1.3 / speed;
        // LogMgr.log("BezierMotion Time: " + this._allTime);
        this._easeFun = EaseUtils.GetEaseFun(ease);
        // this._ease = ease;
        // this.log("设置数据", sPos, ePos, p3,  speed, this._allTime, ease);
    }

    public onUpdate(deltaTime : number){
        // LogMgr.log("BezierMotion deltaTime: " + deltaTime);
        this._pastTime += deltaTime
        if (this._allTime <= this._pastTime){
            
            let dir =  PosUtils.Ins.impl(this._ePos).subtract(this._curP);
            this.dispatchEvent(MotionEventTypes.Complete, this._id, this._ePos, dir);
            PosUtils.Ins.recover(dir);
        }else{
            let t = this._pastTime / this._allTime;
            t = this._easeFun != null ? this._easeFun(t) : this._pastTime / this._allTime;
            this.bezier2(this._sPos, this._p, this._ePos, t, this._curP);
            
            // this.log("设置数据", this._sPos, newPos, dir);
            // let dir = cc.Vec3.subtract(new cc.Vec3(0,0,0), pos, this._curP);
            // this.dispatchEvent(MotionEventTypes.Update, this._id, pos, dir);
            let tangent = this.getBezierTangent(this._sPos, this._p, this._ePos, t);
            let angle = this.getAngleOfTangent(tangent);
            let angleInDegrees = angle * (180/Math.PI);
            this.dispatchEvent(MotionEventTypes.Update, this._id, this._curP,null,angleInDegrees);
        }
    }

    /**
     * 二阶贝塞尔曲线公式
     * @param p0   起始点
     * @param p1   控制点1
     * @param p2   终止点
     * @param t
     */
    private bezier2(p0: cc.Vec3, p1:cc.Vec3, p2:cc.Vec3, t:number, out: cc.Vec3)
    {
        let P0:cc.Vec3 = PosUtils.Ins.impl(p0).multiplyScalar(Math.pow((1 - t), 2));
        let P1:cc.Vec3 = PosUtils.Ins.impl(p1).multiplyScalar( 2 * t * (1 - t));
        let P2:cc.Vec3 = PosUtils.Ins.impl(p2).multiplyScalar(Math.pow(t, 2));
        out.set(P0);
        out.addSelf(P1);
        out.addSelf(P2);
        PosUtils.Ins.recover(P0);
        PosUtils.Ins.recover(P1);
        PosUtils.Ins.recover(P2);
    }
    // 二次贝塞尔曲线的求导
    private getBezierTangent(p0: cc.Vec3, p1: cc.Vec3, p2: cc.Vec3, t: number): cc.Vec3 {
        const x = -2 * (1 - t) * p0.x + 2 * (1 - 2 * t) * p1.x + 2 * t * p2.x;
        const y = -2 * (1 - t) * p0.y + 2 * (1 - 2 * t) * p1.y + 2 * t * p2.y;
        return cc.v3(x, y);
    }

    // 计算与水平轴的角度
    private getAngleOfTangent(tangent : cc.Vec3) {
        return Math.atan2(tangent.y, tangent.x);
    }

    public onDestory(){
        PosUtils.Ins.recover( this._sPos);
        this._sPos = undefined;

        PosUtils.Ins.recover(this._ePos);
        this._ePos = undefined

        PosUtils.Ins.recover(this._p);
        this._p = undefined;
        
        PosUtils.Ins.recover(this._curP);
        this._curP = undefined
        
        this._easeFun = null;
        super.onDestory()
    }
}