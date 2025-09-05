// 此代码自动生成,只允许修改处理方法. @version:24;
import { GetHeroArtifactInfo_HeroArtifact_C2S, GetHeroArtifactInfoR_HeroArtifact_S2C, HeroArtifactPutOn_HeroArtifact_C2S, HeroArtifactPutOnR_HeroArtifact_S2C, HeroArtifactPutDown_HeroArtifact_C2S, HeroArtifactPutDownR_HeroArtifact_S2C, HeroArtifactListP_HeroArtifact_S2C, ArtifactHistoryInfo_HeroArtifact_S2C, ArtifactHistoryListP_HeroArtifact_S2C, SlotUuidInfo_HeroArtifact_S2C, HeroArtifactNewUpStar_HeroArtifact_C2S, HeroArtifactNewUpStarR_HeroArtifact_S2C, HeroArtifactRollback_HeroArtifact_C2S, HeroArtifactRollbackR_HeroArtifact_S2C, HeroArtifactRollbackPreview_HeroArtifact_C2S, HeroArtifactRollbackPreviewR_HeroArtifact_S2C, HeroArtifactCommonInfo_HeroArtifact_S2C, GetHeroArtifactStarPoint_HeroArtifact_C2S, GetHeroArtifactStarPointR_HeroArtifact_S2C, UpGradeHeroArtifact_HeroArtifact_C2S, UpGradeHeroArtifactR_HeroArtifact_S2C, UpSectionHeroArtifact_HeroArtifact_C2S, UpSectionHeroArtifactR_HeroArtifact_S2C, HeroArtifactLockSlot_HeroArtifact_S2C, HeroArtifactBaptize_HeroArtifact_C2S, HeroArtifactBaptizeR_HeroArtifact_S2C, HeroArtifactBaptizeExchange_HeroArtifact_C2S, HeroArtifactBaptizeExchangeR_HeroArtifact_S2C, HeroArtifactBaptizeReset_HeroArtifact_C2S, HeroArtifactBaptizeResetR_HeroArtifact_S2C, HeroArtifactBaptizeUp_HeroArtifact_C2S, HeroArtifactBaptizeUpR_HeroArtifact_S2C, HeroArtifactBaptizeAdvanced_HeroArtifact_C2S, HeroArtifactBaptizeAdvancedR_HeroArtifact_S2C } from "../proto/HeroArtifactProto";
import { SocketMgr } from "../../extension/socket/SocketMgr";
import { EntityDataParser } from "../../module/common/entites/EntityDataParser";
import { HeroArtifactModule } from "../../module/hero_artifact/HeroArtifactModule";
import { PopMgr } from "../../core/popMessage/PopMgr";
import { HeroArtifactEventType } from "../../module/hero_artifact/types/HeroArtifactEventType";
import { UIMgr } from "../../core/manager/UIMgr";
import { HeroEquipMainView } from "../../module/heroEquip/HeroEquipMainView";
import { HeroArtifactDefine } from "../define/HeroArtifactDefine";
import { CommonRewardView } from "../../module/common/entites/view/CommonRewardView";
import { ICommonRewardData } from "../../module/common/entites/view/ICommonRewardData";
import { UILayerType } from "../../extension/view/types/UILayerType";


export class HeroArtifactProxy {
	private static m_Ins:HeroArtifactProxy;
	public static get Ins():HeroArtifactProxy {
		if (this.m_Ins == null) {
			this.m_Ins = new HeroArtifactProxy();
		}
		return this.m_Ins;
	}

	private _m:number = 25;
	private _s:SocketMgr = SocketMgr.Ins;

