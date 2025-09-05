import { SkillBaseLO } from "../../../../config/SkillBaseLO";
import { List } from "../../../../extension/basecore/List";
import { RefClass } from "../../../../extension/basecore/RefDecorator";
import { BaseLog } from "../../../../extension/log/BaseLog";
import { ESkillActionType_Battle_Enum } from "../../../../proxy/proto/BattleProto";
import { BattleAISkillEffectData } from "./BattleAISkillEffectData";

@RefClass
export class BattleAISkillData extends BaseLog
{
	public skillID:number;
	public effectLst: List<BattleAISkillEffectData>;
	public costAnger = 0;
	public actionType: ESkillActionType_Battle_Enum;
	public maxUseTimes: number = 0;
	public tiggerCondition: any[];
	public killRecover: number = 0;

	public subskills: List<number>;

	public isValid: boolean;

	//使用次数
	public useTimes: number = 0;
	
	constructor(skillID: number){
		super();
		this.skillID = skillID;

		let skillCfg = SkillBaseLO.get(skillID);
		if(skillCfg){
			this.subskills = skillCfg.subSkills
			this.maxUseTimes = skillCfg.times || 0;
			this.actionType = skillCfg.action;
			this.costAnger = skillCfg.angerCost;
			this.killRecover =skillCfg.killRecover;
			this.tiggerCondition = skillCfg.tiggerCondition;
			this.effectLst = new List<BattleAISkillEffectData>();
			if(skillCfg.skillEffect && skillCfg.skillEffect.length > 0){
				for (let i = 0; i < skillCfg.skillEffect.length; i++) {
					let sc = skillCfg.skillEffect[i];
					let effect = new BattleAISkillEffectData(this.skillID, sc);
					this.effectLst.push(effect);
				}
				this.isValid = true;
			}else{
				this.isValid = false;
			}
		}else{
			this.log("技能加载异常", skillID);
			this.isValid = false;
		}
	}
}
