// 此代码自动生成,不要手动修改.
import { IC2S } from "../../extension/proxys/protocol/IC2S";
import { IS2C } from "../../extension/proxys/protocol/IS2C";
import { HeroArtifact_GameDef_S2C, SClientCost_GameDef_S2C, SClientReward_GameDef_S2C, SClientRewardPreview_GameDef_S2C, UuidCostInfo_GameDef_S2C } from "./GameDefProto";
import { List } from "../../extension/basecore/List";
import { Dictionary } from "../../extension/basecore/Dictionary";


export enum HeroArtifactUpStarCostType_HeroArtifact_Enum 
{
	Zero = 0,		//填充0
	Appoint = 1,		//指定消耗 [1, [[type, code, num]]]
	Condition = 2,		//条件消耗 [2, [品质, 星级, 数量]] 品质、星级、为0时表示该选项都可以
}



export enum HeroArtifactCostType_HeroArtifact_Enum 
{
	Zero = 0,		//填充0
	Appoint = 1,		//指定消耗 [1, type, code, num]
	Condition = 2,		//条件消耗 [2, 品质, 星级, 数量] 当品质、星级为0时表示都可以
}



export enum HeroArtifactType_HeroArtifact_Enum 
{
	Zero = 0,		//填充0
	Normal = 1,		//武器
	Exp = 2,		//强化经验武器
	AdvanceExp = 3,		//进阶经验武器
}



export enum HeroArtifactBaptizeAttrType_HeroArtifact_Enum 
{
	Zero = 0,		//填充0
	Fixed = 1,
	Percent = 2,
}



export class GetHeroArtifactInfo_HeroArtifact_C2S implements IC2S {
}

export class GetHeroArtifactInfoR_HeroArtifact_S2C implements IS2C {
	//optional int32 err = 1;
	err?:number;

	//repeated gameDef.HeroArtifact heroArtifactList = 2;
	heroArtifactList:List<HeroArtifact_GameDef_S2C>;

	//repeated ArtifactHistoryInfo historyList = 3;
	historyList:List<ArtifactHistoryInfo_HeroArtifact_S2C>;

	//optional HeroArtifactCommonInfo commonInfo = 4;
	commonInfo?:HeroArtifactCommonInfo_HeroArtifact_S2C;
}

export class HeroArtifactPutOn_HeroArtifact_C2S implements IC2S {
	// 武器uuid
	uuid?:string;

	// 英雄uuid
	heroUuid?:string;
}

export class HeroArtifactPutOnR_HeroArtifact_S2C implements IS2C {
	//optional int32 err = 1;
	err?:number;

	//repeated gameDef.HeroArtifact heroArtifactList = 2;
	heroArtifactList:List<HeroArtifact_GameDef_S2C>;

	//optional string uuid = 3;
	uuid?:string;
}

export class HeroArtifactPutDown_HeroArtifact_C2S implements IC2S {
	// 武器uuid
	uuid?:string;

	// 英雄uuid
	heroUuid?:string;
}

export class HeroArtifactPutDownR_HeroArtifact_S2C implements IS2C {
	//optional int32 err = 1;
	err?:number;

	//repeated gameDef.HeroArtifact heroArtifactList = 2;
	heroArtifactList:List<HeroArtifact_GameDef_S2C>;

	//optional string uuid = 3;
	uuid?:string;
}

export class HeroArtifactListP_HeroArtifact_S2C implements IS2C {
	//repeated gameDef.HeroArtifact heroArtifactList = 1;
	heroArtifactList:List<HeroArtifact_GameDef_S2C>;
}

export class ArtifactHistoryInfo_HeroArtifact_S2C implements IS2C {
	//optional uint32 code = 1;
	code?:number;

	// 此num只表示有，不表示目前有的数目
	num?:number;

	// 第一次获取该武器的时间戳
	dt?:number;
}

export class ArtifactHistoryListP_HeroArtifact_S2C implements IS2C {
	//repeated ArtifactHistoryInfo historyList = 1;
	historyList:List<ArtifactHistoryInfo_HeroArtifact_S2C>;
}

export class SlotUuidInfo_HeroArtifact_S2C implements IS2C {
	// 槽编号
	slotNum?:number;

	// 该槽选定英雄的uuid
	uuid?:string;
}

export class HeroArtifactNewUpStar_HeroArtifact_C2S implements IC2S {
	//optional string uuid = 1;
	uuid?:string;

	//repeated SlotUuidInfo uuidInfos = 2;
	uuidInfos:List<SlotUuidInfo_HeroArtifact_S2C>;
}

export class HeroArtifactNewUpStarR_HeroArtifact_S2C implements IS2C {
	//optional int32 err = 1;
	err?:number;

	// 包含堆叠分离
	heroArtifactList:List<HeroArtifact_GameDef_S2C>;

	//optional gameDef.SClientCost clientCost = 3;
	clientCost?:SClientCost_GameDef_S2C;

	//optional gameDef.SClientReward clientReward = 4;
	clientReward?:SClientReward_GameDef_S2C;
}

export class HeroArtifactRollback_HeroArtifact_C2S implements IC2S {
	//optional string uuid = 1;
	uuid?:string;
}

export class HeroArtifactRollbackR_HeroArtifact_S2C implements IS2C {
	//optional int32 err = 1;
	err?:number;

	//optional gameDef.SClientCost clientCost = 2;
	clientCost?:SClientCost_GameDef_S2C;

	//optional gameDef.SClientReward clientReward = 3;
	clientReward?:SClientReward_GameDef_S2C;

	//repeated gameDef.HeroArtifact heroArtifactList = 4;
	heroArtifactList:List<HeroArtifact_GameDef_S2C>;
}

