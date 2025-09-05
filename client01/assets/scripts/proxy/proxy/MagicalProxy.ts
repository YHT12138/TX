// 此代码自动生成,只允许修改处理方法. @version:24;
import { SocketMgr } from "../../extension/socket/SocketMgr";
import { EntityDataParser } from "../../module/common/entites/EntityDataParser";
import { MagicalModule } from "../../module/magical/MagicalModule";
import { GetMagicalInfo_Magical_C2S, GetMagicalInfoR_Magical_S2C, PutOnMagical_Magical_C2S, PutOnMagicalR_Magical_S2C, PutDownMagical_Magical_C2S, PutDownMagicalR_Magical_S2C, UpGradeMagical_Magical_C2S, UpGradeMagicalR_Magical_S2C, UpStarMagical_Magical_C2S, UpStarMagicalR_Magical_S2C, EngraveMagical_Magical_C2S, EngraveMagicalR_Magical_S2C, RollbackMagical_Magical_C2S, RollbackMagicalR_Magical_S2C, RollbackMagicalPreview_Magical_C2S, RollbackMagicalPreviewR_Magical_S2C, PushMagicalListP_Magical_S2C, MagicalHistoryInfo_Magical_S2C, ActivateMagicalHandbook_Magical_C2S, ActivateMagicalHandbookR_Magical_S2C, MagicalHistoryListP_Magical_S2C, MagicalPointList_Magical_S2C, UpGradeReformMagical_Magical_C2S, UpGradeReformMagicalR_Magical_S2C, UpSectionReformMagical_Magical_C2S, UpSectionReformMagicalR_Magical_S2C, RollbackMagicalReform_Magical_C2S, RollbackMagicalReformR_Magical_S2C, RollbackMagicalReformPreview_Magical_C2S, RollbackMagicalReformPreviewR_Magical_S2C, UpstarReformMagical_Magical_C2S, UpstarReformMagicalR_Magical_S2C, UpExtremeMagical_Magical_C2S, UpExtremeMagicalR_Magical_S2C, SelectExtremeSkillMagical_Magical_C2S, SelectExtremeSkillMagicalR_Magical_S2C } from "../proto/MagicalProto";
import { MagicalDefine } from "../define/MagicalDefine";
import { MagicalModuleEventType } from "../../module/magical/types/MagicalModuleEventType";


export class MagicalProxy {
	private static m_Ins:MagicalProxy;
	public static get Ins():MagicalProxy {
		if (this.m_Ins == null) {
			this.m_Ins = new MagicalProxy();
		}
		return this.m_Ins;
	}

	private _m:number = 73;
	private _s:SocketMgr = SocketMgr.Ins;

