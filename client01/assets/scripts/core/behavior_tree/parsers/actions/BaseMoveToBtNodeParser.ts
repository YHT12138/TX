import { ActionBtNodeParser } from "../base/ActionBtNodeParser";
import { BaseActionBtNodeVo } from "../../data/base/BaseActionBtNodeVo";
import { BtParserStatusType } from "../../types/BtParserStatusType";
import { UniformlinearMotion } from "../../componets/motion/motions/UniformlinearMotion";
import { MotionEventTypes } from "../../componets/motion/types/MotionEventTypes";
import { BaseMotion } from "../../componets/motion/base/BaseMotion";
import { RefClass } from "../../../../extension/basecore/RefDecorator";
import { PosUtils } from "../../../utils/PosUtils";

@RefClass
export abstract class BaseMoveToBtNodeParser<T extends BaseActionBtNodeVo> extends ActionBtNodeParser<T>
{
    private _pos !: cc.Vec3;
    private _motion ?: UniformlinearMotion;
    private _entityID : number = 0;
    private _to: cc.Vec3;
    private _timeout: number = 5;
    
    public abstract doActionOnce(): void;

    /**
     * 检查是否需要移动
     *
     * @param {number} entityID 需要移动的单位
     * @param {Vec3} to 需要移动到的位置
     * @param {number} speed 移动速度
     * @return {*} 
     * @memberof BaseMoveToBtNodeParser
     */
    public playMoveTo(entityID : number, to:cc.Vec3, speed:number) {
        this._entityID = entityID;
        this._timeout = 5;
        if (entityID > 0 && this.blackboard)
        {
            this._to = PosUtils.Ins.impl(to);
            this._pos = this.blackboard.getEntityInitPos(entityID);
            if(this._pos){
                // this.log("初始设置", entityID, this._pos, to, speed);
                this._motion = new UniformlinearMotion();
                this._motion.init(entityID, this._pos , this._to, speed);
                this._motion.addListener(MotionEventTypes.Complete, this.onCompleteHandler, this)
                this._motion.addListener(MotionEventTypes.Update, this.onUpdateHandler, this)
            }else{
                this._status = BtParserStatusType.Complete;
                this.onDestory()
            }
        }
    }

     private onUpdateHandler(motion:BaseMotion, args:any[])
     {
        let pos = args[1]
        this.blackboard?.setEntityPos(this._entityID, pos); 
     }

     private onCompleteHandler(motion:BaseMotion, args:any[])
     {
        let pos = args[1]
        this._status = BtParserStatusType.Complete;
        this.blackboard?.setEntityPos(this._entityID, pos);
        if(motion){
            motion.removeListener(MotionEventTypes.Complete, this.onCompleteHandler, this);
            motion.removeListener(MotionEventTypes.Update, this.onUpdateHandler, this);
        }
        this.onDestory()
     }


    public onUpdate(deltaTime:number){
        if(this._status == BtParserStatusType.Active){
            this._motion?.onUpdate(deltaTime)

            this._timeout -= deltaTime;
            if(this._timeout < 0){
                this.onCompleteHandler(this._motion, [this._pos, this._to]);
            }
        }
    }

    public getCostTime(): number{
        return 0;
    }

    public onDestory()
    {
        if(this._pos){
            PosUtils.Ins.recover(this._pos);
        }
        this._pos = undefined;

        if(this._to){
            PosUtils.Ins.recover(this._to);
        }
        this._to = undefined;
        this._timeout = 5;
        if(this._motion){
            this._motion.onDestory()
        }
        this._motion = undefined;
        super.onDestory();
    }
}