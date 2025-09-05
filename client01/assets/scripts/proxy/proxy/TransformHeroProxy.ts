// 此代码自动生成,只允许修改处理方法. @version:24;
import { SocketMgr } from "../../extension/socket/SocketMgr";
import { EntityDataParser } from "../../module/common/entites/EntityDataParser";
import { HeroTransformModule } from "../../module/heroTransform/HeroTransformModule";
import { HeroTransformEventType } from "../../module/heroTransform/types/HeroTransformEventType";
import { TransformHeroDefine } from "../define/TransformHeroDefine";
import { GetTransformHeroInfo_TransformHero_C2S, GetTransformHeroInfoR_TransformHero_S2C, TransformHero_TransformHero_C2S, TransformHeroR_TransformHero_S2C, ChooseTransformBuff_TransformHero_C2S, ChooseTransformBuffR_TransformHero_S2C, FinishTransformHero_TransformHero_C2S, FinishTransformHeroR_TransformHero_S2C, ResetTransformHeroBuff_TransformHero_C2S, ResetTransformHeroBuffR_TransformHero_S2C, TransformHeroP_TransformHero_S2C, GetTransformingHeroInfo_TransformHero_C2S, GetTransformingHeroInfoR_TransformHero_S2C, TransformInfo_TransformHero_S2C, ReduceTransformingTimeByAD_TransformHero_C2S, ReduceTransformingTimeByADR_TransformHero_S2C, TransformHeroSecondP_TransformHero_S2C, ReduceTransformingTimeByItem_TransformHero_C2S, ReduceTransformingTimeByItemR_TransformHero_S2C } from "../proto/TransformHeroProto";


export class TransformHeroProxy {
	private static m_Ins:TransformHeroProxy;
	public static get Ins():TransformHeroProxy {
		if (this.m_Ins == null) {
			this.m_Ins = new TransformHeroProxy();
		}
		return this.m_Ins;
	}

	private _m:number = 85;
	private _s:SocketMgr = SocketMgr.Ins;