	public constructor() {
		this._s.registerModuleName(this._m, "MagicalProxy");
		this._s.register(this._m, 1, "MagicalHistoryInfo", MagicalHistoryInfo_Magical_S2C, MagicalDefine.MagicalHistoryInfo_Magical_S2C_Def);
		this._s.register(this._m, 2, "MagicalPointList", MagicalPointList_Magical_S2C, MagicalDefine.MagicalPointList_Magical_S2C_Def);
		this._s.register(this._m, 3, "GetMagicalInfo", GetMagicalInfo_Magical_C2S, null);
		this._s.register(this._m, 4, "GetMagicalInfoR", GetMagicalInfoR_Magical_S2C, MagicalDefine.GetMagicalInfoR_Magical_S2C_Def, this.GetMagicalInfoRResponse.bind(this));
		this._s.register(this._m, 5, "PutOnMagical", PutOnMagical_Magical_C2S, MagicalDefine.PutOnMagical_Magical_C2S_Def);
		this._s.register(this._m, 6, "PutOnMagicalR", PutOnMagicalR_Magical_S2C, MagicalDefine.PutOnMagicalR_Magical_S2C_Def, this.PutOnMagicalRResponse.bind(this));
		this._s.register(this._m, 7, "PutDownMagical", PutDownMagical_Magical_C2S, MagicalDefine.PutDownMagical_Magical_C2S_Def);
		this._s.register(this._m, 8, "PutDownMagicalR", PutDownMagicalR_Magical_S2C, MagicalDefine.PutDownMagicalR_Magical_S2C_Def, this.PutDownMagicalRResponse.bind(this));
		this._s.register(this._m, 9, "UpGradeMagical", UpGradeMagical_Magical_C2S, MagicalDefine.UpGradeMagical_Magical_C2S_Def);
		this._s.register(this._m, 10, "UpGradeMagicalR", UpGradeMagicalR_Magical_S2C, MagicalDefine.UpGradeMagicalR_Magical_S2C_Def, this.UpGradeMagicalRResponse.bind(this));
		this._s.register(this._m, 11, "UpStarMagical", UpStarMagical_Magical_C2S, MagicalDefine.UpStarMagical_Magical_C2S_Def);
		this._s.register(this._m, 12, "UpStarMagicalR", UpStarMagicalR_Magical_S2C, MagicalDefine.UpStarMagicalR_Magical_S2C_Def, this.UpStarMagicalRResponse.bind(this));
		this._s.register(this._m, 13, "EngraveMagical", EngraveMagical_Magical_C2S, MagicalDefine.EngraveMagical_Magical_C2S_Def);
		this._s.register(this._m, 14, "EngraveMagicalR", EngraveMagicalR_Magical_S2C, MagicalDefine.EngraveMagicalR_Magical_S2C_Def, this.EngraveMagicalRResponse.bind(this));
		this._s.register(this._m, 15, "RollbackMagical", RollbackMagical_Magical_C2S, MagicalDefine.RollbackMagical_Magical_C2S_Def);
		this._s.register(this._m, 16, "RollbackMagicalR", RollbackMagicalR_Magical_S2C, MagicalDefine.RollbackMagicalR_Magical_S2C_Def, this.RollbackMagicalRResponse.bind(this));
		this._s.register(this._m, 17, "RollbackMagicalPreview", RollbackMagicalPreview_Magical_C2S, MagicalDefine.RollbackMagicalPreview_Magical_C2S_Def);
		this._s.register(this._m, 18, "RollbackMagicalPreviewR", RollbackMagicalPreviewR_Magical_S2C, MagicalDefine.RollbackMagicalPreviewR_Magical_S2C_Def, this.RollbackMagicalPreviewRResponse.bind(this));
		this._s.register(this._m, 19, "PushMagicalListP", PushMagicalListP_Magical_S2C, MagicalDefine.PushMagicalListP_Magical_S2C_Def, this.PushMagicalListPPush.bind(this));
		this._s.register(this._m, 20, "ActivateMagicalHandbook", ActivateMagicalHandbook_Magical_C2S, MagicalDefine.ActivateMagicalHandbook_Magical_C2S_Def);
		this._s.register(this._m, 21, "ActivateMagicalHandbookR", ActivateMagicalHandbookR_Magical_S2C, MagicalDefine.ActivateMagicalHandbookR_Magical_S2C_Def, this.ActivateMagicalHandbookRResponse.bind(this));
		this._s.register(this._m, 22, "MagicalHistoryListP", MagicalHistoryListP_Magical_S2C, MagicalDefine.MagicalHistoryListP_Magical_S2C_Def, this.MagicalHistoryListPPush.bind(this));
		this._s.register(this._m, 23, "UpGradeReformMagical", UpGradeReformMagical_Magical_C2S, MagicalDefine.UpGradeReformMagical_Magical_C2S_Def);
		this._s.register(this._m, 24, "UpGradeReformMagicalR", UpGradeReformMagicalR_Magical_S2C, MagicalDefine.UpGradeReformMagicalR_Magical_S2C_Def, this.UpGradeReformMagicalRResponse.bind(this));
		this._s.register(this._m, 25, "UpSectionReformMagical", UpSectionReformMagical_Magical_C2S, MagicalDefine.UpSectionReformMagical_Magical_C2S_Def);
		this._s.register(this._m, 26, "UpSectionReformMagicalR", UpSectionReformMagicalR_Magical_S2C, MagicalDefine.UpSectionReformMagicalR_Magical_S2C_Def, this.UpSectionReformMagicalRResponse.bind(this));
		this._s.register(this._m, 27, "RollbackMagicalReform", RollbackMagicalReform_Magical_C2S, MagicalDefine.RollbackMagicalReform_Magical_C2S_Def);
		this._s.register(this._m, 28, "RollbackMagicalReformR", RollbackMagicalReformR_Magical_S2C, MagicalDefine.RollbackMagicalReformR_Magical_S2C_Def, this.RollbackMagicalReformRResponse.bind(this));
		this._s.register(this._m, 29, "RollbackMagicalReformPreview", RollbackMagicalReformPreview_Magical_C2S, MagicalDefine.RollbackMagicalReformPreview_Magical_C2S_Def);
		this._s.register(this._m, 30, "RollbackMagicalReformPreviewR", RollbackMagicalReformPreviewR_Magical_S2C, MagicalDefine.RollbackMagicalReformPreviewR_Magical_S2C_Def, this.RollbackMagicalReformPreviewRResponse.bind(this));
		this._s.register(this._m, 31, "UpstarReformMagical", UpstarReformMagical_Magical_C2S, MagicalDefine.UpstarReformMagical_Magical_C2S_Def);
		this._s.register(this._m, 32, "UpstarReformMagicalR", UpstarReformMagicalR_Magical_S2C, MagicalDefine.UpstarReformMagicalR_Magical_S2C_Def, this.UpstarReformMagicalRResponse.bind(this));
		this._s.register(this._m, 33, "UpExtremeMagical", UpExtremeMagical_Magical_C2S, MagicalDefine.UpExtremeMagical_Magical_C2S_Def);
		this._s.register(this._m, 34, "UpExtremeMagicalR", UpExtremeMagicalR_Magical_S2C, MagicalDefine.UpExtremeMagicalR_Magical_S2C_Def, this.UpExtremeMagicalRResponse.bind(this));
		this._s.register(this._m, 35, "SelectExtremeSkillMagical", SelectExtremeSkillMagical_Magical_C2S, MagicalDefine.SelectExtremeSkillMagical_Magical_C2S_Def);
		this._s.register(this._m, 36, "SelectExtremeSkillMagicalR", SelectExtremeSkillMagicalR_Magical_S2C, MagicalDefine.SelectExtremeSkillMagicalR_Magical_S2C_Def, this.SelectExtremeSkillMagicalRResponse.bind(this));
	}
	public GetMagicalInfoRequest(args?:any[]) {
		this._s.send(this._m, 3, null, args);
	}

