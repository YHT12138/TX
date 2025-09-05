// 此代码自动生成,只允许修改处理方法. @version:24;
import { SocketMgr } from "../../extension/socket/SocketMgr";
import { EntityDataParser } from "../../module/common/entites/EntityDataParser";
import { HorseModule } from "../../module/horse/HorseModule";
import { VehicleDefine } from "../define/VehicleDefine";
import { getVehicleInfo_Vehicle_C2S, getVehicleInfoR_Vehicle_S2C, vehicleUpGrade_Vehicle_C2S, vehicleUpGradeR_Vehicle_S2C, vehicleUpStarLv_Vehicle_C2S, vehicleUpStarLvR_Vehicle_S2C, vehiclePutOn_Vehicle_C2S, vehiclePutOnR_Vehicle_S2C, vehicleRollBack_Vehicle_C2S, vehicleRollBackR_Vehicle_S2C, vehiclePutOnSummoner_Vehicle_C2S, vehiclePutOnSummonerR_Vehicle_S2C, vehicleListP_Vehicle_S2C, vehicleRefine_Vehicle_C2S, vehicleRefineR_Vehicle_S2C } from "../proto/VehicleProto";


export class VehicleProxy {
	private static m_Ins:VehicleProxy;
	public static get Ins():VehicleProxy {
		if (this.m_Ins == null) {
			this.m_Ins = new VehicleProxy();
		}
		return this.m_Ins;
	}

	private _m:number = 100;
	private _s:SocketMgr = SocketMgr.Ins;

	public constructor() {
		this._s.registerModuleName(this._m, "VehicleProxy");
		this._s.register(this._m, 1, "getVehicleInfo", getVehicleInfo_Vehicle_C2S, null);
		this._s.register(this._m, 2, "getVehicleInfoR", getVehicleInfoR_Vehicle_S2C, VehicleDefine.getVehicleInfoR_Vehicle_S2C_Def, this.getVehicleInfoRResponse.bind(this));
		this._s.register(this._m, 3, "vehicleUpGrade", vehicleUpGrade_Vehicle_C2S, VehicleDefine.vehicleUpGrade_Vehicle_C2S_Def);
		this._s.register(this._m, 4, "vehicleUpGradeR", vehicleUpGradeR_Vehicle_S2C, VehicleDefine.vehicleUpGradeR_Vehicle_S2C_Def, this.vehicleUpGradeRResponse.bind(this));
		this._s.register(this._m, 5, "vehicleUpStarLv", vehicleUpStarLv_Vehicle_C2S, VehicleDefine.vehicleUpStarLv_Vehicle_C2S_Def);
		this._s.register(this._m, 6, "vehicleUpStarLvR", vehicleUpStarLvR_Vehicle_S2C, VehicleDefine.vehicleUpStarLvR_Vehicle_S2C_Def, this.vehicleUpStarLvRResponse.bind(this));
		this._s.register(this._m, 7, "vehiclePutOn", vehiclePutOn_Vehicle_C2S, VehicleDefine.vehiclePutOn_Vehicle_C2S_Def);
		this._s.register(this._m, 8, "vehiclePutOnR", vehiclePutOnR_Vehicle_S2C, VehicleDefine.vehiclePutOnR_Vehicle_S2C_Def, this.vehiclePutOnRResponse.bind(this));
		this._s.register(this._m, 9, "vehicleRollBack", vehicleRollBack_Vehicle_C2S, VehicleDefine.vehicleRollBack_Vehicle_C2S_Def);
		this._s.register(this._m, 10, "vehicleRollBackR", vehicleRollBackR_Vehicle_S2C, VehicleDefine.vehicleRollBackR_Vehicle_S2C_Def, this.vehicleRollBackRResponse.bind(this));
		this._s.register(this._m, 11, "vehiclePutOnSummoner", vehiclePutOnSummoner_Vehicle_C2S, VehicleDefine.vehiclePutOnSummoner_Vehicle_C2S_Def);
		this._s.register(this._m, 12, "vehiclePutOnSummonerR", vehiclePutOnSummonerR_Vehicle_S2C, VehicleDefine.vehiclePutOnSummonerR_Vehicle_S2C_Def, this.vehiclePutOnSummonerRResponse.bind(this));
		this._s.register(this._m, 13, "vehicleListP", vehicleListP_Vehicle_S2C, VehicleDefine.vehicleListP_Vehicle_S2C_Def, this.vehicleListPPush.bind(this));
		this._s.register(this._m, 14, "vehicleRefine", vehicleRefine_Vehicle_C2S, VehicleDefine.vehicleRefine_Vehicle_C2S_Def);
		this._s.register(this._m, 15, "vehicleRefineR", vehicleRefineR_Vehicle_S2C, VehicleDefine.vehicleRefineR_Vehicle_S2C_Def, this.vehicleRefineRResponse.bind(this));
	}
	// 宠物信息		
	public getVehicleInfoRequest(args?:any[]) {
		this._s.send(this._m, 1, null, args);
	}

