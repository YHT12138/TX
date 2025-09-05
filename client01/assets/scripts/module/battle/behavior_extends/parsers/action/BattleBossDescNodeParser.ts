import { ActionBtNodeParser } from "../../../../../core/behavior_tree/parsers/base/ActionBtNodeParser";
import { UIMgr } from "../../../../../core/manager/UIMgr";
import { RefClass } from "../../../../../extension/basecore/RefDecorator";
import { UILayerType } from "../../../../../extension/view/types/UILayerType";
import { HangUpModule } from "../../../../hangup/HangUpModule";
import { BattleBossDescView } from "../../../view/BattleBossDescView";
import { BattleBossDescViewVo } from "../../../vos/BattleBossDescViewVo";
import { BattleBossDescBtNodeVo } from "../../data/action/BattleBossDescBtNodeVo";

/**
 * 战斗boss展示
 * chenxia
 * @export
 * @class BattleBossDescNodeParser
 * @extends {BaseActionBtNodeVo}
 */
@RefClass
export class BattleBossDescNodeParser extends ActionBtNodeParser<BattleBossDescBtNodeVo> {
	private _playDone: boolean = false;

	public doActionOnce() {

		this._duration = this._data.Duration;
		if(HangUpModule.Ins.viewOnForce){	
			let vo = new BattleBossDescViewVo();
			vo.code = this._data.bossCode;
			if(vo.code == 0){
				this._duration = 0;	
			}else{
				UIMgr.Ins.open(BattleBossDescView, UILayerType.View, vo);
			}
		}else{
			this._duration = 0
		}
	}

	public onDestory() {
		super.onDestory();
	}
}
