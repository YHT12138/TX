// 此代码自动生成,不要手动修改.
import { IS2C } from "../../extension/proxys/protocol/IS2C";
import { SReward_GameDef_S2C, SClientCost_GameDef_S2C, SClientReward_GameDef_S2C, RiskMap_GameDef_S2C } from "./GameDefProto";
import { IC2S } from "../../extension/proxys/protocol/IC2S";
import { List } from "../../extension/basecore/List";
import { Dictionary } from "../../extension/basecore/Dictionary";


export enum RiskDifficultyType_Risk_Enum 
{
	Normal = 0,		//普通
	Difficulty = 1,		//困难
}



export enum RiskEventType_Risk_Enum 
{
	None = 0,		//空
	Creep = 1,		//怪物
	Maze = 3,		//迷宫
	Shop = 5,		//商店
	Box = 6,		//宝箱
	Quora = 7,		//答题npc
	Gate = 10,		//传送门
	Start = 11,		//起点
	Collect = 14,		//收集
	FingerGame = 15,		//猜拳
	GuessSize = 16,		//猜大小
	Trigger = 17,		//机关
	Recharge = 18,		//充值
	StoryCreep = 19,		//剧情怪物
	BoxCreep = 20,		//宝箱怪物
	Trigger2 = 21,		//机关2
	MysticalShop = 22,		//神秘商店(复制类型五)
	ChatNpc = 23,		//对话NPC, 给奖励
	Recruit = 29,		//招募
	FixPicture = 30,		//修图
	ClientStart = 31,		//动画起点
	GuideNpc = 32,		//带路npc
	Item = 33,		//获取培养材料的事件
}



export enum RiskTrigger2Type_Risk_Enum 
{
	FlipCard = 1,		//翻相同牌
	Unicursal = 2,		//一笔画
	Puzzle = 3,		//拼图
	Sieve = 4,		//筛盅
}



export enum FingerGameType_Risk_Enum 
{
	Rock = 1,		//石头
	Scissors = 2,		//剪刀
	Paper = 3,		//布
}



export enum GuessSizeType_Risk_Enum 
{
	Big = 1,		//大
	Small = 2,		//小
}



export enum RiskShopType_Risk_Enum 
{
	Normal = 1,		//普通
	Refresh = 2,		//刷新
}



export enum GateType_Risk_Enum 
{
	Any = 1,		//任意门
	UpOne = 2,		//往上一层
	UpTwo = 3,		//往上两层
	DownOne = 4,		//往下一层
	DownTwo = 5,		//往下两层
	Quit = 6,		//离开
	start = 7,		//起点
}



export enum RiskDataType_Risk_Enum 
{
	Creep = 1,		//怪物
	Fortress = 2,		//副本
	Maze = 3,		//迷宫
	Box = 6,		//宝箱
	Npc = 7,		//答题npc
	Mine = 8,		//矿产
	Main = 13,		//主线
}



export enum RiskNodeType_Risk_Enum 
{
	Risk = 1,		//冒险
	Fortress = 2,		//副本
	Maze = 3,		//迷宫
}



export enum RiskTaskStatus_Risk_Enum 
{
	UnGot = 0,		//未领取任务
	Got = 1,		//领取任务
	Finish = 2,		//已领取奖励
}



export enum RiskMineType_Risk_Enum 
{
	PlayerExp = 1,		//人物经验
	HeroExp = 2,		//英雄经验
	Gold = 3,		//金币矿
	Diamond = 4,		//钻石
	Artifact = 5,		//圣物
	Equip = 6,		//装备
}



export class SPosition_Risk_S2C implements IS2C {
	// 横轴坐标
	x?:number;

	// 纵轴坐标
	y?:number;

	// 所在层id
	layerId?:number;

	id?:number;

	// 嵌套位置(所在位置是迷宫或者副本)
	position?:SPosition_Risk_S2C;

	// RiskNodeType
	type?:number;

	// 层数
	num?:number;
}

export class Grid_Risk_S2C implements IS2C {
	//optional uint32 x = 1;
	x?:number;

	//optional uint32 y = 2;
	y?:number;

	// x轴长
	long?:number;

	// y轴长
	wide?:number;
}

export class SMine_Risk_S2C implements IS2C {
	// 矿id
	id?:number;

