import { BaseActionBtNodeVo } from "../../../../../core/behavior_tree/data/base/BaseActionBtNodeVo";
import { RefClass } from "../../../../../extension/basecore/RefDecorator";

const { ccclass, property } = cc._decorator;

/**
 * 回合开始行为
 * chenxia
 * @export
 * @class RoundStartBtNodeVo
 * @extends {BaseActionBtNodeVo}
 */
 @RefClass
export class RoundStartBtNodeVo extends BaseActionBtNodeVo
{
    public round!: number;
}