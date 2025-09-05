// 此代码自动生成,不要手动修改.
import { IProtoDefine } from "../../extension/proxys/protocol/IProtoDefine";
import { PBType } from "../../extension/proxys/protocol/PBType";
import { PFType } from "../../extension/proxys/protocol/PFType";
import { PWType } from "../../extension/proxys/protocol/PWType";
import { EntityInfo_FriendPet_S2C, PetReocrd_FriendPet_S2C, TimesInfo_FriendPet_S2C, PetInfo_FriendPet_S2C, WorkInfo_FriendPet_S2C, SelectPetInfo_FriendPet_S2C, BroadcastRecord_FriendPet_S2C, LikeCountInfo_FriendPet_S2C, RevengeInfo_FriendPet_S2C, MailEntityInfo_FriendPet_S2C, PetMailInfo_FriendPet_S2C } from "../proto/FriendPetProto";
import { BaseInfo_GameDef_S2C, SReward_GameDef_S2C, SClientReward_GameDef_S2C, SClientCost_GameDef_S2C, PetMailPlayerInfo_GameDef_S2C } from "../proto/GameDefProto";
import { Dictionary } from "../../extension/basecore/Dictionary";
export class FriendPetDefine {
	
	public static TimesInfo_FriendPet_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"interactTimes", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(2, {n:"askHelpTimes", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(3, {n:"catchTimes", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(4, {n:"rebelTimes", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(5, {n:"askHelpIds", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.uint64});
		dic.add(6, {n:"lAskHelpDt", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint64});
		dic.add(7, {n:"buyCatchTimes", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		return dic;
	}
	
	public static PetReocrd_FriendPet_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"dt", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint64});
		dic.add(2, {n:"type", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(3, {n:"id", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(4, {n:"result", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(5, {n:"master", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:EntityInfo_FriendPet_S2C});
		dic.add(6, {n:"pet", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:EntityInfo_FriendPet_S2C});
		dic.add(7, {n:"other", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:EntityInfo_FriendPet_S2C});
		return dic;
	}
	
	public static PetInfo_FriendPet_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"baseInfo", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:BaseInfo_GameDef_S2C});
		dic.add(2, {n:"catchDt", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint64});
		dic.add(3, {n:"lInteractDt", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint64});
		dic.add(4, {n:"petRecords", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:PetReocrd_FriendPet_S2C});
		dic.add(5, {n:"lGotRewardDt", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint64});
		return dic;
	}
	
	public static WorkInfo_FriendPet_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"uuid", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.string});
		dic.add(2, {n:"identity", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(3, {n:"baseInfo", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:BaseInfo_GameDef_S2C});
		dic.add(4, {n:"startDt", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint64});
		dic.add(5, {n:"endDt", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint64});
		dic.add(6, {n:"rewards", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:SReward_GameDef_S2C});
		dic.add(7, {n:"reason", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		return dic;
	}
	
	public static GetFriendPetInfoR_FriendPet_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(2, {n:"timesInfo", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:TimesInfo_FriendPet_S2C});
		dic.add(3, {n:"master", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:PetInfo_FriendPet_S2C});
		dic.add(4, {n:"petInfos", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:PetInfo_FriendPet_S2C});
		dic.add(5, {n:"workInfos", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:WorkInfo_FriendPet_S2C});
		return dic;
	}
	
	public static SelectPetInfo_FriendPet_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"baseInfo", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:BaseInfo_GameDef_S2C});
		dic.add(2, {n:"masterInfo", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:BaseInfo_GameDef_S2C});
		dic.add(3, {n:"petNum", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		return dic;
	}
	
	public static SelectPetListR_FriendPet_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(2, {n:"petInfos", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:SelectPetInfo_FriendPet_S2C});
		dic.add(3, {n:"lRefreshDt", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint64});
		return dic;
	}
	
	public static CatchPet_FriendPet_C2S_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"playerId", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint64});
		return dic;
	}
	
	public static CatchPetR_FriendPet_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(2, {n:"timesInfo", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:TimesInfo_FriendPet_S2C});
		dic.add(3, {n:"petInfos", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:PetInfo_FriendPet_S2C});
		return dic;
	}
	
	public static AskForHelp_FriendPet_C2S_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"playerId", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint64});
		return dic;
	}
	
	public static AskForHelpR_FriendPet_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(2, {n:"timesInfo", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:TimesInfo_FriendPet_S2C});
		dic.add(3, {n:"master", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:PetInfo_FriendPet_S2C});
		return dic;
	}
	
	public static RebelR_FriendPet_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(2, {n:"timesInfo", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:TimesInfo_FriendPet_S2C});
		dic.add(3, {n:"master", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:PetInfo_FriendPet_S2C});
		return dic;
	}
	
	public static ReleasePet_FriendPet_C2S_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"playerId", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint64});
		return dic;
	}
	
	public static ReleasePetR_FriendPet_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(2, {n:"petInfos", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:PetInfo_FriendPet_S2C});
		return dic;
	}
	
	public static Interact_FriendPet_C2S_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"playerId", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint64});
		dic.add(2, {n:"id", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		return dic;
	}
	
	public static InteractR_FriendPet_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(2, {n:"timesInfo", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:TimesInfo_FriendPet_S2C});
		dic.add(3, {n:"master", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:PetInfo_FriendPet_S2C});
		dic.add(4, {n:"petInfos", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:PetInfo_FriendPet_S2C});
		dic.add(5, {n:"clientReward", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:SClientReward_GameDef_S2C});
		return dic;
	}
	
	public static GetWorkRewards_FriendPet_C2S_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"uuids", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.string});
		return dic;
	}
	
	public static GetWorkRewardsR_FriendPet_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(2, {n:"workInfos", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:WorkInfo_FriendPet_S2C});
		dic.add(3, {n:"clientReward", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:SClientReward_GameDef_S2C});
		return dic;
	}
	
	public static WorkEndP_FriendPet_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"workInfos", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:WorkInfo_FriendPet_S2C});
		return dic;
	}
	
	public static WorkNewRecordP_FriendPet_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"playerId", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint64});
		dic.add(2, {n:"petRecords", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:PetReocrd_FriendPet_S2C});
		return dic;
	}
	
	public static EntityInfo_FriendPet_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"playerId", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint64});
		dic.add(2, {n:"name", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.string});
		return dic;
	}
	
	public static MasterChangeP_FriendPet_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"master", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:PetInfo_FriendPet_S2C});
		return dic;
	}
	
	public static GetRecordsR_FriendPet_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(2, {n:"petRecords", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:PetReocrd_FriendPet_S2C});
		return dic;
	}
	
	public static BroadcastRecord_FriendPet_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"id", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint64});
		dic.add(2, {n:"dt", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint64});
		dic.add(3, {n:"interactor", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:BaseInfo_GameDef_S2C});
		dic.add(4, {n:"likeNum", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(5, {n:"interactId", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(6, {n:"content", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.string});
		dic.add(7, {n:"names", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.string});
		return dic;
	}
	
	public static LikeCountInfo_FriendPet_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"likeRewardCount", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(2, {n:"likeCount", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(3, {n:"likedCount", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(4, {n:"likeRecords", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.uint64});
		return dic;
	}
	
	public static GetBroadcastRecordsR_FriendPet_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(2, {n:"records", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:BroadcastRecord_FriendPet_S2C});
		dic.add(3, {n:"countInfo", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:LikeCountInfo_FriendPet_S2C});
		return dic;
	}
	
	public static Like_FriendPet_C2S_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"id", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint64});
		return dic;
	}
	
	public static LikeR_FriendPet_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(2, {n:"records", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:BroadcastRecord_FriendPet_S2C});
		dic.add(3, {n:"countInfo", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:LikeCountInfo_FriendPet_S2C});
		dic.add(4, {n:"clientReward", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:SClientReward_GameDef_S2C});
		return dic;
	}
	
	public static BuyCatchTimes_FriendPet_C2S_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"times", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		return dic;
	}
	
	public static BuyCatchTimesR_FriendPet_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(2, {n:"timesInfo", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:TimesInfo_FriendPet_S2C});
		dic.add(3, {n:"clientCost", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:SClientCost_GameDef_S2C});
		return dic;
	}
	
	public static GetCurWorkRewards_FriendPet_C2S_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"petIds", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.uint64});
		return dic;
	}
	
	public static GetCurWorkRewardsR_FriendPet_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(2, {n:"petInfos", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:PetInfo_FriendPet_S2C});
		dic.add(3, {n:"clientReward", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:SClientReward_GameDef_S2C});
		return dic;
	}
	
	public static RevengeInfo_FriendPet_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"baseInfo", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:BaseInfo_GameDef_S2C});
		dic.add(2, {n:"pet", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:EntityInfo_FriendPet_S2C});
		dic.add(3, {n:"dt", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint64});
		return dic;
	}
	
	public static GetRevengeListR_FriendPet_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(2, {n:"revengeInfos", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:RevengeInfo_FriendPet_S2C});
		return dic;
	}
	
	public static MailEntityInfo_FriendPet_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"playerId", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint64});
		dic.add(2, {n:"name", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.string});
		dic.add(3, {n:"info", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:PetMailPlayerInfo_GameDef_S2C});
		return dic;
	}
	
	public static PetMailInfo_FriendPet_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"uuid", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.string});
		dic.add(2, {n:"type", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(3, {n:"result", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(4, {n:"sendTime", ft:PFType.Optional, wt:PWType.Base, bt:PBType.int64});
		dic.add(5, {n:"expireTime", ft:PFType.Optional, wt:PWType.Base, bt:PBType.int64});
		dic.add(6, {n:"status", ft:PFType.Optional, wt:PWType.Base, bt:PBType.int64});
		dic.add(7, {n:"master", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:MailEntityInfo_FriendPet_S2C});
		dic.add(8, {n:"pet", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:MailEntityInfo_FriendPet_S2C});
		dic.add(9, {n:"otherMaster", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:MailEntityInfo_FriendPet_S2C});
		dic.add(10, {n:"battleUuid", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.string});
		return dic;
	}
	
	public static GetPetMailListR_FriendPet_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.int32});
		dic.add(2, {n:"mailList", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:PetMailInfo_FriendPet_S2C});
		return dic;
	}
	
	public static ReadPetMail_FriendPet_C2S_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"uuid", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.string});
		return dic;
	}
	
	public static ReadPetMailR_FriendPet_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.int32});
		dic.add(2, {n:"petMail", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:PetMailInfo_FriendPet_S2C});
		return dic;
	}
	
	public static DelPetMail_FriendPet_C2S_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"uuid", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.string});
		return dic;
	}
	
	public static DelPetMailR_FriendPet_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.int32});
		dic.add(2, {n:"delList", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.string});
		return dic;
	}
	
	public static NewMailP_FriendPet_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"newMail", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:PetMailInfo_FriendPet_S2C});
		return dic;
	}

}