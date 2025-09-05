// 此代码自动生成,只允许修改处理方法. @version:24;
import { UIMgr } from "../../core/manager/UIMgr";
import { MsgUtils } from "../../core/utils/MsgUtils";
import { List } from "../../extension/basecore/List";
import { SocketMgr } from "../../extension/socket/SocketMgr";
import { UILayerType } from "../../extension/view/types/UILayerType";
import { IEntityData } from "../../module/common/entites/base/IEntityData";
import { EntityDataLoader } from "../../module/common/entites/EntityDataLoader";
import { EntityDataParser } from "../../module/common/entites/EntityDataParser";
import { CommonRewardView } from "../../module/common/entites/view/CommonRewardView";
import { ICommonRewardData } from "../../module/common/entites/view/ICommonRewardData";
import { FishingEventType } from "../../module/fishing/FishingEventType";
import { FishingModule } from "../../module/fishing/FishingModule";
import { NoticeMgr } from "../../module/notice/NoticeMgr";
import { NoticeType } from "../../module/notice/NoticeType";
import { FishingDefine } from "../define/FishingDefine";
import { FishEquipInfo_Fishing_S2C, FishingSystemInfo_Fishing_S2C, FishHistoryInfo_Fishing_S2C, GetFishingSystemInfo_Fishing_C2S, GetFishingSystemInfoR_Fishing_S2C, UpLevel_Fishing_C2S, UpLevelR_Fishing_S2C, UseBait_Fishing_C2S, UseBaitR_Fishing_S2C, Fishing_Fishing_C2S, FishingR_Fishing_S2C, SellFish_Fishing_C2S, FishingEquipUpGrade_Fishing_C2S, FishingEquipUpGradeR_Fishing_S2C, GetFishingHistoryInfo_Fishing_C2S, GetFishingHistoryInfoR_Fishing_S2C, FishingEquipRefreshAttr_Fishing_C2S, FishingEquipRefreshAttrR_Fishing_S2C, FishEquipRefreshAttrInfo_Fishing_S2C, FishingEquipSaveAttr_Fishing_C2S, FishingEquipSaveAttrR_Fishing_S2C, FishingToGround_Fishing_C2S, FishingToGroundR_Fishing_S2C, FishingDebugInfoP_Fishing_S2C, ActiveHandBook_Fishing_C2S, ActiveHandBookR_Fishing_S2C, FishingLevelUpP_Fishing_S2C, FishingDailyTaskCommit_Fishing_C2S, FishingDailyTaskCommitR_Fishing_S2C, FishingPowerP_Fishing_S2C, SellFishR_Fishing_S2C, PlaceFish_Fishing_C2S, PlaceFishR_Fishing_S2C, GetFishList_Fishing_C2S, GetFishListR_Fishing_S2C, FishListP_Fishing_S2C, PowerInfo_Fishing_S2C, BuyPower_Fishing_C2S, BuyPowerR_Fishing_S2C, GetHandbookTargetReward_Fishing_C2S, GetHandbookTargetRewardR_Fishing_S2C, UpgradeFishingLevel_Fishing_C2S, UpgradeFishingLevelR_Fishing_S2C, GetPowerInfo_Fishing_C2S, GetPowerInfoR_Fishing_S2C } from "../proto/FishingProto";


export class FishingProxy {
	private static m_Ins:FishingProxy;
	public static get Ins():FishingProxy {
		if (this.m_Ins == null) {
			this.m_Ins = new FishingProxy();
		}
		return this.m_Ins;
	}

	private _m:number = 84;
	private _s:SocketMgr = SocketMgr.Ins;

