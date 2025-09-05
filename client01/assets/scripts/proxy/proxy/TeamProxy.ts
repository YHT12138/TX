// 此代码自动生成,只允许修改处理方法. @version:24;
import { SocketMgr } from "../../extension/socket/SocketMgr";
import { TeamInfoP_Team_S2C, ChangeFormationR_Team_S2C, ChangeFormation_Team_C2S, GetTeamInfoR_Team_S2C, GetTeamInfo_Team_C2S, SModuleTeam_Team_S2C, STeam_Team_S2C, SHeroTeam_Team_S2C, SHeroPosition_Team_S2C } from "../proto/TeamProto";
import { TeamDefine } from "../define/TeamDefine";


export class TeamProxy {
	private static m_Ins:TeamProxy;
	public static get Ins():TeamProxy {
		if (this.m_Ins == null) {
			this.m_Ins = new TeamProxy();
		}
		return this.m_Ins;
	}

	private _m:number = 35;
	private _s:SocketMgr = SocketMgr.Ins;

	public constructor() {
		this._s.registerModuleName(this._m, "TeamProxy");
		this._s.register(this._m, 1, "SHeroPosition", SHeroPosition_Team_S2C, TeamDefine.SHeroPosition_Team_S2C_Def);
		this._s.register(this._m, 2, "SHeroTeam", SHeroTeam_Team_S2C, TeamDefine.SHeroTeam_Team_S2C_Def);
		this._s.register(this._m, 3, "STeam", STeam_Team_S2C, TeamDefine.STeam_Team_S2C_Def);
		this._s.register(this._m, 4, "SModuleTeam", SModuleTeam_Team_S2C, TeamDefine.SModuleTeam_Team_S2C_Def);
		this._s.register(this._m, 5, "GetTeamInfo", GetTeamInfo_Team_C2S, TeamDefine.GetTeamInfo_Team_C2S_Def);
		this._s.register(this._m, 6, "GetTeamInfoR", GetTeamInfoR_Team_S2C, TeamDefine.GetTeamInfoR_Team_S2C_Def, this.GetTeamInfoRResponse.bind(this));
		this._s.register(this._m, 7, "ChangeFormation", ChangeFormation_Team_C2S, TeamDefine.ChangeFormation_Team_C2S_Def);
		this._s.register(this._m, 8, "ChangeFormationR", ChangeFormationR_Team_S2C, TeamDefine.ChangeFormationR_Team_S2C_Def, this.ChangeFormationRResponse.bind(this));
		this._s.register(this._m, 9, "TeamInfoP", TeamInfoP_Team_S2C, TeamDefine.TeamInfoP_Team_S2C_Def, this.TeamInfoPPush.bind(this));
	}
	public GetTeamInfoRequest(c2s:GetTeamInfo_Team_C2S, args?:any[]) {
		this._s.send(this._m, 5, c2s, args);
	}

	public ChangeFormationRequest(c2s:ChangeFormation_Team_C2S, args?:any[]) {
		this._s.send(this._m, 7, c2s, args);
	}

	//*************************************************************/
	//	以上代码由工具生成，将自动覆盖，禁止在上方区域内写代码 !!!
	//	以上代码由工具生成，将自动覆盖，禁止在上方区域内写代码 !!!
	//	以上代码由工具生成，将自动覆盖，禁止在上方区域内写代码 !!!
	//*************************************************************/@EndFlag



	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private GetTeamInfoRResponse(s2c:GetTeamInfoR_Team_S2C, args:any[], cmd:number = 6) {

		let teamModule = TeamModule.Ins;
		teamModule.updateModuleTeams(s2c.moduleTeams);
		teamModule.dispatchEvent(TeamModuleEventType.GetTeamInfoRResponse);
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private ChangeFormationRResponse(s2c:ChangeFormationR_Team_S2C, args:any[], cmd:number = 8) {

		let teamModule = TeamModule.Ins;
		teamModule.updateModuleTeamByModuleType(s2c.moduleTeams);
		teamModule.dispatchEvent(TeamModuleEventType.ChangeFormationRResponse);
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private TeamInfoPPush(s2c:TeamInfoP_Team_S2C, args:any[]) {
		// let teamModule = TeamModule.Ins;
		// teamModule.updateModuleTeamByModuleType(s2c.moduleTeam);
		// teamModule.dispatchEvent(TeamModuleEventType.TeamInfoPPush);
	}
}