	// 是否已占领
	captured?:boolean;

	// 已累计奖励
	rewards:List<SReward_GameDef_S2C>;

	// 上次结算奖励时间
	lastGiveDt?:number;

	// 矿uuid
	uuid?:string;
}

export class SShopItem_Risk_S2C implements IS2C {
	//商品id
	id?:number;

	//已购买次数
	num?:number;

	//格子id
	grid?:number;
}

export class SShopInfo_Risk_S2C implements IS2C {
	// RiskShopType 普通/刷新
	type?:number;

	// 购买记录 + 商品信息
	items:List<SShopItem_Risk_S2C>;

	// 上次刷新时间
	lastUpdateDt?:number;

	// 刷新间隔
	interval?:number;
}

export class SRewardInfo_Risk_S2C implements IS2C {
	// 对应的奖励
	rewards:List<SReward_GameDef_S2C>;

	// 是否已领取
	got?:boolean;
}

export class MazeInfo_Risk_S2C implements IS2C {
	// 迷宫id (配置中的唯一id)
	id?:number;

	// 是否已通关
	clear?:boolean;

	// 是否已进入
	hasEnter?:boolean;
}

export class FortressInfo_Risk_S2C implements IS2C {
	// 副本id (配置中的唯一id)
	id?:number;

	// 是否已通关
	clear?:boolean;

	// 是否已进入
	hasEnter?:boolean;
}

export class CreepInfo_Risk_S2C implements IS2C {
	// 怪物组信息
	id?:number;
}

export class QuoraInfo_Risk_S2C implements IS2C {
	// 答卷id (配置中的唯一id)
	id?:number;

	// 已回答题目数量
	count?:number;
}

export class GateInfo_Risk_S2C implements IS2C {
	// 传送门类型 GateType
	type?:number;
}

export class NpcInfo_Risk_S2C implements IS2C {
	// 会话id
	storyId?:number;

	// 点击次数
	count?:number;
}

export class Event_Risk_S2C implements IS2C {
	// 冒险事件类型 RiskEventType
	type?:number;

	// 坐标
	position?:SPosition_Risk_S2C;

	// 事件过期时间
	dt?:number;

	// 事件 eventId
	eventId?:number;

	// 事件详情 json 格式
	info?:string;
}

export class Layer_Risk_S2C implements IS2C {
	// 所在层数
	num?:number;

	// 层id (配置中的唯一id)
	layerId?:number;

	// 层的唯一id (用来判断是否已经进入新的层)
	uuid?:string;

	// 层中的所有特殊事件点信息
	events:List<Event_Risk_S2C>;

	// 改层是否已通关
	clear?:boolean;

	// 已经走过的格子
	grids:List<Grid_Risk_S2C>;

	// 所在位置
	position?:SPosition_Risk_S2C;

	// 当前进度
	progress?:number;

	// 通关进度奖励是否已领取
	isGot?:boolean;
}

export class GetLayerInfo_Risk_C2S implements IC2S {
	// enum.RiskDifficultyType.Normal, 难度
	type?:number;
}

export class GetLayerInfoR_Risk_S2C implements IS2C {
	//optional int64 err = 1;
	err?:number;

	// 所在层详细信息
	info?:Layer_Risk_S2C;
}

export class GetMineInfo_Risk_C2S implements IC2S {
	// 指定位置的情况下，只拿单个矿点信息
	position?:SPosition_Risk_S2C;

	// enum.RiskDifficultyType.Normal, 难度
	type?:number;
}

export class GetMineInfoR_Risk_S2C implements IS2C {
	//optional int64 err = 1;
	err?:number;

	// 矿产信息
	infos:List<SMine_Risk_S2C>;
}

export class Walk_Risk_C2S implements IC2S {
	// 行走过的点
	positions:List<SPosition_Risk_S2C>;

	// enum.RiskDifficultyType.Normal, 难度
	type?:number;
}

export class WalkR_Risk_S2C implements IS2C {
	// 报错需要退回上一格子
	err?:number;
}

export class ShopBuy_Risk_C2S implements IC2S {
	// 格子
	grid?:number;

	// 购买数量
	num?:number;

	// 事件所在坐标
	position?:SPosition_Risk_S2C;