	public constructor() {
		this._s.registerModuleName(this._m, "HeroArtifactProxy");
		this._s.register(this._m, 1, "GetHeroArtifactInfo", GetHeroArtifactInfo_HeroArtifact_C2S, null);
		this._s.register(this._m, 2, "GetHeroArtifactInfoR", GetHeroArtifactInfoR_HeroArtifact_S2C, HeroArtifactDefine.GetHeroArtifactInfoR_HeroArtifact_S2C_Def, this.GetHeroArtifactInfoRResponse.bind(this));
		this._s.register(this._m, 3, "HeroArtifactPutOn", HeroArtifactPutOn_HeroArtifact_C2S, HeroArtifactDefine.HeroArtifactPutOn_HeroArtifact_C2S_Def);
		this._s.register(this._m, 4, "HeroArtifactPutOnR", HeroArtifactPutOnR_HeroArtifact_S2C, HeroArtifactDefine.HeroArtifactPutOnR_HeroArtifact_S2C_Def, this.HeroArtifactPutOnRResponse.bind(this));
		this._s.register(this._m, 5, "HeroArtifactPutDown", HeroArtifactPutDown_HeroArtifact_C2S, HeroArtifactDefine.HeroArtifactPutDown_HeroArtifact_C2S_Def);
		this._s.register(this._m, 6, "HeroArtifactPutDownR", HeroArtifactPutDownR_HeroArtifact_S2C, HeroArtifactDefine.HeroArtifactPutDownR_HeroArtifact_S2C_Def, this.HeroArtifactPutDownRResponse.bind(this));
		this._s.register(this._m, 7, "HeroArtifactListP", HeroArtifactListP_HeroArtifact_S2C, HeroArtifactDefine.HeroArtifactListP_HeroArtifact_S2C_Def, this.HeroArtifactListPPush.bind(this));
		this._s.register(this._m, 8, "ArtifactHistoryInfo", ArtifactHistoryInfo_HeroArtifact_S2C, HeroArtifactDefine.ArtifactHistoryInfo_HeroArtifact_S2C_Def);
		this._s.register(this._m, 9, "ArtifactHistoryListP", ArtifactHistoryListP_HeroArtifact_S2C, HeroArtifactDefine.ArtifactHistoryListP_HeroArtifact_S2C_Def, this.ArtifactHistoryListPPush.bind(this));
		this._s.register(this._m, 10, "SlotUuidInfo", SlotUuidInfo_HeroArtifact_S2C, HeroArtifactDefine.SlotUuidInfo_HeroArtifact_S2C_Def);
		this._s.register(this._m, 11, "HeroArtifactNewUpStar", HeroArtifactNewUpStar_HeroArtifact_C2S, HeroArtifactDefine.HeroArtifactNewUpStar_HeroArtifact_C2S_Def);
		this._s.register(this._m, 12, "HeroArtifactNewUpStarR", HeroArtifactNewUpStarR_HeroArtifact_S2C, HeroArtifactDefine.HeroArtifactNewUpStarR_HeroArtifact_S2C_Def, this.HeroArtifactNewUpStarRResponse.bind(this));
		this._s.register(this._m, 13, "HeroArtifactRollback", HeroArtifactRollback_HeroArtifact_C2S, HeroArtifactDefine.HeroArtifactRollback_HeroArtifact_C2S_Def);
		this._s.register(this._m, 14, "HeroArtifactRollbackR", HeroArtifactRollbackR_HeroArtifact_S2C, HeroArtifactDefine.HeroArtifactRollbackR_HeroArtifact_S2C_Def, this.HeroArtifactRollbackRResponse.bind(this));
		this._s.register(this._m, 15, "HeroArtifactRollbackPreview", HeroArtifactRollbackPreview_HeroArtifact_C2S, HeroArtifactDefine.HeroArtifactRollbackPreview_HeroArtifact_C2S_Def);
		this._s.register(this._m, 16, "HeroArtifactRollbackPreviewR", HeroArtifactRollbackPreviewR_HeroArtifact_S2C, HeroArtifactDefine.HeroArtifactRollbackPreviewR_HeroArtifact_S2C_Def, this.HeroArtifactRollbackPreviewRResponse.bind(this));
		this._s.register(this._m, 17, "HeroArtifactCommonInfo", HeroArtifactCommonInfo_HeroArtifact_S2C, HeroArtifactDefine.HeroArtifactCommonInfo_HeroArtifact_S2C_Def);
		this._s.register(this._m, 18, "GetHeroArtifactStarPoint", GetHeroArtifactStarPoint_HeroArtifact_C2S, HeroArtifactDefine.GetHeroArtifactStarPoint_HeroArtifact_C2S_Def);
		this._s.register(this._m, 19, "GetHeroArtifactStarPointR", GetHeroArtifactStarPointR_HeroArtifact_S2C, HeroArtifactDefine.GetHeroArtifactStarPointR_HeroArtifact_S2C_Def, this.GetHeroArtifactStarPointRResponse.bind(this));
		this._s.register(this._m, 20, "UpGradeHeroArtifact", UpGradeHeroArtifact_HeroArtifact_C2S, HeroArtifactDefine.UpGradeHeroArtifact_HeroArtifact_C2S_Def);
		this._s.register(this._m, 21, "UpGradeHeroArtifactR", UpGradeHeroArtifactR_HeroArtifact_S2C, HeroArtifactDefine.UpGradeHeroArtifactR_HeroArtifact_S2C_Def, this.UpGradeHeroArtifactRResponse.bind(this));
		this._s.register(this._m, 22, "UpSectionHeroArtifact", UpSectionHeroArtifact_HeroArtifact_C2S, HeroArtifactDefine.UpSectionHeroArtifact_HeroArtifact_C2S_Def);
		this._s.register(this._m, 23, "UpSectionHeroArtifactR", UpSectionHeroArtifactR_HeroArtifact_S2C, HeroArtifactDefine.UpSectionHeroArtifactR_HeroArtifact_S2C_Def, this.UpSectionHeroArtifactRResponse.bind(this));
		this._s.register(this._m, 24, "HeroArtifactLockSlot", HeroArtifactLockSlot_HeroArtifact_S2C, HeroArtifactDefine.HeroArtifactLockSlot_HeroArtifact_S2C_Def);
		this._s.register(this._m, 25, "HeroArtifactBaptize", HeroArtifactBaptize_HeroArtifact_C2S, HeroArtifactDefine.HeroArtifactBaptize_HeroArtifact_C2S_Def);
		this._s.register(this._m, 26, "HeroArtifactBaptizeR", HeroArtifactBaptizeR_HeroArtifact_S2C, HeroArtifactDefine.HeroArtifactBaptizeR_HeroArtifact_S2C_Def, this.HeroArtifactBaptizeRResponse.bind(this));
		this._s.register(this._m, 27, "HeroArtifactBaptizeExchange", HeroArtifactBaptizeExchange_HeroArtifact_C2S, HeroArtifactDefine.HeroArtifactBaptizeExchange_HeroArtifact_C2S_Def);
		this._s.register(this._m, 28, "HeroArtifactBaptizeExchangeR", HeroArtifactBaptizeExchangeR_HeroArtifact_S2C, HeroArtifactDefine.HeroArtifactBaptizeExchangeR_HeroArtifact_S2C_Def, this.HeroArtifactBaptizeExchangeRResponse.bind(this));
		this._s.register(this._m, 29, "HeroArtifactBaptizeReset", HeroArtifactBaptizeReset_HeroArtifact_C2S, HeroArtifactDefine.HeroArtifactBaptizeReset_HeroArtifact_C2S_Def);
		this._s.register(this._m, 30, "HeroArtifactBaptizeResetR", HeroArtifactBaptizeResetR_HeroArtifact_S2C, HeroArtifactDefine.HeroArtifactBaptizeResetR_HeroArtifact_S2C_Def, this.HeroArtifactBaptizeResetRResponse.bind(this));
		this._s.register(this._m, 31, "HeroArtifactBaptizeUp", HeroArtifactBaptizeUp_HeroArtifact_C2S, HeroArtifactDefine.HeroArtifactBaptizeUp_HeroArtifact_C2S_Def);
		this._s.register(this._m, 32, "HeroArtifactBaptizeUpR", HeroArtifactBaptizeUpR_HeroArtifact_S2C, HeroArtifactDefine.HeroArtifactBaptizeUpR_HeroArtifact_S2C_Def, this.HeroArtifactBaptizeUpRResponse.bind(this));
		this._s.register(this._m, 33, "HeroArtifactBaptizeAdvanced", HeroArtifactBaptizeAdvanced_HeroArtifact_C2S, HeroArtifactDefine.HeroArtifactBaptizeAdvanced_HeroArtifact_C2S_Def);
		this._s.register(this._m, 34, "HeroArtifactBaptizeAdvancedR", HeroArtifactBaptizeAdvancedR_HeroArtifact_S2C, HeroArtifactDefine.HeroArtifactBaptizeAdvancedR_HeroArtifact_S2C_Def, this.HeroArtifactBaptizeAdvancedRResponse.bind(this));
	}
	public GetHeroArtifactInfoRequest(args?:any[]) {
		this._s.send(this._m, 1, null, args);
	}

