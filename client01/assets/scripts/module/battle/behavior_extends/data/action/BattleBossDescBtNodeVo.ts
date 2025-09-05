import { BaseActionBtNodeVo } from "../../../../../core/behavior_tree/data/base/BaseActionBtNodeVo";
import { RefClass } from "../../../../../extension/basecore/RefDecorator";

const { ccclass, property } = cc._decorator;

/**
 * 战斗boss展示
 * @export
 * @class BattleBossDescBtNodeVo
 * @extends {BaseActionBtNodeVo}
 */
@RefClass
export class BattleBossDescBtNodeVo extends BaseActionBtNodeVo {
	public bossCode: number;
}