	public constructor() {
		this._s.registerModuleName(this._m, "FishingProxy");
		this._s.register(this._m, 1, "FishEquipRefreshAttrInfo", FishEquipRefreshAttrInfo_Fishing_S2C, FishingDefine.FishEquipRefreshAttrInfo_Fishing_S2C_Def);
		this._s.register(this._m, 2, "FishEquipInfo", FishEquipInfo_Fishing_S2C, FishingDefine.FishEquipInfo_Fishing_S2C_Def);
		this._s.register(this._m, 3, "FishingSystemInfo", FishingSystemInfo_Fishing_S2C, FishingDefine.FishingSystemInfo_Fishing_S2C_Def);
		this._s.register(this._m, 4, "FishHistoryInfo", FishHistoryInfo_Fishing_S2C, FishingDefine.FishHistoryInfo_Fishing_S2C_Def);
		this._s.register(this._m, 5, "GetFishingSystemInfo", GetFishingSystemInfo_Fishing_C2S, null);
		this._s.register(this._m, 6, "GetFishingSystemInfoR", GetFishingSystemInfoR_Fishing_S2C, FishingDefine.GetFishingSystemInfoR_Fishing_S2C_Def, this.GetFishingSystemInfoRResponse.bind(this));
		this._s.register(this._m, 7, "GetFishingHistoryInfo", GetFishingHistoryInfo_Fishing_C2S, null);
		this._s.register(this._m, 8, "GetFishingHistoryInfoR", GetFishingHistoryInfoR_Fishing_S2C, FishingDefine.GetFishingHistoryInfoR_Fishing_S2C_Def, this.GetFishingHistoryInfoRResponse.bind(this));
		this._s.register(this._m, 9, "UpLevel", UpLevel_Fishing_C2S, null);
		this._s.register(this._m, 10, "UpLevelR", UpLevelR_Fishing_S2C, FishingDefine.UpLevelR_Fishing_S2C_Def, this.UpLevelRResponse.bind(this));
		this._s.register(this._m, 11, "UseBait", UseBait_Fishing_C2S, FishingDefine.UseBait_Fishing_C2S_Def);
		this._s.register(this._m, 12, "UseBaitR", UseBaitR_Fishing_S2C, FishingDefine.UseBaitR_Fishing_S2C_Def, this.UseBaitRResponse.bind(this));
		this._s.register(this._m, 13, "Fishing", Fishing_Fishing_C2S, null);
		this._s.register(this._m, 14, "FishingR", FishingR_Fishing_S2C, FishingDefine.FishingR_Fishing_S2C_Def, this.FishingRResponse.bind(this), false, true);
		this._s.register(this._m, 15, "SellFish", SellFish_Fishing_C2S, FishingDefine.SellFish_Fishing_C2S_Def);
		this._s.register(this._m, 16, "SellFishR", SellFishR_Fishing_S2C, FishingDefine.SellFishR_Fishing_S2C_Def, this.SellFishRResponse.bind(this));
		this._s.register(this._m, 17, "PlaceFish", PlaceFish_Fishing_C2S, null);
		this._s.register(this._m, 18, "PlaceFishR", PlaceFishR_Fishing_S2C, FishingDefine.PlaceFishR_Fishing_S2C_Def, this.PlaceFishRResponse.bind(this));
		this._s.register(this._m, 19, "FishingEquipUpGrade", FishingEquipUpGrade_Fishing_C2S, FishingDefine.FishingEquipUpGrade_Fishing_C2S_Def);
		this._s.register(this._m, 20, "FishingEquipUpGradeR", FishingEquipUpGradeR_Fishing_S2C, FishingDefine.FishingEquipUpGradeR_Fishing_S2C_Def, this.FishingEquipUpGradeRResponse.bind(this));
		this._s.register(this._m, 21, "FishingEquipRefreshAttr", FishingEquipRefreshAttr_Fishing_C2S, FishingDefine.FishingEquipRefreshAttr_Fishing_C2S_Def);
		this._s.register(this._m, 22, "FishingEquipRefreshAttrR", FishingEquipRefreshAttrR_Fishing_S2C, FishingDefine.FishingEquipRefreshAttrR_Fishing_S2C_Def, this.FishingEquipRefreshAttrRResponse.bind(this));
		this._s.register(this._m, 23, "FishingEquipSaveAttr", FishingEquipSaveAttr_Fishing_C2S, FishingDefine.FishingEquipSaveAttr_Fishing_C2S_Def);
		this._s.register(this._m, 24, "FishingEquipSaveAttrR", FishingEquipSaveAttrR_Fishing_S2C, FishingDefine.FishingEquipSaveAttrR_Fishing_S2C_Def, this.FishingEquipSaveAttrRResponse.bind(this));
		this._s.register(this._m, 25, "FishingToGround", FishingToGround_Fishing_C2S, FishingDefine.FishingToGround_Fishing_C2S_Def);
		this._s.register(this._m, 26, "FishingToGroundR", FishingToGroundR_Fishing_S2C, FishingDefine.FishingToGroundR_Fishing_S2C_Def, this.FishingToGroundRResponse.bind(this));
		this._s.register(this._m, 27, "FishingDailyTaskCommit", FishingDailyTaskCommit_Fishing_C2S, FishingDefine.FishingDailyTaskCommit_Fishing_C2S_Def);
		this._s.register(this._m, 28, "FishingDailyTaskCommitR", FishingDailyTaskCommitR_Fishing_S2C, FishingDefine.FishingDailyTaskCommitR_Fishing_S2C_Def, this.FishingDailyTaskCommitRResponse.bind(this));
		this._s.register(this._m, 29, "FishingDebugInfoP", FishingDebugInfoP_Fishing_S2C, FishingDefine.FishingDebugInfoP_Fishing_S2C_Def, this.FishingDebugInfoPPush.bind(this));
		this._s.register(this._m, 30, "ActiveHandBook", ActiveHandBook_Fishing_C2S, FishingDefine.ActiveHandBook_Fishing_C2S_Def);
		this._s.register(this._m, 31, "ActiveHandBookR", ActiveHandBookR_Fishing_S2C, FishingDefine.ActiveHandBookR_Fishing_S2C_Def, this.ActiveHandBookRResponse.bind(this));
		this._s.register(this._m, 32, "FishingLevelUpP", FishingLevelUpP_Fishing_S2C, FishingDefine.FishingLevelUpP_Fishing_S2C_Def, this.FishingLevelUpPPush.bind(this));
		this._s.register(this._m, 33, "FishingPowerP", FishingPowerP_Fishing_S2C, FishingDefine.FishingPowerP_Fishing_S2C_Def, this.FishingPowerPPush.bind(this));
		this._s.register(this._m, 34, "GetFishList", GetFishList_Fishing_C2S, null);
		this._s.register(this._m, 35, "GetFishListR", GetFishListR_Fishing_S2C, FishingDefine.GetFishListR_Fishing_S2C_Def, this.GetFishListRResponse.bind(this));
		this._s.register(this._m, 36, "FishListP", FishListP_Fishing_S2C, FishingDefine.FishListP_Fishing_S2C_Def, this.FishListPPush.bind(this));
		this._s.register(this._m, 37, "PowerInfo", PowerInfo_Fishing_S2C, FishingDefine.PowerInfo_Fishing_S2C_Def);
		this._s.register(this._m, 38, "BuyPower", BuyPower_Fishing_C2S, FishingDefine.BuyPower_Fishing_C2S_Def);
		this._s.register(this._m, 39, "BuyPowerR", BuyPowerR_Fishing_S2C, FishingDefine.BuyPowerR_Fishing_S2C_Def, this.BuyPowerRResponse.bind(this));
		this._s.register(this._m, 40, "GetHandbookTargetReward", GetHandbookTargetReward_Fishing_C2S, FishingDefine.GetHandbookTargetReward_Fishing_C2S_Def);
		this._s.register(this._m, 41, "GetHandbookTargetRewardR", GetHandbookTargetRewardR_Fishing_S2C, FishingDefine.GetHandbookTargetRewardR_Fishing_S2C_Def, this.GetHandbookTargetRewardRResponse.bind(this));
		this._s.register(this._m, 42, "UpgradeFishingLevel", UpgradeFishingLevel_Fishing_C2S, null);
		this._s.register(this._m, 43, "UpgradeFishingLevelR", UpgradeFishingLevelR_Fishing_S2C, FishingDefine.UpgradeFishingLevelR_Fishing_S2C_Def, this.UpgradeFishingLevelRResponse.bind(this));
		this._s.register(this._m, 44, "GetPowerInfo", GetPowerInfo_Fishing_C2S, null);
		this._s.register(this._m, 45, "GetPowerInfoR", GetPowerInfoR_Fishing_S2C, FishingDefine.GetPowerInfoR_Fishing_S2C_Def, this.GetPowerInfoRResponse.bind(this));
	}
	//获取总信息		
	public GetFishingSystemInfoRequest(args?:any[]) {
		this._s.send(this._m, 5, null, args);
	}

