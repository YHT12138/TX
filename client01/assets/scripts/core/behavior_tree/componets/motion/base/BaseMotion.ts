// import { Vec3, Node} from 'cc'
import { RefClass } from '../../../../../extension/basecore/RefDecorator';
import { Listener } from '../../../../../extension/eventListener/Listener';
import { MotionEventTypes } from '../types/MotionEventTypes';
import { IMotion } from './IMotion';

@RefClass
export abstract class BaseMotion  extends Listener<MotionEventTypes, BaseMotion> implements IMotion
{
    protected _id:number = 0;
    protected _isComplete: boolean = false;

    init(motionID : number, ...parasm: any[]):void{
        this._id = motionID;
        this._isComplete = false;
    }

    get id(): number{
        return this._id;
    }
    
    public get isComplete():boolean{
        return this._isComplete;
    }
    
    abstract onUpdate(deltaTime: number): void;
    
    onDestory(){
        this.clearListeners()
    };
}