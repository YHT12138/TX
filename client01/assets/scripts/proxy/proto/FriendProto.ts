// 此代码自动生成,不要手动修改.
import { IS2C } from "../../extension/proxys/protocol/IS2C";
import { BaseInfo_GameDef_S2C, SClientReward_GameDef_S2C, SClientCost_GameDef_S2C, SReward_GameDef_S2C, SimpleTeamInfo_GameDef_S2C } from "./GameDefProto";
import { IC2S } from "../../extension/proxys/protocol/IC2S";
import { List } from "../../extension/basecore/List";
import { Dictionary } from "../../extension/basecore/Dictionary";


export enum EFriendType_Friend_Enum 
{
	EFriendTypeStranger = 0,		//陌生人
	EFriendTypeApply = 1,		//在申请列表
	EFriendTypeNormal = 2,		//好友
	EFriendTypeRelieve = 3,		//前好友
	EFriendTypeBlack = 4,		//拉黑
}



export enum FriendGoodsType_Friend_Enum 
{
	Zero = 0,
	FriendPokeBall = 1,		//好友亲密币(名称未更改)
}



export enum FriendGoodsOperationType_Friend_Enum 
{
	Zero = 0,
	GetOperation = 1,		//领取物品
	GiveOperation = 2,		//赠送物品
	GetAndGiveOperation = 3,		//领取并赠送物品
	QuickGetAndGiveOperation = 4,		//一键领取并赠送
}



export enum FriendRewardGiveType_Friend_Enum 
{
	Heart = 0,		//默认的送心
	PetGrain = 1,		//宠物口粮
}



export enum FriendPetRecordType_Friend_Enum 
{
	Interact = 1,		//互动信息
	CatchPet1 = 2,		//仆从抢夺
	CatchPet2 = 3,		//强夺仆从
	CatchPet3 = 4,		//抓捕仆从
	AskHelp = 5,		//求救
	Rebel = 6,		//仆从反叛
	Release = 7,		//释放仆从
}



export enum FriendPetIdentity_Friend_Enum 
{
	Tourist = 0,		//游客
	Master = 1,		//主人
	Pet = 2,		//仆从
}



export enum FriendPetWorkEndReason_Friend_Enum 
{
	WorkEnd = 0,		//工作时间结束
	Rob = 1,		//强夺仆从
	Rebal = 2,		//反叛
	AskHelp = 3,		//求救
	Release = 4,		//释放仆从
}



export enum FriendPetMailType_Friend_Enum 
{
	CatchPet1 = 1,		//征服仆从
	CatchPet2 = 2,		//被抢夺仆从
	Rebel = 3,		//仆从反叛
	Release = 4,		//释放仆从
}



export enum FriendPetMailStatus_Friend_Enum 
{
	Unread = 1,
	Read = 2,
}



export class FriendInfo_Friend_S2C implements IS2C {
	//optional gameDef.BaseInfo baseInfo = 1;
	baseInfo?:BaseInfo_GameDef_S2C;

	//optional uint32 relation = 2;
	relation?:number;
}

export class GetFriendList_Friend_C2S implements IC2S {
}

export class GetFriendListR_Friend_S2C implements IS2C {
	//错误码
	err?:number;

	//  1 : *FriendInfo   // 好友列表
	friendList:List<FriendInfo_Friend_S2C>;
}

export class SelectFriend_Friend_C2S implements IC2S {
	//   0 : string        // 查询条件(可为空，空则根据规则随机筛选)
	condition?:string;
}

export class SelectFriendR_Friend_S2C implements IS2C {
	//错误码
	err?:number;

	//  1 : string        // 查询条件
	condition?:string;

	//  2 : *FriendInfo   // 好友列表
	friendList:List<FriendInfo_Friend_S2C>;
}

export class AddFriend_Friend_C2S implements IC2S {
	//   0 : integer       // 好友ID
	friendId?:number;
}

export class AddFriendR_Friend_S2C implements IS2C {
	//错误码
	err?:number;

	//optional FriendInfo friend = 2;
	friend?:FriendInfo_Friend_S2C;
}

export class GetRequestList_Friend_C2S implements IC2S {
}

export class GetRequestListR_Friend_S2C implements IS2C {
	//optional int64 err = 1;
	err?:number;

	//  0 : *FriendInfo  // 请求玩家列表
	requestList:List<FriendInfo_Friend_S2C>;
}

export class AgreeRequest_Friend_C2S implements IC2S {
	//    0 : integer       // 好友ID
	friendId?:number;
}