	// 穿戴		
	public PutOnMagicalRequest(c2s:PutOnMagical_Magical_C2S, args?:any[]) {
		this._s.send(this._m, 5, c2s, args);
	}

	// 卸下		
	public PutDownMagicalRequest(c2s:PutDownMagical_Magical_C2S, args?:any[]) {
		this._s.send(this._m, 7, c2s, args);
	}

	// 升级		
	public UpGradeMagicalRequest(c2s:UpGradeMagical_Magical_C2S, args?:any[]) {
		this._s.send(this._m, 9, c2s, args);
	}

	// 升星		
	public UpStarMagicalRequest(c2s:UpStarMagical_Magical_C2S, args?:any[]) {
		this._s.send(this._m, 11, c2s, args);
	}

	// 刻印		
	public EngraveMagicalRequest(c2s:EngraveMagical_Magical_C2S, args?:any[]) {
		this._s.send(this._m, 13, c2s, args);
	}

	// 重生		
	public RollbackMagicalRequest(c2s:RollbackMagical_Magical_C2S, args?:any[]) {
		this._s.send(this._m, 15, c2s, args);
	}

	// 重生		
	public RollbackMagicalPreviewRequest(c2s:RollbackMagicalPreview_Magical_C2S, args?:any[]) {
		this._s.send(this._m, 17, c2s, args);
	}

