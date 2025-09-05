/*
 * @Descripttion: 
 * @version: 
 * @Author: Jopix
 * @Date: 2021-06-21 17:01:54
 * @LastEditors: Jopix
 * @LastEditTime: 2021-08-30 16:44:56
 */
import { RefClass } from '../../../../../extension/basecore/RefDecorator';
import { PosUtils } from '../../../../utils/PosUtils';
import { BaseMotion } from '../base/BaseMotion';
import { MotionEventTypes } from '../types/MotionEventTypes';

const waitTime = 0.3;
@RefClass
export class UniformlinearMotion extends BaseMotion
{   

    private _sPos !: cc.Vec3;
    private _ePos !: cc.Vec3;
    private _speed : number = 0;
    private _direction !: cc.Vec3;
    private _isMove : boolean = false;
    private _sumTime : number = 0;
    
    constructor(){
        super();
    }

    public init(motionID : number, sPos : cc.Vec3, ePos: cc.Vec3, speed: number, isMove? : boolean){//// isMove处理 死亡动作 渐隐消失后 在移动
        super.init(motionID);
        this._sPos = PosUtils.Ins.impl(sPos);
        this._ePos = PosUtils.Ins.impl(ePos);
        this._direction = PosUtils.Ins.impl(ePos);
        this._direction.subtract(sPos).normalizeSelf();
        this._speed = speed;
        this._isComplete = false;
        this._isMove = isMove;
    }

    public onUpdate(deltaTime : number){//死亡完成后移动 需要在这加代码，  并且英雄跑步动作需要后移动   看下可不可以用this._id判断
        // if (this._isMove, this._sumTime < waitTime){//处理 死亡动作 渐隐消失后 在移动
        //     this._sumTime += deltaTime;
        //     return;
        // }
        let dt = this._speed * deltaTime;
        if (cc.Vec3.distance(this._sPos, this._ePos) <= dt){
            this._isComplete = true;
            this.dispatchEvent(MotionEventTypes.Complete, this._id, this._ePos, this._direction);
        }else{
            
            let offset =  PosUtils.Ins.impl(this._direction).multiplyScalar(dt);
            this._sPos.addSelf(offset);
            this.dispatchEvent(MotionEventTypes.Update, this._id, this._sPos, this._direction);
            PosUtils.Ins.recover(offset);
        }
    }

    public onDestory(){
        //回收
        PosUtils.Ins.recover(this._sPos);
        PosUtils.Ins.recover(this._ePos);
        PosUtils.Ins.recover(this._direction);
        this._sPos = undefined;
        this._ePos = undefined;
        this._direction = undefined;
        super.onDestory()
    }
}