// 此代码自动生成,只允许修改处理方法. @version:24;
import { SocketMgr } from "../../extension/socket/SocketMgr";
import { EntityDataParser } from "../../module/common/entites/EntityDataParser";
import { ProfBossModule } from "../../module/profBoss/ProfBossModule";
import { ProfBossModuleEventType } from "../../module/profBoss/types/ProfBossModuleEventType";
import { ProfBossDefine } from "../define/ProfBossDefine";
import { ProfBossInfo_ProfBoss_S2C, GetProfBossInfo_ProfBoss_C2S, GetProfBossInfoR_ProfBoss_S2C, SelectProfBoss_ProfBoss_C2S, SelectProfBossR_ProfBoss_S2C, ChallengeProfBoss_ProfBoss_C2S, ChallengeProfBossR_ProfBoss_S2C } from "../proto/ProfBossProto";


export class ProfBossProxy {
	private static m_Ins:ProfBossProxy;
	public static get Ins():ProfBossProxy {
		if (this.m_Ins == null) {
			this.m_Ins = new ProfBossProxy();
		}
		return this.m_Ins;
	}

	private _m:number = 93;
	private _s:SocketMgr = SocketMgr.Ins;

	public constructor() {
		this._s.registerModuleName(this._m, "ProfBossProxy");
		this._s.register(this._m, 1, "ProfBossInfo", ProfBossInfo_ProfBoss_S2C, ProfBossDefine.ProfBossInfo_ProfBoss_S2C_Def);
		this._s.register(this._m, 2, "GetProfBossInfo", GetProfBossInfo_ProfBoss_C2S, null);
		this._s.register(this._m, 3, "GetProfBossInfoR", GetProfBossInfoR_ProfBoss_S2C, ProfBossDefine.GetProfBossInfoR_ProfBoss_S2C_Def, this.GetProfBossInfoRResponse.bind(this));
		this._s.register(this._m, 4, "SelectProfBoss", SelectProfBoss_ProfBoss_C2S, ProfBossDefine.SelectProfBoss_ProfBoss_C2S_Def);
		this._s.register(this._m, 5, "SelectProfBossR", SelectProfBossR_ProfBoss_S2C, ProfBossDefine.SelectProfBossR_ProfBoss_S2C_Def, this.SelectProfBossRResponse.bind(this));
		this._s.register(this._m, 6, "ChallengeProfBoss", ChallengeProfBoss_ProfBoss_C2S, ProfBossDefine.ChallengeProfBoss_ProfBoss_C2S_Def);
		this._s.register(this._m, 7, "ChallengeProfBossR", ChallengeProfBossR_ProfBoss_S2C, ProfBossDefine.ChallengeProfBossR_ProfBoss_S2C_Def, this.ChallengeProfBossRResponse.bind(this));
	}
	public GetProfBossInfoRequest(args?:any[]) {
		this._s.send(this._m, 2, null, args);
	}

	// 选择要挑战的boss		
	public SelectProfBossRequest(c2s:SelectProfBoss_ProfBoss_C2S, args?:any[]) {
		this._s.send(this._m, 4, c2s, args);
	}

	public ChallengeProfBossRequest(c2s:ChallengeProfBoss_ProfBoss_C2S, args?:any[]) {
		this._s.send(this._m, 6, c2s, args);
	}

	//*************************************************************/
	//	以上代码由工具生成，将自动覆盖，禁止在上方区域内写代码 !!!
	//	以上代码由工具生成，将自动覆盖，禁止在上方区域内写代码 !!!
	//	以上代码由工具生成，将自动覆盖，禁止在上方区域内写代码 !!!
	//*************************************************************/@EndFlag



	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private GetProfBossInfoRResponse(s2c:GetProfBossInfoR_ProfBoss_S2C, args:any[], cmd:number = 3) {
		ProfBossModule.Ins.updateInfo(s2c?.info);
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private SelectProfBossRResponse(s2c:SelectProfBossR_ProfBoss_S2C, args:any[], cmd:number = 5) {
		let index: number = args[0];
		if (index) {
			let info = ProfBossModule.Ins.info;
			info.selectedBossIdx = index;
			ProfBossModule.Ins.updateInfo(info);
			ProfBossModule.Ins.dispatchEvent(ProfBossModuleEventType.SelectProfBossRResponse);
		} else {
			console.error('试炼boss没有找到所选择的boss下标参数', index);
		}
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private ChallengeProfBossRResponse(s2c:ChallengeProfBossR_ProfBoss_S2C, args:any[], cmd:number = 7) {
		EntityDataParser.Ins.handleClientRewardAndCost(undefined, s2c.clientCost);
		ProfBossModule.Ins.battleUuid = s2c?.battleUuid ?? '';
		ProfBossModule.Ins.updateInfo(s2c?.info);
		ProfBossModule.Ins.dispatchEvent(ProfBossModuleEventType.ChallengeProfBossRResponse);
	}
}