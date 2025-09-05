import { BaseActionBtNodeVo } from "../../../../../core/behavior_tree/data/base/BaseActionBtNodeVo";


const { ccclass, property } = cc._decorator;

/**
 * 英雄
 * chenxia
 * @export
 * @class EntityStartBtNodeVo
 * @extends {BaseActionBtNodeVo}
 */
@ccclass("EntityStartBtNodeVo")
export class EntityStartBtNodeVo extends BaseActionBtNodeVo
{
    public entityID!: number;
}