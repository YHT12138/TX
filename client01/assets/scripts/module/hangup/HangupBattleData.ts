import { RefClass } from "../../extension/basecore/RefDecorator";
import { BattleVo } from "../battle/vos/BattleVo";

@RefClass
export class HangupBattleData {
	public uuid : string = "";
	public timeout: number = 0;
	public startDt: number;

	public reset(){
		this.uuid = "";
		this.timeout = 0;
		this.startDt = 0;
	}
}