	// 激活图鉴		
	public ActivateMagicalHandbookRequest(c2s:ActivateMagicalHandbook_Magical_C2S, args?:any[]) {
		this._s.send(this._m, 20, c2s, args);
	}

	// 武器改造升级		
	public UpGradeReformMagicalRequest(c2s:UpGradeReformMagical_Magical_C2S, args?:any[]) {
		this._s.send(this._m, 23, c2s, args);
	}

	// 武器改造升阶		
	public UpSectionReformMagicalRequest(c2s:UpSectionReformMagical_Magical_C2S, args?:any[]) {
		this._s.send(this._m, 25, c2s, args);
	}

	// 武器改造重生		
	public RollbackMagicalReformRequest(c2s:RollbackMagicalReform_Magical_C2S, args?:any[]) {
		this._s.send(this._m, 27, c2s, args);
	}

	// 武器改造重生预览		
	public RollbackMagicalReformPreviewRequest(c2s:RollbackMagicalReformPreview_Magical_C2S, args?:any[]) {
		this._s.send(this._m, 29, c2s, args);
	}

	// 武器改造升星		
	public UpstarReformMagicalRequest(c2s:UpstarReformMagical_Magical_C2S, args?:any[]) {
		this._s.send(this._m, 31, c2s, args);
	}

	// 武器至臻升级		
	public UpExtremeMagicalRequest(c2s:UpExtremeMagical_Magical_C2S, args?:any[]) {
		this._s.send(this._m, 33, c2s, args);
	}

	// 武器至臻选择技能		
	public SelectExtremeSkillMagicalRequest(c2s:SelectExtremeSkillMagical_Magical_C2S, args?:any[]) {
		this._s.send(this._m, 35, c2s, args);
	}