	//获取历史总信息		
	public GetFishingHistoryInfoRequest(args?:any[]) {
		this._s.send(this._m, 7, null, args);
	}

	// 升级置物坊	
	public UpLevelRequest(args?:any[]) {
		this._s.send(this._m, 9, null, args);
	}

	// 使用颜料		
	public UseBaitRequest(c2s:UseBait_Fishing_C2S, args?:any[]) {
		this._s.send(this._m, 11, c2s, args);
	}

	// 制作面具	
	public FishingRequest(args?:any[]) {
		this._s.send(this._m, 13, null, args);
	}

	// 卖面具	
	public SellFishRequest(c2s:SellFish_Fishing_C2S, args?:any[]) {
		this._s.send(this._m, 15, c2s, args);
	}

	// 放入置物坊
	public PlaceFishRequest(args?:any[]) {
		this._s.send(this._m, 17, null, args);
	}

	// 画具升级		
	public FishingEquipUpGradeRequest(c2s:FishingEquipUpGrade_Fishing_C2S, args?:any[]) {
		this._s.send(this._m, 19, c2s, args);
	}

	// 画具洗练		
	public FishingEquipRefreshAttrRequest(c2s:FishingEquipRefreshAttr_Fishing_C2S, args?:any[]) {
		this._s.send(this._m, 21, c2s, args);
	}

