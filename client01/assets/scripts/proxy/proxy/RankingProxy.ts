// 此代码自动生成,只允许修改处理方法. @version:24;
import { CommonRankP_Ranking_S2C, GetTeamCommonRankR_Ranking_S2C, GetTeamCommonRank_Ranking_C2S, GetCommonRankR_Ranking_S2C, GetCommonRank_Ranking_C2S } from "../proto/RankingProto";
import { RankModule } from "../../module/rank/RankModule";
import { SocketMgr } from "../../extension/socket/SocketMgr";
import { RankingDefine } from "../define/RankingDefine";


export class RankingProxy {
	private static m_Ins:RankingProxy;
	public static get Ins():RankingProxy {
		if (this.m_Ins == null) {
			this.m_Ins = new RankingProxy();
		}
		return this.m_Ins;
	}

	private _m:number = 11;
	private _s:SocketMgr = SocketMgr.Ins;

	public constructor() {
		this._s.registerModuleName(this._m, "RankingProxy");
		this._s.register(this._m, 1, "GetCommonRank", GetCommonRank_Ranking_C2S, RankingDefine.GetCommonRank_Ranking_C2S_Def);
		this._s.register(this._m, 2, "GetCommonRankR", GetCommonRankR_Ranking_S2C, RankingDefine.GetCommonRankR_Ranking_S2C_Def, this.GetCommonRankRResponse.bind(this), false, true);
		this._s.register(this._m, 3, "GetTeamCommonRank", GetTeamCommonRank_Ranking_C2S, RankingDefine.GetTeamCommonRank_Ranking_C2S_Def);
		this._s.register(this._m, 4, "GetTeamCommonRankR", GetTeamCommonRankR_Ranking_S2C, RankingDefine.GetTeamCommonRankR_Ranking_S2C_Def, this.GetTeamCommonRankRResponse.bind(this));
		this._s.register(this._m, 5, "CommonRankP", CommonRankP_Ranking_S2C, RankingDefine.CommonRankP_Ranking_S2C_Def, this.CommonRankPPush.bind(this));
	}
	// 获取个人/公会通用排行榜		
	public GetCommonRankRequest(c2s:GetCommonRank_Ranking_C2S, args?:any[]) {
		this._s.send(this._m, 1, c2s, args);
	}

	// 获取队伍通用排行榜		
	public GetTeamCommonRankRequest(c2s:GetTeamCommonRank_Ranking_C2S, args?:any[]) {
		this._s.send(this._m, 3, c2s, args);
	}

	//*************************************************************/
	//	以上代码由工具生成，将自动覆盖，禁止在上方区域内写代码 !!!
	//	以上代码由工具生成，将自动覆盖，禁止在上方区域内写代码 !!!
	//	以上代码由工具生成，将自动覆盖，禁止在上方区域内写代码 !!!
	//*************************************************************/@EndFlag



	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private GetCommonRankRResponse(s2c:GetCommonRankR_Ranking_S2C, args:any[], cmd:number = 2) {
		//错误数据由各模块自己处理
		// if (s2c.err > 0) {
		// this._s.showError(this._m, cmd, s2c.err);
		// return;
		// }
		RankModule.Ins.onGetRankListR(s2c, args)
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private GetTeamCommonRankRResponse(s2c:GetTeamCommonRankR_Ranking_S2C, args:any[], cmd:number = 4) {


	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private CommonRankPPush(s2c:CommonRankP_Ranking_S2C, args:any[]) {

	}
}