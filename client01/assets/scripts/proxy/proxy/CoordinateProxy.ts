// 此代码自动生成,只允许修改处理方法. @version:24;
import { GetRandomPlayersR_Coordinate_S2C, GetRandomPlayers_Coordinate_C2S, CoordinateInfoP_Coordinate_S2C, SyncCoordinateInfoR_Coordinate_S2C, SyncCoordinateInfo_Coordinate_C2S, GetCoordinateInfoR_Coordinate_S2C, GetCoordinateInfo_Coordinate_C2S, SCoordianteBase_Coordinate_S2C, SCoordinate_Coordinate_S2C } from "../proto/CoordinateProto";
import { SocketMgr } from "../../extension/socket/SocketMgr";
import { CoordinateDefine } from "../define/CoordinateDefine";


export class CoordinateProxy {
	private static m_Ins:CoordinateProxy;
	public static get Ins():CoordinateProxy {
		if (this.m_Ins == null) {
			this.m_Ins = new CoordinateProxy();
		}
		return this.m_Ins;
	}

	private _m:number = 18;
	private _s:SocketMgr = SocketMgr.Ins;

	public constructor() {
		this._s.registerModuleName(this._m, "CoordinateProxy");
		this._s.register(this._m, 1, "SCoordinate", SCoordinate_Coordinate_S2C, CoordinateDefine.SCoordinate_Coordinate_S2C_Def);
		this._s.register(this._m, 2, "SCoordianteBase", SCoordianteBase_Coordinate_S2C, CoordinateDefine.SCoordianteBase_Coordinate_S2C_Def);
		this._s.register(this._m, 3, "GetCoordinateInfo", GetCoordinateInfo_Coordinate_C2S, CoordinateDefine.GetCoordinateInfo_Coordinate_C2S_Def);
		this._s.register(this._m, 4, "GetCoordinateInfoR", GetCoordinateInfoR_Coordinate_S2C, CoordinateDefine.GetCoordinateInfoR_Coordinate_S2C_Def, this.GetCoordinateInfoRResponse.bind(this));
		this._s.register(this._m, 5, "SyncCoordinateInfo", SyncCoordinateInfo_Coordinate_C2S, CoordinateDefine.SyncCoordinateInfo_Coordinate_C2S_Def);
		this._s.register(this._m, 6, "SyncCoordinateInfoR", SyncCoordinateInfoR_Coordinate_S2C, CoordinateDefine.SyncCoordinateInfoR_Coordinate_S2C_Def, this.SyncCoordinateInfoRResponse.bind(this));
		this._s.register(this._m, 7, "CoordinateInfoP", CoordinateInfoP_Coordinate_S2C, CoordinateDefine.CoordinateInfoP_Coordinate_S2C_Def, this.CoordinateInfoPPush.bind(this));
		this._s.register(this._m, 8, "GetRandomPlayers", GetRandomPlayers_Coordinate_C2S, CoordinateDefine.GetRandomPlayers_Coordinate_C2S_Def);
		this._s.register(this._m, 9, "GetRandomPlayersR", GetRandomPlayersR_Coordinate_S2C, CoordinateDefine.GetRandomPlayersR_Coordinate_S2C_Def, this.GetRandomPlayersRResponse.bind(this));
	}
	public GetCoordinateInfoRequest(c2s:GetCoordinateInfo_Coordinate_C2S, args?:any[]) {
		this._s.send(this._m, 3, c2s, args);
	}

	// 同步坐标位置		
	public SyncCoordinateInfoRequest(c2s:SyncCoordinateInfo_Coordinate_C2S, args?:any[]) {
		this._s.send(this._m, 5, c2s, args);
	}

	// 随机获取玩家		
	public GetRandomPlayersRequest(c2s:GetRandomPlayers_Coordinate_C2S, args?:any[]) {
		this._s.send(this._m, 8, c2s, args);
	}

	//*************************************************************/
	//	以上代码由工具生成，将自动覆盖，禁止在上方区域内写代码 !!!
	//	以上代码由工具生成，将自动覆盖，禁止在上方区域内写代码 !!!
	//	以上代码由工具生成，将自动覆盖，禁止在上方区域内写代码 !!!
	//*************************************************************/@EndFlag



	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private GetCoordinateInfoRResponse(s2c:GetCoordinateInfoR_Coordinate_S2C, args:any[], cmd:number = 4) {

		if (args[0] instanceof Function) args[0](s2c);
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private SyncCoordinateInfoRResponse(s2c:SyncCoordinateInfoR_Coordinate_S2C, args:any[], cmd:number = 6) {

		if (args[0] instanceof Function) args[0](s2c);
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	// 坐标位置广播		
	private CoordinateInfoPPush(s2c:CoordinateInfoP_Coordinate_S2C, args:any[]) {
		CoordinateModule.Ins.onCoordinateInfoPPush(s2c);
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private GetRandomPlayersRResponse(s2c:GetRandomPlayersR_Coordinate_S2C, args:any[], cmd:number = 9) {


	}
}