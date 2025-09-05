import { BaseActionBtNodeVo } from "../../../../../core/behavior_tree/data/base/BaseActionBtNodeVo";

const { ccclass, property } = cc._decorator;

/**
 * 英雄
 * chenxia
 * @export
 * @class EntityEndBtNodeVo
 * @extends {BaseActionBtNodeVo}
 */
@ccclass("EntityEndBtNodeVo")
export class EntityEndBtNodeVo extends BaseActionBtNodeVo
{
    public entityID!: number;
}