/*
 * @Descripttion: 
 * @version: 
 * @Author: Jopix
 * @Date: 2021-06-21 17:01:54
 * @LastEditors: Jopix
 * @LastEditTime: 2021-08-30 16:44:56
 */
import { RefClass } from '../../../../../extension/basecore/RefDecorator';
import { EaseType } from '../../../../../extension/view/types/EaseType';
import { EaseUtils } from '../../../../../extension/view/utils/EaseUtils';
import { PosUtils } from '../../../../utils/PosUtils';
import { BaseMotion } from '../base/BaseMotion';
import { MotionEventTypes } from '../types/MotionEventTypes';

@RefClass
export class TweenMotion extends BaseMotion
{   
    private _sPos !: cc.Vec3;
    private _ePos !: cc.Vec3;
    private _time : number = 0;
    private _direction !: cc.Vec3;
    private _tmpNode : cc.Node = undefined

    private _tween : cc.Tween = undefined;

    constructor(){
        super();
    }

    public init(motionID : number, sPos : cc.Vec3, ePos: cc.Vec3, time: number , ease:EaseType){
        super.init(motionID);
        this._tmpNode = new cc.Node();
        this._sPos = PosUtils.Ins.impl(sPos);
        this._ePos =PosUtils.Ins.impl(ePos);
        this._time = time;
        this._direction = PosUtils.Ins.impl(ePos).subtract(sPos).normalizeSelf();
        this._tmpNode.position = sPos;
        this._tween = cc.tween(this._tmpNode);
        this._tween.to(time, { position : this._ePos}, EaseUtils.GetEaseData(ease));
        this._tween.call(this.moveDoneHandler.bind(this));
        this._tween.start();
        this._isComplete = false;
    }

    private moveDoneHandler(){
        this._tween = undefined;
    }

    public onUpdate(dt : number){
        // this.log("速度", this._tmpNode.position, dt);
        if(!this._tween) {
            this.dispatchEvent(MotionEventTypes.Complete, this._id, this._ePos, this._direction);
            this._isComplete = true;
        }else{
            this.dispatchEvent(MotionEventTypes.Update, this._id, this._tmpNode.position, this._direction);
        }
    }

    public onDestory(){
        if(this._tween){
            this._tween.stop();
        }
        this._tween = undefined;
        if(this._tmpNode){ 
            this._tmpNode.destroy()
            this._tmpNode = undefined;
        }
        PosUtils.Ins.recover( this._sPos); 
        this._sPos = undefined;

        PosUtils.Ins.recover(this._ePos);
        this._ePos = undefined

        PosUtils.Ins.recover(this._direction);
        this._direction = undefined;

        super.onDestory()
    }
}