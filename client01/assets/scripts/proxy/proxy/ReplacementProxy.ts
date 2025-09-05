// 此代码自动生成,只允许修改处理方法. @version:24;
import { ReplaceHeroInfo_Replacement_S2C, GetReplaceInfo_Replacement_C2S, GetReplaceInfoR_Replacement_S2C, ReplaceHero_Replacement_C2S, ReplaceHeroR_Replacement_S2C, AffirmReplaceHero_Replacement_C2S, AffirmReplaceHeroR_Replacement_S2C, HeroRecycle_Replacement_C2S, HeroRecycleR_Replacement_S2C } from "../proto/ReplacementProto";
import { SocketMgr } from "../../extension/socket/SocketMgr";
import { BagModule } from "../../module/bag/BagModule";
import { EntityDataParser } from "../../module/common/entites/EntityDataParser";
import { GashaponModule } from "../../module/gasha/GashaponModule";
import { EGashaEventType } from "../../module/gasha/type/EGashaEventType";
import { ReplacementDefine } from "../define/ReplacementDefine";


export class ReplacementProxy {
	private static m_Ins:ReplacementProxy;
	public static get Ins():ReplacementProxy {
		if (this.m_Ins == null) {
			this.m_Ins = new ReplacementProxy();
		}
		return this.m_Ins;
	}

	private _m:number = 40;
	private _s:SocketMgr = SocketMgr.Ins;

	public constructor() {
		this._s.registerModuleName(this._m, "ReplacementProxy");
		this._s.register(this._m, 1, "ReplaceHeroInfo", ReplaceHeroInfo_Replacement_S2C, ReplacementDefine.ReplaceHeroInfo_Replacement_S2C_Def);
		this._s.register(this._m, 2, "GetReplaceInfo", GetReplaceInfo_Replacement_C2S, null);
		this._s.register(this._m, 3, "GetReplaceInfoR", GetReplaceInfoR_Replacement_S2C, ReplacementDefine.GetReplaceInfoR_Replacement_S2C_Def, this.GetReplaceInfoRResponse.bind(this));
		this._s.register(this._m, 4, "ReplaceHero", ReplaceHero_Replacement_C2S, ReplacementDefine.ReplaceHero_Replacement_C2S_Def);
		this._s.register(this._m, 5, "ReplaceHeroR", ReplaceHeroR_Replacement_S2C, ReplacementDefine.ReplaceHeroR_Replacement_S2C_Def, this.ReplaceHeroRResponse.bind(this));
		this._s.register(this._m, 6, "AffirmReplaceHero", AffirmReplaceHero_Replacement_C2S, ReplacementDefine.AffirmReplaceHero_Replacement_C2S_Def);
		this._s.register(this._m, 7, "AffirmReplaceHeroR", AffirmReplaceHeroR_Replacement_S2C, ReplacementDefine.AffirmReplaceHeroR_Replacement_S2C_Def, this.AffirmReplaceHeroRResponse.bind(this));
		this._s.register(this._m, 8, "HeroRecycle", HeroRecycle_Replacement_C2S, ReplacementDefine.HeroRecycle_Replacement_C2S_Def);
		this._s.register(this._m, 9, "HeroRecycleR", HeroRecycleR_Replacement_S2C, ReplacementDefine.HeroRecycleR_Replacement_S2C_Def, this.HeroRecycleRResponse.bind(this));
	}
	public GetReplaceInfoRequest(args?:any[]) {
		this._s.send(this._m, 2, null, args);
	}

	public ReplaceHeroRequest(c2s:ReplaceHero_Replacement_C2S, args?:any[]) {
		this._s.send(this._m, 4, c2s, args);
	}

	public AffirmReplaceHeroRequest(c2s:AffirmReplaceHero_Replacement_C2S, args?:any[]) {
		this._s.send(this._m, 6, c2s, args);
	}

	public HeroRecycleRequest(c2s:HeroRecycle_Replacement_C2S, args?:any[]) {
		this._s.send(this._m, 8, c2s, args);
	}

	//*************************************************************/
	//	以上代码由工具生成，将自动覆盖，禁止在上方区域内写代码 !!!
	//	以上代码由工具生成，将自动覆盖，禁止在上方区域内写代码 !!!
	//	以上代码由工具生成，将自动覆盖，禁止在上方区域内写代码 !!!
	//*************************************************************/@EndFlag



	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private GetReplaceInfoRResponse(s2c:GetReplaceInfoR_Replacement_S2C, args:any[], cmd:number = 3) {


	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private ReplaceHeroRResponse(s2c:ReplaceHeroR_Replacement_S2C, args:any[], cmd:number = 5) {

		//自动确定
		this.AffirmReplaceHeroRequest({ uuid: s2c.info.uuid, isReplace: true }, [])
		EntityDataParser.Ins.handleClientRewardAndCost(undefined, s2c.clientCost);

	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private AffirmReplaceHeroRResponse(s2c:AffirmReplaceHeroR_Replacement_S2C, args:any[], cmd:number = 7) {

		EntityDataParser.Ins.handleClientRewardAndCost(s2c.clientReward, s2c.clientCost, false);
		let heros = s2c.clientReward.heros
		if (heros.length > 0)
			GashaponModule.Ins.dispatchEvent(EGashaEventType.HERO_REPLACE_DONE, heros[0].uuid)
	}	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private HeroRecycleRResponse(s2c:HeroRecycleR_Replacement_S2C, args:any[], cmd:number = 9) {
		if (s2c.err > 0) {
			this._s.showError(this._m, cmd, s2c.err);
			return;
		}

		EntityDataParser.Ins.handleClientRewardAndCost(s2c.clientReward, s2c.clientCost, true);

		GashaponModule.Ins.dispatchEvent(EGashaEventType.HeroRecycle);
	}


}