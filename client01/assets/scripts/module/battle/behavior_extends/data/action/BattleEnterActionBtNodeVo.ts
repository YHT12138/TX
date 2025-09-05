import { BaseActionBtNodeVo } from "../../../../../core/behavior_tree/data/base/BaseActionBtNodeVo";
import { RefClass } from "../../../../../extension/basecore/RefDecorator";
import { BattleEnterSceneType } from "../../../define/BattleClientDef";

const { ccclass, property } = cc._decorator;

/**
 * 进场表现
 * @export
 * @class BattleEnterActionBtNodeVo
 * @extends {BaseActionBtNodeVo}
 */
@RefClass
export class BattleEnterActionBtNodeVo extends BaseActionBtNodeVo {
	public data: {allEntity: number[], enterType: BattleEnterSceneType};
}
