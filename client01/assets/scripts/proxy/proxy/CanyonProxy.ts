// 此代码自动生成,只允许修改处理方法. @version:24;
import { COLOR_2_FONT_COLOR } from "../../core/constant/ClientEnum";
import { UIMgr } from "../../core/manager/UIMgr";
import { PopMgr } from "../../core/popMessage/PopMgr";
import { UserCacheMgr } from "../../core/userCache/UserCacheMgr";
import { SocketMgr } from "../../extension/socket/SocketMgr";
import { UILayerType } from "../../extension/view/types/UILayerType";
import { CanyonBuffRewardView } from "../../module/canyon/CanyonBuffRewardView";
import { CanyonMagicalListView } from "../../module/canyon/CanyonMagicalListView";
import { CanyonModule } from "../../module/canyon/CanyonModule";
import { CanyonSelectBuffView } from "../../module/canyon/CanyonSelectBuffView";
import { CanyonEventType } from "../../module/canyon/types/CanyonEventType";
import { CanyonMagicalListViewVo } from "../../module/canyon/vos/CanyonMagicalListViewVo";
import { ServerRewardList } from "../../module/common/entites/base/ServerRewardList";
import { EntityDataParser } from "../../module/common/entites/EntityDataParser";
import { IEntityParser } from "../../module/common/entites/parsers/IEntityParser";
import { CommonRewardView } from "../../module/common/entites/view/CommonRewardView";
import { ICommonRewardData } from "../../module/common/entites/view/ICommonRewardData";
import { CanyonBuff_Canyon_S2C, StageInfo_Canyon_S2C, ChallengeInfo_Canyon_S2C, GetCanyonInfo_Canyon_C2S, GetCanyonInfoR_Canyon_S2C, Challenge_Canyon_C2S, ChallengeR_Canyon_S2C, DealBattleResult_Canyon_C2S, DealBattleResultR_Canyon_S2C, Sweep_Canyon_C2S, SweepR_Canyon_S2C, ChooseBuff_Canyon_C2S, ChooseBuffR_Canyon_S2C, BuyCount_Canyon_C2S, BuyCountR_Canyon_S2C, PushStageInfoP_Canyon_S2C, PushBuffPoolP_Canyon_S2C, EnterInto_Canyon_C2S, EnterIntoR_Canyon_S2C, BuffPool_Canyon_S2C, CanyonInfo_Canyon_S2C, ReceiveRewards_Canyon_C2S, ReceiveRewardsR_Canyon_S2C, CanyonInfoP_Canyon_S2C, CanyonLastestRewardInfo_Canyon_S2C, FixHero_Canyon_C2S, FixHeroR_Canyon_S2C, CanyonRewardType_Canyon_Enum, BuffModificationP_Canyon_S2C, DealSweepBuff_Canyon_C2S, DealSweepBuffR_Canyon_S2C, ChooseBuffByOneKey_Canyon_C2S, ChooseBuffByOneKeyR_Canyon_S2C } from "../proto/CanyonProto";
import { CanyonDefine } from "../define/CanyonDefine";


export class CanyonProxy {
	private static m_Ins:CanyonProxy;
	public static get Ins():CanyonProxy {
		if (this.m_Ins == null) {
			this.m_Ins = new CanyonProxy();
		}
		return this.m_Ins;
	}

	private _m:number = 71;
	private _s:SocketMgr = SocketMgr.Ins;

