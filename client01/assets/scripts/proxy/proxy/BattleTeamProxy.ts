// 此代码自动生成,只允许修改处理方法. @version:24;
import { SocketMgr } from "../../extension/socket/SocketMgr";
import { BattleTeamModule } from "../../module/battleTeam/BattleTeamModule";
import { EntityDataParser } from "../../module/common/entites/EntityDataParser";
import { HeroModule } from "../../module/hero/HeroModule";
import { BattleTeamDefine } from "../define/BattleTeamDefine";
import { GetTeamInfo_BattleTeam_C2S, GetTeamInfoR_BattleTeam_S2C, HeroPutOn_BattleTeam_C2S, HeroPutOnR_BattleTeam_S2C, HeroPutDown_BattleTeam_C2S, HeroPutDownR_BattleTeam_S2C, ModuleUseTeam_BattleTeam_C2S, ModuleUseTeamR_BattleTeam_S2C, ChangePos_BattleTeam_C2S, ChangePosR_BattleTeam_S2C, ModuleInformation_BattleTeam_S2C, GetAllTeams_BattleTeam_C2S, GetAllTeamsR_BattleTeam_S2C, UnlockModuleP_BattleTeam_S2C, ExchangeTeam_BattleTeam_C2S, ExchangeTeamR_BattleTeam_S2C } from "../proto/BattleTeamProto";


export class BattleTeamProxy {
	private static m_Ins:BattleTeamProxy;
	public static get Ins():BattleTeamProxy {
		if (this.m_Ins == null) {
			this.m_Ins = new BattleTeamProxy();
		}
		return this.m_Ins;
	}

	private _m:number = 91;
	private _s:SocketMgr = SocketMgr.Ins;

	public constructor() {
		this._s.registerModuleName(this._m, "BattleTeamProxy");
		this._s.register(this._m, 1, "ModuleInformation", ModuleInformation_BattleTeam_S2C, BattleTeamDefine.ModuleInformation_BattleTeam_S2C_Def);
		this._s.register(this._m, 2, "GetTeamInfo", GetTeamInfo_BattleTeam_C2S, BattleTeamDefine.GetTeamInfo_BattleTeam_C2S_Def);
		this._s.register(this._m, 3, "GetTeamInfoR", GetTeamInfoR_BattleTeam_S2C, BattleTeamDefine.GetTeamInfoR_BattleTeam_S2C_Def, this.GetTeamInfoRResponse.bind(this));
		this._s.register(this._m, 4, "HeroPutOn", HeroPutOn_BattleTeam_C2S, BattleTeamDefine.HeroPutOn_BattleTeam_C2S_Def);
		this._s.register(this._m, 5, "HeroPutOnR", HeroPutOnR_BattleTeam_S2C, BattleTeamDefine.HeroPutOnR_BattleTeam_S2C_Def, this.HeroPutOnRResponse.bind(this));
		this._s.register(this._m, 6, "HeroPutDown", HeroPutDown_BattleTeam_C2S, BattleTeamDefine.HeroPutDown_BattleTeam_C2S_Def);
		this._s.register(this._m, 7, "HeroPutDownR", HeroPutDownR_BattleTeam_S2C, BattleTeamDefine.HeroPutDownR_BattleTeam_S2C_Def, this.HeroPutDownRResponse.bind(this));
		this._s.register(this._m, 8, "ChangePos", ChangePos_BattleTeam_C2S, BattleTeamDefine.ChangePos_BattleTeam_C2S_Def);
		this._s.register(this._m, 9, "ChangePosR", ChangePosR_BattleTeam_S2C, BattleTeamDefine.ChangePosR_BattleTeam_S2C_Def, this.ChangePosRResponse.bind(this));
		this._s.register(this._m, 10, "ModuleUseTeam", ModuleUseTeam_BattleTeam_C2S, BattleTeamDefine.ModuleUseTeam_BattleTeam_C2S_Def);
		this._s.register(this._m, 11, "ModuleUseTeamR", ModuleUseTeamR_BattleTeam_S2C, BattleTeamDefine.ModuleUseTeamR_BattleTeam_S2C_Def, this.ModuleUseTeamRResponse.bind(this));
		this._s.register(this._m, 12, "GetAllTeams", GetAllTeams_BattleTeam_C2S, null);
		this._s.register(this._m, 13, "GetAllTeamsR", GetAllTeamsR_BattleTeam_S2C, BattleTeamDefine.GetAllTeamsR_BattleTeam_S2C_Def, this.GetAllTeamsRResponse.bind(this));
		this._s.register(this._m, 14, "UnlockModuleP", UnlockModuleP_BattleTeam_S2C, BattleTeamDefine.UnlockModuleP_BattleTeam_S2C_Def, this.UnlockModulePPush.bind(this));
		this._s.register(this._m, 15, "ExchangeTeam", ExchangeTeam_BattleTeam_C2S, BattleTeamDefine.ExchangeTeam_BattleTeam_C2S_Def);
		this._s.register(this._m, 16, "ExchangeTeamR", ExchangeTeamR_BattleTeam_S2C, BattleTeamDefine.ExchangeTeamR_BattleTeam_S2C_Def, this.ExchangeTeamRResponse.bind(this));
	}
	public GetTeamInfoRequest(c2s:GetTeamInfo_BattleTeam_C2S, args?:any[]) {
		this._s.send(this._m, 2, c2s, args);
	}

