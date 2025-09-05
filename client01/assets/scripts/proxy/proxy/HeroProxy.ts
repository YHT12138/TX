// 此代码自动生成,只允许修改处理方法. @version:24;
import { HeroCommonInfo_Hero_S2C, GetHeroLastestInfoR_Hero_S2C, GetHeroLastestInfo_Hero_C2S, GetHeroCommonInfoR_Hero_S2C, GetHeroCommonInfo_Hero_C2S, SingleHeroInfoP_Hero_S2C, HeroRollbackPreviewR_Hero_S2C, HeroRollbackPreview_Hero_C2S, HeroRollbackR_Hero_S2C, HeroRollback_Hero_C2S, HeroHistoryListP_Hero_S2C, HeroUpSectionR_Hero_S2C, HeroUpSection_Hero_C2S, HeroPutOnInfoP_Hero_S2C, HeroInfoP_Hero_S2C, HeroUpStarR_Hero_S2C, HeroUpStar_Hero_C2S, SlotUuidInfo_Hero_S2C, HeroChangeFormationR_Hero_S2C, HeroChangeFormation_Hero_C2S, HeroPutOnR_Hero_S2C, HeroPutOn_Hero_C2S, HeroUpGradeR_Hero_S2C, HeroUpGrade_Hero_C2S, GetHeroPutOnInfoR_Hero_S2C, GetHeroPutOnInfo_Hero_C2S, GetHeroInfoR_Hero_S2C, GetHeroInfo_Hero_C2S, HeroHistoryInfo_Hero_S2C, GetHeroStarHandBookReward_Hero_C2S, GetHeroStarHandBookRewardR_Hero_S2C, HeroPutDown_Hero_C2S, HeroPutDownR_Hero_S2C, GetHeroStarHandBookPoint_Hero_C2S, GetHeroStarHandBookPointR_Hero_S2C, AwakeHero_Hero_C2S, AwakeHeroR_Hero_S2C, TransformList_Hero_S2C, HeroTransformHistoryInfo_Hero_S2C, BindVoidHero_Hero_C2S, BindVoidHeroR_Hero_S2C, BindVoidHeroPreview_Hero_C2S, BindVoidHeroPreviewR_Hero_S2C, UnbindVoidHero_Hero_C2S, UnbindVoidHeroR_Hero_S2C, HeroFoster_Hero_C2S, HeroFosterR_Hero_S2C, HeroFosterUpGrade_Hero_C2S, HeroFosterUpGradeR_Hero_S2C, ConvertHeroPreviewP_Hero_S2C, HeroCommonInfoP_Hero_S2C } from "../proto/HeroProto";
import { SocketMgr } from "../../extension/socket/SocketMgr";
import { HeroModule } from "../../module/hero/HeroModule";
import { EntityDataParser } from "../../module/common/entites/EntityDataParser";
import { AudioMgr } from "../../extension/audio/AudioMgr";
import { AudioConfig } from "../../extension/audio/AudioConfig";
import { EHeroEventType } from "../../module/hero/types/EHeroEventType";
import { HeroDefine } from "../define/HeroDefine";
import { ChuangBoGuideCommentsType } from "../../core/utils/SDKMgrEvents";
import { HeroEquipModule } from "../../module/heroEquip/HeroEquipModule";


export class HeroProxy {
	private static m_Ins:HeroProxy;
	public static get Ins():HeroProxy {
		if (this.m_Ins == null) {
			this.m_Ins = new HeroProxy();
		}
		return this.m_Ins;
	}

	private _m:number = 7;
	private _s:SocketMgr = SocketMgr.Ins;

