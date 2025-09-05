// 此代码自动生成,只允许修改处理方法. @version:24;
import { SocketMgr } from "../../extension/socket/SocketMgr";
import { EntityDataParser } from "../../module/common/entites/EntityDataParser";
import { MineClearanceModule, MineClearanceModuleEventType } from "../../module/MineClearance/MineClearanceModule";
import { AbyssMazeDefine } from "../define/AbyssMazeDefine";
import { GetAbyssMazeInfo_AbyssMaze_C2S, GetAbyssMazeInfoR_AbyssMaze_S2C, KnockFloor_AbyssMaze_C2S, KnockFloorR_AbyssMaze_S2C, Challenge_AbyssMaze_C2S, ChallengeR_AbyssMaze_S2C, GetAbyssMazeRewards_AbyssMaze_C2S, GetAbyssMazeRewardsR_AbyssMaze_S2C, AbyssMazeInfo_AbyssMaze_S2C, EnterInto_AbyssMaze_C2S, EnterIntoR_AbyssMaze_S2C, GoNextLayer_AbyssMaze_C2S, GoNextLayerR_AbyssMaze_S2C, GridInfo_AbyssMaze_S2C, TriggerEvent_AbyssMaze_C2S, TriggerEventR_AbyssMaze_S2C, StartGame_AbyssMaze_C2S, StartGameR_AbyssMaze_S2C, AbyssMazeGridType_AbyssMaze_Enum } from "../proto/AbyssMazeProto";
import { AbyssMazeHeroProxy } from "./AbyssMazeHeroProxy";


export class AbyssMazeProxy {
	private static m_Ins:AbyssMazeProxy;
	public static get Ins():AbyssMazeProxy {
		if (this.m_Ins == null) {
			this.m_Ins = new AbyssMazeProxy();
		}
		return this.m_Ins;
	}

	private _m:number = 81;
	private _s:SocketMgr = SocketMgr.Ins;

	public constructor() {
		this._s.registerModuleName(this._m, "AbyssMazeProxy");
		this._s.register(this._m, 1, "GridInfo", GridInfo_AbyssMaze_S2C, AbyssMazeDefine.GridInfo_AbyssMaze_S2C_Def);
		this._s.register(this._m, 2, "AbyssMazeInfo", AbyssMazeInfo_AbyssMaze_S2C, AbyssMazeDefine.AbyssMazeInfo_AbyssMaze_S2C_Def);
		this._s.register(this._m, 3, "GetAbyssMazeInfo", GetAbyssMazeInfo_AbyssMaze_C2S, null);
		this._s.register(this._m, 4, "GetAbyssMazeInfoR", GetAbyssMazeInfoR_AbyssMaze_S2C, AbyssMazeDefine.GetAbyssMazeInfoR_AbyssMaze_S2C_Def, this.GetAbyssMazeInfoRResponse.bind(this));
		this._s.register(this._m, 5, "KnockFloor", KnockFloor_AbyssMaze_C2S, AbyssMazeDefine.KnockFloor_AbyssMaze_C2S_Def);
		this._s.register(this._m, 6, "KnockFloorR", KnockFloorR_AbyssMaze_S2C, AbyssMazeDefine.KnockFloorR_AbyssMaze_S2C_Def, this.KnockFloorRResponse.bind(this), false, true);
		this._s.register(this._m, 7, "TriggerEvent", TriggerEvent_AbyssMaze_C2S, AbyssMazeDefine.TriggerEvent_AbyssMaze_C2S_Def);
		this._s.register(this._m, 8, "TriggerEventR", TriggerEventR_AbyssMaze_S2C, AbyssMazeDefine.TriggerEventR_AbyssMaze_S2C_Def, this.TriggerEventRResponse.bind(this), false, true);
		this._s.register(this._m, 9, "StartGame", StartGame_AbyssMaze_C2S, AbyssMazeDefine.StartGame_AbyssMaze_C2S_Def);
		this._s.register(this._m, 10, "StartGameR", StartGameR_AbyssMaze_S2C, AbyssMazeDefine.StartGameR_AbyssMaze_S2C_Def, this.StartGameRResponse.bind(this));
	}
	public GetAbyssMazeInfoRequest(args?:any[]) {
		this._s.send(this._m, 3, null, args);
	}

