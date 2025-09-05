import { BaseActionBtNodeVo } from "../../../../../core/behavior_tree/data/base/BaseActionBtNodeVo";
import { RefClass } from "../../../../../extension/basecore/RefDecorator";

const { ccclass, property } = cc._decorator;

/**
 * 战斗剧情
 * chenxia
 * @export
 * @class BattleStoryBtNodeVo
 * @extends {BaseActionBtNodeVo}
 */
 @RefClass
export class BattleStoryBtNodeVo extends BaseActionBtNodeVo
{
    public storyID : number;
}