export class AgreeRequestR_Friend_S2C implements IS2C {
	//错误码
	err?:number;

	//optional FriendInfo friend = 2;
	friend?:FriendInfo_Friend_S2C;

	// 物资信息
	petCanInfo?:PetCanInfo_Friend_S2C;
}

export class RejectRequest_Friend_C2S implements IC2S {
	//    0 : integer       // 拒绝好友ID
	friendId?:number;
}

export class RejectRequestR_Friend_S2C implements IS2C {
	//错误码
	err?:number;

	//optional int64 friendId = 2;
	friendId?:number;
}

export class DelFriend_Friend_C2S implements IC2S {
	//    0 : integer       // 好友ID
	friendId?:number;
}

export class DelFriendR_Friend_S2C implements IS2C {
	//错误码
	err?:number;

	//    1 : integer       // 好友ID
	friendId?:number;
}

export class NewRequestP_Friend_S2C implements IS2C {
	// 0 : FriendInfo    // 请求玩家
	requestInfo?:FriendInfo_Friend_S2C;
}

export class AgreeRequestP_Friend_S2C implements IS2C {
	//  0 : FriendInfo    // 好友信息
	friendInfo?:FriendInfo_Friend_S2C;

	// 物资信息
	petCanInfo?:PetCanInfo_Friend_S2C;
}

export class DelFriendP_Friend_S2C implements IS2C {
	//    0 : integer       // 好友ID
	friendId?:number;
}

export class FriendRequestC_Friend_S2C implements IS2C {
}

export class AgreeRequestC_Friend_S2C implements IS2C {
}

export class DelFriendC_Friend_S2C implements IS2C {
}

export class GetFriendGoodsInfo_Friend_C2S implements IC2S {
}

export class GetFriendGoodsInfoR_Friend_S2C implements IS2C {
	//optional int64 err                 = 1;
	err?:number;

	//repeated FriendGoodsInfo goodsList = 2;
	goodsList:List<FriendGoodsInfo_Friend_S2C>;
}

export class FriendGoodsDetailInfo_Friend_S2C implements IS2C {
	// 赠送奖励类型:enum.FriendRewardGiveType
	rewardType?:number;

	// 是否已经赠送
	hasToken?:boolean;

	// 是否已经领取
	hasReceived?:boolean;

	// 是否已经被赠送
	hasBeenToken?:boolean;
}

export class FriendGoodsInfo_Friend_S2C implements IS2C {
	//optional uint64 playerId                  = 1;
	playerId?:number;

	//repeated FriendGoodsDetailInfo detailList = 2;
	detailList:List<FriendGoodsDetailInfo_Friend_S2C>;
}

export class OperateFriendGoods_Friend_C2S implements IC2S {
	// 好友id
	friendId?:number;

	// 操作类型:enum.FriendGoodsOperationType
	operationType?:number;

	// 赠送奖励类型:enum.FriendRewardGiveType
	rewardType?:number;
}

export class OperateFriendGoodsR_Friend_S2C implements IS2C {
	//optional int64 err                          = 1;
	err?:number;

	//optional gameDef.SClientReward clientReward = 2;
	clientReward?:SClientReward_GameDef_S2C;

	//optional gameDef.SClientCost clientCost     = 3;
	clientCost?:SClientCost_GameDef_S2C;

	// 增量更新
	goodsList:List<FriendGoodsInfo_Friend_S2C>;
}

export class OperateFriendGoodP_Friend_S2C implements IS2C {
	//optional FriendGoodsInfo goodsInfo = 1;
	goodsInfo?:FriendGoodsInfo_Friend_S2C;
}

export class FriendInfoP_Friend_S2C implements IS2C {
	//repeated FriendInfo friendList = 1;
	friendList:List<FriendInfo_Friend_S2C>;

	//repeated FriendInfo requestList = 2;
	requestList:List<FriendInfo_Friend_S2C>;

	// 好友物资信息(自己也在里面)
	petCanInfos:List<PetCanInfo_Friend_S2C>;
}

export class GetBlackList_Friend_C2S implements IC2S {
}

export class GetBlackListR_Friend_S2C implements IS2C {
	//optional int64 err = 1;
	err?:number;

	//repeated FriendInfo blackList = 2;
	blackList:List<FriendInfo_Friend_S2C>;
}

export class JoinBlackList_Friend_C2S implements IC2S {
	//optional int64 playerId = 1;
	playerId?:number;
}

export class JoinBlackListR_Friend_S2C implements IS2C {
	//optional int64 err = 1;
	err?:number;