	// 画具洗练属性保存		
	public FishingEquipSaveAttrRequest(c2s:FishingEquipSaveAttr_Fishing_C2S, args?:any[]) {
		this._s.send(this._m, 23, c2s, args);
	}

	// 前往绘册	
	public FishingToGroundRequest(c2s:FishingToGround_Fishing_C2S, args?:any[]) {
		this._s.send(this._m, 25, c2s, args);
	}

	// 提交订单		
	public FishingDailyTaskCommitRequest(c2s:FishingDailyTaskCommit_Fishing_C2S, args?:any[]) {
		this._s.send(this._m, 27, c2s, args);
	}

	// 手动激活图鉴		
	public ActiveHandBookRequest(c2s:ActiveHandBook_Fishing_C2S, args?:any[]) {
		this._s.send(this._m, 30, c2s, args);
	}

	// 获取面具列表		
	public GetFishListRequest(args?:any[]) {
		this._s.send(this._m, 34, null, args);
	}

	public BuyPowerRequest(c2s:BuyPower_Fishing_C2S, args?:any[]) {
		this._s.send(this._m, 38, c2s, args);
	}

	// 获取图鉴收集进度奖励		
	public GetHandbookTargetRewardRequest(c2s:GetHandbookTargetReward_Fishing_C2S, args?:any[]) {
		this._s.send(this._m, 40, c2s, args);
	}

	// 画师等级确认突破		
	public UpgradeFishingLevelRequest(args?:any[]) {
		this._s.send(this._m, 42, null, args);
	}

	// 获取体力以及恢复时间		
	public GetPowerInfoRequest(args?:any[]) {
		this._s.send(this._m, 44, null, args);
	}