	// enum.RiskDifficultyType.Normal, 难度
	type?:number;
}

export class ShopBuyR_Risk_S2C implements IS2C {
	//optional int64 err = 1;
	err?:number;

	//optional gameDef.SClientCost clientCost = 3;
	clientCost?:SClientCost_GameDef_S2C;

	//optional gameDef.SClientReward clientReward = 4;
	clientReward?:SClientReward_GameDef_S2C;
}

export class Answer_Risk_C2S implements IC2S {
	// 答案顺序
	order?:number;

	// 事件所在坐标
	position?:SPosition_Risk_S2C;

	// enum.RiskDifficultyType.Normal, 难度
	type?:number;
}

export class AnswerR_Risk_S2C implements IS2C {
	//optional int64 err = 1;
	err?:number;

	//optional gameDef.SClientCost clientCost = 2;
	clientCost?:SClientCost_GameDef_S2C;

	//optional gameDef.SClientReward clientReward = 3;
	clientReward?:SClientReward_GameDef_S2C;

	// 答题信息
	quoraInfo?:QuoraInfo_Risk_S2C;
}

export class GetRiskLayers_Risk_C2S implements IC2S {
	// enum.RiskDifficultyType.Normal, 难度
	type?:number;
}

export class GetRiskLayersR_Risk_S2C implements IS2C {
	//optional int64 err = 1;
	err?:number;

	// 冒险所有层的简要信息
	list:List<Layer_Risk_S2C>;
}

export class GetMineRewards_Risk_C2S implements IC2S {
}

export class GetMineRewardsR_Risk_S2C implements IS2C {
	//optional int64 err = 1;
	err?:number;

	// 矿产信息
	infos:List<SMine_Risk_S2C>;

	//optional gameDef.SClientReward clientReward = 3;
	clientReward?:SClientReward_GameDef_S2C;
}

export class LayerInfoP_Risk_S2C implements IS2C {
	// 所在层详细信息
	info?:Layer_Risk_S2C;
}

export class EventInfoP_Risk_S2C implements IS2C {
	// 层的唯一id, 避免更新错层上的事件
	uuid?:string;

	// 层中的特殊事件点信息
	event?:Event_Risk_S2C;
}

export class TriggerEvent_Risk_C2S implements IC2S {
	// 行走过的点
	position?:SPosition_Risk_S2C;

	// 节点附带信息, 任意门选择进入某一层等
	key?:string;

	// enum.RiskDifficultyType.Normal, 难度
	type?:number;
}

export class TriggerEventR_Risk_S2C implements IS2C {
	//@receiveErr = True

	//optional int64 err = 1;
	err?:number;

	// 金宝箱节点需要消耗
	clientCost?:SClientCost_GameDef_S2C;

	// 开箱子或者藏宝图
	clientReward?:SClientReward_GameDef_S2C;

	// 冒险小游戏相关结果信息
	key?:string;
}

export class MineFullP_Risk_S2C implements IS2C {
}

export class SQuickBattle_Risk_S2C implements IS2C {
	// 剩余快速战斗次数
	count?:number;

	// 已购买次数
	buyCount?:number;

	// 今日已快速战斗次数
	hCount?:number;
}

export class GetQuickBattleInfo_Risk_C2S implements IC2S {
}

export class GetQuickBattleInfoR_Risk_S2C implements IS2C {
	//optional int64 err = 1;
	err?:number;

	// 快速战斗信息
	info?:SQuickBattle_Risk_S2C;
}

export class QuickBattle_Risk_C2S implements IC2S {
}

export class QuickBattleR_Risk_S2C implements IS2C {
	//optional int64 err = 1;
	err?:number;

	// 快速战斗信息
	info?:SQuickBattle_Risk_S2C;

	// 累计收益
	clientReward?:SClientReward_GameDef_S2C;
}

export class BuyQuickBattleTimes_Risk_C2S implements IC2S {
	// 要购买次数
	num?:number;
}

export class BuyQuickBattleTimesR_Risk_S2C implements IS2C {
	//optional int64 err = 1;
	err?:number;

	// 快速战斗信息
	info?:SQuickBattle_Risk_S2C;

	// 购买实际消耗
	clientCost?:SClientCost_GameDef_S2C;
}

