// 此代码自动生成,只允许修改处理方法. @version:24;
import { SocketMgr } from "../../extension/socket/SocketMgr";
import { GameHallModule } from "../../module/GameHall/GameHallModule";
import { MiniGameDefine } from "../define/MiniGameDefine";
import { MiniGameLevelInfo_MiniGame_S2C, MiniGameRecord_MiniGame_S2C, GetMiniGameRecord_MiniGame_C2S, GetMiniGameRecordR_MiniGame_S2C, PassMiniGame_MiniGame_C2S, PassMiniGameR_MiniGame_S2C, BaseInfo_MiniGame_S2C, RankInfo_MiniGame_S2C, GetRankList_MiniGame_C2S, GetRankListR_MiniGame_S2C } from "../proto/MiniGameProto";


export class MiniGameProxy {
	private static m_Ins:MiniGameProxy;
	public static get Ins():MiniGameProxy {
		if (this.m_Ins == null) {
			this.m_Ins = new MiniGameProxy();
		}
		return this.m_Ins;
	}

	private _m:number = 87;
	private _s:SocketMgr = SocketMgr.Ins;

	public constructor() {
		this._s.registerModuleName(this._m, "MiniGameProxy");
		this._s.register(this._m, 1, "MiniGameLevelInfo", MiniGameLevelInfo_MiniGame_S2C, MiniGameDefine.MiniGameLevelInfo_MiniGame_S2C_Def);
		this._s.register(this._m, 2, "MiniGameRecord", MiniGameRecord_MiniGame_S2C, MiniGameDefine.MiniGameRecord_MiniGame_S2C_Def);
		this._s.register(this._m, 3, "GetMiniGameRecord", GetMiniGameRecord_MiniGame_C2S, MiniGameDefine.GetMiniGameRecord_MiniGame_C2S_Def);
		this._s.register(this._m, 4, "GetMiniGameRecordR", GetMiniGameRecordR_MiniGame_S2C, MiniGameDefine.GetMiniGameRecordR_MiniGame_S2C_Def, this.GetMiniGameRecordRResponse.bind(this));
		this._s.register(this._m, 5, "PassMiniGame", PassMiniGame_MiniGame_C2S, MiniGameDefine.PassMiniGame_MiniGame_C2S_Def);
		this._s.register(this._m, 6, "PassMiniGameR", PassMiniGameR_MiniGame_S2C, MiniGameDefine.PassMiniGameR_MiniGame_S2C_Def, this.PassMiniGameRResponse.bind(this));
		this._s.register(this._m, 7, "BaseInfo", BaseInfo_MiniGame_S2C, MiniGameDefine.BaseInfo_MiniGame_S2C_Def);
		this._s.register(this._m, 8, "RankInfo", RankInfo_MiniGame_S2C, MiniGameDefine.RankInfo_MiniGame_S2C_Def);
		this._s.register(this._m, 9, "GetRankList", GetRankList_MiniGame_C2S, MiniGameDefine.GetRankList_MiniGame_C2S_Def);
		this._s.register(this._m, 10, "GetRankListR", GetRankListR_MiniGame_S2C, MiniGameDefine.GetRankListR_MiniGame_S2C_Def, this.GetRankListRResponse.bind(this));
	}
	public GetMiniGameRecordRequest(c2s:GetMiniGameRecord_MiniGame_C2S, args?:any[]) {
		this._s.send(this._m, 3, c2s, args);
	}

	// 首次通关时发送		
	public PassMiniGameRequest(c2s:PassMiniGame_MiniGame_C2S, args?:any[]) {
		this._s.send(this._m, 5, c2s, args);
	}

	public GetRankListRequest(c2s:GetRankList_MiniGame_C2S, args?:any[]) {
		this._s.send(this._m, 9, c2s, args);
	}

	//*************************************************************/
	//	以上代码由工具生成，将自动覆盖，禁止在上方区域内写代码 !!!
	//	以上代码由工具生成，将自动覆盖，禁止在上方区域内写代码 !!!
	//	以上代码由工具生成，将自动覆盖，禁止在上方区域内写代码 !!!
	//*************************************************************/@EndFlag



	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private GetMiniGameRecordRResponse(s2c:GetMiniGameRecordR_MiniGame_S2C, args:any[], cmd:number = 4) {
		GameHallModule.Ins.updateAllMiniGameInfo(s2c?.records)
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private PassMiniGameRResponse(s2c:PassMiniGameR_MiniGame_S2C, args:any[], cmd:number = 6) {
		if(s2c.clientReward){
			GameHallModule.Ins.gamePassCallBacl(s2c)
		}
		else{
			//第二次进入，刷新数据，没有奖励
			GameHallModule.Ins.refreshLevelInfo()
		}
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private GetRankListRResponse(s2c:GetRankListR_MiniGame_S2C, args:any[], cmd:number = 10) {
		GameHallModule.Ins.updateRankInfo(s2c)
	}
}