	//*************************************************************/
	//	以上代码由工具生成，将自动覆盖，禁止在上方区域内写代码 !!!
	//	以上代码由工具生成，将自动覆盖，禁止在上方区域内写代码 !!!
	//	以上代码由工具生成，将自动覆盖，禁止在上方区域内写代码 !!!
	//*************************************************************/@EndFlag



	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private FishListPPush(s2c:FishListP_Fishing_S2C, args:any[]) {

		// List<Fish_GameDef_S2C>
		FishingModule.Ins.updateFishChanged(s2c.fishList, s2c.removeUuids);

	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private FishingPowerPPush(s2c:FishingPowerP_Fishing_S2C, args:any[]) {
		FishingModule.Ins.updatePowerInfo(s2c.power, s2c.recoverDt)
	}

/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
    private FishingLevelUpPPush(s2c:FishingLevelUpP_Fishing_S2C, args:any[]) {
		FishingModule.Ins.updateFishingExpAndLevel(s2c.fishingExp, s2c.fishingLevel)
    }

    /* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
    private FishingDebugInfoPPush(s2c:FishingDebugInfoP_Fishing_S2C, args:any[]) {
        FishingModule.Ins.addFishingDebugInfo(JSON.parse(s2c.info))
    }

    /* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
    private GetFishingSystemInfoRResponse(s2c:GetFishingSystemInfoR_Fishing_S2C, args:any[], cmd:number = 6) {
        FishingModule.Ins.updateFishingInfo(s2c.fishingInfo)
        FishingModule.Ins.updateFishingEquipsInfo(s2c.fishEquipList)
    }

    // /* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
    // private UpProgressRResponse(s2c:UpProgressR_Fishing_S2C, args:any[], cmd:number = 10) {
	// 	EntityDataParser.Ins.handleClientRewardAndCost(undefined, s2c.clientCost, false);
	// 	FishingModule.Ins.updateFishingInfo(s2c.fishingInfo)
    // }

    /* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
    private UpLevelRResponse(s2c:UpLevelR_Fishing_S2C, args:any[], cmd:number = 10) {
		EntityDataParser.Ins.handleClientRewardAndCost(undefined, s2c.clientCost, false);
		FishingModule.Ins.updateFishingInfo(s2c.fishingInfo)
    }

    // /* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
    // private AddSpeedRResponse(s2c:AddSpeedR_Fishing_S2C, args:any[], cmd:number = 14) {
	// 	EntityDataParser.Ins.handleClientRewardAndCost(undefined, s2c.clientCost, false);
	// 	FishingModule.Ins.updateFishingInfo(s2c.fishingInfo)
    // }

    /* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
    private UseBaitRResponse(s2c:UseBaitR_Fishing_S2C, args:any[], cmd:number = 12) {
		//TODO只换鱼饵吧
		FishingModule.Ins.fishingInfo.bait = s2c.fishingInfo.bait;
		FishingModule.Ins.dispatchEvent(FishingEventType.FishingInfoUpdate);
        // FishingModule.Ins.updateFishingInfo(s2c.fishingInfo)
    }

    /* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
    private FishingRResponse(s2c:FishingR_Fishing_S2C, args:any[], cmd:number = 14) {
        EntityDataParser.Ins.handleClientRewardAndCost(undefined, s2c.clientCost, false);
        FishingModule.Ins.updateFishingResult(s2c)
    }

    /* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
    private FishingEquipUpGradeRResponse(s2c:FishingEquipUpGradeR_Fishing_S2C, args:any[], cmd:number = 20) {
        EntityDataParser.Ins.handleClientRewardAndCost(undefined, s2c.clientCost, false);
        FishingModule.Ins.updateFishingEquipInfo(s2c.fishEquip)
        if (args != null && args.length >= 1) {
            let callback: Function = args[0];
            if (callback != null)
                callback(s2c);
        }
    }

    /* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
    private GetFishingHistoryInfoRResponse(s2c:GetFishingHistoryInfoR_Fishing_S2C, args:any[], cmd:number = 8) {
        if (s2c.historyList) {
            FishingModule.Ins.updateFishingHistoryList(s2c.historyList)
        }
    }   /* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
    private FishingEquipRefreshAttrRResponse(s2c:FishingEquipRefreshAttrR_Fishing_S2C, args:any[], cmd:number = 22) {
        EntityDataParser.Ins.handleClientRewardAndCost(undefined, s2c.clientCost, false);
        FishingModule.Ins.updateFishingEquipInfo(s2c.fishEquip)
        if (args != null && args.length >= 1) {
            let callback: Function = args[0];
            if (callback != null)
                callback(s2c);
        }

    }   /* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
    private FishingEquipSaveAttrRResponse(s2c:FishingEquipSaveAttrR_Fishing_S2C, args:any[], cmd:number = 24) {
        FishingModule.Ins.updateFishingEquipInfo(s2c.fishEquip)
        if (args != null && args.length >= 1) {
            let callback: Function = args[0];
            if (callback != null)
                callback(s2c);
        }
    }   /* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
    private FishingToGroundRResponse(s2c:FishingToGroundR_Fishing_S2C, args:any[], cmd:number = 26) {
        FishingModule.Ins.updateFishingInfo(s2c.fishingInfo)
    }   /* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
    private ActiveHandBookRResponse(s2c:ActiveHandBookR_Fishing_S2C, args:any[], cmd:number = 31) {
		FishingModule.Ins.updateFishingInfo(s2c.fishingInfo)
		if (s2c.err == 0) {
			FishingModule.Ins.dispatchEvent(FishingEventType.FishingHandBookUpdate, args)
			NoticeMgr.Ins.updateNotice(NoticeType.FishingHandBookEntrance)
		}
    }	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private FishingDailyTaskCommitRResponse(s2c:FishingDailyTaskCommitR_Fishing_S2C, args:any[], cmd:number = 28) {
		FishingModule.Ins.updateFishingInfo(s2c.fishingInfo)
		FishingModule.Ins.dispatchEvent(FishingEventType.FishingCommitOrderSuccess)
		FishingModule.Ins.pauseHostFishing = false

		MsgUtils.Ins.addMidMsg(i18n("提交订单成功"))
	}

	// /* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	// private GetProgressRewardsRResponse(s2c:GetProgressRewardsR_Fishing_S2C, args:any[], cmd:number = 35) {

	// 	FishingModule.Ins.updateFishingInfo(s2c.fishingInfo)
	// 	EntityDataParser.Ins.handleClientRewardAndCost(s2c.clientReward, undefined);
	// 	if (args != null && args.length >= 1) {
	// 		let callback: Function = args[0];
	// 		if (callback != null)
	// 			callback(s2c);
	// 	}

	// }	

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private SellFishRResponse(s2c:SellFishR_Fishing_S2C, args:any[], cmd:number = 16) {
		
		if (args != null && args.length >= 1) {
			if(args[1]){
				FishingModule.Ins.delayHandleReward(s2c.clientReward, args[2])
			}else{
				let basePrice = args[2];
				if(basePrice){
					EntityDataParser.Ins.handleClientRewardAndCost(s2c.clientReward, undefined, false);
	
					let rewardList  = EntityDataParser.Ins.getRewardFromSClientReward(s2c.clientReward).rewardList;
	
					let critTimes = [];
	
					for (let i = 0; i < rewardList.entites.length; i++) {
						const element = rewardList.entites[i];
						let mul = 1;
						if(basePrice[i]){
							mul = element.num / basePrice[i][2];
						}
						critTimes.push(mul);
					}
					let viewData: ICommonRewardData = {
						entityList: rewardList,
						critTimes: critTimes,
					};
	
					UIMgr.Ins.open(CommonRewardView, UILayerType.View, viewData);
	
				}else{
					EntityDataParser.Ins.handleClientRewardAndCost(s2c.clientReward, undefined, true);
				}
			}
		}else{
			EntityDataParser.Ins.handleClientRewardAndCost(s2c.clientReward, undefined, true);
		}

		FishingModule.Ins.updateFishingInfo(s2c.fishingInfo)
		FishingModule.Ins.updateFishChanged(undefined, s2c.removeUuids);
		if (args != null && args.length >= 1) {
			let callback: Function = args[0];
			if (callback != null)
				callback(s2c);
		}
		FishingModule.Ins.pauseHostFishing = false
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private PlaceFishRResponse(s2c:PlaceFishR_Fishing_S2C, args:any[], cmd:number = 18) {

		FishingModule.Ins.updateFishingInfo(s2c.fishingInfo)
		FishingModule.Ins.updateFishChanged(s2c.fishList);
		
		if (args != null && args.length >= 1) {
			let callback: Function = args[0];
			if (callback != null)
				callback(s2c);
		}
		FishingModule.Ins.pauseHostFishing = false
		FishingModule.Ins.hasNewBoxFish = true;
		MsgUtils.Ins.addMidMsg(i18n("已放入置物坊"));
	

	}	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private GetFishListRResponse(s2c:GetFishListR_Fishing_S2C, args:any[], cmd:number = 35) {


		FishingModule.Ins.updateFishList(s2c)

	}	
	
	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private BuyPowerRResponse(s2c:BuyPowerR_Fishing_S2C, args:any[], cmd:number = 39) {
		FishingModule.Ins.fishingInfo.power = s2c.powerInfo.power;
		FishingModule.Ins.fishingInfo.recoverDt = s2c.powerInfo.recoverDt;
		EntityDataParser.Ins.handleClientRewardAndCost(undefined, s2c.clientCost, true);
		FishingModule.Ins.dispatchEvent(FishingEventType.FishingInfoUpdate)

	}	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private GetHandbookTargetRewardRResponse(s2c:GetHandbookTargetRewardR_Fishing_S2C, args:any[], cmd:number = 41) {
		if (s2c.targetList) {
			FishingModule.Ins.fishingInfo.targetList = s2c.targetList;
		}
		EntityDataParser.Ins.handleClientRewardAndCost(s2c.clientReward, null);
		FishingModule.Ins.dispatchEvent(FishingEventType.GetHandbookTargetRewardRResponse);
		NoticeMgr.Ins.updateNotice(NoticeType.FishingHandBookEntranceNew);
	}	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private UpgradeFishingLevelRResponse(s2c:UpgradeFishingLevelR_Fishing_S2C, args:any[], cmd:number = 43) {
		FishingModule.Ins.updateFishingInfo(s2c.fishingInfo)
		if (args != null && args.length >= 1) {
			let callback: Function = args[0];
			if (callback != null)
				callback(s2c);
		}

	}	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private GetPowerInfoRResponse(s2c:GetPowerInfoR_Fishing_S2C, args:any[], cmd:number = 45) {
		if (s2c.err > 0) {
			this._s.showError(this._m, cmd, s2c.err);
			return;
		}

		FishingModule.Ins.updatePowerInfo(s2c.power, s2c.recoverDt);
	}


}