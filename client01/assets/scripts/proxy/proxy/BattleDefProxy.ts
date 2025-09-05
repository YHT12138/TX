// 此代码自动生成,只允许修改处理方法. @version:24;
import { SocketMgr } from "../../extension/socket/SocketMgr";
import { AccountBuff_BattleDef_S2C, Buff_BattleDef_S2C, SBattleEntity_BattleDef_S2C, SMagicalEntity_BattleDef_S2C, SBattleTeam_BattleDef_S2C, SBattleRes_BattleDef_S2C, SBattleRound_BattleDef_S2C, SBattleInfo_BattleDef_S2C, SEntityResult_BattleDef_S2C, SWchessBattleTeam_BattleDef_S2C, MemberInfo_BattleDef_S2C, SBattleHorse_BattleDef_S2C, SEquipEntity_BattleDef_S2C } from "../proto/BattleDefProto";
import { BattleDefDefine } from "../define/BattleDefDefine";


export class BattleDefProxy {
	private static m_Ins:BattleDefProxy;
	public static get Ins():BattleDefProxy {
		if (this.m_Ins == null) {
			this.m_Ins = new BattleDefProxy();
		}
		return this.m_Ins;
	}

	private _m:number = 17;
	private _s:SocketMgr = SocketMgr.Ins;

	public constructor() {
		this._s.registerModuleName(this._m, "BattleDefProxy");
		this._s.register(this._m, 1, "Buff", Buff_BattleDef_S2C, BattleDefDefine.Buff_BattleDef_S2C_Def);
		this._s.register(this._m, 2, "AccountBuff", AccountBuff_BattleDef_S2C, BattleDefDefine.AccountBuff_BattleDef_S2C_Def);
		this._s.register(this._m, 3, "SBattleEntity", SBattleEntity_BattleDef_S2C, BattleDefDefine.SBattleEntity_BattleDef_S2C_Def);
		this._s.register(this._m, 4, "SEquipEntity", SEquipEntity_BattleDef_S2C, BattleDefDefine.SEquipEntity_BattleDef_S2C_Def);
		this._s.register(this._m, 5, "SBattleTeam", SBattleTeam_BattleDef_S2C, BattleDefDefine.SBattleTeam_BattleDef_S2C_Def);
		this._s.register(this._m, 6, "SBattleRes", SBattleRes_BattleDef_S2C, BattleDefDefine.SBattleRes_BattleDef_S2C_Def);
		this._s.register(this._m, 7, "SBattleRound", SBattleRound_BattleDef_S2C, BattleDefDefine.SBattleRound_BattleDef_S2C_Def);
		this._s.register(this._m, 8, "SBattleInfo", SBattleInfo_BattleDef_S2C, BattleDefDefine.SBattleInfo_BattleDef_S2C_Def);
		this._s.register(this._m, 9, "SEntityResult", SEntityResult_BattleDef_S2C, BattleDefDefine.SEntityResult_BattleDef_S2C_Def);
		this._s.register(this._m, 10, "SWchessBattleTeam", SWchessBattleTeam_BattleDef_S2C, BattleDefDefine.SWchessBattleTeam_BattleDef_S2C_Def);
		this._s.register(this._m, 11, "MemberInfo", MemberInfo_BattleDef_S2C, BattleDefDefine.MemberInfo_BattleDef_S2C_Def);
		this._s.register(this._m, 12, "SBattleHorse", SBattleHorse_BattleDef_S2C, BattleDefDefine.SBattleHorse_BattleDef_S2C_Def);
	}
	//*************************************************************/
	//	以上代码由工具生成，将自动覆盖，禁止在上方区域内写代码 !!!
	//	以上代码由工具生成，将自动覆盖，禁止在上方区域内写代码 !!!
	//	以上代码由工具生成，将自动覆盖，禁止在上方区域内写代码 !!!
	//*************************************************************/@EndFlag




}