	// 敲地板		
	public KnockFloorRequest(c2s:KnockFloor_AbyssMaze_C2S, args?:any[]) {
		this._s.send(this._m, 5, c2s, args);
	}

	// 触发格子 (领宝箱、打boss...)		
	public TriggerEventRequest(c2s:TriggerEvent_AbyssMaze_C2S, args?:any[]) {
		this._s.send(this._m, 7, c2s, args);
	}

	// 进入玩法		
	public StartGameRequest(c2s:StartGame_AbyssMaze_C2S, args?:any[]) {
		this._s.send(this._m, 9, c2s, args);
	}

	//*************************************************************/
	//	以上代码由工具生成，将自动覆盖，禁止在上方区域内写代码 !!!
	//	以上代码由工具生成，将自动覆盖，禁止在上方区域内写代码 !!!
	//	以上代码由工具生成，将自动覆盖，禁止在上方区域内写代码 !!!
	//*************************************************************/@EndFlag



	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private GetAbyssMazeInfoRResponse(s2c:GetAbyssMazeInfoR_AbyssMaze_S2C, args:any[], cmd:number = 4) {
		if(s2c.err!=0){
			return
		}
		MineClearanceModule.Ins.updateMapInfo(s2c.abyssMazeInfo)
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private KnockFloorRResponse(s2c:KnockFloorR_AbyssMaze_S2C, args:any[], cmd:number = 6) {
		if(s2c.err!=0){
			return
		}
		MineClearanceModule.Ins.updateMapInfo(s2c.abyssMazeInfo,MineClearanceModuleEventType.KnockFloor,args)

	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private ChallengeRResponse(s2c:ChallengeR_AbyssMaze_S2C, args:any[], cmd:number = 7) {
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private GetAbyssMazeRewardsRResponse(s2c:GetAbyssMazeRewardsR_AbyssMaze_S2C, args:any[], cmd:number = 9) {
	}	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private EnterIntoRResponse(s2c:EnterIntoR_AbyssMaze_S2C, args:any[], cmd:number = 11) {


	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private GoNextLayerRResponse(s2c:GoNextLayerR_AbyssMaze_S2C, args:any[], cmd:number = 13) {


	}	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private TriggerEventRResponse(s2c:TriggerEventR_AbyssMaze_S2C, args:any[], cmd:number = 8) {
		if(s2c.err!=0){
			return
		}
		if(s2c.clientReward){
			EntityDataParser.Ins.handleClientRewardAndCost(s2c.clientReward, undefined, true);
		}
		let event=undefined
		if(args){
			let type=args[0];
			if(type==AbyssMazeGridType_AbyssMaze_Enum.TreasureChest){
				event=MineClearanceModuleEventType.getReward
			}
			else if(type==AbyssMazeGridType_AbyssMaze_Enum.Boss){
				event=MineClearanceModuleEventType.battleBoss
			}
			else if(type==AbyssMazeGridType_AbyssMaze_Enum.NextLevel){
				event=MineClearanceModuleEventType.NextLevel
			}
		}
		MineClearanceModule.Ins.updateMapInfo(s2c.abyssMazeInfo,event,args)

	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private StartGameRResponse(s2c:StartGameR_AbyssMaze_S2C, args:any[], cmd:number = 10) {
		if(s2c.err!=0){
			return
		}
		MineClearanceModule.Ins.updateMapInfo(s2c.abyssMazeInfo,MineClearanceModuleEventType.enterSuccsee)
		//AbyssMazeHeroProxy.Ins.GetAbyssMazeHeroInfoRequest([MineClearanceModuleEventType.enterSuccsee])

	}
}