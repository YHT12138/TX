// 此代码自动生成,只允许修改处理方法. @version:24;
import { PopMgr } from "../../core/popMessage/PopMgr";
import { SocketMgr } from "../../extension/socket/SocketMgr";
import { EntityDataParser } from "../../module/common/entites/EntityDataParser";
import { GuildModule } from "../../module/guild/GuildModule";
import { GuildModuleEventType } from "../../module/guild/types/GuildModuleEventType";
import { GuildTranscriptKillInfo_GuildTranscript_S2C, GuildTranscriptBossLifeInfo_GuildTranscript_S2C, GuildTranscriptBossInfo_GuildTranscript_S2C, GuildTranscriptInfo_GuildTranscript_S2C, GetGuildTranscriptInfo_GuildTranscript_C2S, GetGuildTranscriptInfoR_GuildTranscript_S2C, GetGuildTranscriptDetailInfo_GuildTranscript_C2S, GetGuildTranscriptDetailInfoR_GuildTranscript_S2C, ChallengeGuildTranscript_GuildTranscript_C2S, ChallengeGuildTranscriptR_GuildTranscript_S2C, GuildTranscriptInfoP_GuildTranscript_S2C } from "../proto/GuildTranscriptProto";
import { GuildTranscriptDefine } from "../define/GuildTranscriptDefine";


export class GuildTranscriptProxy {
	private static m_Ins:GuildTranscriptProxy;
	public static get Ins():GuildTranscriptProxy {
		if (this.m_Ins == null) {
			this.m_Ins = new GuildTranscriptProxy();
		}
		return this.m_Ins;
	}

	private _m:number = 43;
	private _s:SocketMgr = SocketMgr.Ins;

	public constructor() {
		this._s.registerModuleName(this._m, "GuildTranscriptProxy");
		this._s.register(this._m, 1, "GuildTranscriptKillInfo", GuildTranscriptKillInfo_GuildTranscript_S2C, GuildTranscriptDefine.GuildTranscriptKillInfo_GuildTranscript_S2C_Def);
		this._s.register(this._m, 2, "GuildTranscriptBossLifeInfo", GuildTranscriptBossLifeInfo_GuildTranscript_S2C, GuildTranscriptDefine.GuildTranscriptBossLifeInfo_GuildTranscript_S2C_Def);
		this._s.register(this._m, 3, "GuildTranscriptBossInfo", GuildTranscriptBossInfo_GuildTranscript_S2C, GuildTranscriptDefine.GuildTranscriptBossInfo_GuildTranscript_S2C_Def);
		this._s.register(this._m, 4, "GuildTranscriptInfo", GuildTranscriptInfo_GuildTranscript_S2C, GuildTranscriptDefine.GuildTranscriptInfo_GuildTranscript_S2C_Def);
		this._s.register(this._m, 5, "GetGuildTranscriptInfo", GetGuildTranscriptInfo_GuildTranscript_C2S, null);
		this._s.register(this._m, 6, "GetGuildTranscriptInfoR", GetGuildTranscriptInfoR_GuildTranscript_S2C, GuildTranscriptDefine.GetGuildTranscriptInfoR_GuildTranscript_S2C_Def, this.GetGuildTranscriptInfoRResponse.bind(this));
		this._s.register(this._m, 7, "GetGuildTranscriptDetailInfo", GetGuildTranscriptDetailInfo_GuildTranscript_C2S, GuildTranscriptDefine.GetGuildTranscriptDetailInfo_GuildTranscript_C2S_Def);
		this._s.register(this._m, 8, "GetGuildTranscriptDetailInfoR", GetGuildTranscriptDetailInfoR_GuildTranscript_S2C, GuildTranscriptDefine.GetGuildTranscriptDetailInfoR_GuildTranscript_S2C_Def, this.GetGuildTranscriptDetailInfoRResponse.bind(this));
		this._s.register(this._m, 9, "ChallengeGuildTranscript", ChallengeGuildTranscript_GuildTranscript_C2S, GuildTranscriptDefine.ChallengeGuildTranscript_GuildTranscript_C2S_Def);
		this._s.register(this._m, 10, "ChallengeGuildTranscriptR", ChallengeGuildTranscriptR_GuildTranscript_S2C, GuildTranscriptDefine.ChallengeGuildTranscriptR_GuildTranscript_S2C_Def, this.ChallengeGuildTranscriptRResponse.bind(this));
		this._s.register(this._m, 11, "GuildTranscriptInfoP", GuildTranscriptInfoP_GuildTranscript_S2C, GuildTranscriptDefine.GuildTranscriptInfoP_GuildTranscript_S2C_Def, this.GuildTranscriptInfoPPush.bind(this));
	}
	public GetGuildTranscriptInfoRequest(args?:any[]) {
		this._s.send(this._m, 5, null, args);
	}

	public GetGuildTranscriptDetailInfoRequest(c2s:GetGuildTranscriptDetailInfo_GuildTranscript_C2S, args?:any[]) {
		this._s.send(this._m, 7, c2s, args);
	}

	public ChallengeGuildTranscriptRequest(c2s:ChallengeGuildTranscript_GuildTranscript_C2S, args?:any[]) {
		this._s.send(this._m, 9, c2s, args);
	}

	//*************************************************************/
	//	以上代码由工具生成，将自动覆盖，禁止在上方区域内写代码 !!!
	//	以上代码由工具生成，将自动覆盖，禁止在上方区域内写代码 !!!
	//	以上代码由工具生成，将自动覆盖，禁止在上方区域内写代码 !!!
	//*************************************************************/@EndFlag



	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private GetGuildTranscriptInfoRResponse(s2c:GetGuildTranscriptInfoR_GuildTranscript_S2C, args:any[], cmd:number = 6) {


		let module = GuildModule.Ins;
		module.guildTranscriptInfo = s2c.info;
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private GetGuildTranscriptDetailInfoRResponse(s2c:GetGuildTranscriptDetailInfoR_GuildTranscript_S2C, args:any[], cmd:number = 8) {


		let module = GuildModule.Ins;
		module.guildTranscriptBossInfo = s2c.bossInfo;

		let getCallBack: (bossInfo: GuildTranscriptBossInfo_GuildTranscript_S2C) => void = args[0];
		if (getCallBack) {
			getCallBack(s2c.bossInfo);
		}
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private ChallengeGuildTranscriptRResponse(s2c:ChallengeGuildTranscriptR_GuildTranscript_S2C, args:any[], cmd:number = 10) {


		let module = GuildModule.Ins;
		module.guildTranscriptInfo = s2c.info;
		// ！！！挑战接口回调没有 bossInfo数据
		// module.guildTranscriptBossInfo = s2c.bossInfo;

		EntityDataParser.Ins.handleClientRewardAndCost(s2c.clientReward, s2c.clientCost, false);

		module.dispatchEvent(GuildModuleEventType.ChallengeGuildTranscriptRResponse, s2c.clientReward);
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private GuildTranscriptInfoPPush(s2c:GuildTranscriptInfoP_GuildTranscript_S2C, args:any[]) {
		let module = GuildModule.Ins;
		module.guildTranscriptInfo = s2c.info;
		module.guildTranscriptBossInfo = s2c.bossInfo;
	}
}