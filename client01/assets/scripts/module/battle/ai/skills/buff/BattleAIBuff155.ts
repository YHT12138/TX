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
import { BattleAISkillEventData } from "../../data/BattleAISkillEventData";
import { BattleAIWorldData } from "../../data/BattleAIWorldData";
import { BattleAIBaseBuff } from "./BattleAIBaseBuff";
import { BattleAIBuffParserMgr } from "./BattleAIBuffParserMgr";

//花印 effect:爆炸数量  effectEx:[伤害千分比, 回血千分比]
@RefClass
export class BattleAIBuff155 extends BattleAIBaseBuff {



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

			//触发爆炸
			{
				let res = BattleAIReportHelper.newRes(entity);
				let removeBuff = new List<number>();
				for (let i = entity.buffLst.length - 1; i >= 0; i--) {
					let tf = entity.buffLst[i];
					if(tf.code == buff.code){
						entity.buffLst.removeAt(i);
						removeBuff.push(tf.id);
					}
				}
	
				res.buffAccount = new List<AccountBuff_BattleDef_S2C>();
				let account = new AccountBuff_BattleDef_S2C();
				account.type = buff.type;
				let value = Math.ceil(sourceEntity.getAttr(EAttrType_Battle_Enum.Atk) * buff.cfg.effectEx[0] / 1000)
				account.value = -value;
				res.buffAccount.push(account);
				BattleAIEntityProcess.changeEntityLife(entity, -value);
				res.life = entity.life;
				let eventData1 = PoolMgr.Ins.impl(BattleAISkillEventData);
				eventData1.init(BattleAIDamageType.BUFF, value);
				if(removeBuff.length>0){
					res.buffRemove = removeBuff;
					BattleAIReportHelper.postRes(res, world);
				}
				
				//先发战报
				BattleAIEntityProcess.onLifeChanged(entity, -value, world, eventData1);
				PoolMgr.Ins.recover(eventData1)
			}
	

			{
				//触发回血

				let res = BattleAIReportHelper.newRes(sourceEntity);
				res.buffAccount = new List<AccountBuff_BattleDef_S2C>();
				let account = new AccountBuff_BattleDef_S2C();
				account.type = buff.type;
				let value = Math.ceil(sourceEntity.getAttr(EAttrType_Battle_Enum.Atk) * buff.cfg.effectEx[1] / 1000)
				account.value = value;
				res.buffAccount.push(account);
				BattleAIEntityProcess.changeEntityLife(sourceEntity, value);
				res.life = sourceEntity.life;
				BattleAIReportHelper.postRes(res, world);
				let eventData1 = PoolMgr.Ins.impl(BattleAISkillEventData);
				eventData1.init(BattleAIDamageType.BUFF, value);
				//先发战报
				BattleAIEntityProcess.onLifeChanged(sourceEntity, value, world, eventData1);
				PoolMgr.Ins.recover(eventData1);
			}

			//移除失效buff
			{
				for (let i = 0; i < entity.buffLst.length; i++) {
					let tf = entity.buffLst[i];
					if(tf.code == buff.code){
						tf.isValid = false;
					}
				}
			}

			return false;
		}else{

			return true;
		}
	}
}