export class HeroArtifactRollbackPreview_HeroArtifact_C2S implements IC2S {
	//optional string uuid = 1;
	uuid?:string;
}

export class HeroArtifactRollbackPreviewR_HeroArtifact_S2C implements IS2C {
	//optional int32 err                                  = 1;
	err?:number;

	// optional gameDef.SClientCost costPreview		
	//optional gameDef.SClientRewardPreview rewardPreview = 3;
	rewardPreview?:SClientRewardPreview_GameDef_S2C;
}

export class HeroArtifactCommonInfo_HeroArtifact_S2C implements IS2C {
	// 星级图鉴积分领取列表
	starReceivedList:List<number>;

	// 积分
	starExp?:number;
}

export class GetHeroArtifactStarPoint_HeroArtifact_C2S implements IC2S {
	//optional uint64 code = 1;
	code?:number;
}

export class GetHeroArtifactStarPointR_HeroArtifact_S2C implements IS2C {
	//optional uint32 err = 1;
	err?:number;

	//optional gameDef.SClientReward clientReward = 2;
	clientReward?:SClientReward_GameDef_S2C;

	//optional HeroArtifactCommonInfo commonInfo = 3;
	commonInfo?:HeroArtifactCommonInfo_HeroArtifact_S2C;
}

export class UpGradeHeroArtifact_HeroArtifact_C2S implements IC2S {
	//optional string uuid = 1;
	uuid?:string;
}

export class UpGradeHeroArtifactR_HeroArtifact_S2C implements IS2C {
	//optional uint32 err = 1;
	err?:number;

	//repeated gameDef.HeroArtifact heroArtifactList = 2;
	heroArtifactList:List<HeroArtifact_GameDef_S2C>;

	//optional gameDef.SClientCost clientCost = 3;
	clientCost?:SClientCost_GameDef_S2C;
}

export class UpSectionHeroArtifact_HeroArtifact_C2S implements IC2S {
	//optional string uuid = 1;
	uuid?:string;

	// 消耗
	uuidInfos:List<UuidCostInfo_GameDef_S2C>;
}

export class UpSectionHeroArtifactR_HeroArtifact_S2C implements IS2C {
	//optional uint32 err = 1;
	err?:number;

	//optional gameDef.SClientCost clientCost = 2;
	clientCost?:SClientCost_GameDef_S2C;

	//repeated gameDef.HeroArtifact heroArtifactList = 3;
	heroArtifactList:List<HeroArtifact_GameDef_S2C>;
}

export class HeroArtifactLockSlot_HeroArtifact_S2C implements IS2C {
	//optional uint32 lockSlotId = 1;
	lockSlotId?:number;
}

export class HeroArtifactBaptize_HeroArtifact_C2S implements IC2S {
	// 洗练风物志的uuid
	uuid?:string;

	// 锁定位置的编号
	slotLock:List<HeroArtifactLockSlot_HeroArtifact_S2C>;
}

export class HeroArtifactBaptizeR_HeroArtifact_S2C implements IS2C {
	//optional int32 err = 1;
	err?:number;

	// 风物志列表 包含堆叠分离
	heroArtifactList:List<HeroArtifact_GameDef_S2C>;

	//optional gameDef.SClientCost clientCost = 3;
	clientCost?:SClientCost_GameDef_S2C;
}

export class HeroArtifactBaptizeExchange_HeroArtifact_C2S implements IC2S {
	//optional string uuidLeft = 1;
	uuidLeft?:string;

	//optional string uuidRight = 2;
	uuidRight?:string;

	// 玩家选择交换的孔位id
	slotExchange:List<HeroArtifactLockSlot_HeroArtifact_S2C>;
}

export class HeroArtifactBaptizeExchangeR_HeroArtifact_S2C implements IS2C {
	//optional int32 err = 1;
	err?:number;

	// 包含堆叠分离
	heroArtifactList:List<HeroArtifact_GameDef_S2C>;

	//optional gameDef.SClientCost clientCost = 3;
	clientCost?:SClientCost_GameDef_S2C;
}

export class HeroArtifactBaptizeReset_HeroArtifact_C2S implements IC2S {
	// 洗练风物志的uuid
	uuid?:string;
}

export class HeroArtifactBaptizeResetR_HeroArtifact_S2C implements IS2C {
	//optional int32 err = 1;
	err?:number;

	// 风物志列表 包含堆叠分离
	heroArtifactList:List<HeroArtifact_GameDef_S2C>;
}

export class HeroArtifactBaptizeUp_HeroArtifact_C2S implements IC2S {
	// 洗练风物志的uuid
	uuid?:string;

	// 升级的孔位id
	slotId?:number;
}

export class HeroArtifactBaptizeUpR_HeroArtifact_S2C implements IS2C {
	//optional int32 err = 1;
	err?:number;

	// 风物志列表 包含堆叠分离
	heroArtifactList:List<HeroArtifact_GameDef_S2C>;

	//optional gameDef.SClientCost clientCost = 3;
	clientCost?:SClientCost_GameDef_S2C;
}

export class HeroArtifactBaptizeAdvanced_HeroArtifact_C2S implements IC2S {
	// 洗练风物志的uuid
	uuid?:string;

	// 进阶的孔位id
	slotId?:number;
}

export class HeroArtifactBaptizeAdvancedR_HeroArtifact_S2C implements IS2C {
	//optional int32 err = 1;
	err?:number;

	// 风物志列表 包含堆叠分离
	heroArtifactList:List<HeroArtifact_GameDef_S2C>;

	//optional gameDef.SClientCost clientCost = 3;
	clientCost?:SClientCost_GameDef_S2C;
}