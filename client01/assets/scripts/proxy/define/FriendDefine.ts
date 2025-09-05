// 此代码自动生成,不要手动修改.
import { BaseInfo_GameDef_S2C, SClientReward_GameDef_S2C, SClientCost_GameDef_S2C, SReward_GameDef_S2C, SimpleTeamInfo_GameDef_S2C } from "../proto/GameDefProto";
import { IProtoDefine } from "../../extension/proxys/protocol/IProtoDefine";
import { PBType } from "../../extension/proxys/protocol/PBType";
import { PFType } from "../../extension/proxys/protocol/PFType";
import { PWType } from "../../extension/proxys/protocol/PWType";
import { FriendInfo_Friend_S2C, PetCanInfo_Friend_S2C, FriendGoodsInfo_Friend_S2C, FriendGoodsDetailInfo_Friend_S2C, CanInfo_Friend_S2C, PowerInfo_Friend_S2C, PetPlayerInfo_Friend_S2C, SelectPetInfo_Friend_S2C, CanRecord_Friend_S2C } from "../proto/FriendProto";
import { Dictionary } from "../../extension/basecore/Dictionary";
export class FriendDefine {
	
	public static FriendInfo_Friend_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"baseInfo", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:BaseInfo_GameDef_S2C});
		dic.add(2, {n:"relation", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		return dic;
	}
	
	public static GetFriendListR_Friend_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.int64});
		dic.add(2, {n:"friendList", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:FriendInfo_Friend_S2C});
		return dic;
	}
	
	public static SelectFriend_Friend_C2S_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"condition", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.string});
		return dic;
	}
	
	public static SelectFriendR_Friend_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.int64});
		dic.add(2, {n:"condition", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.string});
		dic.add(3, {n:"friendList", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:FriendInfo_Friend_S2C});
		return dic;
	}
	
	public static AddFriend_Friend_C2S_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"friendId", ft:PFType.Optional, wt:PWType.Base, bt:PBType.int64});
		return dic;
	}
	
	public static AddFriendR_Friend_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.int64});
		dic.add(2, {n:"friend", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:FriendInfo_Friend_S2C});
		return dic;
	}
	
	public static GetRequestListR_Friend_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.int64});
		dic.add(2, {n:"requestList", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:FriendInfo_Friend_S2C});
		return dic;
	}
	
	public static AgreeRequest_Friend_C2S_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"friendId", ft:PFType.Optional, wt:PWType.Base, bt:PBType.int64});
		return dic;
	}
	
	public static AgreeRequestR_Friend_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.int64});
		dic.add(2, {n:"friend", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:FriendInfo_Friend_S2C});
		dic.add(3, {n:"petCanInfo", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:PetCanInfo_Friend_S2C});
		return dic;
	}
	
	public static RejectRequest_Friend_C2S_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"friendId", ft:PFType.Optional, wt:PWType.Base, bt:PBType.int64});
		return dic;
	}
	
	public static RejectRequestR_Friend_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.int64});
		dic.add(2, {n:"friendId", ft:PFType.Optional, wt:PWType.Base, bt:PBType.int64});
		return dic;
	}
	
	public static DelFriend_Friend_C2S_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"friendId", ft:PFType.Optional, wt:PWType.Base, bt:PBType.int64});
		return dic;
	}
	
	public static DelFriendR_Friend_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.int64});
		dic.add(2, {n:"friendId", ft:PFType.Optional, wt:PWType.Base, bt:PBType.int64});
		return dic;
	}
	
	public static NewRequestP_Friend_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"requestInfo", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:FriendInfo_Friend_S2C});
		return dic;
	}
	
	public static AgreeRequestP_Friend_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"friendInfo", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:FriendInfo_Friend_S2C});
		dic.add(2, {n:"petCanInfo", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:PetCanInfo_Friend_S2C});
		return dic;
	}
	
	public static DelFriendP_Friend_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"friendId", ft:PFType.Optional, wt:PWType.Base, bt:PBType.int64});
		return dic;
	}
	
	public static GetFriendGoodsInfoR_Friend_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.int64});
		dic.add(2, {n:"goodsList", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:FriendGoodsInfo_Friend_S2C});
		return dic;
	}
	
	public static FriendGoodsDetailInfo_Friend_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"rewardType", ft:PFType.Optional, wt:PWType.Base, bt:PBType.int32});
		dic.add(2, {n:"hasToken", ft:PFType.Optional, wt:PWType.Base, bt:PBType.bool});
		dic.add(3, {n:"hasReceived", ft:PFType.Optional, wt:PWType.Base, bt:PBType.bool});
		dic.add(4, {n:"hasBeenToken", ft:PFType.Optional, wt:PWType.Base, bt:PBType.bool});
		return dic;
	}
	
	public static FriendGoodsInfo_Friend_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"playerId", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint64});
		dic.add(2, {n:"detailList", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:FriendGoodsDetailInfo_Friend_S2C});
		return dic;
	}
	
	public static OperateFriendGoods_Friend_C2S_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"friendId", ft:PFType.Optional, wt:PWType.Base, bt:PBType.int64});
		dic.add(2, {n:"operationType", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(3, {n:"rewardType", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		return dic;
	}
	
	public static OperateFriendGoodsR_Friend_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.int64});
		dic.add(2, {n:"clientReward", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:SClientReward_GameDef_S2C});
		dic.add(3, {n:"clientCost", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:SClientCost_GameDef_S2C});
		dic.add(4, {n:"goodsList", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:FriendGoodsInfo_Friend_S2C});
		return dic;
	}
	
	public static OperateFriendGoodP_Friend_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"goodsInfo", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:FriendGoodsInfo_Friend_S2C});
		return dic;
	}
	
	public static FriendInfoP_Friend_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"friendList", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:FriendInfo_Friend_S2C});
		dic.add(2, {n:"requestList", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:FriendInfo_Friend_S2C});
		dic.add(3, {n:"petCanInfos", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:PetCanInfo_Friend_S2C});
		return dic;
	}
	
	public static GetBlackListR_Friend_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.int64});
		dic.add(2, {n:"blackList", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:FriendInfo_Friend_S2C});
		return dic;
	}
	
	public static JoinBlackList_Friend_C2S_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"playerId", ft:PFType.Optional, wt:PWType.Base, bt:PBType.int64});
		return dic;
	}
	
	public static JoinBlackListR_Friend_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.int64});
		dic.add(2, {n:"friend", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:FriendInfo_Friend_S2C});
		return dic;
	}
	
	public static TickOutBlackList_Friend_C2S_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"playerId", ft:PFType.Optional, wt:PWType.Base, bt:PBType.int64});
		return dic;
	}
	
	public static TickOutBlackListR_Friend_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.int64});
		dic.add(2, {n:"playerId", ft:PFType.Optional, wt:PWType.Base, bt:PBType.int64});
		return dic;
	}
	
	public static RejectFriendP_Friend_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"playerId", ft:PFType.Optional, wt:PWType.Base, bt:PBType.int64});
		return dic;
	}
	
	public static CanInfo_Friend_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"level", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(2, {n:"playerId", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(3, {n:"openDt", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(4, {n:"refreshDt", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(5, {n:"totalDt", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		return dic;
	}
	
	public static PowerInfo_Friend_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"power", ft:PFType.Optional, wt:PWType.Base, bt:PBType.int32});
		dic.add(2, {n:"recoverDt", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(3, {n:"openTimes", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(4, {n:"buyPowerTimes", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(5, {n:"capCount", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		return dic;
	}
	
	public static PetCanInfo_Friend_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"playerId", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(2, {n:"canInfo", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:CanInfo_Friend_S2C});
		dic.add(3, {n:"masterId", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		return dic;
	}
	
	public static PetPlayerInfo_Friend_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"baseInfo", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:BaseInfo_GameDef_S2C});
		dic.add(2, {n:"gives", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:SReward_GameDef_S2C});
		return dic;
	}
	
	public static GetFriendPetCanInfoR_Friend_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(2, {n:"friendInfos", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:PetCanInfo_Friend_S2C});
		dic.add(3, {n:"capCans", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:CanInfo_Friend_S2C});
		dic.add(4, {n:"powerInfo", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:PowerInfo_Friend_S2C});
		dic.add(5, {n:"master", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:PetPlayerInfo_Friend_S2C});
		dic.add(6, {n:"petPlayers", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:PetPlayerInfo_Friend_S2C});
		return dic;
	}
	
	public static ChalPetPlayer_Friend_C2S_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"playerId", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		return dic;
	}
	
	public static ChalPetPlayerR_Friend_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(2, {n:"petPlayers", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:PetPlayerInfo_Friend_S2C});
		dic.add(3, {n:"powerInfo", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:PowerInfo_Friend_S2C});
		return dic;
	}
	
	public static ChalMasterR_Friend_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(2, {n:"master", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:PetPlayerInfo_Friend_S2C});
		return dic;
	}
	
	public static FreePetPlayer_Friend_C2S_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"playerId", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		return dic;
	}
	
	public static FreePetPlayerR_Friend_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(2, {n:"petPlayers", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:PetPlayerInfo_Friend_S2C});
		return dic;
	}
	
	public static CaptureCan_Friend_C2S_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"playerId", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		return dic;
	}
	
	public static CaptureCanR_Friend_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(2, {n:"powerInfo", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:PowerInfo_Friend_S2C});
		dic.add(3, {n:"capCans", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:CanInfo_Friend_S2C});
		return dic;
	}
	
	public static OpenCan_Friend_C2S_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"level", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		return dic;
	}
	
	public static OpenCanR_Friend_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(2, {n:"capCans", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:CanInfo_Friend_S2C});
		dic.add(3, {n:"powerInfo", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:PowerInfo_Friend_S2C});
		dic.add(4, {n:"clientReward", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:SClientReward_GameDef_S2C});
		dic.add(5, {n:"clientCost", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:SClientCost_GameDef_S2C});
		return dic;
	}
	
	public static PetCanInfoP_Friend_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"friendInfos", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:PetCanInfo_Friend_S2C});
		return dic;
	}
	
	public static GetRecommendListR_Friend_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(2, {n:"recommendList", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:FriendInfo_Friend_S2C});
		dic.add(3, {n:"lFreeDt", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint64});
		dic.add(4, {n:"refreshTimes", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		return dic;
	}
	
	public static RefreshRecommendListR_Friend_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(2, {n:"recommendList", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:FriendInfo_Friend_S2C});
		dic.add(3, {n:"lFreeDt", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint64});
		dic.add(4, {n:"refreshTimes", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(5, {n:"clientCost", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:SClientCost_GameDef_S2C});
		return dic;
	}
	
	public static GiveUpCan_Friend_C2S_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"level", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		return dic;
	}
	
	public static GiveUpCanR_Friend_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(2, {n:"capCans", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:CanInfo_Friend_S2C});
		return dic;
	}
	
	public static BuyPower_Friend_C2S_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"num", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		return dic;
	}
	
	public static BuyPowerR_Friend_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(2, {n:"powerInfo", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:PowerInfo_Friend_S2C});
		dic.add(3, {n:"clientCost", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:SClientCost_GameDef_S2C});
		return dic;
	}
	
	public static FakeFriendShareR_Friend_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		return dic;
	}
	
	public static PetMasterP_Friend_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"master", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:PetPlayerInfo_Friend_S2C});
		dic.add(2, {n:"petPlayers", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:PetPlayerInfo_Friend_S2C});
		return dic;
	}
	
	public static SelectPetInfo_Friend_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"baseInfo", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:BaseInfo_GameDef_S2C});
		dic.add(2, {n:"masterId", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint64});
		return dic;
	}
	
	public static RefreshPetListR_Friend_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(2, {n:"petInfos", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:SelectPetInfo_Friend_S2C});
		dic.add(3, {n:"lRefreshDt", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint64});
		return dic;
	}
	
	public static CanRecord_Friend_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"cBaseInfo", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:BaseInfo_GameDef_S2C});
		dic.add(2, {n:"tPlayerId", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint64});
		dic.add(3, {n:"level", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(4, {n:"result", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(5, {n:"battleUuid", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.string});
		dic.add(6, {n:"dt", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint64});
		dic.add(7, {n:"lTeam", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:SimpleTeamInfo_GameDef_S2C});
		dic.add(8, {n:"rTeam", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:SimpleTeamInfo_GameDef_S2C});
		dic.add(9, {n:"bBaseInfo", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:BaseInfo_GameDef_S2C});
		return dic;
	}
	
	public static GetCanRecordsR_Friend_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"err", ft:PFType.Optional, wt:PWType.Base, bt:PBType.uint32});
		dic.add(2, {n:"records", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:CanRecord_Friend_S2C});
		return dic;
	}
	
	public static NewCanRecordP_Friend_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"records", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:CanRecord_Friend_S2C});
		return dic;
	}
	
	public static PowerInfoP_Friend_S2C_Def():Dictionary<number,IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, {n:"powerInfo", ft:PFType.Optional, wt:PWType.Auto, bt:PBType.object, refCls:PowerInfo_Friend_S2C});
		return dic;
	}

}