// 此代码自动生成,只允许修改处理方法. @version:24;
import { SocketMgr } from "../../extension/socket/SocketMgr";
import { EightDiagramModule } from "../../module/EightDiagram/EightDiagramModule";
import { EntityDataParser } from "../../module/common/entites/EntityDataParser";
import { EightDiagramDefine } from "../define/EightDiagramDefine";
import { SPosition_EightDiagram_S2C, SGrid_EightDiagram_S2C, SBuff_EightDiagram_S2C, SBattleRes_EightDiagram_S2C, SItem_EightDiagram_S2C, SChapterInfo_EightDiagram_S2C, SEightDiagramInfo_EightDiagram_S2C, GetEightDiagramInfo_EightDiagram_C2S, GetEightDiagramInfoR_EightDiagram_S2C, Flip_EightDiagram_C2S, FlipR_EightDiagram_S2C, Restart_EightDiagram_C2S, RestartR_EightDiagram_S2C, Enter_EightDiagram_C2S, EnterR_EightDiagram_S2C, UseProp_EightDiagram_C2S, UsePropR_EightDiagram_S2C, Interact_EightDiagram_C2S, InteractR_EightDiagram_S2C, GetHangUpRewards_EightDiagram_C2S, GetHangUpRewardsR_EightDiagram_S2C, HangUpRewardsP_EightDiagram_S2C, GiveUp_EightDiagram_C2S, GiveUpR_EightDiagram_S2C, InteractAllBox_EightDiagram_C2S, InteractAllBoxR_EightDiagram_S2C } from "../proto/EightDiagramProto";


export class EightDiagramProxy {
	private static m_Ins:EightDiagramProxy;
	public static get Ins():EightDiagramProxy {
		if (this.m_Ins == null) {
			this.m_Ins = new EightDiagramProxy();
		}
		return this.m_Ins;
	}

	private _m:number = 102;
	private _s:SocketMgr = SocketMgr.Ins;

	public constructor() {
		// this._s.registerModuleName(this._m, "EightDiagramProxy");
		// this._s.register(this._m, 1, "SPosition", SPosition_EightDiagram_S2C, EightDiagramDefine.SPosition_EightDiagram_S2C_Def);
		// this._s.register(this._m, 2, "SGrid", SGrid_EightDiagram_S2C, EightDiagramDefine.SGrid_EightDiagram_S2C_Def);
		// this._s.register(this._m, 3, "SBuff", SBuff_EightDiagram_S2C, EightDiagramDefine.SBuff_EightDiagram_S2C_Def);
		// this._s.register(this._m, 4, "SBattleRes", SBattleRes_EightDiagram_S2C, EightDiagramDefine.SBattleRes_EightDiagram_S2C_Def);
		// this._s.register(this._m, 5, "SItem", SItem_EightDiagram_S2C, EightDiagramDefine.SItem_EightDiagram_S2C_Def);
		// this._s.register(this._m, 6, "SChapterInfo", SChapterInfo_EightDiagram_S2C, EightDiagramDefine.SChapterInfo_EightDiagram_S2C_Def);
		// this._s.register(this._m, 7, "SEightDiagramInfo", SEightDiagramInfo_EightDiagram_S2C, EightDiagramDefine.SEightDiagramInfo_EightDiagram_S2C_Def);
		// this._s.register(this._m, 8, "GetEightDiagramInfo", GetEightDiagramInfo_EightDiagram_C2S, EightDiagramDefine.GetEightDiagramInfo_EightDiagram_C2S_Def);
		// this._s.register(this._m, 9, "GetEightDiagramInfoR", GetEightDiagramInfoR_EightDiagram_S2C, EightDiagramDefine.GetEightDiagramInfoR_EightDiagram_S2C_Def, this.GetEightDiagramInfoRResponse.bind(this));
		// this._s.register(this._m, 10, "Flip", Flip_EightDiagram_C2S, EightDiagramDefine.Flip_EightDiagram_C2S_Def);
		// this._s.register(this._m, 11, "FlipR", FlipR_EightDiagram_S2C, EightDiagramDefine.FlipR_EightDiagram_S2C_Def, this.FlipRResponse.bind(this));
		// this._s.register(this._m, 12, "Restart", Restart_EightDiagram_C2S, EightDiagramDefine.Restart_EightDiagram_C2S_Def);
		// this._s.register(this._m, 13, "RestartR", RestartR_EightDiagram_S2C, EightDiagramDefine.RestartR_EightDiagram_S2C_Def, this.RestartRResponse.bind(this));
		// this._s.register(this._m, 14, "Enter", Enter_EightDiagram_C2S, null);
		// this._s.register(this._m, 15, "EnterR", EnterR_EightDiagram_S2C, EightDiagramDefine.EnterR_EightDiagram_S2C_Def, this.EnterRResponse.bind(this));
		// this._s.register(this._m, 16, "UseProp", UseProp_EightDiagram_C2S, EightDiagramDefine.UseProp_EightDiagram_C2S_Def);
		// this._s.register(this._m, 17, "UsePropR", UsePropR_EightDiagram_S2C, EightDiagramDefine.UsePropR_EightDiagram_S2C_Def, this.UsePropRResponse.bind(this));
		// this._s.register(this._m, 18, "Interact", Interact_EightDiagram_C2S, EightDiagramDefine.Interact_EightDiagram_C2S_Def);
		// this._s.register(this._m, 19, "InteractR", InteractR_EightDiagram_S2C, EightDiagramDefine.InteractR_EightDiagram_S2C_Def, this.InteractRResponse.bind(this));
		// this._s.register(this._m, 20, "InteractAllBox", InteractAllBox_EightDiagram_C2S, null);
		// this._s.register(this._m, 21, "InteractAllBoxR", InteractAllBoxR_EightDiagram_S2C, EightDiagramDefine.InteractAllBoxR_EightDiagram_S2C_Def, this.InteractAllBoxRResponse.bind(this));
		// this._s.register(this._m, 22, "GetHangUpRewards", GetHangUpRewards_EightDiagram_C2S, null);
		// this._s.register(this._m, 23, "GetHangUpRewardsR", GetHangUpRewardsR_EightDiagram_S2C, EightDiagramDefine.GetHangUpRewardsR_EightDiagram_S2C_Def, this.GetHangUpRewardsRResponse.bind(this));
		// this._s.register(this._m, 24, "HangUpRewardsP", HangUpRewardsP_EightDiagram_S2C, EightDiagramDefine.HangUpRewardsP_EightDiagram_S2C_Def, this.HangUpRewardsPPush.bind(this));
		// this._s.register(this._m, 25, "GiveUp", GiveUp_EightDiagram_C2S, EightDiagramDefine.GiveUp_EightDiagram_C2S_Def);
		// this._s.register(this._m, 26, "GiveUpR", GiveUpR_EightDiagram_S2C, EightDiagramDefine.GiveUpR_EightDiagram_S2C_Def, this.GiveUpRResponse.bind(this));
	}
	// 获取信息		
	public GetEightDiagramInfoRequest(c2s:GetEightDiagramInfo_EightDiagram_C2S, args?:any[]) {
		//this._s.send(this._m, 8, c2s, args);
	}