	public HeroArtifactPutOnRequest(c2s:HeroArtifactPutOn_HeroArtifact_C2S, args?:any[]) {
		this._s.send(this._m, 3, c2s, args);
	}

	public HeroArtifactPutDownRequest(c2s:HeroArtifactPutDown_HeroArtifact_C2S, args?:any[]) {
		this._s.send(this._m, 5, c2s, args);
	}

	// 升星		
	public HeroArtifactNewUpStarRequest(c2s:HeroArtifactNewUpStar_HeroArtifact_C2S, args?:any[]) {
		this._s.send(this._m, 11, c2s, args);
	}

	// 英雄回退		
	public HeroArtifactRollbackRequest(c2s:HeroArtifactRollback_HeroArtifact_C2S, args?:any[]) {
		this._s.send(this._m, 13, c2s, args);
	}

	public HeroArtifactRollbackPreviewRequest(c2s:HeroArtifactRollbackPreview_HeroArtifact_C2S, args?:any[]) {
		this._s.send(this._m, 15, c2s, args);
	}

	// 获取星级积分		
	public GetHeroArtifactStarPointRequest(c2s:GetHeroArtifactStarPoint_HeroArtifact_C2S, args?:any[]) {
		this._s.send(this._m, 18, c2s, args);
	}

	// 风物志升级		
	public UpGradeHeroArtifactRequest(c2s:UpGradeHeroArtifact_HeroArtifact_C2S, args?:any[]) {
		this._s.send(this._m, 20, c2s, args);
	}