	//optional FriendInfo friend = 2;
	friend?:FriendInfo_Friend_S2C;
}

export class TickOutBlackList_Friend_C2S implements IC2S {
	//optional int64 playerId = 1;
	playerId?:number;
}

export class TickOutBlackListR_Friend_S2C implements IS2C {
	//optional int64 err = 1;
	err?:number;

	//optional int64 playerId = 2;
	playerId?:number;
}

export class RejectFriendP_Friend_S2C implements IS2C {
	// 被拒绝的玩家id
	playerId?:number;
}

export class CanInfo_Friend_S2C implements IS2C {
	// 等级 (refreshDt>=now 时是下个物资等级预告) (未解锁时 level==0 && refreshDt<now)
	level?:number;

	// 占领者id
	playerId?:number;

	// 开启时间
	openDt?:number;

	// 刷新时间
	refreshDt?:number;

	// 开启总时长
	totalDt?:number;
}

export class PowerInfo_Friend_S2C implements IS2C {
	// 剩余体力
	power?:number;

	// 上次恢复时间
	recoverDt?:number;

	// 剩余开启物资次数
	openTimes?:number;

	// 已购买体力次数
	buyPowerTimes?:number;

	// 已占领次数
	capCount?:number;
}

export class PetCanInfo_Friend_S2C implements IS2C {
	//optional uint32 playerId = 1;
	playerId?:number;

	// 物资信息
	canInfo?:CanInfo_Friend_S2C;

	// 主人id
	masterId?:number;
}

export class PetPlayerInfo_Friend_S2C implements IS2C {
	//optional gameDef.BaseInfo baseInfo = 1;
	baseInfo?:BaseInfo_GameDef_S2C;

	// 已上交资源
	gives:List<SReward_GameDef_S2C>;
}

export class GetFriendPetCanInfo_Friend_C2S implements IC2S {
}

export class GetFriendPetCanInfoR_Friend_S2C implements IS2C {
	//optional uint32 err = 1;
	err?:number;

	// 好友物资信息(自己也在里面)
	friendInfos:List<PetCanInfo_Friend_S2C>;

	// 自身已占领
	capCans:List<CanInfo_Friend_S2C>;

	// 体力
	powerInfo?:PowerInfo_Friend_S2C;

	// 主人信息
	master?:PetPlayerInfo_Friend_S2C;

	// 仆从列表
	petPlayers:List<PetPlayerInfo_Friend_S2C>;
}

export class ChalPetPlayer_Friend_C2S implements IC2S {
	//optional uint32 playerId = 1;
	playerId?:number;
}

export class ChalPetPlayerR_Friend_S2C implements IS2C {
	//optional uint32 err = 1;
	err?:number;

	// 仆从列表
	petPlayers:List<PetPlayerInfo_Friend_S2C>;

	//optional PowerInfo powerInfo = 3;
	powerInfo?:PowerInfo_Friend_S2C;
}

export class ChalMaster_Friend_C2S implements IC2S {
}

export class ChalMasterR_Friend_S2C implements IS2C {
	//@receiveErr = True

	//optional uint32 err = 1;
	err?:number;

	// 主人信息
	master?:PetPlayerInfo_Friend_S2C;
}

export class FreePetPlayer_Friend_C2S implements IC2S {
	//optional uint32 playerId = 1;
	playerId?:number;
}

export class FreePetPlayerR_Friend_S2C implements IS2C {
	//optional uint32 err = 1;
	err?:number;

	// 仆从列表
	petPlayers:List<PetPlayerInfo_Friend_S2C>;
}

export class CaptureCan_Friend_C2S implements IC2S {
	//optional uint32 playerId = 1;
	playerId?:number;
}

export class CaptureCanR_Friend_S2C implements IS2C {
	//optional uint32 err = 1;
	err?:number;

	//optional PowerInfo powerInfo = 2;
	powerInfo?:PowerInfo_Friend_S2C;

	//repeated CanInfo capCans = 3;
	capCans:List<CanInfo_Friend_S2C>;
}

export class OpenCan_Friend_C2S implements IC2S {
	//optional uint32 level = 1;
	level?:number;
}

export class OpenCanR_Friend_S2C implements IS2C {
	//optional uint32 err = 1;
	err?:number;

	//repeated CanInfo capCans = 2;
	capCans:List<CanInfo_Friend_S2C>;

	//optional PowerInfo powerInfo = 3;
	powerInfo?:PowerInfo_Friend_S2C;

