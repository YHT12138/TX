/**
 * @description: 技能效果
 * @author: chenxia
 */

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

//灼烧
@RefClass
export class BattleAIBuff6 extends BattleAIBaseBuff {
	//加进去的时候
	onAdd(entity: BattleAIEntityData, buff: BattleAIBuffData, world: BattleAIWorldData, eventData: BattleAISkillEventData) {
		let sourceID = eventData.sourceID;
		if (sourceID) {
			let sourceEntity = world.entites[sourceID];
			if (sourceEntity) {
				//防御减伤率=防御值/(防御值+85*武将等级+400）
				let defV = entity.getAttr(EAttrType_Battle_Enum.Defence);
				let defK = defV / (defV + 85 * sourceEntity.level + 400);
				if (defK > 0.7) {
					defK = 0.7;
				}
				//伤害=释放者攻击*技能系数*（1-防御减伤率）
				let atk = sourceEntity.getAttr(EAttrType_Battle_Enum.Atk);
				let ret = atk * buff.cfg.effect * (1 - defK) * 0.001;
				buff.value = Math.ceil(ret);
			}
		}
		return true;
	}

	//回合结束
	onRoundEnd(entity: BattleAIEntityData, buff: BattleAIBuffData, world: BattleAIWorldData) {
		let res = BattleAIReportHelper.newRes(entity);
		res.buffAccount = new List<AccountBuff_BattleDef_S2C>();
		let account = new AccountBuff_BattleDef_S2C();
		account.type = buff.type;
		account.value = -buff.value;
		res.buffAccount.push(account);
		BattleAIEntityProcess.changeEntityLife(entity, -buff.value);
		res.life = entity.life;
		BattleAIReportHelper.postRes(res, world);
		let eventData = PoolMgr.Ins.impl(BattleAISkillEventData);
		eventData.init(BattleAIDamageType.BUFF, buff.value);
		//先发战报
		BattleAIEntityProcess.onLifeChanged(entity, -buff.value, world, eventData);
		PoolMgr.Ins.recover(eventData);
	}
}