	// 风物志升阶		
	public UpSectionHeroArtifactRequest(c2s:UpSectionHeroArtifact_HeroArtifact_C2S, args?:any[]) {
		this._s.send(this._m, 22, c2s, args);
	}

	// 风物志洗练		
	public HeroArtifactBaptizeRequest(c2s:HeroArtifactBaptize_HeroArtifact_C2S, args?:any[]) {
		this._s.send(this._m, 25, c2s, args);
	}

	// 风物志洗练属性交换		
	public HeroArtifactBaptizeExchangeRequest(c2s:HeroArtifactBaptizeExchange_HeroArtifact_C2S, args?:any[]) {
		this._s.send(this._m, 27, c2s, args);
	}

	// 风物志洗练重置		
	public HeroArtifactBaptizeResetRequest(c2s:HeroArtifactBaptizeReset_HeroArtifact_C2S, args?:any[]) {
		this._s.send(this._m, 29, c2s, args);
	}

	// 风物志洗练属性升级		
	public HeroArtifactBaptizeUpRequest(c2s:HeroArtifactBaptizeUp_HeroArtifact_C2S, args?:any[]) {
		this._s.send(this._m, 31, c2s, args);
	}

	// 风物志洗练属性升阶		
	public HeroArtifactBaptizeAdvancedRequest(c2s:HeroArtifactBaptizeAdvanced_HeroArtifact_C2S, args?:any[]) {
		this._s.send(this._m, 33, c2s, args);
	}

