// 此代码自动生成,不要手动修改.
import { List } from "../../extension/basecore/List";
import { Dictionary } from "../../extension/basecore/Dictionary";


export enum VestageEventT_Vestage_Enum 
{
	SelectHero = 1,		//英雄挑选
	Creep = 2,		//怪物
	Shop = 3,		//商店
	Box = 4,		//宝箱
	UpHeroLevel = 5,		//英雄升级
	CureLife = 6,		//休息
	UpHeroStar = 7,		//英雄升星
	UpEquipColor = 8,		//装备升品
	UpEquipLevel = 9,		//装备升级
	Resuscitate = 10,		//复活
	UpRandomHeroStar = 11,		//随机英雄升星
	Random = 12,		//随机事件
}



export enum VestageCreepType_Vestage_Enum 
{
	Normal = 2001,		//普通怪物
	Elite = 2002,		//精英怪物
	Boss = 2003,		//boss
}



export enum VestageSelectBoxType_Vestage_Enum 
{
	Normal = 9001,		//普通选择宝箱
	Abandon = 9002,		//可放弃选择宝箱
}



export enum VestagePropType_Vestage_Enum 
{
	Gold = 1,		//金币
	Buff = 2,		//Buff
	GoldBuff = 7,		//金币 buff
	StoreBuff = 8,		//商店 buff
	RestCureLife = 13,		//休息恢复血量buff
	BattleWin = 15,		//战斗胜利buff
	Event = 16,		//事件道具, effect里配置t_vesatge_event对应的eventCode
}



export enum VestageItemUseType_Vestage_Enum 
{
	None = 1,		//不可使用
	Direct = 2,		//直接使用
	Prompt = 3,		//立即使用
}



export enum VestageProcessT_Vestage_Enum 
{
	Quit = 1,		//未进入玩法
	Enter = 2,		//进入玩法
	Stage = 3,		//开始关卡
}

