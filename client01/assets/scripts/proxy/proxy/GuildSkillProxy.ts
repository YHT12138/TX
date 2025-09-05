// 此代码自动生成,只允许修改处理方法. @version:24;
import { GetGuildSkillInfo_GuildSkill_C2S, GetGuildSkillInfoR_GuildSkill_S2C, LearnGuildSkill_GuildSkill_C2S, LearnGuildSkillR_GuildSkill_S2C, ResetGuildSkill_GuildSkill_C2S, ResetGuildSkillR_GuildSkill_S2C } from "../proto/GuildSkillProto";
import { SocketMgr } from "../../extension/socket/SocketMgr";
import { GuildModule } from "../../module/guild/GuildModule";
import { GuildModuleEventType } from "../../module/guild/types/GuildModuleEventType";
import { EntityDataParser } from "../../module/common/entites/EntityDataParser";
import { UIMgr } from "../../core/manager/UIMgr";
import { CommonRewardView } from "../../module/common/entites/view/CommonRewardView";
import { UILayerType } from "../../extension/view/types/UILayerType";
import { RewardList } from "../../module/common/entites/base/RewardList";
import { PopMgr } from "../../core/popMessage/PopMgr";
import { IEntityDataLoader } from "../../module/common/entites/loader/IEntityDataLoader";
import { GuildSkillDefine } from "../define/GuildSkillDefine";


export class GuildSkillProxy {
	private static m_Ins:GuildSkillProxy;
	public static get Ins():GuildSkillProxy {
		if (this.m_Ins == null) {
			this.m_Ins = new GuildSkillProxy();
		}
		return this.m_Ins;
	}

	private _m:number = 41;
	private _s:SocketMgr = SocketMgr.Ins;

	public constructor() {
		this._s.registerModuleName(this._m, "GuildSkillProxy");
		this._s.register(this._m, 1, "GetGuildSkillInfo", GetGuildSkillInfo_GuildSkill_C2S, null);
		this._s.register(this._m, 2, "GetGuildSkillInfoR", GetGuildSkillInfoR_GuildSkill_S2C, GuildSkillDefine.GetGuildSkillInfoR_GuildSkill_S2C_Def, this.GetGuildSkillInfoRResponse.bind(this));
		this._s.register(this._m, 3, "LearnGuildSkill", LearnGuildSkill_GuildSkill_C2S, GuildSkillDefine.LearnGuildSkill_GuildSkill_C2S_Def);
		this._s.register(this._m, 4, "LearnGuildSkillR", LearnGuildSkillR_GuildSkill_S2C, GuildSkillDefine.LearnGuildSkillR_GuildSkill_S2C_Def, this.LearnGuildSkillRResponse.bind(this));
		this._s.register(this._m, 5, "ResetGuildSkill", ResetGuildSkill_GuildSkill_C2S, GuildSkillDefine.ResetGuildSkill_GuildSkill_C2S_Def);
		this._s.register(this._m, 6, "ResetGuildSkillR", ResetGuildSkillR_GuildSkill_S2C, GuildSkillDefine.ResetGuildSkillR_GuildSkill_S2C_Def, this.ResetGuildSkillRResponse.bind(this));
	}
	public GetGuildSkillInfoRequest(args?:any[]) {
		this._s.send(this._m, 1, null, args);
	}

	public LearnGuildSkillRequest(c2s:LearnGuildSkill_GuildSkill_C2S, args?:any[]) {
		this._s.send(this._m, 3, c2s, args);
	}

	public ResetGuildSkillRequest(c2s:ResetGuildSkill_GuildSkill_C2S, args?:any[]) {
		this._s.send(this._m, 5, c2s, args);
	}

	//*************************************************************/
	//	以上代码由工具生成，将自动覆盖，禁止在上方区域内写代码 !!!
	//	以上代码由工具生成，将自动覆盖，禁止在上方区域内写代码 !!!
	//	以上代码由工具生成，将自动覆盖，禁止在上方区域内写代码 !!!
	//*************************************************************/@EndFlag



	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private GetGuildSkillInfoRResponse(s2c:GetGuildSkillInfoR_GuildSkill_S2C, args:any[], cmd:number = 2) {

		let module = GuildModule.Ins;
		module.skillList = s2c.info.skillList;
		module.resetNum = s2c.info.resetNum;
		module.dispatchEvent(GuildModuleEventType.GetGuildSkillInfoRResponse);
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private LearnGuildSkillRResponse(s2c:LearnGuildSkillR_GuildSkill_S2C, args:any[], cmd:number = 4) {

		// 先处理背包，后在检测红点时才可以判断材料是否足够
		EntityDataParser.Ins.handleClientRewardAndCost(null, s2c.clientCost, false);

		let c2s: LearnGuildSkill_GuildSkill_C2S = args[0];

		let module = GuildModule.Ins;
		module.skillList = s2c.info.skillList;
		module.resetNum = s2c.info.resetNum;
		module.dispatchEvent(GuildModuleEventType.LearnGuildSkillRResponse, c2s);
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private ResetGuildSkillRResponse(s2c:ResetGuildSkillR_GuildSkill_S2C, args:any[], cmd:number = 6) {

		// 先处理背包，后在检测红点时才可以判断材料是否足够
		EntityDataParser.Ins.getCostFromSClientCost(s2c.clientCost)?.handleClientCost();
		EntityDataParser.Ins.getRewardFromSClientReward(s2c.clientReward)?.handleClientReward();
		let rewardList = EntityDataParser.Ins.getRewardFromSClientReward(s2c.clientReward);
		let list: { showOnView: RewardList; showOnPop: RewardList } = rewardList && EntityDataParser.Ins.processRewardList(rewardList.rewardList);
		if (list) {
			if (list.showOnPop?.length > 0) {
				list.showOnPop.entites.forEach((loader: IEntityDataLoader) => {
					PopMgr.Ins.addRewardMsg(loader);
				});
			}

			if (list.showOnView) {
				UIMgr.Ins.open(CommonRewardView, UILayerType.View, { entityList: list.showOnView });
			}
		}

		let module = GuildModule.Ins;
		module.skillList = s2c.info.skillList;
		module.resetNum = s2c.info.resetNum;
		module.dispatchEvent(GuildModuleEventType.ResetGuildSkillRResponse);
	}
}