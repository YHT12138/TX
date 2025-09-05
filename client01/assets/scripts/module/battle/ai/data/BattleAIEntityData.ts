import { Dictionary } from "../../../../extension/basecore/Dictionary";
import { List } from "../../../../extension/basecore/List";
import { RefClass } from "../../../../extension/basecore/RefDecorator";
import { EAttrType_Battle_Enum } from "../../../../proxy/proto/BattleProto";
import { BattleAIEntityStage } from "../types/BattleAIEntityStage";
import { BattleAIAttrData } from "./BattleAIAttrData";
import { BattleAIBuffData } from "./BattleAIBuffData";
import { BattleAISkillData } from "./BattleAISkillData";

@RefClass
export class BattleAIEntityData
{
	public id : number;
	public code : number;
	public pos : number;
	public type : number; 
	
	public skillLst : List<BattleAISkillData>;// { 普通攻击, 主动技能}
	public pSkills : Dictionary<number, BattleAISkillData>;// {被动, 被动, 被动}

	//客户端自己的
	public level: number = 0;
	public playerId: number = 0
	public entityType: number
	
	

	//运行时数据
	public stage: BattleAIEntityStage;
	public stage_time: number;
	public curSkillIdx: number = -1;
	public buffLst: List<BattleAIBuffData>;
	public status: number; //BUFF状态
	
	//属性加成
	public attr: {[key: number]: BattleAIAttrData} = {};

	//
	public getInitAttr(type: EAttrType_Battle_Enum) : number{
		return this.attr[type].initValue || 0;
	}

	//---------------获取属性------------------
	public getAttr(type: EAttrType_Battle_Enum) : number{
		return this.attr[type].value || 0;
	}

	public attrChanged(type: EAttrType_Battle_Enum, add: number = 0, mul: number = 0){
		this.attr[type].add(add, mul);
	}
	
	public get isDead(): boolean{
		return this.getAttr(EAttrType_Battle_Enum.Life) <= 0;
	}
	
	//----------------常用属性获取--------------
	public get life(): number{
		return this.getAttr(EAttrType_Battle_Enum.Life);
	}

	public get anger(): number{
		return this.getAttr(EAttrType_Battle_Enum.Anger);
	}
}