	public constructor() {
		this._s.registerModuleName(this._m, "HeroProxy");
		this._s.register(this._m, 1, "HeroHistoryInfo", HeroHistoryInfo_Hero_S2C, HeroDefine.HeroHistoryInfo_Hero_S2C_Def);
		this._s.register(this._m, 2, "HeroTransformHistoryInfo", HeroTransformHistoryInfo_Hero_S2C, HeroDefine.HeroTransformHistoryInfo_Hero_S2C_Def);
		this._s.register(this._m, 3, "GetHeroInfo", GetHeroInfo_Hero_C2S, null);
		this._s.register(this._m, 4, "GetHeroInfoR", GetHeroInfoR_Hero_S2C, HeroDefine.GetHeroInfoR_Hero_S2C_Def, this.GetHeroInfoRResponse.bind(this));
		this._s.register(this._m, 5, "GetHeroPutOnInfo", GetHeroPutOnInfo_Hero_C2S, null);
		this._s.register(this._m, 6, "GetHeroPutOnInfoR", GetHeroPutOnInfoR_Hero_S2C, HeroDefine.GetHeroPutOnInfoR_Hero_S2C_Def, this.GetHeroPutOnInfoRResponse.bind(this));
		this._s.register(this._m, 7, "HeroUpGrade", HeroUpGrade_Hero_C2S, HeroDefine.HeroUpGrade_Hero_C2S_Def);
		this._s.register(this._m, 8, "HeroUpGradeR", HeroUpGradeR_Hero_S2C, HeroDefine.HeroUpGradeR_Hero_S2C_Def, this.HeroUpGradeRResponse.bind(this), false, true);
		this._s.register(this._m, 9, "HeroPutOn", HeroPutOn_Hero_C2S, HeroDefine.HeroPutOn_Hero_C2S_Def);
		this._s.register(this._m, 10, "HeroPutOnR", HeroPutOnR_Hero_S2C, HeroDefine.HeroPutOnR_Hero_S2C_Def, this.HeroPutOnRResponse.bind(this));
		this._s.register(this._m, 11, "HeroPutDown", HeroPutDown_Hero_C2S, HeroDefine.HeroPutDown_Hero_C2S_Def);
		this._s.register(this._m, 12, "HeroPutDownR", HeroPutDownR_Hero_S2C, HeroDefine.HeroPutDownR_Hero_S2C_Def, this.HeroPutDownRResponse.bind(this));
		this._s.register(this._m, 13, "HeroChangeFormation", HeroChangeFormation_Hero_C2S, HeroDefine.HeroChangeFormation_Hero_C2S_Def);
		this._s.register(this._m, 14, "HeroChangeFormationR", HeroChangeFormationR_Hero_S2C, HeroDefine.HeroChangeFormationR_Hero_S2C_Def, this.HeroChangeFormationRResponse.bind(this));
		this._s.register(this._m, 15, "SlotUuidInfo", SlotUuidInfo_Hero_S2C, HeroDefine.SlotUuidInfo_Hero_S2C_Def);
		this._s.register(this._m, 16, "HeroUpStar", HeroUpStar_Hero_C2S, HeroDefine.HeroUpStar_Hero_C2S_Def);
		this._s.register(this._m, 17, "HeroUpStarR", HeroUpStarR_Hero_S2C, HeroDefine.HeroUpStarR_Hero_S2C_Def, this.HeroUpStarRResponse.bind(this));
		this._s.register(this._m, 18, "HeroInfoP", HeroInfoP_Hero_S2C, HeroDefine.HeroInfoP_Hero_S2C_Def, this.HeroInfoPPush.bind(this));
		this._s.register(this._m, 19, "HeroPutOnInfoP", HeroPutOnInfoP_Hero_S2C, HeroDefine.HeroPutOnInfoP_Hero_S2C_Def, this.HeroPutOnInfoPPush.bind(this));
		this._s.register(this._m, 20, "HeroUpSection", HeroUpSection_Hero_C2S, HeroDefine.HeroUpSection_Hero_C2S_Def);
		this._s.register(this._m, 21, "HeroUpSectionR", HeroUpSectionR_Hero_S2C, HeroDefine.HeroUpSectionR_Hero_S2C_Def, this.HeroUpSectionRResponse.bind(this));
		this._s.register(this._m, 22, "HeroHistoryListP", HeroHistoryListP_Hero_S2C, HeroDefine.HeroHistoryListP_Hero_S2C_Def, this.HeroHistoryListPPush.bind(this));
		this._s.register(this._m, 23, "HeroRollback", HeroRollback_Hero_C2S, HeroDefine.HeroRollback_Hero_C2S_Def);
		this._s.register(this._m, 24, "HeroRollbackR", HeroRollbackR_Hero_S2C, HeroDefine.HeroRollbackR_Hero_S2C_Def, this.HeroRollbackRResponse.bind(this));
		this._s.register(this._m, 25, "HeroRollbackPreview", HeroRollbackPreview_Hero_C2S, HeroDefine.HeroRollbackPreview_Hero_C2S_Def);
		this._s.register(this._m, 26, "HeroRollbackPreviewR", HeroRollbackPreviewR_Hero_S2C, HeroDefine.HeroRollbackPreviewR_Hero_S2C_Def, this.HeroRollbackPreviewRResponse.bind(this));
		this._s.register(this._m, 27, "SingleHeroInfoP", SingleHeroInfoP_Hero_S2C, HeroDefine.SingleHeroInfoP_Hero_S2C_Def, this.SingleHeroInfoPPush.bind(this));
		this._s.register(this._m, 28, "GetHeroCommonInfo", GetHeroCommonInfo_Hero_C2S, null);
		this._s.register(this._m, 29, "GetHeroCommonInfoR", GetHeroCommonInfoR_Hero_S2C, HeroDefine.GetHeroCommonInfoR_Hero_S2C_Def, this.GetHeroCommonInfoRResponse.bind(this));
		this._s.register(this._m, 30, "GetHeroLastestInfo", GetHeroLastestInfo_Hero_C2S, HeroDefine.GetHeroLastestInfo_Hero_C2S_Def);
		this._s.register(this._m, 31, "GetHeroLastestInfoR", GetHeroLastestInfoR_Hero_S2C, HeroDefine.GetHeroLastestInfoR_Hero_S2C_Def, this.GetHeroLastestInfoRResponse.bind(this));
		this._s.register(this._m, 32, "TransformList", TransformList_Hero_S2C, HeroDefine.TransformList_Hero_S2C_Def);
		this._s.register(this._m, 33, "HeroCommonInfo", HeroCommonInfo_Hero_S2C, HeroDefine.HeroCommonInfo_Hero_S2C_Def);
		this._s.register(this._m, 34, "GetHeroStarHandBookPoint", GetHeroStarHandBookPoint_Hero_C2S, HeroDefine.GetHeroStarHandBookPoint_Hero_C2S_Def);
		this._s.register(this._m, 35, "GetHeroStarHandBookPointR", GetHeroStarHandBookPointR_Hero_S2C, HeroDefine.GetHeroStarHandBookPointR_Hero_S2C_Def, this.GetHeroStarHandBookPointRResponse.bind(this));
		this._s.register(this._m, 36, "GetHeroStarHandBookReward", GetHeroStarHandBookReward_Hero_C2S, HeroDefine.GetHeroStarHandBookReward_Hero_C2S_Def);
		this._s.register(this._m, 37, "GetHeroStarHandBookRewardR", GetHeroStarHandBookRewardR_Hero_S2C, HeroDefine.GetHeroStarHandBookRewardR_Hero_S2C_Def, this.GetHeroStarHandBookRewardRResponse.bind(this));
		this._s.register(this._m, 38, "AwakeHero", AwakeHero_Hero_C2S, HeroDefine.AwakeHero_Hero_C2S_Def);
		this._s.register(this._m, 39, "AwakeHeroR", AwakeHeroR_Hero_S2C, HeroDefine.AwakeHeroR_Hero_S2C_Def, this.AwakeHeroRResponse.bind(this));
		this._s.register(this._m, 40, "BindVoidHero", BindVoidHero_Hero_C2S, HeroDefine.BindVoidHero_Hero_C2S_Def);
		this._s.register(this._m, 41, "BindVoidHeroR", BindVoidHeroR_Hero_S2C, HeroDefine.BindVoidHeroR_Hero_S2C_Def, this.BindVoidHeroRResponse.bind(this));
		this._s.register(this._m, 42, "BindVoidHeroPreview", BindVoidHeroPreview_Hero_C2S, HeroDefine.BindVoidHeroPreview_Hero_C2S_Def);
		this._s.register(this._m, 43, "BindVoidHeroPreviewR", BindVoidHeroPreviewR_Hero_S2C, HeroDefine.BindVoidHeroPreviewR_Hero_S2C_Def, this.BindVoidHeroPreviewRResponse.bind(this));
		this._s.register(this._m, 44, "UnbindVoidHero", UnbindVoidHero_Hero_C2S, HeroDefine.UnbindVoidHero_Hero_C2S_Def);
		this._s.register(this._m, 45, "UnbindVoidHeroR", UnbindVoidHeroR_Hero_S2C, HeroDefine.UnbindVoidHeroR_Hero_S2C_Def, this.UnbindVoidHeroRResponse.bind(this));
		this._s.register(this._m, 46, "ConvertHeroPreviewP", ConvertHeroPreviewP_Hero_S2C, HeroDefine.ConvertHeroPreviewP_Hero_S2C_Def, this.ConvertHeroPreviewPPush.bind(this));
		this._s.register(this._m, 47, "HeroCommonInfoP", HeroCommonInfoP_Hero_S2C, HeroDefine.HeroCommonInfoP_Hero_S2C_Def, this.HeroCommonInfoPPush.bind(this));
		this._s.register(this._m, 48, "HeroFoster", HeroFoster_Hero_C2S, HeroDefine.HeroFoster_Hero_C2S_Def);
		this._s.register(this._m, 49, "HeroFosterR", HeroFosterR_Hero_S2C, HeroDefine.HeroFosterR_Hero_S2C_Def, this.HeroFosterRResponse.bind(this));
		this._s.register(this._m, 50, "HeroFosterUpGrade", HeroFosterUpGrade_Hero_C2S, HeroDefine.HeroFosterUpGrade_Hero_C2S_Def);
		this._s.register(this._m, 51, "HeroFosterUpGradeR", HeroFosterUpGradeR_Hero_S2C, HeroDefine.HeroFosterUpGradeR_Hero_S2C_Def, this.HeroFosterUpGradeRResponse.bind(this));
	}
	// 获取英雄背包		
	public GetHeroInfoRequest(args?:any[]) {
		this._s.send(this._m, 3, null, args);
	}