	//*************************************************************/
	//	以上代码由工具生成，将自动覆盖，禁止在上方区域内写代码 !!!
	//	以上代码由工具生成，将自动覆盖，禁止在上方区域内写代码 !!!
	//	以上代码由工具生成，将自动覆盖，禁止在上方区域内写代码 !!!
	//*************************************************************/@EndFlag



	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private GetHeroArtifactInfoRResponse(s2c:GetHeroArtifactInfoR_HeroArtifact_S2C, args:any[], cmd:number = 2) {

		HeroArtifactModule.Ins.updateArtifactByList(s2c.heroArtifactList);
		HeroArtifactModule.Ins.updateHistoryByList(s2c.historyList);
		HeroArtifactModule.Ins.updateCommonInfo(s2c.commonInfo)
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private HeroArtifactPutOnRResponse(s2c:HeroArtifactPutOnR_HeroArtifact_S2C, args:any[], cmd:number = 4) {

		PopMgr.Ins.show(i18n('穿戴成功'))
		//HeroArtifactModule.Ins.updateArtifactByList(s2c.heroArtifactList);
		UIMgr.Ins.updateView(HeroEquipMainView)
		HeroArtifactModule.Ins.heroArtifactPutOnAndDownCallBack(s2c.heroArtifactList, HeroArtifactEventType.ToyPutOnAndDown, args)
		if (args[0] instanceof Function) args[0](s2c);
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private HeroArtifactPutDownRResponse(s2c:HeroArtifactPutDownR_HeroArtifact_S2C, args:any[], cmd:number = 6) {

		PopMgr.Ins.show(i18n('卸下成功'))
		UIMgr.Ins.updateView(HeroEquipMainView)
		//HeroArtifactModule.Ins.updateArtifactByList(s2c.heroArtifactList);
		HeroArtifactModule.Ins.heroArtifactPutOnAndDownCallBack(s2c.heroArtifactList, HeroArtifactEventType.ToyPutOnAndDown, args,)
		if (args[0] instanceof Function) args[0](s2c);
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	// 增量更新
	private HeroArtifactListPPush(s2c:HeroArtifactListP_HeroArtifact_S2C, args:any[]) {
		HeroArtifactModule.Ins.updateArtifactByList(s2c.heroArtifactList);
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	// 增量更新
	private ArtifactHistoryListPPush(s2c:ArtifactHistoryListP_HeroArtifact_S2C, args:any[]) {
		HeroArtifactModule.Ins.updateHistoryByList(s2c.historyList);
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private HeroArtifactNewUpStarRResponse(s2c:HeroArtifactNewUpStarR_HeroArtifact_S2C, args:any[], cmd:number = 12) {

		EntityDataParser.Ins.handleClientRewardAndCost(s2c.clientReward, s2c.clientCost, false);
		//HeroArtifactModule.Ins.updateArtifactByList(s2c.heroArtifactList);

		HeroArtifactModule.Ins.heroArtifactPutOnAndDownCallBack(s2c.heroArtifactList, HeroArtifactEventType.ToyUpStar, args)

		if (args[0] instanceof Function) args[0](s2c);
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private HeroArtifactRollbackRResponse(s2c:HeroArtifactRollbackR_HeroArtifact_S2C, args:any[], cmd:number = 14) {

		EntityDataParser.Ins.handleClientRewardAndCost(s2c.clientReward, s2c.clientCost, false);
		let rewardList = EntityDataParser.Ins.getRewardFromSClientReward(s2c.clientReward);
		let data: ICommonRewardData = {
			entityList: rewardList.rewardList,
			noShowToyGetView: true
		}
		UIMgr.Ins.open(CommonRewardView, UILayerType.View, data)


		HeroArtifactModule.Ins.updateArtifactByList(s2c.heroArtifactList, HeroArtifactEventType.ToyResetSuccsee);
		if (args[0] instanceof Function) args[0](s2c);
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private HeroArtifactRollbackPreviewRResponse(s2c:HeroArtifactRollbackPreviewR_HeroArtifact_S2C, args:any[], cmd:number = 16) {
		HeroArtifactModule.Ins.dispatchEvent(HeroArtifactEventType.ToyResetPre, s2c.rewardPreview)
		if (args[0] instanceof Function) args[0](s2c);
	}	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private GetHeroArtifactStarPointRResponse(s2c:GetHeroArtifactStarPointR_HeroArtifact_S2C, args:any[], cmd:number = 19) {


		HeroArtifactModule.Ins.heroArtifactStarPointCallback(s2c.commonInfo, args);
		if (args[1] instanceof Function) args[1]();
	}	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private UpGradeHeroArtifactRResponse(s2c:UpGradeHeroArtifactR_HeroArtifact_S2C, args:any[], cmd:number = 21) {

		EntityDataParser.Ins.handleClientRewardAndCost(undefined, s2c.clientCost, false);
		HeroArtifactModule.Ins.updateArtifactByList(s2c.heroArtifactList);
		HeroArtifactModule.Ins.dispatchEvent(HeroArtifactEventType.ToyUpGrade, [s2c, args]);
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private UpSectionHeroArtifactRResponse(s2c:UpSectionHeroArtifactR_HeroArtifact_S2C, args:any[], cmd:number = 23) {

		EntityDataParser.Ins.handleClientRewardAndCost(undefined, s2c.clientCost, false);
		HeroArtifactModule.Ins.updateArtifactByList(s2c.heroArtifactList);
		HeroArtifactModule.Ins.dispatchEvent(HeroArtifactEventType.ToyUpSection, [s2c, args]);
	}	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private HeroArtifactBaptizeRResponse(s2c:HeroArtifactBaptizeR_HeroArtifact_S2C, args:any[], cmd:number = 26) {
		EntityDataParser.Ins.handleClientRewardAndCost(undefined, s2c.clientCost, false);
		HeroArtifactModule.Ins.updateArtifactByList(s2c.heroArtifactList);
		HeroArtifactModule.Ins.dispatchEvent(HeroArtifactEventType.HeroArtifactBaptizeRResponse, s2c, args);



	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private HeroArtifactBaptizeExchangeRResponse(s2c:HeroArtifactBaptizeExchangeR_HeroArtifact_S2C, args:any[], cmd:number = 28) {

		HeroArtifactModule.Ins.updateArtifactByList(s2c.heroArtifactList);
		EntityDataParser.Ins.handleClientRewardAndCost(undefined, s2c.clientCost, false);

		// 交换时至少有一个风物志有洗练属性，当前规则下，有洗练次数的一定有属性
		let leftToyInfo = args[0];
		let rightToyInfo = args[1];
		if (!leftToyInfo || !rightToyInfo) return;
		let leftUuid = leftToyInfo.uuid

		let findRightUuid = "";
		let findUuid = "";
		if (leftToyInfo.baptizeAttr?.length) {
			let tempUuid: string = "";
			// 原风物志有洗练属性（若另一个风物志没有洗练属性，后端会将原风物志放进堆叠）
			for (let i = 0; i < s2c.heroArtifactList.length; ++i) {
				let temp = s2c.heroArtifactList.get(i);
				if (temp.num <= 0) continue;

				//若没有堆叠变化
				if (temp.uuid == leftUuid) {
					tempUuid = temp.uuid
					break;
				} else if (!temp.baptizeAttr?.length) {
					//若产生堆叠变化 左边或右边没属性 这里只有右边会没属性
					// 1。 左右code不同 list只会有一个和源code相同的（堆叠了）
					// 2.  左右code相同， list有2个同code的 一个有属性是右边的（不会进来这里）  一个没属性 是左边堆叠起来的
					if (temp.code == leftToyInfo.code) {
						tempUuid = temp.uuid;
					}
				}
			}

			findUuid = tempUuid
		} else {
			// 原风物志没有洗练属性，则洗练后有属性的那个必定是当前风物志更新后的
			for (let i = 0; i < s2c.heroArtifactList.length; ++i) {
				let artifact = s2c.heroArtifactList.get(i);
				if (artifact.baptizeAttr?.length) {
					findUuid = artifact.uuid;
					break;
				}
			}
			if (!findUuid) {
				findUuid = leftToyInfo.uuid
			}
		}
		
		if (rightToyInfo.baptizeAttr?.length) {
			let tempUuid: string = "";
			// 原风物志有洗练属性（若另一个风物志没有洗练属性，后端会将原风物志放进堆叠）
			for (let i = 0; i < s2c.heroArtifactList.length; ++i) {
				let temp = s2c.heroArtifactList.get(i);
				if (temp.num <= 0) continue;

				//若没有堆叠变化
				if (temp.uuid == rightToyInfo.uuid) {
					tempUuid = temp.uuid
					break;
				} else if (!temp.baptizeAttr?.length) {
					//若产生堆叠变化 左边或右边没属性 这里只有右边会没属性
					// 1。 左右code不同 list只会有一个和源code相同的（堆叠了）
					// 2.  左右code相同， list有2个同code的 一个有属性是右边的（不会进来这里）  一个没属性 是左边堆叠起来的
					if (temp.code == rightToyInfo.code) {
						tempUuid = temp.uuid;
					}

				}
			}

			findRightUuid = tempUuid
		} else {
			// 原风物志没有洗练属性，则洗练后有属性的那个必定是当前风物志更新后的
			for (let i = 0; i < s2c.heroArtifactList.length; ++i) {
				let artifact = s2c.heroArtifactList.get(i);
				if (artifact.baptizeAttr?.length) {
					findRightUuid = artifact.uuid;
					break;
				}
			}
			if (!findRightUuid) {
				findRightUuid = rightToyInfo.uuid
			}
		}

		HeroArtifactModule.Ins.findtoyuuid = findRightUuid;
		HeroArtifactModule.Ins.dispatchEvent(HeroArtifactEventType.HeroArtifactBaptizeExchangeRResponse, s2c, findUuid);

	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private HeroArtifactBaptizeResetRResponse(s2c:HeroArtifactBaptizeResetR_HeroArtifact_S2C, args:any[], cmd:number = 30) {


		HeroArtifactModule.Ins.updateArtifactByList(s2c.heroArtifactList);
		HeroArtifactModule.Ins.dispatchEvent(HeroArtifactEventType.HeroArtifactBaptizeResetRResponse, s2c, args);
	}	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private HeroArtifactBaptizeUpRResponse(s2c:HeroArtifactBaptizeUpR_HeroArtifact_S2C, args:any[], cmd:number = 32) {
		EntityDataParser.Ins.handleClientRewardAndCost(undefined, s2c.clientCost, false);
		HeroArtifactModule.Ins.toyBatizeUpDataBack(s2c.heroArtifactList);

	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private HeroArtifactBaptizeAdvancedRResponse(s2c:HeroArtifactBaptizeAdvancedR_HeroArtifact_S2C, args:any[], cmd:number = 34) {
		EntityDataParser.Ins.handleClientRewardAndCost(undefined, s2c.clientCost, false);
		HeroArtifactModule.Ins.toyBatizeUpDataBack(s2c.heroArtifactList);


	}
}