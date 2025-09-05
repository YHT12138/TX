// 此代码自动生成,只允许修改处理方法. @version:24;
import { UIMgr } from "../../core/manager/UIMgr";
import { PopMgr } from "../../core/popMessage/PopMgr";
import { SocketMgr } from "../../extension/socket/SocketMgr";
import { UILayerType } from "../../extension/view/types/UILayerType";
import { EntityDataParser } from "../../module/common/entites/EntityDataParser";
import { FishTankModule } from "../../module/fish_tank/FishTankModule";
import { FishTankUpgradeResultView } from "../../module/fish_tank/FishTankUpgradeResultView";
import { FishTankUpgradeResultViewVo } from "../../module/fish_tank/vos/FishTankUpgradeResultViewVo";
import { FishTankDefine } from "../define/FishTankDefine";
import { FishTankUpGrade_FishTank_C2S, FishTankUpGradeR_FishTank_S2C, PutInFishTank_FishTank_C2S, PutInFishTankR_FishTank_S2C, FishTankClientInfo_FishTank_S2C, GetFishTankClientInfo_FishTank_C2S, GetFishTankClientInfoR_FishTank_S2C, FishInfos_FishTank_S2C, FishInfo_FishTank_S2C, TakeOutFishTank_FishTank_C2S, TakeOutFishTankR_FishTank_S2C, FishTankClientInfoP_FishTank_S2C } from "../proto/FishTankProto";


export class FishTankProxy {
	private static m_Ins: FishTankProxy;
	public static get Ins(): FishTankProxy {
		if (this.m_Ins == null) {
			this.m_Ins = new FishTankProxy();
		}
		return this.m_Ins;
	}

	private _m: number = 86;
	private _s: SocketMgr = SocketMgr.Ins;

	public constructor() {
		this._s.registerModuleName(this._m, "FishTankProxy");
		this._s.register(this._m, 1, "FishInfo", FishInfo_FishTank_S2C, FishTankDefine.FishInfo_FishTank_S2C_Def);
		this._s.register(this._m, 2, "FishInfos", FishInfos_FishTank_S2C, FishTankDefine.FishInfos_FishTank_S2C_Def);
		this._s.register(this._m, 3, "FishTankClientInfo", FishTankClientInfo_FishTank_S2C, FishTankDefine.FishTankClientInfo_FishTank_S2C_Def);
		this._s.register(this._m, 4, "FishTankUpGrade", FishTankUpGrade_FishTank_C2S, FishTankDefine.FishTankUpGrade_FishTank_C2S_Def);
		this._s.register(this._m, 5, "FishTankUpGradeR", FishTankUpGradeR_FishTank_S2C, FishTankDefine.FishTankUpGradeR_FishTank_S2C_Def, this.FishTankUpGradeRResponse.bind(this));
		this._s.register(this._m, 6, "PutInFishTank", PutInFishTank_FishTank_C2S, FishTankDefine.PutInFishTank_FishTank_C2S_Def);
		this._s.register(this._m, 7, "PutInFishTankR", PutInFishTankR_FishTank_S2C, FishTankDefine.PutInFishTankR_FishTank_S2C_Def, this.PutInFishTankRResponse.bind(this));
		this._s.register(this._m, 8, "GetFishTankClientInfo", GetFishTankClientInfo_FishTank_C2S, null);
		this._s.register(this._m, 9, "GetFishTankClientInfoR", GetFishTankClientInfoR_FishTank_S2C, FishTankDefine.GetFishTankClientInfoR_FishTank_S2C_Def, this.GetFishTankClientInfoRResponse.bind(this));
		this._s.register(this._m, 10, "TakeOutFishTank", TakeOutFishTank_FishTank_C2S, FishTankDefine.TakeOutFishTank_FishTank_C2S_Def);
		this._s.register(this._m, 11, "TakeOutFishTankR", TakeOutFishTankR_FishTank_S2C, FishTankDefine.TakeOutFishTankR_FishTank_S2C_Def, this.TakeOutFishTankRResponse.bind(this));
		this._s.register(this._m, 12, "FishTankClientInfoP", FishTankClientInfoP_FishTank_S2C, FishTankDefine.FishTankClientInfoP_FishTank_S2C_Def, this.FishTankClientInfoPPush.bind(this));
	}
	public FishTankUpGradeRequest(c2s: FishTankUpGrade_FishTank_C2S, args?: any[]) {
		this._s.send(this._m, 4, c2s, args);
	}

	public PutInFishTankRequest(c2s: PutInFishTank_FishTank_C2S, args?: any[]) {
		this._s.send(this._m, 6, c2s, args);
	}

	public GetFishTankClientInfoRequest(args?: any[]) {
		this._s.send(this._m, 8, null, args);
	}

	public TakeOutFishTankRequest(c2s: TakeOutFishTank_FishTank_C2S, args?: any[]) {
		this._s.send(this._m, 10, c2s, args);
	}

	//*************************************************************/
	//	以上代码由工具生成，将自动覆盖，禁止在上方区域内写代码 !!!
	//	以上代码由工具生成，将自动覆盖，禁止在上方区域内写代码 !!!
	//	以上代码由工具生成，将自动覆盖，禁止在上方区域内写代码 !!!
	//*************************************************************/@EndFlag

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	//置物坊数据		
	private FishTankClientInfoPPush(s2c: FishTankClientInfoP_FishTank_S2C, args: any[]) {
		let module = FishTankModule.Ins;
		s2c?.fishTankList?.forEach((fishTankClientInfo: FishTankClientInfo_FishTank_S2C) => {
			module.updateFishTankClientInfo(fishTankClientInfo);
		});
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private FishTankUpGradeRResponse(s2c: FishTankUpGradeR_FishTank_S2C, args: any[], cmd: number = 5) {
		EntityDataParser.Ins.handleClientRewardAndCost(null, s2c.clientCost);

		let module = FishTankModule.Ins;
		let oldInfo = module.getFishTankClientInfoByUuid(s2c.fishTankClientInfo.heroUuid);

		let isDoBreak = args[0];
		if (isDoBreak) {
			oldInfo.fishTankUpGradeRecord = s2c.fishTankClientInfo.fishTankUpGradeRecord;

			let vo = new FishTankUpgradeResultViewVo();
			vo.level = s2c.fishTankClientInfo.level;
			UIMgr.Ins.open(FishTankUpgradeResultView, UILayerType.View, vo);
		} else {
			oldInfo.level = s2c.fishTankClientInfo.level;

			PopMgr.Ins.show(i18n("升级成功"));
		}

		module.updateFishTankClientInfo(oldInfo);
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private PutInFishTankRResponse(s2c: PutInFishTankR_FishTank_S2C, args: any[], cmd: number = 7) {
		let module = FishTankModule.Ins;
		module.updateFishTankClientInfo(s2c.fishTankClientInfo);
		PopMgr.Ins.show(i18n("更换成功"));
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private GetFishTankClientInfoRResponse(s2c: GetFishTankClientInfoR_FishTank_S2C, args: any[], cmd: number = 9) {
		let module = FishTankModule.Ins;
		module.fishTankClientInfo = s2c.fishTankClientInfo;
	}
	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private TakeOutFishTankRResponse(s2c: TakeOutFishTankR_FishTank_S2C, args: any[], cmd: number = 11) {
		let module = FishTankModule.Ins;
		module.updateFishTankClientInfo(s2c.fishTankClientInfo);
		PopMgr.Ins.show(i18n("卸下成功"));
	}
}