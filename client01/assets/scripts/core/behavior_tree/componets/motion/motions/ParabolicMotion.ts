import { RefClass } from '../../../../../extension/basecore/RefDecorator';
import { EaseType } from '../../../../../extension/view/types/EaseType';
import { PosUtils } from '../../../../utils/PosUtils';
import { BezierMotion } from './BezierMotion';

@RefClass
export class ParabolicMotion extends BezierMotion
{   
    /**
     * @param {number} motionID
     * @param {Vec3} sPos 起始点
     * @param {Vec3} ePos 终点
     * @param {height} p 高度
     * @param {number} speed 速度
     * @param {EaseType} ease
     * @memberof BezierMotion
     */

    //@ts-ignore
    public init(motionID : number, sPos : cc.Vec3, ePos: cc.Vec3, height: number, speed: number, ease:EaseType){
        let maxY = Math.max(sPos.y, ePos.y) + height;
        let upPos = PosUtils.Ins.implXYZ((sPos.x + ePos.x)* 0.5, maxY, 0);
        super.init(motionID, sPos, ePos, upPos, speed, ease);
        PosUtils.Ins.recover(upPos);
    }
}