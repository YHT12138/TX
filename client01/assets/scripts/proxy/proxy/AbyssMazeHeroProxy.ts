// 此代码自动生成,只允许修改处理方法. @version:24;
import { PopMgr } from "../../core/popMessage/PopMgr";
import { SocketMgr } from "../../extension/socket/SocketMgr";
import { EntityDataParser } from "../../module/common/entites/EntityDataParser";
import { MineClearanceModule, MineClearanceModuleEventType } from "../../module/MineClearance/MineClearanceModule";
import { AbyssMazeHeroDefine } from "../define/AbyssMazeHeroDefine";
import { AbyssMazeHeroInfo_AbyssMazeHero_S2C, GetAbyssMazeHeroInfo_AbyssMazeHero_C2S, GetAbyssMazeHeroInfoR_AbyssMazeHero_S2C, PutHeroOn_AbyssMazeHero_C2S, PutHeroOnR_AbyssMazeHero_S2C, PutHeroDown_AbyssMazeHero_C2S, PutHeroDownR_AbyssMazeHero_S2C, ChangeFormation_AbyssMazeHero_C2S, ChangeFormationR_AbyssMazeHero_S2C, ClearHeroListP_AbyssMazeHero_S2C, AbyssMazeHeroListP_AbyssMazeHero_S2C, Resurrection_AbyssMazeHero_C2S, ResurrectionR_AbyssMazeHero_S2C, ClearHeroList_AbyssMazeHero_C2S, ClearHeroListR_AbyssMazeHero_S2C } from "../proto/AbyssMazeHeroProto";
import { AbyssMazeHeroPutDownType_AbyssMaze_Enum } from "../proto/AbyssMazeProto";


export class AbyssMazeHeroProxy {
	private static m_Ins:AbyssMazeHeroProxy;
	public static get Ins():AbyssMazeHeroProxy {
		if (this.m_Ins == null) {
			this.m_Ins = new AbyssMazeHeroProxy();
		}
		return this.m_Ins;
	}

	private _m:number = 82;
	private _s:SocketMgr = SocketMgr.Ins;

	public constructor() {
		this._s.registerModuleName(this._m, "AbyssMazeHeroProxy");
		this._s.register(this._m, 1, "AbyssMazeHeroInfo", AbyssMazeHeroInfo_AbyssMazeHero_S2C, AbyssMazeHeroDefine.AbyssMazeHeroInfo_AbyssMazeHero_S2C_Def);
		this._s.register(this._m, 2, "GetAbyssMazeHeroInfo", GetAbyssMazeHeroInfo_AbyssMazeHero_C2S, null);
		this._s.register(this._m, 3, "GetAbyssMazeHeroInfoR", GetAbyssMazeHeroInfoR_AbyssMazeHero_S2C, AbyssMazeHeroDefine.GetAbyssMazeHeroInfoR_AbyssMazeHero_S2C_Def, this.GetAbyssMazeHeroInfoRResponse.bind(this));
		this._s.register(this._m, 4, "PutHeroOn", PutHeroOn_AbyssMazeHero_C2S, AbyssMazeHeroDefine.PutHeroOn_AbyssMazeHero_C2S_Def);
		this._s.register(this._m, 5, "PutHeroOnR", PutHeroOnR_AbyssMazeHero_S2C, AbyssMazeHeroDefine.PutHeroOnR_AbyssMazeHero_S2C_Def, this.PutHeroOnRResponse.bind(this));
		this._s.register(this._m, 6, "PutHeroDown", PutHeroDown_AbyssMazeHero_C2S, AbyssMazeHeroDefine.PutHeroDown_AbyssMazeHero_C2S_Def);
		this._s.register(this._m, 7, "PutHeroDownR", PutHeroDownR_AbyssMazeHero_S2C, AbyssMazeHeroDefine.PutHeroDownR_AbyssMazeHero_S2C_Def, this.PutHeroDownRResponse.bind(this));
		this._s.register(this._m, 8, "ChangeFormation", ChangeFormation_AbyssMazeHero_C2S, AbyssMazeHeroDefine.ChangeFormation_AbyssMazeHero_C2S_Def);
		this._s.register(this._m, 9, "ChangeFormationR", ChangeFormationR_AbyssMazeHero_S2C, AbyssMazeHeroDefine.ChangeFormationR_AbyssMazeHero_S2C_Def, this.ChangeFormationRResponse.bind(this));
		this._s.register(this._m, 10, "Resurrection", Resurrection_AbyssMazeHero_C2S, AbyssMazeHeroDefine.Resurrection_AbyssMazeHero_C2S_Def);
		this._s.register(this._m, 11, "ResurrectionR", ResurrectionR_AbyssMazeHero_S2C, AbyssMazeHeroDefine.ResurrectionR_AbyssMazeHero_S2C_Def, this.ResurrectionRResponse.bind(this));
		this._s.register(this._m, 12, "ClearHeroList", ClearHeroList_AbyssMazeHero_C2S, null);
		this._s.register(this._m, 13, "ClearHeroListR", ClearHeroListR_AbyssMazeHero_S2C, AbyssMazeHeroDefine.ClearHeroListR_AbyssMazeHero_S2C_Def, this.ClearHeroListRResponse.bind(this));
		this._s.register(this._m, 14, "AbyssMazeHeroListP", AbyssMazeHeroListP_AbyssMazeHero_S2C, AbyssMazeHeroDefine.AbyssMazeHeroListP_AbyssMazeHero_S2C_Def, this.AbyssMazeHeroListPPush.bind(this));
	}
	public GetAbyssMazeHeroInfoRequest(args?:any[]) {
		this._s.send(this._m, 2, null, args);
	}