export class SRiskData_Risk_S2C implements IS2C {
	// 冒险统计类型 RiskDataType
	type?:number;

	// 对应类型总的事件数量
	total?:number;

	// 已完成数量
	progress?:number;
}

export class SRiskProgress_Risk_S2C implements IS2C {
	// 通关进度奖励是否已领取
	isGot?:boolean;

	// 事件统计数据
	datas:List<SRiskData_Risk_S2C>;

	// 层的唯一id
	uuid?:string;
}

export class GetLayerProgress_Risk_C2S implements IC2S {
	// 层的唯一id (用来判断是否已经进入新的层), 不传默认领当前层
	uuid?:string;

	// enum.RiskDifficultyType.Normal, 难度
	type?:number;
}

export class GetLayerProgressR_Risk_S2C implements IS2C {
	//optional int64 err = 1;
	err?:number;

	// 冒险进度
	riskProgress?:SRiskProgress_Risk_S2C;
}

export class GetProgressReward_Risk_C2S implements IC2S {
	// 层的唯一id
	uuid?:string;

	// enum.RiskDifficultyType.Normal, 难度
	type?:number;
}

export class GetProgressRewardR_Risk_S2C implements IS2C {
	//optional int64 err = 1;
	err?:number;

	// 冒险进度
	riskProgress?:SRiskProgress_Risk_S2C;

	// 累计收益
	clientReward?:SClientReward_GameDef_S2C;
}

export class LayerProgressP_Risk_S2C implements IS2C {
	// 冒险进度
	riskProgress?:SRiskProgress_Risk_S2C;
}

export class Quit_Risk_C2S implements IC2S {
	// enum.RiskDifficultyType.Normal, 难度
	type?:number;
}

export class QuitR_Risk_S2C implements IS2C {
	//optional int64 err = 1;
	err?:number;
}

export class SwitchRisk_Risk_C2S implements IC2S {
	// 层数
	num?:number;

	// enum.RiskDifficultyType.Normal, 难度
	type?:number;
}

export class SwitchRiskR_Risk_S2C implements IS2C {
	//optional int64 err = 1;
	err?:number;
}

export class GetRiskMapInfo_Risk_C2S implements IC2S {
}

export class GetRiskMapInfoR_Risk_S2C implements IS2C {
	//optional int32 err = 1;
	err?:number;

	// 藏宝图列表
	mapList:List<RiskMap_GameDef_S2C>;
}

export class OpenRiskMap_Risk_C2S implements IC2S {
	// 藏宝图uuid
	uuid?:string;
}

export class OpenRiskMapR_Risk_S2C implements IS2C {
	//optional int32 err = 1;
	err?:number;

	// 消耗
	clientCost?:SClientCost_GameDef_S2C;

	//optional gameDef.SClientReward clientReward = 3;
	clientReward?:SClientReward_GameDef_S2C;

	// 奖励code
	rewardCode?:number;
}

export class QuickBattleInfoP_Risk_S2C implements IS2C {
	// 快速战斗信息
	info?:SQuickBattle_Risk_S2C;
}

export class MineRewardP_Risk_S2C implements IS2C {
	// 每个矿某一时刻新获取的奖励
	mines:List<SMine_Risk_S2C>;
}

export class GetHangUpInfo_Risk_C2S implements IC2S {
}

export class GetHangUpInfoR_Risk_S2C implements IS2C {
	//optional int32 err = 1;
	err?:number;

	// 已累计奖励
	hangUpRewards:List<SReward_GameDef_S2C>;

	// 最近一次领取挂机收益时间
	hangUpLGDt?:number;

	// 快速战斗信息
	info?:SQuickBattle_Risk_S2C;
}

export class GetHangUpRewards_Risk_C2S implements IC2S {
}

export class GetHangUpRewardsR_Risk_S2C implements IS2C {
	//optional int32 err = 1;
	err?:number;

	// 已累计奖励
	hangUpRewards:List<SReward_GameDef_S2C>;

	// 最近一次领取挂机收益时间
	hangUpLGDt?:number;

	//optional gameDef.SClientReward clientReward = 4;
	clientReward?:SClientReward_GameDef_S2C;
}

export class HangUpRewardP_Risk_S2C implements IS2C {
	// 已累计奖励
	hangUpRewards:List<SReward_GameDef_S2C>;
}