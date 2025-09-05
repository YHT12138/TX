// 此代码自动生成,只允许修改处理方法. @version:24;
import { SocketMgr } from "../../extension/socket/SocketMgr";
import { TeamFormationModule } from "../../module/teamFormation/TeamFormationModule";
import { ChangeModuleHeroListR_ModuleTeam_S2C, ChangeModuleHeroList_ModuleTeam_C2S, ChangeModuleTeamEquipR_ModuleTeam_S2C, ChangeModuleTeamEquip_ModuleTeam_C2S, ChangeModuleTeamPetR_ModuleTeam_S2C, ChangeModuleTeamPet_ModuleTeam_C2S, GetModuleTeamInfoR_ModuleTeam_S2C, GetModuleTeamInfo_ModuleTeam_C2S, Hero_ModuleTeam_S2C, ModuleHeroListP_ModuleTeam_S2C, ModuleTeam_ModuleTeam_S2C, HeroPutDown_ModuleTeam_C2S, HeroPutDownR_ModuleTeam_S2C } from "../proto/ModuleTeamProto";
import { ModuleTeamDefine } from "../define/ModuleTeamDefine";
import { HeroModule } from "../../module/hero/HeroModule";
import { EntityDataParser } from "../../module/common/entites/EntityDataParser";
import { EHeroEventType } from "../../module/hero/types/EHeroEventType";


export class ModuleTeamProxy {
	private static m_Ins:ModuleTeamProxy;
	public static get Ins():ModuleTeamProxy {
		if (this.m_Ins == null) {
			this.m_Ins = new ModuleTeamProxy();
		}
		return this.m_Ins;
	}

	private _m:number = 45;
	private _s:SocketMgr = SocketMgr.Ins;

	public constructor() {
		this._s.registerModuleName(this._m, "ModuleTeamProxy");
		this._s.register(this._m, 1, "Hero", Hero_ModuleTeam_S2C, ModuleTeamDefine.Hero_ModuleTeam_S2C_Def);
		this._s.register(this._m, 2, "ModuleTeam", ModuleTeam_ModuleTeam_S2C, ModuleTeamDefine.ModuleTeam_ModuleTeam_S2C_Def);
		this._s.register(this._m, 3, "GetModuleTeamInfo", GetModuleTeamInfo_ModuleTeam_C2S, ModuleTeamDefine.GetModuleTeamInfo_ModuleTeam_C2S_Def);
		this._s.register(this._m, 4, "GetModuleTeamInfoR", GetModuleTeamInfoR_ModuleTeam_S2C, ModuleTeamDefine.GetModuleTeamInfoR_ModuleTeam_S2C_Def, this.GetModuleTeamInfoRResponse.bind(this));
		this._s.register(this._m, 5, "ChangeModuleHeroList", ChangeModuleHeroList_ModuleTeam_C2S, ModuleTeamDefine.ChangeModuleHeroList_ModuleTeam_C2S_Def);
		this._s.register(this._m, 6, "ChangeModuleHeroListR", ChangeModuleHeroListR_ModuleTeam_S2C, ModuleTeamDefine.ChangeModuleHeroListR_ModuleTeam_S2C_Def, this.ChangeModuleHeroListRResponse.bind(this));
		this._s.register(this._m, 7, "ChangeModuleTeamPet", ChangeModuleTeamPet_ModuleTeam_C2S, ModuleTeamDefine.ChangeModuleTeamPet_ModuleTeam_C2S_Def);
		this._s.register(this._m, 8, "ChangeModuleTeamPetR", ChangeModuleTeamPetR_ModuleTeam_S2C, ModuleTeamDefine.ChangeModuleTeamPetR_ModuleTeam_S2C_Def, this.ChangeModuleTeamPetRResponse.bind(this));
		this._s.register(this._m, 9, "ChangeModuleTeamEquip", ChangeModuleTeamEquip_ModuleTeam_C2S, ModuleTeamDefine.ChangeModuleTeamEquip_ModuleTeam_C2S_Def);
		this._s.register(this._m, 10, "ChangeModuleTeamEquipR", ChangeModuleTeamEquipR_ModuleTeam_S2C, ModuleTeamDefine.ChangeModuleTeamEquipR_ModuleTeam_S2C_Def, this.ChangeModuleTeamEquipRResponse.bind(this));
		this._s.register(this._m, 11, "ModuleHeroListP", ModuleHeroListP_ModuleTeam_S2C, ModuleTeamDefine.ModuleHeroListP_ModuleTeam_S2C_Def, this.ModuleHeroListPPush.bind(this));
		this._s.register(this._m, 12, "HeroPutDown", HeroPutDown_ModuleTeam_C2S, ModuleTeamDefine.HeroPutDown_ModuleTeam_C2S_Def);
		this._s.register(this._m, 13, "HeroPutDownR", HeroPutDownR_ModuleTeam_S2C, ModuleTeamDefine.HeroPutDownR_ModuleTeam_S2C_Def, this.HeroPutDownRResponse.bind(this));
	}
	public GetModuleTeamInfoRequest(c2s:GetModuleTeamInfo_ModuleTeam_C2S, args?:any[]) {
		this._s.send(this._m, 3, c2s, args);
	}