	// 翻格子		
	public FlipRequest(c2s:Flip_EightDiagram_C2S, args?:any[]) {
		//this._s.send(this._m, 10, c2s, args);
	}

	// 重开		
	public RestartRequest(c2s:Restart_EightDiagram_C2S, args?:any[]) {
		//this._s.send(this._m, 12, c2s, args);
	}

	// 进入下一层		
	public EnterRequest(args?:any[]) {
		//this._s.send(this._m, 14, null, args);
	}

	// 使用道具		
	public UsePropRequest(c2s:UseProp_EightDiagram_C2S, args?:any[]) {
		//this._s.send(this._m, 16, c2s, args);
	}

	// 交互		
	public InteractRequest(c2s:Interact_EightDiagram_C2S, args?:any[]) {
		//this._s.send(this._m, 18, c2s, args);
	}

	// 一键领取		
	public InteractAllBoxRequest(args?:any[]) {
		//this._s.send(this._m, 20, null, args);
	}

	public GetHangUpRewardsRequest(args?:any[]) {
		//this._s.send(this._m, 22, null, args);
	}

	public GiveUpRequest(c2s:GiveUp_EightDiagram_C2S, args?:any[]) {
		//this._s.send(this._m, 25, c2s, args);
	}

	//*************************************************************/
	//	以上代码由工具生成，将自动覆盖，禁止在上方区域内写代码 !!!
	//	以上代码由工具生成，将自动覆盖，禁止在上方区域内写代码 !!!
	//	以上代码由工具生成，将自动覆盖，禁止在上方区域内写代码 !!!
	//*************************************************************/@EndFlag



	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private GetEightDiagramInfoRResponse(s2c:GetEightDiagramInfoR_EightDiagram_S2C, args:any[], cmd:number = 9) {
		EightDiagramModule.Ins.updateMainInfo(s2c.info);
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private FlipRResponse(s2c:FlipR_EightDiagram_S2C, args:any[], cmd:number = 11) {
		EightDiagramModule.Ins.flipDataBack(s2c,args[0]);
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private RestartRResponse(s2c:RestartR_EightDiagram_S2C, args:any[], cmd:number = 13) {
		EightDiagramModule.Ins.restartBack(s2c?.info)
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private EnterRResponse(s2c:EnterR_EightDiagram_S2C, args:any[], cmd:number = 15) {

	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private UsePropRResponse(s2c:UsePropR_EightDiagram_S2C, args:any[], cmd:number = 17) {
		EightDiagramModule.Ins.usePropBack(s2c,args)
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private InteractRResponse(s2c:InteractR_EightDiagram_S2C, args:any[], cmd:number = 19) {
        EntityDataParser.Ins.handleClientRewardAndCost(s2c?.clientReward, undefined, false);
		EightDiagramModule.Ins.interactRResponse(s2c,args[0])
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private GetHangUpRewardsRResponse(s2c:GetHangUpRewardsR_EightDiagram_S2C, args:any[], cmd:number = 23) {
        EntityDataParser.Ins.handleClientRewardAndCost(s2c?.clientReward, undefined, true);
		EightDiagramModule.Ins.receiveHangUpRewFun(s2c);
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	// 挂机推送		
	private HangUpRewardsPPush(s2c:HangUpRewardsP_EightDiagram_S2C, args:any[]) {
		
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private GiveUpRResponse(s2c:GiveUpR_EightDiagram_S2C, args:any[], cmd:number = 26) {
        EntityDataParser.Ins.handleClientRewardAndCost(s2c?.clientReward, undefined, true);
		EightDiagramModule.Ins.giveUpBack(s2c);

	}	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private InteractAllBoxRResponse(s2c:InteractAllBoxR_EightDiagram_S2C, args:any[], cmd:number = 21) {
		if (s2c.err > 0) {
			this._s.showError(this._m, cmd, s2c.err);
			return;
		}
		EightDiagramModule.Ins.oneClickCollection(s2c.info);
        EntityDataParser.Ins.handleClientRewardAndCost(s2c?.clientReward, undefined, true);
	}


}