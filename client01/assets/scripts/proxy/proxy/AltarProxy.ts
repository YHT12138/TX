// 此代码自动生成,只允许修改处理方法. @version:24;
import { MsgUtils } from "../../core/utils/MsgUtils";
import { EntityDataParser } from "../../module/common/entites/EntityDataParser";
import { SocketMgr } from "../../extension/socket/SocketMgr";
import { ModifyColorR_Altar_S2C, ModifyColor_Altar_C2S, AltarModifyInfoP_Altar_S2C, ResetAltarR_Altar_S2C, ResetAltar_Altar_C2S, UnlockAltarR_Altar_S2C, UnlockAltar_Altar_C2S, AltarInfoP_Altar_S2C, LeaveAltarR_Altar_S2C, LeaveAltar_Altar_C2S, EnterIntoAltarR_Altar_S2C, EnterIntoAltar_Altar_C2S, GetAltarInfoR_Altar_S2C, GetAltarInfo_Altar_C2S, AltarInfo_Altar_S2C, AltarBuildInfo_Altar_S2C, AltarEntityInfo_Altar_S2C } from "../proto/AltarProto";
import { AltarDefine } from "../define/AltarDefine";


export class AltarProxy {
	private static m_Ins:AltarProxy;
	public static get Ins():AltarProxy {
		if (this.m_Ins == null) {
			this.m_Ins = new AltarProxy();
		}
		return this.m_Ins;
	}

	private _m:number = 32;
	private _s:SocketMgr = SocketMgr.Ins;

	public constructor() {
		this._s.registerModuleName(this._m, "AltarProxy");
		this._s.register(this._m, 1, "AltarEntityInfo", AltarEntityInfo_Altar_S2C, AltarDefine.AltarEntityInfo_Altar_S2C_Def);
		this._s.register(this._m, 2, "AltarBuildInfo", AltarBuildInfo_Altar_S2C, AltarDefine.AltarBuildInfo_Altar_S2C_Def);
		this._s.register(this._m, 3, "AltarInfo", AltarInfo_Altar_S2C, AltarDefine.AltarInfo_Altar_S2C_Def);
		this._s.register(this._m, 4, "GetAltarInfo", GetAltarInfo_Altar_C2S, AltarDefine.GetAltarInfo_Altar_C2S_Def);
		this._s.register(this._m, 5, "GetAltarInfoR", GetAltarInfoR_Altar_S2C, AltarDefine.GetAltarInfoR_Altar_S2C_Def, this.GetAltarInfoRResponse.bind(this));
		this._s.register(this._m, 6, "EnterIntoAltar", EnterIntoAltar_Altar_C2S, AltarDefine.EnterIntoAltar_Altar_C2S_Def);
		this._s.register(this._m, 7, "EnterIntoAltarR", EnterIntoAltarR_Altar_S2C, AltarDefine.EnterIntoAltarR_Altar_S2C_Def, this.EnterIntoAltarRResponse.bind(this));
		this._s.register(this._m, 8, "LeaveAltar", LeaveAltar_Altar_C2S, AltarDefine.LeaveAltar_Altar_C2S_Def);
		this._s.register(this._m, 9, "LeaveAltarR", LeaveAltarR_Altar_S2C, AltarDefine.LeaveAltarR_Altar_S2C_Def, this.LeaveAltarRResponse.bind(this));
		this._s.register(this._m, 10, "AltarInfoP", AltarInfoP_Altar_S2C, AltarDefine.AltarInfoP_Altar_S2C_Def, this.AltarInfoPPush.bind(this));
		this._s.register(this._m, 11, "UnlockAltar", UnlockAltar_Altar_C2S, AltarDefine.UnlockAltar_Altar_C2S_Def);
		this._s.register(this._m, 12, "UnlockAltarR", UnlockAltarR_Altar_S2C, AltarDefine.UnlockAltarR_Altar_S2C_Def, this.UnlockAltarRResponse.bind(this));
		this._s.register(this._m, 13, "ResetAltar", ResetAltar_Altar_C2S, AltarDefine.ResetAltar_Altar_C2S_Def);
		this._s.register(this._m, 14, "ResetAltarR", ResetAltarR_Altar_S2C, AltarDefine.ResetAltarR_Altar_S2C_Def, this.ResetAltarRResponse.bind(this));
		this._s.register(this._m, 15, "AltarModifyInfoP", AltarModifyInfoP_Altar_S2C, AltarDefine.AltarModifyInfoP_Altar_S2C_Def, this.AltarModifyInfoPPush.bind(this));
		this._s.register(this._m, 16, "ModifyColor", ModifyColor_Altar_C2S, AltarDefine.ModifyColor_Altar_C2S_Def);
		this._s.register(this._m, 17, "ModifyColorR", ModifyColorR_Altar_S2C, AltarDefine.ModifyColorR_Altar_S2C_Def, this.ModifyColorRResponse.bind(this));
	}
	public GetAltarInfoRequest(c2s:GetAltarInfo_Altar_C2S, args?:any[]) {
		this._s.send(this._m, 4, c2s, args);
	}

