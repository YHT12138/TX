import { ActionBtNodeParser } from "../../../../../core/behavior_tree/parsers/base/ActionBtNodeParser";
import { BtParserStatusType } from "../../../../../core/behavior_tree/types/BtParserStatusType";
import { GameMap } from "../../../../../core/isoMap/base/GameMap";
import { IMapEntityPathCost } from "../../../../../core/isoMap/base/interfaces/IMapEntityPathCost";
import { RefClass } from "../../../../../extension/basecore/RefDecorator";
import { BattleResVo } from "../../../../battle/vos/res/BattleResVo";
import { STeleportBtNodeVo } from "../../data/action/STeleportBtNodeVo";

/**
 * 事件/NPC瞬间移动
 * @export
 * @class STeleportBtNodeParser
 * @extends {BaseActionBtNodeVo}
 */
@RefClass
export class STeleportBtNodeParser extends ActionBtNodeParser<STeleportBtNodeVo> {
	public doActionOnce() {
		console.log("STeleportBtNodeParser", this._data);
	}
}