	// 上阵		
	public HeroPutOnRequest(c2s:HeroPutOn_BattleTeam_C2S, args?:any[]) {
		this._s.send(this._m, 4, c2s, args);
	}

	// 下阵		
	public HeroPutDownRequest(c2s:HeroPutDown_BattleTeam_C2S, args?:any[]) {
		this._s.send(this._m, 6, c2s, args);
	}

	// 队伍位置切换		
	public ChangePosRequest(c2s:ChangePos_BattleTeam_C2S, args?:any[]) {
		this._s.send(this._m, 8, c2s, args);
	}

	// 模块使用队伍		
	public ModuleUseTeamRequest(c2s:ModuleUseTeam_BattleTeam_C2S, args?:any[]) {
		this._s.send(this._m, 10, c2s, args);
	}

	public GetAllTeamsRequest(args?:any[]) {
		this._s.send(this._m, 12, null, args);
	}

	public ExchangeTeamRequest(c2s:ExchangeTeam_BattleTeam_C2S, args?:any[]) {
		this._s.send(this._m, 15, c2s, args);
	}

	//*************************************************************/
	//	以上代码由工具生成，将自动覆盖，禁止在上方区域内写代码 !!!
	//	以上代码由工具生成，将自动覆盖，禁止在上方区域内写代码 !!!
	//	以上代码由工具生成，将自动覆盖，禁止在上方区域内写代码 !!!
	//*************************************************************/@EndFlag



	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private UnlockModulePPush(s2c:UnlockModuleP_BattleTeam_S2C, args:any[]) {
		if (s2c?.moduleId && s2c?.info) {
			let moduleId = s2c.moduleId;
			BattleTeamModule.Ins.updateModuleTeamInfo(moduleId, s2c.info);
		}
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private GetTeamInfoRResponse(s2c:GetTeamInfoR_BattleTeam_S2C, args:any[], cmd:number = 3) {
		let moduleId: number = args[0];
		if (moduleId) {
			BattleTeamModule.Ins.updateModuleTeadId(moduleId, s2c?.usedTeamId);
			BattleTeamModule.Ins.updateTeamId2TeamInfoMap(moduleId, s2c?.teamInfos);
		}
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private HeroPutOnRResponse(s2c:HeroPutOnR_BattleTeam_S2C, args:any[], cmd:number = 5) {
		let teamId: number = args[0];
		let moduleId: number = args[1];
		if (teamId != undefined && moduleId != undefined) {
			BattleTeamModule.Ins.updateTeamInfo(moduleId, teamId, s2c?.info);
		}
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private HeroPutDownRResponse(s2c:HeroPutDownR_BattleTeam_S2C, args:any[], cmd:number = 7) {
		HeroModule.Ins.addHeroList(s2c?.heroList);
		
		let teamId: number = args[0];
		let moduleId: number = args[1];
		if (teamId != undefined && moduleId != undefined) {
			BattleTeamModule.Ins.updateTeamInfo(moduleId, teamId, s2c?.info);
		}
		EntityDataParser.Ins.handleClientRewardAndCost(s2c?.reward, undefined, true);
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private ModuleUseTeamRResponse(s2c:ModuleUseTeamR_BattleTeam_S2C, args:any[], cmd:number = 11) {
		let moduleId: number = args[0];
		let teamId: number = args[1];
		if (moduleId && teamId != undefined) {
			BattleTeamModule.Ins.updateModuleTeadId(moduleId, teamId);
		}
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private ChangePosRResponse(s2c:ChangePosR_BattleTeam_S2C, args:any[], cmd:number = 9) {
		HeroModule.Ins.addHeroList(s2c?.heroList);
		
		let teamId: number = args[0];
		let moduleId: number = args[1];
		if (moduleId != undefined && s2c?.info) {
			BattleTeamModule.Ins.updateModuleTeamInfo(moduleId, s2c.info);
		}
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private GetAllTeamsRResponse(s2c:GetAllTeamsR_BattleTeam_S2C, args:any[], cmd:number = 13) {
		BattleTeamModule.Ins.updateModuleTeamInfoByDic(s2c?.moduleInfos);
	}	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private ExchangeTeamRResponse(s2c:ExchangeTeamR_BattleTeam_S2C, args:any[], cmd:number = 16) {
		if (s2c.err > 0) {
			this._s.showError(this._m, cmd, s2c.err);
			return;
		}
		let moduleId: number = args[0];
		BattleTeamModule.Ins.updateModuleTeamInfo(moduleId,s2c.moduleInfos.getValue(moduleId))
	}


}