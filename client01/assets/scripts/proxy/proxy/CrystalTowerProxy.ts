// 此代码自动生成,只允许修改处理方法. @version:24;
import { SocketMgr } from "../../extension/socket/SocketMgr";
import { EntityDataParser } from "../../module/common/entites/EntityDataParser";
import { CrystalTowerModule } from "../../module/crystal_tower/CrystalTowerModule";
import { SCrystalTower_CrystalTower_S2C, GetCrystalTowerInfo_CrystalTower_C2S, GetCrystalTowerInfoR_CrystalTower_S2C, ReceiveTargetReward_CrystalTower_C2S, ReceiveTargetRewardR_CrystalTower_S2C } from "../proto/CrystalTowerProto";
import { CrystalTowerDefine } from "../define/CrystalTowerDefine";


export class CrystalTowerProxy {
	private static m_Ins:CrystalTowerProxy;
	public static get Ins():CrystalTowerProxy {
		if (this.m_Ins == null) {
			this.m_Ins = new CrystalTowerProxy();
		}
		return this.m_Ins;
	}

	private _m:number = 62;
	private _s:SocketMgr = SocketMgr.Ins;

	public constructor() {
		this._s.registerModuleName(this._m, "CrystalTowerProxy");
		this._s.register(this._m, 1, "SCrystalTower", SCrystalTower_CrystalTower_S2C, CrystalTowerDefine.SCrystalTower_CrystalTower_S2C_Def);
		this._s.register(this._m, 2, "GetCrystalTowerInfo", GetCrystalTowerInfo_CrystalTower_C2S, null);
		this._s.register(this._m, 3, "GetCrystalTowerInfoR", GetCrystalTowerInfoR_CrystalTower_S2C, CrystalTowerDefine.GetCrystalTowerInfoR_CrystalTower_S2C_Def, this.GetCrystalTowerInfoRResponse.bind(this));
		this._s.register(this._m, 4, "ReceiveTargetReward", ReceiveTargetReward_CrystalTower_C2S, CrystalTowerDefine.ReceiveTargetReward_CrystalTower_C2S_Def);
		this._s.register(this._m, 5, "ReceiveTargetRewardR", ReceiveTargetRewardR_CrystalTower_S2C, CrystalTowerDefine.ReceiveTargetRewardR_CrystalTower_S2C_Def, this.ReceiveTargetRewardRResponse.bind(this));
	}
	public GetCrystalTowerInfoRequest(args?:any[]) {
		this._s.send(this._m, 2, null, args);
	}

	// 领取宝箱奖励		
	public ReceiveTargetRewardRequest(c2s:ReceiveTargetReward_CrystalTower_C2S, args?:any[]) {
		this._s.send(this._m, 4, c2s, args);
	}

	//*************************************************************/
	//	以上代码由工具生成，将自动覆盖，禁止在上方区域内写代码 !!!
	//	以上代码由工具生成，将自动覆盖，禁止在上方区域内写代码 !!!
	//	以上代码由工具生成，将自动覆盖，禁止在上方区域内写代码 !!!
	//*************************************************************/@EndFlag



	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private GetCrystalTowerInfoRResponse(s2c:GetCrystalTowerInfoR_CrystalTower_S2C, args:any[], cmd:number = 3) {

		let module = CrystalTowerModule.Ins;
		module.info = s2c.info;
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private ReceiveTargetRewardRResponse(s2c:ReceiveTargetRewardR_CrystalTower_S2C, args:any[], cmd:number = 5) {


		let module = CrystalTowerModule.Ins;
		module.info = s2c.info;

		EntityDataParser.Ins.handleClientRewardAndCost(s2c.clientReward, s2c.clientCost, true);
		if (args != null && args.length > 0) {
			let callback:Function = args[0];
			if (callback != null) {
				callback();
			}
		}
	}
}