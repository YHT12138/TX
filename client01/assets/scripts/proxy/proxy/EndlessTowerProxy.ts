// 此代码自动生成,只允许修改处理方法. @version:24;
import { SocketMgr } from "../../extension/socket/SocketMgr";
import { EntityDataParser } from "../../module/common/entites/EntityDataParser";
import { EndlessTowerModule } from "../../module/endlessTower/EndlessTowerModule";
import { EndlessTowerEventType } from "../../module/endlessTower/comp/EndlessTowerEventType";
import { NoticeType } from "../../module/notice/NoticeType";
import { EndlessTowerDefine } from "../define/EndlessTowerDefine";
import { EndlessTower_EndlessTower_C2S, EndlessTowerR_EndlessTower_S2C, DailyReward_EndlessTower_S2C, EndlessTowerInfo_EndlessTower_S2C, PushEndlessTowerInfoP_EndlessTower_S2C, EndlessTowerAchievement_EndlessTower_C2S, EndlessTowerAchievementR_EndlessTower_S2C, EndlessTowerDailyReward_EndlessTower_C2S, EndlessTowerDailyRewardR_EndlessTower_S2C, EndlessTowerBattle_EndlessTower_C2S, EndlessTowerBattleR_EndlessTower_S2C } from "../proto/EndlessTowerProto";


export class EndlessTowerProxy {
	private static m_Ins:EndlessTowerProxy;
	public static get Ins():EndlessTowerProxy {
		if (this.m_Ins == null) {
			this.m_Ins = new EndlessTowerProxy();
		}
		return this.m_Ins;
	}

	private _m:number = 101;
	private _s:SocketMgr = SocketMgr.Ins;

	public constructor() {
		this._s.registerModuleName(this._m, "EndlessTowerProxy");
		this._s.register(this._m, 1, "EndlessTower", EndlessTower_EndlessTower_C2S, null);
		this._s.register(this._m, 2, "EndlessTowerR", EndlessTowerR_EndlessTower_S2C, EndlessTowerDefine.EndlessTowerR_EndlessTower_S2C_Def, this.EndlessTowerRResponse.bind(this));
		this._s.register(this._m, 3, "DailyReward", DailyReward_EndlessTower_S2C, EndlessTowerDefine.DailyReward_EndlessTower_S2C_Def);
		this._s.register(this._m, 4, "EndlessTowerInfo", EndlessTowerInfo_EndlessTower_S2C, EndlessTowerDefine.EndlessTowerInfo_EndlessTower_S2C_Def);
		this._s.register(this._m, 5, "PushEndlessTowerInfoP", PushEndlessTowerInfoP_EndlessTower_S2C, EndlessTowerDefine.PushEndlessTowerInfoP_EndlessTower_S2C_Def, this.PushEndlessTowerInfoPPush.bind(this));
		this._s.register(this._m, 6, "EndlessTowerAchievement", EndlessTowerAchievement_EndlessTower_C2S, EndlessTowerDefine.EndlessTowerAchievement_EndlessTower_C2S_Def);
		this._s.register(this._m, 7, "EndlessTowerAchievementR", EndlessTowerAchievementR_EndlessTower_S2C, EndlessTowerDefine.EndlessTowerAchievementR_EndlessTower_S2C_Def, this.EndlessTowerAchievementRResponse.bind(this));
		this._s.register(this._m, 8, "EndlessTowerDailyReward", EndlessTowerDailyReward_EndlessTower_C2S, null);
		this._s.register(this._m, 9, "EndlessTowerDailyRewardR", EndlessTowerDailyRewardR_EndlessTower_S2C, EndlessTowerDefine.EndlessTowerDailyRewardR_EndlessTower_S2C_Def, this.EndlessTowerDailyRewardRResponse.bind(this));
		this._s.register(this._m, 10, "EndlessTowerBattle", EndlessTowerBattle_EndlessTower_C2S, null);
		this._s.register(this._m, 11, "EndlessTowerBattleR", EndlessTowerBattleR_EndlessTower_S2C, EndlessTowerDefine.EndlessTowerBattleR_EndlessTower_S2C_Def, this.EndlessTowerBattleRResponse.bind(this));
	}
	public EndlessTowerRequest(args?:any[]) {
		this._s.send(this._m, 1, null, args);
	}

	// 领取成就奖励		
	public EndlessTowerAchievementRequest(c2s:EndlessTowerAchievement_EndlessTower_C2S, args?:any[]) {
		this._s.send(this._m, 6, c2s, args);
	}

	// 领取每日奖励		
	public EndlessTowerDailyRewardRequest(args?:any[]) {
		this._s.send(this._m, 8, null, args);
	}

	// 发起挑战		
	public EndlessTowerBattleRequest(args?:any[]) {
		this._s.send(this._m, 10, null, args);
	}

	//*************************************************************/
	//	以上代码由工具生成，将自动覆盖，禁止在上方区域内写代码 !!!
	//	以上代码由工具生成，将自动覆盖，禁止在上方区域内写代码 !!!
	//	以上代码由工具生成，将自动覆盖，禁止在上方区域内写代码 !!!
	//*************************************************************/@EndFlag



	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private EndlessTowerRResponse(s2c:EndlessTowerR_EndlessTower_S2C, args:any[], cmd:number = 2) {
		EndlessTowerModule.Ins.updateChallengeData(s2c?.info,undefined,[NoticeType.EndlessTowerAchievement,NoticeType.EndlessTowerDayRew])
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private PushEndlessTowerInfoPPush(s2c:PushEndlessTowerInfoP_EndlessTower_S2C, args:any[]) {
		EndlessTowerModule.Ins.updateChallengeData(s2c?.info,undefined,[NoticeType.EndlessTowerAchievement]);
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private EndlessTowerAchievementRResponse(s2c:EndlessTowerAchievementR_EndlessTower_S2C, args:any[], cmd:number = 7) {
		EntityDataParser.Ins.handleClientRewardAndCost(s2c.clientReward, undefined, true);
		EndlessTowerModule.Ins.updateChallengeData(s2c?.info,EndlessTowerEventType.updateAchievement,[NoticeType.EndlessTowerAchievement])
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private EndlessTowerDailyRewardRResponse(s2c:EndlessTowerDailyRewardR_EndlessTower_S2C, args:any[], cmd:number = 9) {
		EntityDataParser.Ins.handleClientRewardAndCost(s2c.clientReward, undefined, true);
		EndlessTowerModule.Ins.updateChallengeData(s2c?.info,undefined,[NoticeType.EndlessTowerDayRew]);
		
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private EndlessTowerBattleRResponse(s2c:EndlessTowerBattleR_EndlessTower_S2C, args:any[], cmd:number = 11) {
	}
}