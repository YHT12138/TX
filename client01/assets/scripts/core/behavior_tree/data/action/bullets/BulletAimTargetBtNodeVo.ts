import { BulletFaceTargetBtType } from "../../../types/BulletFaceTargetBtType";
import { RefClass } from "../../../../../extension/basecore/RefDecorator";
import { BaseBulletBtNodeVo } from "./BaseBulletBtNodeVo";

/**
 * @description: 
 * @author: Zeros
 */
 @RefClass
export class BulletAimTargetBtNodeVo extends BaseBulletBtNodeVo
{
    //子弹特效起始偏移位置
    public BulletStartOffset:cc.Vec3;
    //子弹起始偏移位置相对的目标
    public BulletStartFaceTargetType:BulletFaceTargetBtType;
    //子弹特效结束偏移位置
    public BulletEndOffset:cc.Vec3;
    //子弹结束偏移位置相对的目标
    public BulletEndFaceTargetType:BulletFaceTargetBtType;
}