import { List } from "../../../../../extension/basecore/List";
import { RefClass } from "../../../../../extension/basecore/RefDecorator";
import { PoolMgr } from "../../../../../extension/pool/PoolMgr";
import { AccountBuff_BattleDef_S2C } from "../../../../../proxy/proto/BattleDefProto";
import { EAttrType_Battle_Enum } from "../../../../../proxy/proto/BattleProto";
import { BattleAIDamageType } from "../../../define/BattleClientDef";
import { BattleAIEntityProcess } from "../../BattleAIEntityProcess";
import { BattleAIReportHelper } from "../../BattleAIReportHelper";
import { BattleAIBuffData } from "../../data/BattleAIBuffData";
import { BattleAIEntityData } from "../../data/BattleAIEntityData";
import { BattleAISkillData } from "../../data/BattleAISkillData";
import { BattleAISkillEventData } from "../../data/BattleAISkillEventData";
import { BattleAIWorldData } from "../../data/BattleAIWorldData";
import { BattleAIBaseBuff } from "./BattleAIBaseBuff";

//	DarkSign = 156,		//暗印 effect:爆炸数量  effectEx:[buffId]
@RefClass
export class BattleAIBuff156 extends BattleAIBaseBuff {


	//加进去的时候
	onAdd(entity: BattleAIEntityData, buff: BattleAIBuffData, world: BattleAIWorldData, eventData: BattleAISkillEventData) {

		let stack = 0;
		for (let i = 0; i < entity.buffLst.length; i++) {
			let tf = entity.buffLst[i];
			if(tf.isValid && tf.code == buff.code){
				stack ++;
			}
		}
		let sourceEntity = world.entites[eventData.sourceID];
		if(sourceEntity && !sourceEntity.isDead && stack + 1 >= buff.cfg.effect){

			//移除自身
			for (let i = 0; i < entity.buffLst.length; i++) {
				let tf = entity.buffLst[i];
				if(tf.code == buff.code){
					tf.isValid = false;
				}
			}

			let lst = buff.cfg.effectEx as number[];
			let buffList = new List<number>();
			buffList.addArray(lst);


			let eventData1 = PoolMgr.Ins.impl(BattleAISkillEventData);
			eventData1.init(BattleAIDamageType.BUFF, 0);
			eventData1.sourceID = entity.id;
			eventData1.buffType = buff.type;

			//添加其他buff
			BattleAIEntityProcess.triggerBuffList(entity, buffList, world, eventData1);

			return false;
		}else{

			return true;
		}
	}
}
