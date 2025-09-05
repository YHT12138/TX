import { ActionBtNodeParser } from "../../../../../core/behavior_tree/parsers/base/ActionBtNodeParser";
import { UIMgr } from "../../../../../core/manager/UIMgr";
import { RefClass } from "../../../../../extension/basecore/RefDecorator";
import { UILayerType } from "../../../../../extension/view/types/UILayerType";
import { BattleModule } from "../../../BattleModule";
import { BattleBossTipView } from "../../../view/BattleBossTipView";
import { BattleBossTipBtNodeVo } from "../../data/action/BattleBossTipBtNodeVo";

/**
 * 战斗boss展示
 * chenxia
 * @export
 * @class BattleBossTipNodeParser
 * @extends {BattleBossTipBtNodeVo}
 */
@RefClass
export class BattleBossTipNodeParser extends ActionBtNodeParser<BattleBossTipBtNodeVo> {
	public doActionOnce() {
		this._duration = this._data.Duration;

		let uuid = this.blackboard.battleUUID;
		let battleVo = BattleModule.Ins.getBattleByUUID(uuid);
		if(battleVo){
			let runtime = BattleModule.Ins.getRuntime(battleVo.battleType);
			if(runtime.isFocus){
				UIMgr.Ins.open(BattleBossTipView, UILayerType.View, [this._data.bossTips]);
			}else{
				this._duration = 0;
			}
		}else{
			this._duration = 0;
		}
	}

	public onDestory() {
		UIMgr.Ins.close(BattleBossTipView)
		super.onDestory();
	}
}