	// 上阵		
	public PutHeroOnRequest(c2s:PutHeroOn_AbyssMazeHero_C2S, args?:any[]) {
		this._s.send(this._m, 4, c2s, args);
	}

	// 下阵		
	public PutHeroDownRequest(c2s:PutHeroDown_AbyssMazeHero_C2S, args?:any[]) {
		this._s.send(this._m, 6, c2s, args);
	}

	// 更换阵型		
	public ChangeFormationRequest(c2s:ChangeFormation_AbyssMazeHero_C2S, args?:any[]) {
		this._s.send(this._m, 8, c2s, args);
	}

	//复活英雄		
	public ResurrectionRequest(c2s:Resurrection_AbyssMazeHero_C2S, args?:any[]) {
		this._s.send(this._m, 10, c2s, args);
	}

	// 清除英雄列表		
	public ClearHeroListRequest(args?:any[]) {
		this._s.send(this._m, 12, null, args);
	}

	//*************************************************************/
	//	以上代码由工具生成，将自动覆盖，禁止在上方区域内写代码 !!!
	//	以上代码由工具生成，将自动覆盖，禁止在上方区域内写代码 !!!
	//	以上代码由工具生成，将自动覆盖，禁止在上方区域内写代码 !!!
	//*************************************************************/@EndFlag



	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	// 清除英雄列表		
	private ClearHeroListPPush(s2c:ClearHeroListP_AbyssMazeHero_S2C, args:any[]) {

	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	// 英雄列表下推		
	private AbyssMazeHeroListPPush(s2c:AbyssMazeHeroListP_AbyssMazeHero_S2C, args:any[]) {
		let event=MineClearanceModuleEventType.updateHeroList
		if(MineClearanceModule.Ins.isMazeGrid){
			//不直接更新列表
			event=undefined
		}
		MineClearanceModule.Ins.updateBattleHero(s2c.heroList,event)
		
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private GetAbyssMazeHeroInfoRResponse(s2c:GetAbyssMazeHeroInfoR_AbyssMazeHero_S2C, args:any[], cmd:number = 3) {
		let event=undefined
		if(args&&args[0]){
			event=args[0]
		}
		MineClearanceModule.Ins.updateBattleHero(s2c.heroList,event)
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private PutHeroOnRResponse(s2c:PutHeroOnR_AbyssMazeHero_S2C, args:any[], cmd:number = 5) {
		MineClearanceModule.Ins.updatePosList(s2c.heroList,MineClearanceModuleEventType.fakePutOn)
	
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private PutHeroDownRResponse(s2c:PutHeroDownR_AbyssMazeHero_S2C, args:any[], cmd:number = 7) {
		let Event=MineClearanceModuleEventType.fakePutDown
		if(args&&args[0]==AbyssMazeHeroPutDownType_AbyssMaze_Enum.Lossless){
			Event=MineClearanceModuleEventType.fakeExtend
		}
		MineClearanceModule.Ins.updatePosList(s2c.heroList,Event,args[1])
	
	}	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private ChangeFormationRResponse(s2c:ChangeFormationR_AbyssMazeHero_S2C, args:any[], cmd:number = 9) {
		MineClearanceModule.Ins.updatePosList(s2c.heroList,undefined)

	}	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private ResurrectionRResponse(s2c:ResurrectionR_AbyssMazeHero_S2C, args:any[], cmd:number = 11) {
		MineClearanceModule.Ins.updateBattleHero(s2c.heroList,MineClearanceModuleEventType.updateHeroList)	

		PopMgr.Ins.show('复活成功')
		EntityDataParser.Ins.handleClientRewardAndCost(undefined, s2c.clientCost, false);

	}	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	// 清除英雄列表		
	private ClearHeroListRResponse(s2c:ClearHeroListR_AbyssMazeHero_S2C, args:any[], cmd:number = 13) {
		MineClearanceModule.Ins.updateAllFormationListList(s2c.heroList)

	}
}