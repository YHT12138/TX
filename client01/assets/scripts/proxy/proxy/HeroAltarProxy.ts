// 此代码自动生成,只允许修改处理方法. @version:24;
import { UIMgr } from "../../core/manager/UIMgr";
import { PopMgr } from "../../core/popMessage/PopMgr";
import { SocketMgr } from "../../extension/socket/SocketMgr";
import { UILayerType } from "../../extension/view/types/UILayerType";
import { EntityDataParser } from "../../module/common/entites/EntityDataParser";
import { HeroModule } from "../../module/hero/HeroModule";
import { HeroAltarModule } from "../../module/heroAltar/HeroAltarModule";
import { HeroAltarInSuccessPanel, IHeroUpSectionSuccessViewData } from "../../module/heroAltar/views/HeroAltarInSuccessPanel";
import { HeroAltarDefine } from "../define/HeroAltarDefine";
import { HeroAltarInfo_HeroAltar_S2C, getHeroAltarInfo_HeroAltar_C2S, getHeroAltarInfoR_HeroAltar_S2C, extendResonanceList_HeroAltar_C2S, extendResonanceListR_HeroAltar_S2C, inToResonanceList_HeroAltar_C2S, inToResonanceListR_HeroAltar_S2C, fromOutResonanceList_HeroAltar_C2S, fromOutResonanceListR_HeroAltar_S2C, HeroAltarInfoP_HeroAltar_S2C } from "../proto/HeroAltarProto";


export class HeroAltarProxy {
	private static m_Ins: HeroAltarProxy;
	public static get Ins(): HeroAltarProxy {
		if (this.m_Ins == null) {
			this.m_Ins = new HeroAltarProxy();
		}
		return this.m_Ins;
	}

	private _m: number = 92;
	private _s: SocketMgr = SocketMgr.Ins;

	public constructor() {
		this._s.registerModuleName(this._m, "HeroAltarProxy");
		this._s.register(this._m, 1, "HeroAltarInfo", HeroAltarInfo_HeroAltar_S2C, HeroAltarDefine.HeroAltarInfo_HeroAltar_S2C_Def);
		this._s.register(this._m, 2, "getHeroAltarInfo", getHeroAltarInfo_HeroAltar_C2S, null);
		this._s.register(this._m, 3, "getHeroAltarInfoR", getHeroAltarInfoR_HeroAltar_S2C, HeroAltarDefine.getHeroAltarInfoR_HeroAltar_S2C_Def, this.getHeroAltarInfoRResponse.bind(this));
		this._s.register(this._m, 4, "extendResonanceList", extendResonanceList_HeroAltar_C2S, null);
		this._s.register(this._m, 5, "extendResonanceListR", extendResonanceListR_HeroAltar_S2C, HeroAltarDefine.extendResonanceListR_HeroAltar_S2C_Def, this.extendResonanceListRResponse.bind(this));
		this._s.register(this._m, 6, "inToResonanceList", inToResonanceList_HeroAltar_C2S, HeroAltarDefine.inToResonanceList_HeroAltar_C2S_Def);
		this._s.register(this._m, 7, "inToResonanceListR", inToResonanceListR_HeroAltar_S2C, HeroAltarDefine.inToResonanceListR_HeroAltar_S2C_Def, this.inToResonanceListRResponse.bind(this));
		this._s.register(this._m, 8, "fromOutResonanceList", fromOutResonanceList_HeroAltar_C2S, HeroAltarDefine.fromOutResonanceList_HeroAltar_C2S_Def);
		this._s.register(this._m, 9, "fromOutResonanceListR", fromOutResonanceListR_HeroAltar_S2C, HeroAltarDefine.fromOutResonanceListR_HeroAltar_S2C_Def, this.fromOutResonanceListRResponse.bind(this));
		this._s.register(this._m, 10, "HeroAltarInfoP", HeroAltarInfoP_HeroAltar_S2C, HeroAltarDefine.HeroAltarInfoP_HeroAltar_S2C_Def, this.HeroAltarInfoPPush.bind(this));
	}
	// 获取祭坛信息
	public getHeroAltarInfoRequest(args?: any[]) {
		this._s.send(this._m, 2, null, args);
	}

	// 扩展共鸣槽
	public extendResonanceListRequest(args?: any[]) {
		this._s.send(this._m, 4, null, args);
	}

	// 上阵共鸣槽
	public inToResonanceListRequest(c2s: inToResonanceList_HeroAltar_C2S, args?: any[]) {
		this._s.send(this._m, 6, c2s, args);
	}

	// 下阵共鸣槽
	public fromOutResonanceListRequest(c2s: fromOutResonanceList_HeroAltar_C2S, args?: any[]) {
		this._s.send(this._m, 8, c2s, args);
	}

	//*************************************************************/
	//	以上代码由工具生成，将自动覆盖，禁止在上方区域内写代码 !!!
	//	以上代码由工具生成，将自动覆盖，禁止在上方区域内写代码 !!!
	//	以上代码由工具生成，将自动覆盖，禁止在上方区域内写代码 !!!
	//*************************************************************/@EndFlag



	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private HeroAltarInfoPPush(s2c: HeroAltarInfoP_HeroAltar_S2C, args: any[]) {
		HeroAltarModule.Ins.updateAltartInfo(s2c.info)
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private getHeroAltarInfoRResponse(s2c: getHeroAltarInfoR_HeroAltar_S2C, args: any[], cmd: number = 3) {
		HeroAltarModule.Ins.updateAltartInfo(s2c.info)
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private extendResonanceListRResponse(s2c: extendResonanceListR_HeroAltar_S2C, args: any[], cmd: number = 5) {
		HeroAltarModule.Ins.updateResonanceListMax(s2c.resonanceListMax)
		EntityDataParser.Ins.handleClientRewardAndCost(undefined, s2c.clientCost, false)
		PopMgr.Ins.show(`解锁成功`)
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private inToResonanceListRResponse(s2c: inToResonanceListR_HeroAltar_S2C, args: any[], cmd: number = 7) {
		HeroAltarModule.Ins.updateResonanceList(s2c.resonanceList)
		let newHero = s2c.heroInfo
		let params: IHeroUpSectionSuccessViewData = {
			oldHero: args[1],
			newHero: newHero
		}
		UIMgr.Ins.open(HeroAltarInSuccessPanel, UILayerType.View, params)
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private fromOutResonanceListRResponse(s2c: fromOutResonanceListR_HeroAltar_S2C, args: any[], cmd: number = 9) {
		HeroAltarModule.Ins.updateResonanceList(s2c.resonanceList)
	}
}