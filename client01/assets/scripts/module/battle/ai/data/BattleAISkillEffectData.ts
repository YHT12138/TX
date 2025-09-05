import { SkillEffectLO } from "../../../../config/SkillEffectLO";
import { List } from "../../../../extension/basecore/List";
import { RefClass } from "../../../../extension/basecore/RefDecorator";
import { BattleNumberSource_Battle_Enum } from "../../../../proxy/proto/BattleProto";
import { BattleAIEntityData } from "./BattleAIEntityData";

@RefClass
export class BattleAISkillEffectData
{
	public skillID : number;
	public effectID : number;
	public coefficient: number;//技能系数
	public type: number;
	public targetType: number;
	public hurtTarget: number;
	public hurtTargetNum: number;
	public angerAdd: number;
	public numericalSource: BattleNumberSource_Battle_Enum;

	public buffLstBeforeSkill: List<number>;
	public buffLstAfterSkill: List<number>;
	public typeEx:List<number>;
	public tmpBuff:List<number>;

	constructor(skillID: number, effectID: number){

		this.skillID = skillID;
		this.effectID = effectID;
		let effectLo = SkillEffectLO.get(effectID);

		if(effectLo){
			this.coefficient = effectLo.coefficient
			this.type = effectLo.type;
			this.targetType = effectLo.targetType;
			this.numericalSource = effectLo.numericalSource;
			this.typeEx = effectLo.typeEx;
			
			if(effectLo.hurtTarget){
				this.hurtTarget = effectLo.hurtTarget[0];
				this.hurtTargetNum = effectLo.hurtTarget[1] || -1;
			}else{
				this.hurtTarget = -1
				this.hurtTargetNum = -1
			}
			if(effectLo.buffFirst == 1){
				//技能前
				this.buffLstBeforeSkill = effectLo.buff;
			}else{
				this.buffLstAfterSkill = effectLo.buff;
			}
			this.tmpBuff = effectLo.tmpBuff;
			// console.log("技能效果", effectID, effectLo.buff);
		}
	}
}