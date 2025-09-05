// 此代码自动生成,只允许修改处理方法. @version:24;
import { BattlePlayBackR_Battle_S2C, BattlePlayBack_Battle_C2S, ChallengePlayerR_Battle_S2C, ChallengePlayer_Battle_C2S, BattleEndR_Battle_S2C, BattleEnd_Battle_C2S, SBattleResultP_Battle_S2C, SBattleInfoP_Battle_S2C } from "../proto/BattleProto";
import { BattleModule } from "../../module/battle/BattleModule";
import { SocketMgr } from "../../extension/socket/SocketMgr";
import { BattleDefine } from "../define/BattleDefine";


export class BattleProxy {
	private static m_Ins:BattleProxy;
	public static get Ins():BattleProxy {
		if (this.m_Ins == null) {
			this.m_Ins = new BattleProxy();
		}
		return this.m_Ins;
	}

	private _m:number = 8;
	private _s:SocketMgr = SocketMgr.Ins;

	public constructor() {
		this._s.registerModuleName(this._m, "BattleProxy");
		this._s.register(this._m, 1, "SBattleInfoP", SBattleInfoP_Battle_S2C, BattleDefine.SBattleInfoP_Battle_S2C_Def, this.SBattleInfoPPush.bind(this));
		this._s.register(this._m, 2, "SBattleResultP", SBattleResultP_Battle_S2C, BattleDefine.SBattleResultP_Battle_S2C_Def, this.SBattleResultPPush.bind(this));
		this._s.register(this._m, 3, "BattleEnd", BattleEnd_Battle_C2S, BattleDefine.BattleEnd_Battle_C2S_Def);
		this._s.register(this._m, 4, "BattleEndR", BattleEndR_Battle_S2C, BattleDefine.BattleEndR_Battle_S2C_Def, this.BattleEndRResponse.bind(this));
		this._s.register(this._m, 5, "ChallengePlayer", ChallengePlayer_Battle_C2S, BattleDefine.ChallengePlayer_Battle_C2S_Def);
		this._s.register(this._m, 6, "ChallengePlayerR", ChallengePlayerR_Battle_S2C, BattleDefine.ChallengePlayerR_Battle_S2C_Def, this.ChallengePlayerRResponse.bind(this));
		this._s.register(this._m, 7, "BattlePlayBack", BattlePlayBack_Battle_C2S, BattleDefine.BattlePlayBack_Battle_C2S_Def);
		this._s.register(this._m, 8, "BattlePlayBackR", BattlePlayBackR_Battle_S2C, BattleDefine.BattlePlayBackR_Battle_S2C_Def, this.BattlePlayBackRResponse.bind(this));
	}
	//战斗结束通知		
	public BattleEndRequest(c2s:BattleEnd_Battle_C2S, args?:any[]) {
		this._s.send(this._m, 3, c2s, args);
	}

	// 挑战玩家		
	public ChallengePlayerRequest(c2s:ChallengePlayer_Battle_C2S, args?:any[]) {
		this._s.send(this._m, 5, c2s, args);
	}

	// 战斗回放		
	public BattlePlayBackRequest(c2s:BattlePlayBack_Battle_C2S, args?:any[]) {
		this._s.send(this._m, 7, c2s, args);
	}

	//*************************************************************/
	//	以上代码由工具生成，将自动覆盖，禁止在上方区域内写代码 !!!
	//	以上代码由工具生成，将自动覆盖，禁止在上方区域内写代码 !!!
	//	以上代码由工具生成，将自动覆盖，禁止在上方区域内写代码 !!!
	//*************************************************************/@EndFlag



	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	// 单推战报， 只有在战报被分割是才有		
	private SBattleInfoPPush(s2c:SBattleInfoP_Battle_S2C, args:any[]) {
		BattleModule.Ins.addBattleRes(s2c);
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	//战斗结束相关奖励		
	private SBattleResultPPush(s2c:SBattleResultP_Battle_S2C, args:any[]) {

		BattleModule.Ins.addNewBattle(s2c);

	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private BattleEndRResponse(s2c:BattleEndR_Battle_S2C, args:any[], cmd:number = 4) {


	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private ChallengePlayerRResponse(s2c:ChallengePlayerR_Battle_S2C, args:any[], cmd:number = 6) {


	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private BattlePlayBackRResponse(s2c:BattlePlayBackR_Battle_S2C, args:any[], cmd:number = 8) {


	}
}