	//optional gameDef.SClientReward clientReward = 4;
	clientReward?:SClientReward_GameDef_S2C;

	// 快速开启消耗
	clientCost?:SClientCost_GameDef_S2C;
}

export class PetCanInfoP_Friend_S2C implements IS2C {
	// 好友物资信息
	friendInfos:List<PetCanInfo_Friend_S2C>;
}

export class GetRecommendList_Friend_C2S implements IC2S {
}

export class GetRecommendListR_Friend_S2C implements IS2C {
	//optional uint32 err = 1;
	err?:number;

	// 好友列表
	recommendList:List<FriendInfo_Friend_S2C>;

	// 上一次免费刷新时间
	lFreeDt?:number;

	// 已刷新次数(不包括免费刷的)
	refreshTimes?:number;
}

export class RefreshRecommendList_Friend_C2S implements IC2S {
}

export class RefreshRecommendListR_Friend_S2C implements IS2C {
	//optional uint32 err = 1;
	err?:number;

	// 好友列表
	recommendList:List<FriendInfo_Friend_S2C>;

	// 上一次免费刷新时间
	lFreeDt?:number;

	// 已刷新次数(不包括免费刷的)
	refreshTimes?:number;

	//optional gameDef.SClientCost clientCost = 5;
	clientCost?:SClientCost_GameDef_S2C;
}

export class GiveUpCan_Friend_C2S implements IC2S {
	//optional uint32 level = 1;
	level?:number;
}

export class GiveUpCanR_Friend_S2C implements IS2C {
	//optional uint32 err = 1;
	err?:number;

	//repeated CanInfo capCans = 2;
	capCans:List<CanInfo_Friend_S2C>;
}

export class BuyPower_Friend_C2S implements IC2S {
	//optional uint32 num = 1;
	num?:number;
}

export class BuyPowerR_Friend_S2C implements IS2C {
	//optional uint32 err = 1;
	err?:number;

	//optional PowerInfo powerInfo = 2;
	powerInfo?:PowerInfo_Friend_S2C;

	//optional gameDef.SClientCost clientCost = 3;
	clientCost?:SClientCost_GameDef_S2C;
}

export class FakeFriendShare_Friend_C2S implements IC2S {
}

export class FakeFriendShareR_Friend_S2C implements IS2C {
	//optional uint32 err = 1;
	err?:number;
}

export class PetMasterP_Friend_S2C implements IS2C {
	// 主人信息
	master?:PetPlayerInfo_Friend_S2C;

	// 仆从列表
	petPlayers:List<PetPlayerInfo_Friend_S2C>;
}

export class SelectPetInfo_Friend_S2C implements IS2C {
	//optional gameDef.BaseInfo baseInfo = 1;
	baseInfo?:BaseInfo_GameDef_S2C;

	//optional uint64 masterId = 2;
	masterId?:number;
}

export class RefreshPetList_Friend_C2S implements IC2S {
}

export class RefreshPetListR_Friend_S2C implements IS2C {
	//optional uint32 err = 1;
	err?:number;

	//repeated SelectPetInfo petInfos = 2;
	petInfos:List<SelectPetInfo_Friend_S2C>;

	// 最近一次刷新时间
	lRefreshDt?:number;
}

export class CanRecord_Friend_S2C implements IS2C {
	// 挑战者
	cBaseInfo?:BaseInfo_GameDef_S2C;

	// 物资所属playerId
	tPlayerId?:number;

	//optional uint32 level = 3;
	level?:number;

	// 胜负
	result?:number;

	//optional string battleUuid = 5;
	battleUuid?:string;

	//optional uint64 dt = 6;
	dt?:number;

	// 右边阵容
	lTeam?:SimpleTeamInfo_GameDef_S2C;

	// 右边阵容
	rTeam?:SimpleTeamInfo_GameDef_S2C;

	// 被挑战者
	bBaseInfo?:BaseInfo_GameDef_S2C;
}

export class GetCanRecords_Friend_C2S implements IC2S {
}

export class GetCanRecordsR_Friend_S2C implements IS2C {
	//optional uint32 err = 1;
	err?:number;

	//repeated CanRecord records = 2;
	records:List<CanRecord_Friend_S2C>;
}

export class NewCanRecordP_Friend_S2C implements IS2C {
	//repeated CanRecord records = 1;
	records:List<CanRecord_Friend_S2C>;
}

export class PowerInfoP_Friend_S2C implements IS2C {
	//optional PowerInfo powerInfo = 1;
	powerInfo?:PowerInfo_Friend_S2C;
}