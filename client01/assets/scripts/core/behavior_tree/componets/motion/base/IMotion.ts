// import { Vec3, Node} from 'cc'
// import { MotionEventTypes } from '../types/MotionEventTypes';

export interface IMotion
{
    init(motionID : number, ...parasm: any[]):void;
    onUpdate(deltaTime: number): void;
    onDestory():void;
}