	// 宠物升级		
	public vehicleUpGradeRequest(c2s:vehicleUpGrade_Vehicle_C2S, args?:any[]) {
		this._s.send(this._m, 3, c2s, args);
	}

	// 宠物升星		
	public vehicleUpStarLvRequest(c2s:vehicleUpStarLv_Vehicle_C2S, args?:any[]) {
		this._s.send(this._m, 5, c2s, args);
	}

	// 宠物穿戴		
	public vehiclePutOnRequest(c2s:vehiclePutOn_Vehicle_C2S, args?:any[]) {
		this._s.send(this._m, 7, c2s, args);
	}

	// 宠物重置		
	public vehicleRollBackRequest(c2s:vehicleRollBack_Vehicle_C2S, args?:any[]) {
		this._s.send(this._m, 9, c2s, args);
	}

	// 宠物穿戴  主角身上		
	public vehiclePutOnSummonerRequest(c2s:vehiclePutOnSummoner_Vehicle_C2S, args?:any[]) {
		this._s.send(this._m, 11, c2s, args);
	}

	// 宠物精炼  		
	public vehicleRefineRequest(c2s:vehicleRefine_Vehicle_C2S, args?:any[]) {
		this._s.send(this._m, 14, c2s, args);
	}

	//*************************************************************/
	//	以上代码由工具生成，将自动覆盖，禁止在上方区域内写代码 !!!
	//	以上代码由工具生成，将自动覆盖，禁止在上方区域内写代码 !!!
	//	以上代码由工具生成，将自动覆盖，禁止在上方区域内写代码 !!!
	//*************************************************************/@EndFlag



	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private getVehicleInfoRResponse(s2c:getVehicleInfoR_Vehicle_S2C, args:any[], cmd:number = 2) {
		HorseModule.Ins.firstUpdate(s2c)
	
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private vehicleUpGradeRResponse(s2c:vehicleUpGradeR_Vehicle_S2C, args:any[], cmd:number = 4) {
		EntityDataParser.Ins.handleClientRewardAndCost(undefined, s2c.clientCost, true);
		HorseModule.Ins.levelUpdate(s2c.vehicleInfo.level);

	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private vehicleUpStarLvRResponse(s2c:vehicleUpStarLvR_Vehicle_S2C, args:any[], cmd:number = 6) {
		EntityDataParser.Ins.handleClientRewardAndCost(undefined, s2c.clientCost, true);
		HorseModule.Ins.updateHorseList(s2c.vehicleInfo.vehicleList,true);
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private vehiclePutOnRResponse(s2c:vehiclePutOnR_Vehicle_S2C, args:any[], cmd:number = 8) {
	
		HorseModule.Ins.updateHorseList(s2c?.vehicleInfo.vehicleList,true);
	


	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private vehicleRollBackRResponse(s2c:vehicleRollBackR_Vehicle_S2C, args:any[], cmd:number = 10) {
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private vehiclePutOnSummonerRResponse(s2c:vehiclePutOnSummonerR_Vehicle_S2C, args:any[], cmd:number = 12) {
		HorseModule.Ins.summonerPutOnAndDown(s2c?.summonerInfo)
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private vehicleListPPush(s2c:vehicleListP_Vehicle_S2C, args:any[]) {
		HorseModule.Ins.updateHorseList(s2c?.vehicleInfo.vehicleList,true,true);
		HorseModule.Ins.levelUpdate(s2c.vehicleInfo.level);
		HorseModule.Ins.refineUpdate(s2c.vehicleInfo.refineLv);
	}	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private vehicleRefineRResponse(s2c:vehicleRefineR_Vehicle_S2C, args:any[], cmd:number = 15) {
		EntityDataParser.Ins.handleClientRewardAndCost(undefined, s2c.clientCost, true);
		HorseModule.Ins.refineUpdate(s2c.vehicleInfo.refineLv);


	}
}