	public GetHeroPutOnInfoRequest(args?:any[]) {
		this._s.send(this._m, 5, null, args);
	}

	// 英雄升级		
	public HeroUpGradeRequest(c2s:HeroUpGrade_Hero_C2S, args?:any[]) {
		this._s.send(this._m, 7, c2s, args);
	}

	// 英雄上阵		
	public HeroPutOnRequest(c2s:HeroPutOn_Hero_C2S, args?:any[]) {
		this._s.send(this._m, 9, c2s, args);
	}

	// 英雄下阵		
	public HeroPutDownRequest(c2s:HeroPutDown_Hero_C2S, args?:any[]) {
		this._s.send(this._m, 11, c2s, args);
	}

	// 更换阵型		
	public HeroChangeFormationRequest(c2s:HeroChangeFormation_Hero_C2S, args?:any[]) {
		this._s.send(this._m, 13, c2s, args);
	}

	public HeroUpStarRequest(c2s:HeroUpStar_Hero_C2S, args?:any[]) {
		this._s.send(this._m, 16, c2s, args);
	}

	// 升阶		
	public HeroUpSectionRequest(c2s:HeroUpSection_Hero_C2S, args?:any[]) {
		this._s.send(this._m, 20, c2s, args);
	}

	// 英雄回退		
	public HeroRollbackRequest(c2s:HeroRollback_Hero_C2S, args?:any[]) {
		this._s.send(this._m, 23, c2s, args);
	}

