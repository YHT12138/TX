import { BaseActionBtNodeVo } from "../../../../../core/behavior_tree/data/base/BaseActionBtNodeVo";
import { RefClass } from "../../../../../extension/basecore/RefDecorator";

const { ccclass, property } = cc._decorator;

/**
 * 战斗boss提示
 * @export
 * @class BattleBossTipBtNodeVo
 * @extends {BaseActionBtNodeVo}
 */
@RefClass
export class BattleBossTipBtNodeVo extends BaseActionBtNodeVo {
    public bossTips: string = "";
}
