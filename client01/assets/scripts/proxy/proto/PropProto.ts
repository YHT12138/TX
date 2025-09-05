// 此代码自动生成,不要手动修改.
import { List } from "../../extension/basecore/List";
import { Dictionary } from "../../extension/basecore/Dictionary";


export enum EPropType_Prop_Enum 
{
	EPropTypeGemeral = 0,		//普通道具，只能被消耗
	EPropTypePokemonExp = 1,		//精灵升级道具
	EPropTypePokemonFoster = 2,		//精灵培养道具
	EPropTypePokemonBall = 3,		//精灵球
	EPropTypeGem = 4,		//宝石
	EPropTypeVictory = 5,		//冠军之路道具
	EPropTypeSkillBook = 6,		//技能书
	EPropTypeFashion = 7,		//时装激活道具
	EPropTypeRandomBox = 8,		//随机宝箱
	EPropTypeSelectBox = 9,		//选择宝箱
	EPropTypeEdenTimes = 10,		//// 增加沙狐次数
	EPropTypeFixedBox = 11,		//固定宝箱
	EPropTypeChip = 12,		//碎片
	EPropTypeRecharge = 14,		//充值卡
	EPropTypeWorldBoss = 15,		//世界boss挑战次数
	EPropTypeRedPacket = 16,		//红包
	EPropTypeMap = 17,		//藏宝图
	EPropTypeAvatar = 18,		//头像
	EPropTypeStormWarScore = 22,		//风暴战场积分道具
	EPropTypeHeroSpirit = 23,		//英雄往事
	EPropTypeManorScore = 24,		//矿战积分
	EPropTypePeakWarScore = 25,		//巅峰战场积分
	EPropTypePetUpGrade = 26,		//宠物升级消耗
	EPropTypeHorseUpGrade = 27,		//坐骑升级消耗
	EPropTypeItemBox = 28,		//道具箱
	EPropTypeQuickOutPut = 30,		//快速开采道具
	EPropTypeRechargeBox = 31,		//充值宝箱
	EPropTypeChatting = 32,		//聊天框
	EPropTypePetRunestoneRandomBox = 33,		//宠物符石随机宝箱
	EPropTypeMookCakeItem = 34,		//月饼材料
	EPropTypeExclusiveItem = 35,		//专属装备道具
	EPropTypeExchangeActivityItem = 36,		//兑换活动道具
	EPropTypeTimeLimit = 37,		//限时道具(称号激活道具等等enum.TimeLimitPropType)
	EPropTypeSecondChip = 38,		//第二种碎片（支持开服天数不同从不同奖池抽取奖励）
	EPropTypeSafeRandomBox = 39,		//保底随机宝箱
	EPropTypeFashionGift = 41,		//时装送礼道具
	EPropTypeCrystalTowerBox = 42,		//魂塔宝箱
	EPropTypeHangUpSystemTurret = 43,		//挂机系统炮台
	EPropTypeChampionBattleTimes = 44,		//爬塔次数道具
	EPropTypeRandomByHangUpSystem = 45,		//随机宝箱（绑定挂机系统产出）
	EPropTypeRechargeGold = 46,		//充值币
	EPropTypeMagicalEngrave = 47,		//武器刻印
	EPropTypeFishBait = 48,		//钓鱼专用鱼饵，只能被服务器消耗
	EPropTypeGuildTranscriptTimes = 49,		//公会副本挑战次数
	EPropTypeFishPower = 50,		//钓鱼道具体力增加
	EPropTypeChip2 = 51,		//逻辑等于 EPropTypeChip=12，客户端区分用
	EPropTypeReduceTransformTime = 52,		//减少神宠改造时间道具
	EPropTypeRedWrap = 53,		//红包
	EPropTypeMergeServerJar = 54,		//合服罐子
	EPropTypeMagicalExchange = 55,		//武器转换器
	EPropTypeRuneExchange = 56,		//护身符转换器
	EPropTypeProfBossScore = 57,		//职业boss积分
	EPropTypeSummonerTitle = 58,		//称号
	EPropTypeFrame = 59,		//头像框
	EPropTypeEliminationChip = 60,		//武神筹码
	EPropTypeDrawing = 61,		//护身符合成图纸
	EPropTypeVehicleChip = 62,		//宠物碎片
	EPropTypeMagicalExtreme = 63,		//武器突破至臻
}



export enum TimeLimitPropType_Prop_Enum 
{
	Zero = 0,		//填充0
	Title = 1,		//称号
}



export enum EItemUseType_Prop_Enum 
{
	None = 0,		//不可使用
	Direct = 1,		//直接使用
	Compound = 2,		//合成
	Prompt = 3,		//立即使用
	Jump = 4,		//跳转
}



export enum ItemBoxPoolType_Prop_Enum 
{
	RoleEquip = 1,		//主角装备
}



export enum ItemBoxPoolSubType_Prop_Enum 
{
	Common = 0,		//通用规则，等级按照effect来[type,subType,level]
	Total = 1,		//全部装备
	Green = 2,		//绿色
	Blue = 3,		//蓝色
	Purple = 4,		//紫色
	Orange = 5,		//橙色
	Red = 6,		//红色
}