	public HeroRollbackPreviewRequest(c2s:HeroRollbackPreview_Hero_C2S, args?:any[]) {
		this._s.send(this._m, 25, c2s, args);
	}

	public GetHeroCommonInfoRequest(args?:any[]) {
		this._s.send(this._m, 28, null, args);
	}

	// 获取英雄最新信息(根据版本号确定是否更新,如果不需要更新则回调不会有该英雄的信息)		
	public GetHeroLastestInfoRequest(c2s:GetHeroLastestInfo_Hero_C2S, args?:any[]) {
		this._s.send(this._m, 30, c2s, args);
	}

	// 领取图鉴积分		
	public GetHeroStarHandBookPointRequest(c2s:GetHeroStarHandBookPoint_Hero_C2S, args?:any[]) {
		this._s.send(this._m, 34, c2s, args);
	}

	// 领取积分奖励		
	public GetHeroStarHandBookRewardRequest(c2s:GetHeroStarHandBookReward_Hero_C2S, args?:any[]) {
		this._s.send(this._m, 36, c2s, args);
	}

	// 英雄觉醒		
	public AwakeHeroRequest(c2s:AwakeHero_Hero_C2S, args?:any[]) {
		this._s.send(this._m, 38, c2s, args);
	}

	// 绑定虚空英雄		
	public BindVoidHeroRequest(c2s:BindVoidHero_Hero_C2S, args?:any[]) {
		this._s.send(this._m, 40, c2s, args);
	}

