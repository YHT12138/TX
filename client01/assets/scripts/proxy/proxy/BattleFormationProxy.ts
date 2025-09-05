// 此代码自动生成,只允许修改处理方法. @version:24;
import { SocketMgr } from "../../extension/socket/SocketMgr";
import { BattleFormationModule } from "../../module/battleFormation/BattleFormationModule";
import { BattleFormationModuleEventType } from "../../module/battleFormation/types/BattleFormationModuleEventType";
import { BattleFormationInfo_BattleFormation_S2C, BattleFormationHeroInfo_BattleFormation_S2C, BattleFormationTeamInfo_BattleFormation_S2C, GetBattleFormationInfo_BattleFormation_C2S, GetBattleFormationInfoR_BattleFormation_S2C, ModifyBattleFormationName_BattleFormation_C2S, ModifyBattleFormationNameR_BattleFormation_S2C, ModifyBattleFormationTeam_BattleFormation_C2S, ModifyBattleFormationTeamR_BattleFormation_S2C, BattleFormationInfoP_BattleFormation_S2C, BattleFormationModuleInfo_BattleFormation_S2C, ChooseBattleFormationTeam_BattleFormation_C2S, ChooseBattleFormationTeamR_BattleFormation_S2C, ModuleInfoP_BattleFormation_S2C, UuidInfos_BattleFormation_S2C } from "../proto/BattleFormationProto";
import { BattleFormationDefine } from "../define/BattleFormationDefine";


export class BattleFormationProxy {
	private static m_Ins:BattleFormationProxy;
	public static get Ins():BattleFormationProxy {
		if (this.m_Ins == null) {
			this.m_Ins = new BattleFormationProxy();
		}
		return this.m_Ins;
	}

	private _m:number = 77;
	private _s:SocketMgr = SocketMgr.Ins;

	public constructor() {
		this._s.registerModuleName(this._m, "BattleFormationProxy");
		this._s.register(this._m, 1, "BattleFormationInfo", BattleFormationInfo_BattleFormation_S2C, BattleFormationDefine.BattleFormationInfo_BattleFormation_S2C_Def);
		this._s.register(this._m, 2, "BattleFormationHeroInfo", BattleFormationHeroInfo_BattleFormation_S2C, BattleFormationDefine.BattleFormationHeroInfo_BattleFormation_S2C_Def);
		this._s.register(this._m, 3, "BattleFormationTeamInfo", BattleFormationTeamInfo_BattleFormation_S2C, BattleFormationDefine.BattleFormationTeamInfo_BattleFormation_S2C_Def);
		this._s.register(this._m, 4, "GetBattleFormationInfo", GetBattleFormationInfo_BattleFormation_C2S, null);
		this._s.register(this._m, 5, "GetBattleFormationInfoR", GetBattleFormationInfoR_BattleFormation_S2C, BattleFormationDefine.GetBattleFormationInfoR_BattleFormation_S2C_Def, this.GetBattleFormationInfoRResponse.bind(this));
		this._s.register(this._m, 6, "ModifyBattleFormationName", ModifyBattleFormationName_BattleFormation_C2S, BattleFormationDefine.ModifyBattleFormationName_BattleFormation_C2S_Def);
		this._s.register(this._m, 7, "ModifyBattleFormationNameR", ModifyBattleFormationNameR_BattleFormation_S2C, BattleFormationDefine.ModifyBattleFormationNameR_BattleFormation_S2C_Def, this.ModifyBattleFormationNameRResponse.bind(this));
		this._s.register(this._m, 8, "ModifyBattleFormationTeam", ModifyBattleFormationTeam_BattleFormation_C2S, BattleFormationDefine.ModifyBattleFormationTeam_BattleFormation_C2S_Def);
		this._s.register(this._m, 9, "ModifyBattleFormationTeamR", ModifyBattleFormationTeamR_BattleFormation_S2C, BattleFormationDefine.ModifyBattleFormationTeamR_BattleFormation_S2C_Def, this.ModifyBattleFormationTeamRResponse.bind(this));
		this._s.register(this._m, 10, "BattleFormationInfoP", BattleFormationInfoP_BattleFormation_S2C, BattleFormationDefine.BattleFormationInfoP_BattleFormation_S2C_Def, this.BattleFormationInfoPPush.bind(this));
		this._s.register(this._m, 11, "BattleFormationModuleInfo", BattleFormationModuleInfo_BattleFormation_S2C, BattleFormationDefine.BattleFormationModuleInfo_BattleFormation_S2C_Def);
		this._s.register(this._m, 12, "ChooseBattleFormationTeam", ChooseBattleFormationTeam_BattleFormation_C2S, BattleFormationDefine.ChooseBattleFormationTeam_BattleFormation_C2S_Def);
		this._s.register(this._m, 13, "ChooseBattleFormationTeamR", ChooseBattleFormationTeamR_BattleFormation_S2C, BattleFormationDefine.ChooseBattleFormationTeamR_BattleFormation_S2C_Def, this.ChooseBattleFormationTeamRResponse.bind(this));
		this._s.register(this._m, 14, "UuidInfos", UuidInfos_BattleFormation_S2C, BattleFormationDefine.UuidInfos_BattleFormation_S2C_Def);
		this._s.register(this._m, 15, "ModuleInfoP", ModuleInfoP_BattleFormation_S2C, BattleFormationDefine.ModuleInfoP_BattleFormation_S2C_Def, this.ModuleInfoPPush.bind(this));
	}
	public GetBattleFormationInfoRequest(args?:any[]) {
		this._s.send(this._m, 4, null, args);
	}

