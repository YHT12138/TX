// 此代码自动生成,只允许修改处理方法. @version:24;
import { ReportType } from "../../core/utils/enum/ReportTypeEnum";
import { SDKMgr } from "../../core/utils/SDKMgr";
import { AudioConfig } from "../../extension/audio/AudioConfig";
import { AudioMgr } from "../../extension/audio/AudioMgr";
import { SocketMgr } from "../../extension/socket/SocketMgr";
import { EntityDataParser } from "../../module/common/entites/EntityDataParser";
import { SummonerModule } from "../../module/summoner/SummonerModule";
import { SummonerModuleEventType } from "../../module/summoner/types/SummonerModuleEventType";
import { GetSummonerInfo_Summoner_C2S, GetSummonerInfoR_Summoner_S2C, UpGradeSummoner_Summoner_C2S, UpGradeSummonerR_Summoner_S2C, UpSectionSummoner_Summoner_C2S, UpSectionSummonerR_Summoner_S2C, ActivateDestiny_Summoner_C2S, ActivateDestinyR_Summoner_S2C, ChangeDestinyFormation_Summoner_C2S, ChangeDestinyFormationR_Summoner_S2C } from "../proto/SummonerProto";
import { SummonerDefine } from "../define/SummonerDefine";


export class SummonerProxy {
	private static m_Ins:SummonerProxy;
	public static get Ins():SummonerProxy {
		if (this.m_Ins == null) {
			this.m_Ins = new SummonerProxy();
		}
		return this.m_Ins;
	}

	private _m:number = 63;
	private _s:SocketMgr = SocketMgr.Ins;

	public constructor() {
		this._s.registerModuleName(this._m, "SummonerProxy");
		this._s.register(this._m, 1, "GetSummonerInfo", GetSummonerInfo_Summoner_C2S, null);
		this._s.register(this._m, 2, "GetSummonerInfoR", GetSummonerInfoR_Summoner_S2C, SummonerDefine.GetSummonerInfoR_Summoner_S2C_Def, this.GetSummonerInfoRResponse.bind(this));
		this._s.register(this._m, 3, "UpGradeSummoner", UpGradeSummoner_Summoner_C2S, SummonerDefine.UpGradeSummoner_Summoner_C2S_Def);
		this._s.register(this._m, 4, "UpGradeSummonerR", UpGradeSummonerR_Summoner_S2C, SummonerDefine.UpGradeSummonerR_Summoner_S2C_Def, this.UpGradeSummonerRResponse.bind(this));
		this._s.register(this._m, 5, "UpSectionSummoner", UpSectionSummoner_Summoner_C2S, null);
		this._s.register(this._m, 6, "UpSectionSummonerR", UpSectionSummonerR_Summoner_S2C, SummonerDefine.UpSectionSummonerR_Summoner_S2C_Def, this.UpSectionSummonerRResponse.bind(this));
		this._s.register(this._m, 7, "ActivateDestiny", ActivateDestiny_Summoner_C2S, null);
		this._s.register(this._m, 8, "ActivateDestinyR", ActivateDestinyR_Summoner_S2C, SummonerDefine.ActivateDestinyR_Summoner_S2C_Def, this.ActivateDestinyRResponse.bind(this));
		this._s.register(this._m, 9, "ChangeDestinyFormation", ChangeDestinyFormation_Summoner_C2S, SummonerDefine.ChangeDestinyFormation_Summoner_C2S_Def);
		this._s.register(this._m, 10, "ChangeDestinyFormationR", ChangeDestinyFormationR_Summoner_S2C, SummonerDefine.ChangeDestinyFormationR_Summoner_S2C_Def, this.ChangeDestinyFormationRResponse.bind(this));
	}
	// 召唤者信息		
	public GetSummonerInfoRequest(args?:any[]) {
		this._s.send(this._m, 1, null, args);
	}

	// 升级		
	public UpGradeSummonerRequest(c2s:UpGradeSummoner_Summoner_C2S, args?:any[]) {
		this._s.send(this._m, 3, c2s, args);
	}

	// 升阶		
	public UpSectionSummonerRequest(args?:any[]) {
		this._s.send(this._m, 5, null, args);
	}

	// 激活天命		
	public ActivateDestinyRequest(args?:any[]) {
		this._s.send(this._m, 7, null, args);
	}

	// 天命换阵		
	public ChangeDestinyFormationRequest(c2s:ChangeDestinyFormation_Summoner_C2S, args?:any[]) {
		this._s.send(this._m, 9, c2s, args);
	}

	//*************************************************************/
	//	以上代码由工具生成，将自动覆盖，禁止在上方区域内写代码 !!!
	//	以上代码由工具生成，将自动覆盖，禁止在上方区域内写代码 !!!
	//	以上代码由工具生成，将自动覆盖，禁止在上方区域内写代码 !!!
	//*************************************************************/@EndFlag



	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private GetSummonerInfoRResponse(s2c:GetSummonerInfoR_Summoner_S2C, args:any[], cmd:number = 2) {


		SummonerModule.Ins.updateSummonerInfo(s2c.info);
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private UpGradeSummonerRResponse(s2c:UpGradeSummonerR_Summoner_S2C, args:any[], cmd:number = 4) {


		AudioMgr.Ins.playSound(AudioConfig.UI_Leve_Up);
		EntityDataParser.Ins.handleClientRewardAndCost(undefined, s2c.clientCost, false);
		let info = s2c.info;
		SummonerModule.Ins.updateSummonerInfo(info);
		if (args[0] instanceof Function) args[0](s2c);
		SDKMgr.Ins.nodeRecord(ReportType.RoleUpLevel);
		if (info.level >= 12) {
			SDKMgr.Ins.nodeRecord(ReportType.RoleUpLevelSecond);
		} if (info.level >= 2) {
			SDKMgr.Ins.nodeRecord(ReportType.RoleUpLevelFirst);
		}
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private UpSectionSummonerRResponse(s2c:UpSectionSummonerR_Summoner_S2C, args:any[], cmd:number = 6) {


		AudioMgr.Ins.playSound(AudioConfig.UI_Leve_Up);
		EntityDataParser.Ins.handleClientRewardAndCost(undefined, s2c.clientCost, false);
		SummonerModule.Ins.updateSummonerInfo(s2c.info);
		if (args[0] instanceof Function) args[0](s2c);
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private ActivateDestinyRResponse(s2c:ActivateDestinyR_Summoner_S2C, args:any[], cmd:number = 8) {


		EntityDataParser.Ins.handleClientRewardAndCost(undefined, s2c.clientCost, false);
		SummonerModule.Ins.updateSummonerInfo(s2c.info);
		SummonerModule.Ins.dispatchEvent(SummonerModuleEventType.ActivateDestinyRResponse, s2c, ...args);
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private ChangeDestinyFormationRResponse(s2c:ChangeDestinyFormationR_Summoner_S2C, args:any[], cmd:number = 10) {


		SummonerModule.Ins.updateSummonerInfo(s2c.info);
		SummonerModule.Ins.dispatchEvent(SummonerModuleEventType.ChangeDestinyFormationRResponse, s2c, ...args);
	}
}