	public constructor() {
		this._s.registerModuleName(this._m, "CanyonProxy");
		this._s.register(this._m, 1, "CanyonBuff", CanyonBuff_Canyon_S2C, CanyonDefine.CanyonBuff_Canyon_S2C_Def);
		this._s.register(this._m, 2, "BuffPool", BuffPool_Canyon_S2C, CanyonDefine.BuffPool_Canyon_S2C_Def);
		this._s.register(this._m, 3, "CanyonLastestRewardInfo", CanyonLastestRewardInfo_Canyon_S2C, CanyonDefine.CanyonLastestRewardInfo_Canyon_S2C_Def);
		this._s.register(this._m, 4, "StageInfo", StageInfo_Canyon_S2C, CanyonDefine.StageInfo_Canyon_S2C_Def);
		this._s.register(this._m, 5, "ChallengeInfo", ChallengeInfo_Canyon_S2C, CanyonDefine.ChallengeInfo_Canyon_S2C_Def);
		this._s.register(this._m, 6, "CanyonInfo", CanyonInfo_Canyon_S2C, CanyonDefine.CanyonInfo_Canyon_S2C_Def);
		this._s.register(this._m, 7, "GetCanyonInfo", GetCanyonInfo_Canyon_C2S, null);
		this._s.register(this._m, 8, "GetCanyonInfoR", GetCanyonInfoR_Canyon_S2C, CanyonDefine.GetCanyonInfoR_Canyon_S2C_Def, this.GetCanyonInfoRResponse.bind(this));
		this._s.register(this._m, 9, "Challenge", Challenge_Canyon_C2S, null);
		this._s.register(this._m, 10, "ChallengeR", ChallengeR_Canyon_S2C, CanyonDefine.ChallengeR_Canyon_S2C_Def, this.ChallengeRResponse.bind(this), false, true);
		this._s.register(this._m, 11, "DealBattleResult", DealBattleResult_Canyon_C2S, null);
		this._s.register(this._m, 12, "DealBattleResultR", DealBattleResultR_Canyon_S2C, CanyonDefine.DealBattleResultR_Canyon_S2C_Def, this.DealBattleResultRResponse.bind(this), false, true);
		this._s.register(this._m, 13, "Sweep", Sweep_Canyon_C2S, null);
		this._s.register(this._m, 14, "SweepR", SweepR_Canyon_S2C, CanyonDefine.SweepR_Canyon_S2C_Def, this.SweepRResponse.bind(this));
		this._s.register(this._m, 15, "ChooseBuff", ChooseBuff_Canyon_C2S, CanyonDefine.ChooseBuff_Canyon_C2S_Def);
		this._s.register(this._m, 16, "ChooseBuffR", ChooseBuffR_Canyon_S2C, CanyonDefine.ChooseBuffR_Canyon_S2C_Def, this.ChooseBuffRResponse.bind(this));
		this._s.register(this._m, 17, "ReceiveRewards", ReceiveRewards_Canyon_C2S, CanyonDefine.ReceiveRewards_Canyon_C2S_Def);
		this._s.register(this._m, 18, "ReceiveRewardsR", ReceiveRewardsR_Canyon_S2C, CanyonDefine.ReceiveRewardsR_Canyon_S2C_Def, this.ReceiveRewardsRResponse.bind(this));
		this._s.register(this._m, 19, "BuyCount", BuyCount_Canyon_C2S, CanyonDefine.BuyCount_Canyon_C2S_Def);
		this._s.register(this._m, 20, "BuyCountR", BuyCountR_Canyon_S2C, CanyonDefine.BuyCountR_Canyon_S2C_Def, this.BuyCountRResponse.bind(this));
		this._s.register(this._m, 21, "PushStageInfoP", PushStageInfoP_Canyon_S2C, CanyonDefine.PushStageInfoP_Canyon_S2C_Def, this.PushStageInfoPPush.bind(this));
		this._s.register(this._m, 22, "PushBuffPoolP", PushBuffPoolP_Canyon_S2C, CanyonDefine.PushBuffPoolP_Canyon_S2C_Def, this.PushBuffPoolPPush.bind(this));
		this._s.register(this._m, 23, "EnterInto", EnterInto_Canyon_C2S, CanyonDefine.EnterInto_Canyon_C2S_Def);
		this._s.register(this._m, 24, "EnterIntoR", EnterIntoR_Canyon_S2C, CanyonDefine.EnterIntoR_Canyon_S2C_Def, this.EnterIntoRResponse.bind(this));
		this._s.register(this._m, 25, "CanyonInfoP", CanyonInfoP_Canyon_S2C, CanyonDefine.CanyonInfoP_Canyon_S2C_Def, this.CanyonInfoPPush.bind(this));
		this._s.register(this._m, 26, "FixHero", FixHero_Canyon_C2S, null);
		this._s.register(this._m, 27, "FixHeroR", FixHeroR_Canyon_S2C, CanyonDefine.FixHeroR_Canyon_S2C_Def, this.FixHeroRResponse.bind(this));
		this._s.register(this._m, 28, "BuffModificationP", BuffModificationP_Canyon_S2C, CanyonDefine.BuffModificationP_Canyon_S2C_Def, this.BuffModificationPPush.bind(this));
		this._s.register(this._m, 29, "DealSweepBuff", DealSweepBuff_Canyon_C2S, null);
		this._s.register(this._m, 30, "DealSweepBuffR", DealSweepBuffR_Canyon_S2C, CanyonDefine.DealSweepBuffR_Canyon_S2C_Def, this.DealSweepBuffRResponse.bind(this));
		this._s.register(this._m, 31, "ChooseBuffByOneKey", ChooseBuffByOneKey_Canyon_C2S, null);
		this._s.register(this._m, 32, "ChooseBuffByOneKeyR", ChooseBuffByOneKeyR_Canyon_S2C, CanyonDefine.ChooseBuffByOneKeyR_Canyon_S2C_Def, this.ChooseBuffByOneKeyRResponse.bind(this));
	}
	public GetCanyonInfoRequest(args?:any[]) {
		this._s.send(this._m, 7, null, args);
	}