	// 绑定虚空英雄预览		
	public BindVoidHeroPreviewRequest(c2s:BindVoidHeroPreview_Hero_C2S, args?:any[]) {
		this._s.send(this._m, 42, c2s, args);
	}

	// 解绑英雄		
	public UnbindVoidHeroRequest(c2s:UnbindVoidHero_Hero_C2S, args?:any[]) {
		this._s.send(this._m, 44, c2s, args);
	}

	// 英雄潜能培养		
	public HeroFosterRequest(c2s:HeroFoster_Hero_C2S, args?:any[]) {
		this._s.send(this._m, 48, c2s, args);
	}

	public HeroFosterUpGradeRequest(c2s:HeroFosterUpGrade_Hero_C2S, args?:any[]) {
		this._s.send(this._m, 50, c2s, args);
	}

	//*************************************************************/
	//	以上代码由工具生成，将自动覆盖，禁止在上方区域内写代码 !!!
	//	以上代码由工具生成，将自动覆盖，禁止在上方区域内写代码 !!!
	//	以上代码由工具生成，将自动覆盖，禁止在上方区域内写代码 !!!
	//*************************************************************/@EndFlag



	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private ConvertHeroPreviewPPush(s2c:ConvertHeroPreviewP_Hero_S2C, args:any[]) {
		let info = s2c.previewHeroes
		HeroModule.Ins.dispatchEvent(EHeroEventType.HeroPreview,info);
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private HeroCommonInfoPPush(s2c:HeroCommonInfoP_Hero_S2C, args:any[]) {
		HeroModule.Ins.updateCommonInfo(s2c.commonInfo)
		HeroModule.Ins.dispatchEvent(EHeroEventType.HeroTransform,s2c);
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private GetHeroLastestInfoRResponse(s2c:GetHeroLastestInfoR_Hero_S2C, args:any[], cmd:number = 31) {

		HeroModule.Ins.addHeroList(s2c?.heroList);
		if (args && args[0] instanceof Function) args[0](s2c);
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private GetHeroInfoRResponse(s2c:GetHeroInfoR_Hero_S2C, args:any[], cmd:number = 4) {

		HeroModule.Ins.onGetHeroInfoRequestR(s2c);
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private GetHeroPutOnInfoRResponse(s2c:GetHeroPutOnInfoR_Hero_S2C, args:any[], cmd:number = 6) {

		HeroModule.Ins.addHeroList(s2c?.heroList);
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private HeroUpGradeRResponse(s2c:HeroUpGradeR_Hero_S2C, args:any[], cmd:number = 8) {
		if (s2c.err > 0) {
			this._s.showError(this._m, cmd, s2c.err);
			if (args && args[0] instanceof Function) args[0](s2c);
			return;
		}

		AudioMgr.Ins.playSound(AudioConfig.UI_Leve_Up);
		EntityDataParser.Ins.handleClientRewardAndCost(undefined, s2c.clientCost, false);
		HeroModule.Ins.addHero(s2c?.hero);
		if (args && args[0] instanceof Function) args[0](s2c);
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private HeroPutOnRResponse(s2c:HeroPutOnR_Hero_S2C, args:any[], cmd:number = 10) {

		HeroModule.Ins.addHeroList(s2c?.heroList);
		if (args && args[0] instanceof Function) args[0]();
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	// 当阵型未变化时只返回err，无heroList
	private HeroChangeFormationRResponse(s2c:HeroChangeFormationR_Hero_S2C, args:any[], cmd:number = 14) {

		HeroModule.Ins.addHeroList(s2c?.heroList);
		if (args && args[0] instanceof Function) args[0]();
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private HeroUpStarRResponse(s2c:HeroUpStarR_Hero_S2C, args:any[], cmd:number = 17) {


		AudioMgr.Ins.playSound(AudioConfig.UI_Leve_Up);
		EntityDataParser.Ins.handleClientRewardAndCost(s2c.clientReward, s2c.clientCost, false);
		HeroModule.Ins.addHero(s2c?.hero);
		HeroModule.Ins.guideComments(s2c?.hero, ChuangBoGuideCommentsType.PetStarLevelOfRedQuality);
		if (args && args[0] instanceof Function) args[0](s2c);
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	// 英雄列表下推，防止英雄太多
	private HeroInfoPPush(s2c:HeroInfoP_Hero_S2C, args:any[]) {
		HeroModule.Ins.addHeroList(s2c?.heroList);
		// HeroEquipModule.Ins.addHeroList(s2c?.heroList);
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	// 上阵英雄列表下推
	private HeroPutOnInfoPPush(s2c:HeroPutOnInfoP_Hero_S2C, args:any[]) {
		HeroModule.Ins.addHeroList(s2c?.heroList);
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private HeroUpSectionRResponse(s2c:HeroUpSectionR_Hero_S2C, args:any[], cmd:number = 21) {


		AudioMgr.Ins.playSound(AudioConfig.UI_Leve_Up);
		EntityDataParser.Ins.handleClientRewardAndCost(undefined, s2c.clientCost, false);
		HeroModule.Ins.addHero(s2c?.hero);
		HeroModule.Ins.guideComments(s2c?.hero, ChuangBoGuideCommentsType.PetSectionLevel);
		if (args && args[0] instanceof Function) args[0]();
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private HeroHistoryListPPush(s2c:HeroHistoryListP_Hero_S2C, args:any[]) {
		HeroModule.Ins.updateHistoryHeroInfo(s2c?.historyList, s2c?.historyTransformList);
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private HeroRollbackRResponse(s2c:HeroRollbackR_Hero_S2C, args:any[], cmd:number = 24) {
		HeroModule.Ins.addHero(s2c?.hero);
		HeroModule.Ins.dispatchEvent(EHeroEventType.HeroRollbackRResponse, s2c);
		if (args && args[0] instanceof Function) args[0](s2c);
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private HeroRollbackPreviewRResponse(s2c:HeroRollbackPreviewR_Hero_S2C, args:any[], cmd:number = 26) {

		if (args && args[0] instanceof Function) args[0](s2c);
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private SingleHeroInfoPPush(s2c:SingleHeroInfoP_Hero_S2C, args:any[]) {
		HeroModule.Ins.addHero(s2c?.hero);
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private GetHeroCommonInfoRResponse(s2c:GetHeroCommonInfoR_Hero_S2C, args:any[], cmd:number = 29) {

		HeroModule.Ins.onGetHeroCommonInfoR(s2c, args);
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private GetHeroStarHandBookRewardRResponse(s2c:GetHeroStarHandBookRewardR_Hero_S2C, args:any[], cmd:number = 37) {

		EntityDataParser.Ins.handleClientRewardAndCost(s2c.clientReward, null);
		HeroModule.Ins.heroStarHandBookReward()

	}	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private HeroPutDownRResponse(s2c:HeroPutDownR_Hero_S2C, args:any[], cmd:number = 12) {


		EntityDataParser.Ins.handleClientRewardAndCost(s2c.clientReward, undefined, true);
		HeroModule.Ins.addHeroList(s2c?.heroList);
		if (args && args[0] instanceof Function) args[0]();

	}	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private GetHeroStarHandBookPointRResponse(s2c:GetHeroStarHandBookPointR_Hero_S2C, args:any[], cmd:number = 35) {


		// PopMgr.Ins.show('图鉴积分领取成功')
		HeroModule.Ins.updateCommonInfo(s2c.commonInfo, args);
		if (args && args[1] instanceof Function) args[1]();
	}	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private AwakeHeroRResponse(s2c:AwakeHeroR_Hero_S2C, args:any[], cmd:number = 39) {


		EntityDataParser.Ins.handleClientRewardAndCost(undefined, s2c.clientCost, true);

		HeroModule.Ins.dispatchEvent(EHeroEventType.HeroAwawkSuccess)
		HeroModule.Ins.addHero(s2c.hero);

	}	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private BindVoidHeroRResponse(s2c:BindVoidHeroR_Hero_S2C, args:any[], cmd:number = 41) {
		let oldHero = HeroModule.Ins.getHero(s2c.heros.get(0).uuid)
		HeroModule.Ins.addHeroList(s2c.heros)
		HeroModule.Ins.dispatchEvent(EHeroEventType.BindVoidHeroRResponse, s2c.heros.get(0), oldHero, s2c.transformHeroes?.get(0))

	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private BindVoidHeroPreviewRResponse(s2c:BindVoidHeroPreviewR_Hero_S2C, args:any[], cmd:number = 43) {

		HeroModule.Ins.dispatchEvent(EHeroEventType.BindVoidHeroPreviewRResponse, s2c.previewHeroes.get(0), args[0])

	}
	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private UnbindVoidHeroRResponse(s2c:UnbindVoidHeroR_Hero_S2C, args:any[], cmd:number = 45) {
		let oldHero = HeroModule.Ins.getHero(s2c.heroes.get(0).uuid)
		HeroModule.Ins.addHeroList(s2c.heroes)
		HeroModule.Ins.dispatchEvent(EHeroEventType.UnbindVoidHeroRResponse, s2c.heroes.get(0), oldHero, s2c.transformHeroes?.get(0))

	}	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private HeroFosterRResponse(s2c:HeroFosterR_Hero_S2C, args:any[], cmd:number = 49) {
		// if (s2c.err > 0) {
		// 	this._s.showError(this._m, cmd, s2c.err);
		// 	return;
		// }

		EntityDataParser.Ins.handleClientRewardAndCost(undefined, s2c.clientCost, true);
		HeroModule.Ins.heroFosterData(s2c.hero);
		HeroModule.Ins.addHero(s2c.hero);
		if (args && args[0] instanceof Function) args[0](s2c);
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private HeroFosterUpGradeRResponse(s2c:HeroFosterUpGradeR_Hero_S2C, args:any[], cmd:number = 51) {
		// if (s2c.err > 0) {
		// 	this._s.showError(this._m, cmd, s2c.err);
		// 	return;
		// }
		// HeroModule.Ins.heroFosterUpGrade(s2c.hero);
		EntityDataParser.Ins.handleClientRewardAndCost(undefined, s2c.clientCost, true);
		HeroModule.Ins.addHero(s2c.hero);
		if (args && args[0] instanceof Function) args[0](s2c);
	}
}