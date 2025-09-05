import { RefClass } from '../../../../extension/basecore/RefDecorator';
import { CompositeType } from '../../types/CompositeType';
import { BaseDecoratorBtNodeVo } from "../base/BaseDecoratorBtNodeVo";

@RefClass
export class HitBtNodeVo extends BaseDecoratorBtNodeVo
{
    public Type:CompositeType;
    public IsMerge: boolean;
    public MergeCount: number;
    public IntervalTime: number;
}