	// 挑战本关时调用，不推进关卡		 开战		
	public ChallengeRequest(args?:any[]) {
		this._s.send(this._m, 9, null, args);
	}

	// Challenge调用完后客户端动画播完后调用，用于推进关卡		
	public DealBattleResultRequest(args?:any[]) {
		this._s.send(this._m, 11, null, args);
	}

	// 扫荡		
	public SweepRequest(args?:any[]) {
		this._s.send(this._m, 13, null, args);
	}

	// 选择buff		
	public ChooseBuffRequest(c2s:ChooseBuff_Canyon_C2S, args?:any[]) {
		this._s.send(this._m, 15, c2s, args);
	}

	// 领奖励		
	public ReceiveRewardsRequest(c2s:ReceiveRewards_Canyon_C2S, args?:any[]) {
		this._s.send(this._m, 17, c2s, args);
	}

	// 买次数		
	public BuyCountRequest(c2s:BuyCount_Canyon_C2S, args?:any[]) {
		this._s.send(this._m, 19, c2s, args);
	}

	// 进入玩法		
	public EnterIntoRequest(c2s:EnterInto_Canyon_C2S, args?:any[]) {
		this._s.send(this._m, 23, c2s, args);
	}

	// 固定英雄协议		
	public FixHeroRequest(args?:any[]) {
		this._s.send(this._m, 26, null, args);
	}

	// 扫荡完选择buff前调用		
	public DealSweepBuffRequest(args?:any[]) {
		this._s.send(this._m, 29, null, args);
	}

	// 一键选择buff		
	public ChooseBuffByOneKeyRequest(args?:any[]) {
		this._s.send(this._m, 31, null, args);
	}

	//*************************************************************/
	//	以上代码由工具生成，将自动覆盖，禁止在上方区域内写代码 !!!
	//	以上代码由工具生成，将自动覆盖，禁止在上方区域内写代码 !!!
	//	以上代码由工具生成，将自动覆盖，禁止在上方区域内写代码 !!!
	//*************************************************************/@EndFlag



	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	// 自动选择buff下推
	private BuffModificationPPush(s2c:BuffModificationP_Canyon_S2C, args:any[]) {
		let module = CanyonModule.Ins;
		module.updateBuff({ poolList: s2c.poolList, buffList: s2c.buffList }, s2c.buff);
	}