	//*************************************************************/
	//	以上代码由工具生成，将自动覆盖，禁止在上方区域内写代码 !!!
	//	以上代码由工具生成，将自动覆盖，禁止在上方区域内写代码 !!!
	//	以上代码由工具生成，将自动覆盖，禁止在上方区域内写代码 !!!
	//*************************************************************/@EndFlag



	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	// 增量更新		
	private MagicalHistoryListPPush(s2c:MagicalHistoryListP_Magical_S2C, args:any[]) {
		MagicalModule.Ins.updateHisToryList(s2c.historyList)

	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private PushMagicalListPPush(s2c:PushMagicalListP_Magical_S2C, args:any[]) {
		MagicalModule.Ins.updateMagicalByList(s2c.magicalList);
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private GetMagicalInfoRResponse(s2c:GetMagicalInfoR_Magical_S2C, args:any[], cmd:number = 4) {


		MagicalModule.Ins.updateMagicalByList(s2c.magicalList, true);
		MagicalModule.Ins.updateHandBookList(s2c.handbookList)
		MagicalModule.Ins.updateHisToryList(s2c.historyList)
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private PutOnMagicalRResponse(s2c:PutOnMagicalR_Magical_S2C, args:any[], cmd:number = 6) {


		MagicalModule.Ins.addOrUpdateMagical(s2c.magical);
		if (args[0] instanceof Function) args[0]();
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private PutDownMagicalRResponse(s2c:PutDownMagicalR_Magical_S2C, args:any[], cmd:number = 8) {


		MagicalModule.Ins.addOrUpdateMagical(s2c.magical);
		if (args[0] instanceof Function) args[0]();
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private UpGradeMagicalRResponse(s2c:UpGradeMagicalR_Magical_S2C, args:any[], cmd:number = 10) {


		EntityDataParser.Ins.handleClientRewardAndCost(s2c.clientReward, s2c.clientCost, true);
		MagicalModule.Ins.updateMagicalByList(s2c.magicalList);
		if (args[0] instanceof Function) args[0]();
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private UpStarMagicalRResponse(s2c:UpStarMagicalR_Magical_S2C, args:any[], cmd:number = 12) {


		EntityDataParser.Ins.handleClientRewardAndCost(undefined, s2c.clientCost, false);
		MagicalModule.Ins.updateMagicalByList(s2c.magicalList);
		if (args[0] instanceof Function) args[0]();
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private EngraveMagicalRResponse(s2c:EngraveMagicalR_Magical_S2C, args:any[], cmd:number = 14) {


		EntityDataParser.Ins.handleClientRewardAndCost(undefined, s2c.clientCost, false);
		MagicalModule.Ins.addOrUpdateMagical(s2c.magical);
		if (args[0] instanceof Function) args[0]();
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private RollbackMagicalRResponse(s2c:RollbackMagicalR_Magical_S2C, args:any[], cmd:number = 16) {


		EntityDataParser.Ins.handleClientRewardAndCost(s2c.clientReward, undefined, true);
		MagicalModule.Ins.addOrUpdateMagical(s2c.magical);
		if (args[0] instanceof Function) args[0]();
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private RollbackMagicalPreviewRResponse(s2c:RollbackMagicalPreviewR_Magical_S2C, args:any[], cmd:number = 18) {


		if (args[0] instanceof Function) args[0](s2c);
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private ActivateMagicalHandbookRResponse(s2c:ActivateMagicalHandbookR_Magical_S2C, args:any[], cmd:number = 21) {


		MagicalModule.Ins.magicHandbookActivateCallBack(s2c.handbookList, s2c.clientReward.exp[0].num, args)
		if (args && args[1] instanceof Function) args[1]();
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private UpGradeReformMagicalRResponse(s2c:UpGradeReformMagicalR_Magical_S2C, args:any[], cmd:number = 24) {
		EntityDataParser.Ins.handleClientRewardAndCost(undefined, s2c.clientCost, false);
		MagicalModule.Ins.updateMagicalByList(s2c.magicalList);
		MagicalModule.Ins.dispatchEvent(MagicalModuleEventType.MagicalTransformUpLevel, [s2c, args]);
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private UpSectionReformMagicalRResponse(s2c:UpSectionReformMagicalR_Magical_S2C, args:any[], cmd:number = 26) {
		EntityDataParser.Ins.handleClientRewardAndCost(s2c.clientReward, s2c.clientCost, false);
		MagicalModule.Ins.updateMagicalByList(s2c.magicalList);
		MagicalModule.Ins.dispatchEvent(MagicalModuleEventType.MagicalTransformUpSection, [s2c, args]);
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private RollbackMagicalReformRResponse(s2c:RollbackMagicalReformR_Magical_S2C, args:any[], cmd:number = 28) {
		EntityDataParser.Ins.handleClientRewardAndCost(s2c.clientReward, s2c.clientCost, true);
		MagicalModule.Ins.addOrUpdateMagical(s2c.magical);
		MagicalModule.Ins.dispatchEvent(MagicalModuleEventType.MagicalTransformReset);
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private RollbackMagicalReformPreviewRResponse(s2c:RollbackMagicalReformPreviewR_Magical_S2C, args:any[], cmd:number = 30) {
		MagicalModule.Ins.dispatchEvent(MagicalModuleEventType.MagicalTransformResetPreview, s2c.clientRewardPreview);
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private UpstarReformMagicalRResponse(s2c:UpstarReformMagicalR_Magical_S2C, args:any[], cmd:number = 32) {


		EntityDataParser.Ins.handleClientRewardAndCost(undefined, s2c.clientCost, false);
		MagicalModule.Ins.updateMagicalByList(s2c.magicalList);
		MagicalModule.Ins.dispatchEvent(MagicalModuleEventType.MagicalTransformUpBigSection, [s2c, args]);
	}	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private UpExtremeMagicalRResponse(s2c:UpExtremeMagicalR_Magical_S2C, args:any[], cmd:number = 34) {
		EntityDataParser.Ins.handleClientRewardAndCost(undefined, s2c.clientCost, false);

		MagicalModule.Ins.magicAwakeLevelBack(s2c.magicalList)
		
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private SelectExtremeSkillMagicalRResponse(s2c:SelectExtremeSkillMagicalR_Magical_S2C, args:any[], cmd:number = 36) {
		MagicalModule.Ins.magicSkillSelectBack(s2c.magicalList)


	}
}