	public ChangeModuleHeroListRequest(c2s:ChangeModuleHeroList_ModuleTeam_C2S, args?:any[]) {
		this._s.send(this._m, 5, c2s, args);
	}

	public ChangeModuleTeamPetRequest(c2s:ChangeModuleTeamPet_ModuleTeam_C2S, args?:any[]) {
		this._s.send(this._m, 7, c2s, args);
	}

	public ChangeModuleTeamEquipRequest(c2s:ChangeModuleTeamEquip_ModuleTeam_C2S, args?:any[]) {
		this._s.send(this._m, 9, c2s, args);
	}

	// 下阵		
	public HeroPutDownRequest(c2s:HeroPutDown_ModuleTeam_C2S, args?:any[]) {
		this._s.send(this._m, 12, c2s, args);
	}

	//*************************************************************/
	//	以上代码由工具生成，将自动覆盖，禁止在上方区域内写代码 !!!
	//	以上代码由工具生成，将自动覆盖，禁止在上方区域内写代码 !!!
	//	以上代码由工具生成，将自动覆盖，禁止在上方区域内写代码 !!!
	//*************************************************************/@EndFlag



	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private GetModuleTeamInfoRResponse(s2c:GetModuleTeamInfoR_ModuleTeam_S2C, args:any[], cmd:number = 4) {

		TeamFormationModule.Ins.onGetModuleTeamInfoRResponse(s2c, args);
		if ((args[0]) instanceof Function) args[0](s2c);
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private ChangeModuleHeroListRResponse(s2c:ChangeModuleHeroListR_ModuleTeam_S2C, args:any[], cmd:number = 6) {

		TeamFormationModule.Ins.onChangeModuleHeroListRResponse(s2c, args);
		if ((args[0]) instanceof Function) args[0](s2c);
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private ChangeModuleTeamPetRResponse(s2c:ChangeModuleTeamPetR_ModuleTeam_S2C, args:any[], cmd:number = 8) {

		TeamFormationModule.Ins.onChangeModuleTeamPetRResponse(s2c);
		if ((args[0]) instanceof Function) args[0](s2c);
	}


	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private ModuleHeroListPPush(s2c:ModuleHeroListP_ModuleTeam_S2C, args:any[]) {
		TeamFormationModule.Ins.onModuleHeroListPPush(s2c);
	}	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private ChangeModuleTeamEquipRResponse(s2c:ChangeModuleTeamEquipR_ModuleTeam_S2C, args:any[], cmd:number = 10) {


	}	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private HeroPutDownRResponse(s2c:HeroPutDownR_ModuleTeam_S2C, args:any[], cmd:number = 13) {
		if (s2c.err > 0) {
			this._s.showError(this._m, cmd, s2c.err);
			return;
		}
		HeroModule.Ins.addHeroList(s2c.heroList);
		EntityDataParser.Ins.handleClientRewardAndCost(s2c.clientReward, undefined, true);
		TeamFormationModule.Ins.onChangeModuleHeroListRResponse(s2c, args);
		HeroModule.Ins.dispatchEvent(EHeroEventType.HeroListUpdate);
		if (args && args[0] instanceof Function) args[0]();
	}


}