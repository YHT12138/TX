import { BaseActionBtNodeVo } from "../../../../../core/behavior_tree/data/base/BaseActionBtNodeVo";

const { ccclass, property } = cc._decorator;

/**
 * 回合结束行为
 * chenxia
 * @export
 * @class RoundStartBtNodeVo
 * @extends {BaseActionBtNodeVo}
 */
@ccclass("RoundFinishBtNodeVo")
export class RoundFinishBtNodeVo extends BaseActionBtNodeVo
{
    public ext: any; //额外参数
}