	public constructor() {
		this._s.registerModuleName(this._m, "TransformHeroProxy");
		this._s.register(this._m, 1, "TransformInfo", TransformInfo_TransformHero_S2C, TransformHeroDefine.TransformInfo_TransformHero_S2C_Def);
		this._s.register(this._m, 2, "GetTransformHeroInfo", GetTransformHeroInfo_TransformHero_C2S, null);
		this._s.register(this._m, 3, "GetTransformHeroInfoR", GetTransformHeroInfoR_TransformHero_S2C, TransformHeroDefine.GetTransformHeroInfoR_TransformHero_S2C_Def, this.GetTransformHeroInfoRResponse.bind(this));
		this._s.register(this._m, 4, "TransformHero", TransformHero_TransformHero_C2S, TransformHeroDefine.TransformHero_TransformHero_C2S_Def);
		this._s.register(this._m, 5, "TransformHeroR", TransformHeroR_TransformHero_S2C, TransformHeroDefine.TransformHeroR_TransformHero_S2C_Def, this.TransformHeroRResponse.bind(this));
		this._s.register(this._m, 6, "ChooseTransformBuff", ChooseTransformBuff_TransformHero_C2S, TransformHeroDefine.ChooseTransformBuff_TransformHero_C2S_Def);
		this._s.register(this._m, 7, "ChooseTransformBuffR", ChooseTransformBuffR_TransformHero_S2C, TransformHeroDefine.ChooseTransformBuffR_TransformHero_S2C_Def, this.ChooseTransformBuffRResponse.bind(this));
		this._s.register(this._m, 8, "FinishTransformHero", FinishTransformHero_TransformHero_C2S, TransformHeroDefine.FinishTransformHero_TransformHero_C2S_Def);
		this._s.register(this._m, 9, "FinishTransformHeroR", FinishTransformHeroR_TransformHero_S2C, TransformHeroDefine.FinishTransformHeroR_TransformHero_S2C_Def, this.FinishTransformHeroRResponse.bind(this));
		this._s.register(this._m, 10, "ResetTransformHeroBuff", ResetTransformHeroBuff_TransformHero_C2S, TransformHeroDefine.ResetTransformHeroBuff_TransformHero_C2S_Def);
		this._s.register(this._m, 11, "ResetTransformHeroBuffR", ResetTransformHeroBuffR_TransformHero_S2C, TransformHeroDefine.ResetTransformHeroBuffR_TransformHero_S2C_Def, this.ResetTransformHeroBuffRResponse.bind(this));
		this._s.register(this._m, 12, "TransformHeroP", TransformHeroP_TransformHero_S2C, TransformHeroDefine.TransformHeroP_TransformHero_S2C_Def, this.TransformHeroPPush.bind(this));
		this._s.register(this._m, 13, "TransformHeroSecondP", TransformHeroSecondP_TransformHero_S2C, TransformHeroDefine.TransformHeroSecondP_TransformHero_S2C_Def, this.TransformHeroSecondPPush.bind(this));
		this._s.register(this._m, 14, "GetTransformingHeroInfo", GetTransformingHeroInfo_TransformHero_C2S, null);
		this._s.register(this._m, 15, "GetTransformingHeroInfoR", GetTransformingHeroInfoR_TransformHero_S2C, TransformHeroDefine.GetTransformingHeroInfoR_TransformHero_S2C_Def, this.GetTransformingHeroInfoRResponse.bind(this));
		this._s.register(this._m, 16, "ReduceTransformingTimeByAD", ReduceTransformingTimeByAD_TransformHero_C2S, null);
		this._s.register(this._m, 17, "ReduceTransformingTimeByADR", ReduceTransformingTimeByADR_TransformHero_S2C, TransformHeroDefine.ReduceTransformingTimeByADR_TransformHero_S2C_Def, this.ReduceTransformingTimeByADRResponse.bind(this));
		this._s.register(this._m, 18, "ReduceTransformingTimeByItem", ReduceTransformingTimeByItem_TransformHero_C2S, TransformHeroDefine.ReduceTransformingTimeByItem_TransformHero_C2S_Def);
		this._s.register(this._m, 19, "ReduceTransformingTimeByItemR", ReduceTransformingTimeByItemR_TransformHero_S2C, TransformHeroDefine.ReduceTransformingTimeByItemR_TransformHero_S2C_Def, this.ReduceTransformingTimeByItemRResponse.bind(this));
	}
	public GetTransformHeroInfoRequest(args?:any[]) {
		this._s.send(this._m, 2, null, args);
	}

	// 英雄改造
	public TransformHeroRequest(c2s:TransformHero_TransformHero_C2S, args?:any[]) {
		this._s.send(this._m, 4, c2s, args);
	}

	// 选择英雄改造buff
	public ChooseTransformBuffRequest(c2s:ChooseTransformBuff_TransformHero_C2S, args?:any[]) {
		this._s.send(this._m, 6, c2s, args);
	}

	// 英雄改造进度完成之后
	public FinishTransformHeroRequest(c2s:FinishTransformHero_TransformHero_C2S, args?:any[]) {
		this._s.send(this._m, 8, c2s, args);
	}

	// 重置天赋
	public ResetTransformHeroBuffRequest(c2s:ResetTransformHeroBuff_TransformHero_C2S, args?:any[]) {
		this._s.send(this._m, 10, c2s, args);
	}

	// 获取正在改造英雄最新信息
	public GetTransformingHeroInfoRequest(args?:any[]) {
		this._s.send(this._m, 14, null, args);
	}

	// 观看广告减少改造英雄时间
	public ReduceTransformingTimeByADRequest(args?:any[]) {
		this._s.send(this._m, 16, null, args);
	}

	public ReduceTransformingTimeByItemRequest(c2s:ReduceTransformingTimeByItem_TransformHero_C2S, args?:any[]) {
		this._s.send(this._m, 18, c2s, args);
	}

