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
import { BattleUtils } from "../../../utils/BattleUtils";
import { BattleAIEntityProcess } from "../../BattleAIEntityProcess";
import { BattleAIReportHelper } from "../../BattleAIReportHelper";
import { BattleAIBuffData } from "../../data/BattleAIBuffData";
import { BattleAIEntityData } from "../../data/BattleAIEntityData";
import { BattleAISkillEventData } from "../../data/BattleAISkillEventData";
import { BattleAIWorldData } from "../../data/BattleAIWorldData";
import { BattleAIBaseBuff } from "./BattleAIBaseBuff";

//守护, 目标所受的普攻与技能伤害分摊给施法者 effect:千分比
@RefClass
export class BattleAIBuff179 extends BattleAIBaseBuff {


	onDamage(entity: BattleAIEntityData, buff: BattleAIBuffData, world: BattleAIWorldData, eventData: BattleAISkillEventData): void {
		let selfCamp = BattleUtils.GetCampByID(entity.id)
		let cashier: BattleAIEntityData = undefined
		world.entites.foreach((index, e) => {
			if (cashier) return
			let camp = BattleUtils.GetCampByID(e.id)
			if (camp == selfCamp) {
				let skills = e.skillLst;
				if (skills) {
					for (let i = 0; i < skills.length; i++) {

						let effectLst = skills[i].effectLst
						if (effectLst) {
							for (let j = 0; j < effectLst.length; j++) {
								let effect = effectLst[j]
								if (effect.effectID == buff.code) {
									cashier = e
								}
							}
						}
					}

				}
			}
		})
		if (cashier) {
			if (cashier.id == entity.id) {
				//自己不生效
				return
			}
			if (eventData.damageType == BattleAIDamageType.SKILL_ATTACK || eventData.damageType == BattleAIDamageType.NONE) {

				let distributeDamage = Math.floor(eventData.damage * buff.cfg.effect / 1000);
				eventData.damage -= distributeDamage

				{
					let res = BattleAIReportHelper.newRes(cashier);

					res.buffAccount = new List<AccountBuff_BattleDef_S2C>();
					let account = new AccountBuff_BattleDef_S2C();
					account.type = buff.type;
					let value = distributeDamage
					account.value = -value;
					res.buffAccount.push(account);
					BattleAIEntityProcess.changeEntityLife(cashier, -value);
					res.life = cashier.life;
					BattleAIReportHelper.postRes(res, world);
					let eventData1 = PoolMgr.Ins.impl(BattleAISkillEventData);
					eventData1.init(BattleAIDamageType.BUFF, value);

					//先发战报
					BattleAIEntityProcess.onLifeChanged(cashier, -value, world, eventData1);
					PoolMgr.Ins.recover(eventData1)
				}

			}


		} else {
			console.error("找不到buff 179 的施法者")
		}

	}
}