	public EnterIntoAltarRequest(c2s:EnterIntoAltar_Altar_C2S, args?:any[]) {
		this._s.send(this._m, 6, c2s, args);
	}

	public LeaveAltarRequest(c2s:LeaveAltar_Altar_C2S, args?:any[]) {
		this._s.send(this._m, 8, c2s, args);
	}

	public UnlockAltarRequest(c2s:UnlockAltar_Altar_C2S, args?:any[]) {
		this._s.send(this._m, 11, c2s, args);
	}

	public ResetAltarRequest(c2s:ResetAltar_Altar_C2S, args?:any[]) {
		this._s.send(this._m, 13, c2s, args);
	}

	// ModifyColor 改变品质(用于装备生成等等)		
	public ModifyColorRequest(c2s:ModifyColor_Altar_C2S, args?:any[]) {
		this._s.send(this._m, 16, c2s, args);
	}

	//*************************************************************/
	//	以上代码由工具生成，将自动覆盖，禁止在上方区域内写代码 !!!
	//	以上代码由工具生成，将自动覆盖，禁止在上方区域内写代码 !!!
	//	以上代码由工具生成，将自动覆盖，禁止在上方区域内写代码 !!!
	//*************************************************************/@EndFlag



	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private GetAltarInfoRResponse(s2c:GetAltarInfoR_Altar_S2C, args:any[], cmd:number = 5) {


		if(s2c.info)
			HeroAltarModule.Ins.updateAltartInfo(s2c.info);

		if(args[0]){
			args[0]();
		}
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private EnterIntoAltarRResponse(s2c:EnterIntoAltarR_Altar_S2C, args:any[], cmd:number = 7) {

		
		EntityDataParser.Ins.handleClientRewardAndCost(s2c.clientReward, s2c.clientCost, false);
		if(s2c.info)
			HeroAltarModule.Ins.updateAltartInfo(s2c.info);
			HeroAltarModule.Ins.dispatchEvent(HeroAltarModuleEventType.Add, s2c, args[0], args[1]);
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private LeaveAltarRResponse(s2c:LeaveAltarR_Altar_S2C, args:any[], cmd:number = 9) {


		EntityDataParser.Ins.handleClientRewardAndCost(s2c.clientReward, s2c.clientCost, true);

		if(s2c.info)
			HeroAltarModule.Ins.updateAltartInfo(s2c.info);

		if(args[0]){
			args[0]();
		}
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private AltarInfoPPush(s2c:AltarInfoP_Altar_S2C, args:any[]) {

		if(s2c.info)
			HeroAltarModule.Ins.updateAltartInfo(s2c.info);

	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private UnlockAltarRResponse(s2c:UnlockAltarR_Altar_S2C, args:any[], cmd:number = 12) {


		EntityDataParser.Ins.handleClientRewardAndCost(undefined, s2c.clientCost, true);

		if(s2c.info)
			HeroAltarModule.Ins.updateAltartInfo(s2c.info);
		MsgUtils.Ins.addMidMsg(i18n`解锁成功`)
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private ResetAltarRResponse(s2c:ResetAltarR_Altar_S2C, args:any[], cmd:number = 14) {


		EntityDataParser.Ins.handleClientRewardAndCost(undefined, s2c.clientCost, true);
		if(s2c.info)
			HeroAltarModule.Ins.updateAltartInfo(s2c.info);
			
		MsgUtils.Ins.addMidMsg(i18n`消除冷却时间成功`);
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private AltarModifyInfoPPush(s2c:AltarModifyInfoP_Altar_S2C, args:any[]) {

		EntityDataParser.Ins.handleClientRewardAndCost(s2c.clientReward, s2c.clientCost, true);

		if(s2c.info)
			HeroAltarModule.Ins.updateAltartInfo(s2c.info);
			
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private ModifyColorRResponse(s2c:ModifyColorR_Altar_S2C, args:any[], cmd:number = 17) {


		if(s2c.info)
			HeroAltarModule.Ins.updateAltartInfo(s2c.info);
	}
}