	//*************************************************************/
	//	以上代码由工具生成，将自动覆盖，禁止在上方区域内写代码 !!!
	//	以上代码由工具生成，将自动覆盖，禁止在上方区域内写代码 !!!
	//	以上代码由工具生成，将自动覆盖，禁止在上方区域内写代码 !!!
	//*************************************************************/@EndFlag



	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private TransformHeroSecondPPush(s2c:TransformHeroSecondP_TransformHero_S2C, args:any[]) {
		HeroTransformModule.Ins.updateTransformHeroList(s2c.heroList);
		if(s2c.transformInfo)
			HeroTransformModule.Ins.updateTransformInfo(s2c.transformInfo);

		HeroTransformModule.Ins.dispatchEvent(HeroTransformEventType.TransformHeroInfoPush, args);
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private TransformHeroPPush(s2c:TransformHeroP_TransformHero_S2C, args:any[]) {
		HeroTransformModule.Ins.updateTransformInfo(s2c.transformInfo);

		HeroTransformModule.Ins.dispatchEvent(HeroTransformEventType.TransformHeroInfoPush, args);
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private GetTransformHeroInfoRResponse(s2c:GetTransformHeroInfoR_TransformHero_S2C, args:any[], cmd:number = 3) {
		HeroTransformModule.Ins.updateTransformHeroList(s2c.heroList, true);
		HeroTransformModule.Ins.updateTransformInfo(s2c.transformInfo);

		HeroTransformModule.Ins.dispatchEvent(HeroTransformEventType.RequestHeroTransformInfo, args);
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private TransformHeroRResponse(s2c:TransformHeroR_TransformHero_S2C, args:any[], cmd:number = 5) {
		HeroTransformModule.Ins.updateTransformHeroList(s2c.heroList);
		HeroTransformModule.Ins.updateTransformInfo(s2c.transformInfo);

		HeroTransformModule.Ins.dispatchEvent(HeroTransformEventType.ChooseTransformHero, args);
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private ChooseTransformBuffRResponse(s2c:ChooseTransformBuffR_TransformHero_S2C, args:any[], cmd:number = 7) {
		HeroTransformModule.Ins.updateTransformHero(s2c.hero);

		HeroTransformModule.Ins.dispatchEvent(HeroTransformEventType.ChooseSkill, args);
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private FinishTransformHeroRResponse(s2c:FinishTransformHeroR_TransformHero_S2C, args:any[], cmd:number = 9) {
		EntityDataParser.Ins.handleClientRewardAndCost(undefined, s2c.clientCost, false);
		HeroTransformModule.Ins.updateTransformHero(s2c.hero);
		HeroTransformModule.Ins.updateTransformInfo(s2c.transformInfo);

		HeroTransformModule.Ins.dispatchEvent(HeroTransformEventType.FinishTransformHero, args);
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private ResetTransformHeroBuffRResponse(s2c:ResetTransformHeroBuffR_TransformHero_S2C, args:any[], cmd:number = 11) {
		EntityDataParser.Ins.handleClientRewardAndCost(undefined, s2c.clientCost, false);
		HeroTransformModule.Ins.updateTransformHero(s2c.hero);

		HeroTransformModule.Ins.dispatchEvent(HeroTransformEventType.ResetSkill, args);
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private GetTransformingHeroInfoRResponse(s2c:GetTransformingHeroInfoR_TransformHero_S2C, args:any[], cmd:number = 15) {
		HeroTransformModule.Ins.updateTransformInfo(s2c.transformInfo);

		HeroTransformModule.Ins.dispatchEvent(HeroTransformEventType.GetCurTransformHeroInfo, args);
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private ReduceTransformingTimeByADRResponse(s2c:ReduceTransformingTimeByADR_TransformHero_S2C, args:any[], cmd:number = 17) {
		HeroTransformModule.Ins.updateTransformInfo(s2c.transformInfo);
		HeroTransformModule.Ins.dispatchEvent(HeroTransformEventType.AdvCallBack);
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private ReduceTransformingTimeByItemRResponse(s2c:ReduceTransformingTimeByItemR_TransformHero_S2C, args:any[], cmd:number = 19) {
		if (s2c.err > 0) {
			this._s.showError(this._m, cmd, s2c.err);
			return;
		}

		EntityDataParser.Ins.handleClientRewardAndCost(undefined, s2c.clientCost, false);
		HeroTransformModule.Ins.updateTransformInfo(s2c.transformInfo);
		HeroTransformModule.Ins.dispatchEvent(HeroTransformEventType.ReduceTransformingTimeByItemRResponse);
	}


}