	// 修改队伍名称		
	public ModifyBattleFormationNameRequest(c2s:ModifyBattleFormationName_BattleFormation_C2S, args?:any[]) {
		this._s.send(this._m, 6, c2s, args);
	}

	// 布阵		
	public ModifyBattleFormationTeamRequest(c2s:ModifyBattleFormationTeam_BattleFormation_C2S, args?:any[]) {
		this._s.send(this._m, 8, c2s, args);
	}

	// 队伍选择		
	public ChooseBattleFormationTeamRequest(c2s:ChooseBattleFormationTeam_BattleFormation_C2S, args?:any[]) {
		this._s.send(this._m, 12, c2s, args);
	}

	//*************************************************************/
	//	以上代码由工具生成，将自动覆盖，禁止在上方区域内写代码 !!!
	//	以上代码由工具生成，将自动覆盖，禁止在上方区域内写代码 !!!
	//	以上代码由工具生成，将自动覆盖，禁止在上方区域内写代码 !!!
	//*************************************************************/@EndFlag



	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private GetBattleFormationInfoRResponse(s2c:GetBattleFormationInfoR_BattleFormation_S2C, args:any[], cmd:number = 5) {


		BattleFormationModule.Ins.updateTeamId2TeamInfoMap(s2c.battleFormationList);
		BattleFormationModule.Ins.updateModuleId2TeamIdMap(s2c.battleFormationModuleList);
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private ModifyBattleFormationNameRResponse(s2c:ModifyBattleFormationNameR_BattleFormation_S2C, args:any[], cmd:number = 7) {


	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private ModifyBattleFormationTeamRResponse(s2c:ModifyBattleFormationTeamR_BattleFormation_S2C, args:any[], cmd:number = 9) {


		BattleFormationModule.Ins.updateTeamFormationInfo(s2c.battleFormationInfo);
		BattleFormationModule.Ins.dispatchEvent(BattleFormationModuleEventType.ModifyBattleFormationTeamRResponse, s2c, ...args);
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	// 阵容更新下体，增量		
	private BattleFormationInfoPPush(s2c:BattleFormationInfoP_BattleFormation_S2C, args:any[]) {
		BattleFormationModule.Ins.updateTeamId2TeamInfoMap(s2c.battleFormationList, false);
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private ChooseBattleFormationTeamRResponse(s2c:ChooseBattleFormationTeamR_BattleFormation_S2C, args:any[], cmd:number = 13) {


		BattleFormationModule.Ins.updateModuleId2TeamIdMap(s2c.battleFormationModuleList);
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	// 模块列表下推		
	private ModuleInfoPPush(s2c:ModuleInfoP_BattleFormation_S2C, args:any[]) {
		BattleFormationModule.Ins.updateModuleId2TeamIdMap(s2c.battleFormationModuleList);
	}
}