	// 模块信息下推
	private CanyonInfoPPush(s2c:CanyonInfoP_Canyon_S2C, args:any[]) {
		let module = CanyonModule.Ins;
		module.stageInfo = s2c.canyonInfo.stageInfo;
		module.updateBuff(s2c.canyonInfo.challengeInfo);
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private GetCanyonInfoRResponse(s2c:GetCanyonInfoR_Canyon_S2C, args:any[], cmd:number = 8) {


		let module = CanyonModule.Ins;
		module.stageInfo = s2c.canyonInfo.stageInfo;
		module.updateBuff(s2c.canyonInfo.challengeInfo);
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private ChallengeRResponse(s2c:ChallengeR_Canyon_S2C, args:any[], cmd:number = 10) {
		if (s2c.err > 0) {
			this._s.showError(this._m, cmd, s2c.err);
			CanyonModule.Ins.dispatchEvent(CanyonEventType.ChallengeRErr, args);
			return;
		}

		let module = CanyonModule.Ins;
		module.stageInfo = s2c.canyonInfo.stageInfo;
		module.updateBuff(s2c.canyonInfo.challengeInfo);

		module.dispatchEvent(CanyonEventType.ChallengeRResponse, args);
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private DealBattleResultRResponse(s2c:DealBattleResultR_Canyon_S2C, args:any[], cmd:number = 12) {
		if (s2c.err > 0) {
			this._s.showError(this._m, cmd, s2c.err);
			CanyonModule.Ins.dispatchEvent(CanyonEventType.DealBattleResultRErr, args);
			return;
		}

		let module = CanyonModule.Ins;
		module.stageInfo = s2c.canyonInfo.stageInfo;
		module.updateBuff(s2c.canyonInfo.challengeInfo);

		let cb = args[0];
		cb && cb();
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private SweepRResponse(s2c:SweepR_Canyon_S2C, args:any[], cmd:number = 14) {


		let module = CanyonModule.Ins;
		module.stageInfo = s2c.canyonInfo.stageInfo;
		module.updateBuff(s2c.canyonInfo.challengeInfo);

		// 生成 ServerRewardList供奖励界面展示用
		let serverRewardList: ServerRewardList = new ServerRewardList();
		let rewardList = EntityDataParser.Ins.getRewardFromSClientReward(s2c.clientReward);
		rewardList.parsers.forEach((parser: IEntityParser) => {
			serverRewardList.addParser(parser);
		});

		let sweepStageNum = args[0]?.["sweepStageNum"] ?? 0;

		if (serverRewardList?.rewardList?.length > 0) {
			// 打开奖励界面
			let viewData: ICommonRewardData = {
				entityList: serverRewardList.rewardList,
				sweepTip: i18n`扫荡结束，共通关${sweepStageNum}波关卡，获得以下奖励`,
			};
			UIMgr.Ins.open(CommonRewardView, UILayerType.View, viewData);
		}

		// 没有奖励则直接选择buff
		if (serverRewardList.length <= 0) {
			CanyonProxy.Ins.DealSweepBuffRequest([]);
		}

		// 入背包
		serverRewardList.handleClientReward(false);

		PopMgr.Ins.show(i18n("扫荡成功"));

		module.dispatchEvent(CanyonEventType.SweepRResponse);
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private ChooseBuffRResponse(s2c:ChooseBuffR_Canyon_S2C, args:any[], cmd:number = 16) {


		let module = CanyonModule.Ins;

		module.stageInfo = s2c.canyonInfo.stageInfo;
		module.updateBuff(s2c.canyonInfo.challengeInfo);

		module.dispatchEvent(CanyonEventType.ChooseBuffRResponse);
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private BuyCountRResponse(s2c:BuyCountR_Canyon_S2C, args:any[], cmd:number = 20) {


		let module = CanyonModule.Ins;
		module.stageInfo = s2c.canyonInfo.stageInfo;
		module.updateBuff(s2c.canyonInfo.challengeInfo);

		let buyCountCb = args[0]?.["buyCountCb"];
		buyCountCb && buyCountCb();

		EntityDataParser.Ins.handleClientRewardAndCost(null, s2c.clientCost, false);
	}

	// 下推关卡信息，每一次调挑战接口都会下推这个
	private PushStageInfoPPush(s2c:PushStageInfoP_Canyon_S2C, args:any[]) {
		let module = CanyonModule.Ins;
		module.stageInfo = s2c.stageInfo;
	}

	// 下推可选buff卡池
	private PushBuffPoolPPush(s2c:PushBuffPoolP_Canyon_S2C, args:any[]) {
		// 这个下推没用
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private EnterIntoRResponse(s2c:EnterIntoR_Canyon_S2C, args:any[], cmd:number = 24) {


		let module = CanyonModule.Ins;
		module.stageInfo = s2c.canyonInfo.stageInfo;
		module.updateBuff(s2c.canyonInfo.challengeInfo);

		UserCacheMgr.Ins.saveData(CanyonModule.EnterIntoCanyon, { EnterIntoCanyon: true });

		module.dispatchEvent(CanyonEventType.EnterIntoRResponse);
	}
	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private ReceiveRewardsRResponse(s2c:ReceiveRewardsR_Canyon_S2C, args:any[], cmd:number = 18) {


		let module = CanyonModule.Ins;
		module.stageInfo = s2c.canyonInfo.stageInfo;
		module.updateBuff(s2c.canyonInfo.challengeInfo);

		let c2s: ReceiveRewards_Canyon_C2S = args[0];

		if (c2s.rewardType == CanyonRewardType_Canyon_Enum.Special) {
			EntityDataParser.Ins.getRewardFromSClientReward(s2c.clientReward)?.handleClientReward();

			// 领取特殊奖励
			let viewVo: CanyonMagicalListViewVo = {
				clientReward: s2c.clientReward,
			};
			UIMgr.Ins.open(CanyonMagicalListView, UILayerType.View, viewVo);
		} else if (c2s.rewardType == CanyonRewardType_Canyon_Enum.Zero || c2s.rewardType == CanyonRewardType_Canyon_Enum.Total || c2s.rewardType == CanyonRewardType_Canyon_Enum.Ext) {
			// 领取普通或其他奖励
			EntityDataParser.Ins.handleClientRewardAndCost(s2c.clientReward);
		}

		module.dispatchEvent(CanyonEventType.ReceiveRewardsRResponse, c2s, s2c.clientReward);
	}
	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private FixHeroRResponse(s2c:FixHeroR_Canyon_S2C, args:any[], cmd:number = 27) {

	} /* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private DealSweepBuffRResponse(s2c:DealSweepBuffR_Canyon_S2C, args:any[], cmd:number = 30) {


		let module = CanyonModule.Ins;
		module.stageInfo = s2c.canyonInfo.stageInfo;
		module.updateBuff(s2c.canyonInfo.challengeInfo);
	} /* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private ChooseBuffByOneKeyRResponse(s2c:ChooseBuffByOneKeyR_Canyon_S2C, args:any[], cmd:number = 32) {


		let module = CanyonModule.Ins;
		module.stageInfo = s2c.canyonInfo.stageInfo;
		module.updateBuff(s2c.canyonInfo.challengeInfo);

		UIMgr.Ins.open(CanyonBuffRewardView, UILayerType.View);
		if (UIMgr.Ins.isOpenAndShowed(CanyonSelectBuffView)) {
			UIMgr.Ins.close(CanyonSelectBuffView, true);
		}
	}
}