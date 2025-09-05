import { BuffLO } from "../../../../config/BuffLO";
import { RefClass } from "../../../../extension/basecore/RefDecorator";
import { EBuffType_Battle_Enum } from "../../../../proxy/proto/BattleProto";

@RefClass
export class BattleAIBuffData {
	public code: number;
	public type: EBuffType_Battle_Enum;
	public stack: number;
	public id: number;

	//属性值
	public value: number;

	public startRound: number;

	//配置
	public cfg: BuffLO;

	public isValid: boolean = true;

	//临时数据
	public tempData: any;

	//临时buff 立马结算的
	public isTemp: boolean = false; 

	constructor(code: number, id: number) {
		this.code = code;
		this.id = id;
		this.isValid = true;
		this.cfg = BuffLO.get(code);
		this.type = this.cfg.type;
		this.isTemp = false;
	}

}