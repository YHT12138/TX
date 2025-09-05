import { List } from "../../../../../extension/basecore/List";
import { RefClass } from "../../../../../extension/basecore/RefDecorator";
import { PoolMgr } from "../../../../../extension/pool/PoolMgr";
import { AccountBuff_BattleDef_S2C } from "../../../../../proxy/proto/BattleDefProto";
import { EBuffType_Battle_Enum } from "../../../../../proxy/proto/BattleProto";
import { BattleAIDamageType } from "../../../define/BattleClientDef";
import { BattleAIEntityProcess } from "../../BattleAIEntityProcess";
import { BattleAIReportHelper } from "../../BattleAIReportHelper";
import { BattleAIBuffData } from "../../data/BattleAIBuffData";
import { BattleAIEntityData } from "../../data/BattleAIEntityData";
import { BattleAISkillEventData } from "../../data/BattleAISkillEventData";
import { BattleAIWorldData } from "../../data/BattleAIWorldData";
import { BattleAIBaseBuff } from "./BattleAIBaseBuff";

//引爆持续伤害
@RefClass
export class BattleAIBuff61 extends BattleAIBaseBuff {


	//加进去的时候
	onAdd(entity: BattleAIEntityData, buff: BattleAIBuffData, world: BattleAIWorldData, eventData: BattleAISkillEventData) {
		let buffs = entity.buffLst
		let settleBuff = [
			EBuffType_Battle_Enum.Firing,
			EBuffType_Battle_Enum.SockBlood,
			EBuffType_Battle_Enum.Posioned,
			EBuffType_Battle_Enum.SockBlood5
		]
		for (let i = 0; i < buffs.length; i++) {
			let buff = buffs[i]
			if (settleBuff.indexOf(buff.type) >= 0 && buff.isValid) {
				buff.isValid = false
				let res = BattleAIReportHelper.newRes(entity);
				let removeBuff = new List<number>();
				removeBuff.push(buff.id)

				res.buffAccount = new List<AccountBuff_BattleDef_S2C>();
				let account = new AccountBuff_BattleDef_S2C();
				account.type = buff.type;

				let value = buff.value * (buff.cfg.totalTimes - (world.round - buff.startRound))
				account.value = -value;

				res.buffAccount.push(account);
				BattleAIEntityProcess.changeEntityLife(entity, -value);
				res.life = entity.life;
				let eventData1 = PoolMgr.Ins.impl(BattleAISkillEventData);
				eventData1.init(BattleAIDamageType.BUFF, value);
				if (removeBuff.length > 0) {
					res.buffRemove = removeBuff;
					BattleAIReportHelper.postRes(res, world);
				}

				//先发战报
				BattleAIEntityProcess.onLifeChanged(entity, -value, world, eventData1);
				PoolMgr.Ins.recover(eventData1)

			}
		}

		return false
	}


}
