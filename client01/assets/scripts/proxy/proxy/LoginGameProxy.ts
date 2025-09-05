// 此代码自动生成,只允许修改处理方法. @version:24;
import { AgentMgr } from "../../core/agent/AgentMgr";
import { SocketMgr } from "../../extension/socket/SocketMgr";
import { RechargeSwitchP_LoginGame_S2C, SelectInitRoleR_LoginGame_S2C, SelectInitRole_LoginGame_C2S, GetServerInfoR_LoginGame_S2C, GetServerInfo_LoginGame_C2S, PingR_LoginGame_S2C, Ping_LoginGame_C2S, SetGuideInfoR_LoginGame_S2C, SetGuideInfo_LoginGame_C2S, GetGuideInfoR_LoginGame_S2C, GetGuideInfo_LoginGame_C2S, LoginGameR_LoginGame_S2C, LoginGame_LoginGame_C2S, GetLoginGameCommonInfo_LoginGame_C2S, GetLoginGameCommonInfoR_LoginGame_S2C, CommonRequestInfo_LoginGame_S2C, CacheInfo_LoginGame_S2C, SetLocalStorage_LoginGame_C2S, SetLocalStorageR_LoginGame_S2C } from "../proto/LoginGameProto";
import { GuideModule } from "../../module/guide/GuideModule";
import { GameMgr } from "../../core/manager/GameMgr";
import { CommonModule } from "../../module/common/CommonModule";
import { LoginGameDefine } from "../define/LoginGameDefine";

export class LoginGameProxy {
	private static m_Ins: LoginGameProxy;
	public static get Ins(): LoginGameProxy {
		if (this.m_Ins == null) {
			this.m_Ins = new LoginGameProxy();
		}
		return this.m_Ins;
	}

	private _m: number = 2;
	private _s: SocketMgr = SocketMgr.Ins;

	public constructor() {
		this._s.registerModuleName(this._m, "LoginGameProxy");
		this._s.register(this._m, 1, "LoginGame", LoginGame_LoginGame_C2S, LoginGameDefine.LoginGame_LoginGame_C2S_Def);
		this._s.register(this._m, 2, "LoginGameR", LoginGameR_LoginGame_S2C, LoginGameDefine.LoginGameR_LoginGame_S2C_Def, this.LoginGameRResponse.bind(this), false, true);
		this._s.register(this._m, 3, "GetGuideInfo", GetGuideInfo_LoginGame_C2S, null);
		this._s.register(this._m, 4, "GetGuideInfoR", GetGuideInfoR_LoginGame_S2C, LoginGameDefine.GetGuideInfoR_LoginGame_S2C_Def, this.GetGuideInfoRResponse.bind(this));
		this._s.register(this._m, 5, "SetGuideInfo", SetGuideInfo_LoginGame_C2S, LoginGameDefine.SetGuideInfo_LoginGame_C2S_Def);
		this._s.register(this._m, 6, "SetGuideInfoR", SetGuideInfoR_LoginGame_S2C, LoginGameDefine.SetGuideInfoR_LoginGame_S2C_Def, this.SetGuideInfoRResponse.bind(this));
		this._s.register(this._m, 7, "Ping", Ping_LoginGame_C2S, LoginGameDefine.Ping_LoginGame_C2S_Def);
		this._s.register(this._m, 8, "PingR", PingR_LoginGame_S2C, LoginGameDefine.PingR_LoginGame_S2C_Def, this.PingRResponse.bind(this));
		this._s.register(this._m, 9, "GetServerInfo", GetServerInfo_LoginGame_C2S, null);
		this._s.register(this._m, 10, "GetServerInfoR", GetServerInfoR_LoginGame_S2C, LoginGameDefine.GetServerInfoR_LoginGame_S2C_Def, this.GetServerInfoRResponse.bind(this));
		this._s.register(this._m, 11, "SelectInitRole", SelectInitRole_LoginGame_C2S, LoginGameDefine.SelectInitRole_LoginGame_C2S_Def);
		this._s.register(this._m, 12, "SelectInitRoleR", SelectInitRoleR_LoginGame_S2C, LoginGameDefine.SelectInitRoleR_LoginGame_S2C_Def, this.SelectInitRoleRResponse.bind(this));
		this._s.register(this._m, 13, "RechargeSwitchP", RechargeSwitchP_LoginGame_S2C, LoginGameDefine.RechargeSwitchP_LoginGame_S2C_Def, this.RechargeSwitchPPush.bind(this));
		this._s.register(this._m, 14, "GetLoginGameCommonInfo", GetLoginGameCommonInfo_LoginGame_C2S, LoginGameDefine.GetLoginGameCommonInfo_LoginGame_C2S_Def);
		this._s.register(this._m, 15, "GetLoginGameCommonInfoR", GetLoginGameCommonInfoR_LoginGame_S2C, LoginGameDefine.GetLoginGameCommonInfoR_LoginGame_S2C_Def, this.GetLoginGameCommonInfoRResponse.bind(this));
		this._s.register(this._m, 16, "CommonRequestInfo", CommonRequestInfo_LoginGame_S2C, LoginGameDefine.CommonRequestInfo_LoginGame_S2C_Def);
		this._s.register(this._m, 17, "CacheInfo", CacheInfo_LoginGame_S2C, LoginGameDefine.CacheInfo_LoginGame_S2C_Def);
		this._s.register(this._m, 18, "SetLocalStorage", SetLocalStorage_LoginGame_C2S, LoginGameDefine.SetLocalStorage_LoginGame_C2S_Def);
		this._s.register(this._m, 19, "SetLocalStorageR", SetLocalStorageR_LoginGame_S2C, LoginGameDefine.SetLocalStorageR_LoginGame_S2C_Def, this.SetLocalStorageRResponse.bind(this));
	}
	// GetLoginGameCommonInfo 用到的结构所在协议		登录game
	public LoginGameRequest(c2s: LoginGame_LoginGame_C2S, args?: any[]) {
		this._s.send(this._m, 1, c2s, args);
	}

	//获取新手内容
	public GetGuideInfoRequest(args?: any[]) {
		this._s.send(this._m, 3, null, args);
	}

	//设置新手内容
	public SetGuideInfoRequest(c2s: SetGuideInfo_LoginGame_C2S, args?: any[]) {
		this._s.send(this._m, 5, c2s, args);
	}

	public PingRequest(c2s: Ping_LoginGame_C2S, args?: any[]) {
		this._s.send(this._m, 7, c2s, args);
	}

	public GetServerInfoRequest(args?: any[]) {
		this._s.send(this._m, 9, null, args);
	}

	// 选择初始主角
	public SelectInitRoleRequest(c2s: SelectInitRole_LoginGame_C2S, args?: any[]) {
		this._s.send(this._m, 11, c2s, args);
	}

	public GetLoginGameCommonInfoRequest(c2s: GetLoginGameCommonInfo_LoginGame_C2S, args?: any[]) {
		this._s.send(this._m, 14, c2s, args);
	}

	// 设置玩家缓存
	public SetLocalStorageRequest(c2s: SetLocalStorage_LoginGame_C2S, args?: any[]) {
		this._s.send(this._m, 18, c2s, args);
	}

	//*************************************************************/
	//	以上代码由工具生成，将自动覆盖，禁止在上方区域内写代码 !!!
	//	以上代码由工具生成，将自动覆盖，禁止在上方区域内写代码 !!!
	//	以上代码由工具生成，将自动覆盖，禁止在上方区域内写代码 !!!
	//*************************************************************/@EndFlag

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private LoginGameRResponse(s2c: LoginGameR_LoginGame_S2C, args: any[], cmd: number = 2) {
		if (s2c.err > 0) {
			this._s.showError(this._m, cmd, s2c.err);
		}

		//关注数据变化
		if (args != null && args.length >= 1) {
			let callback: Function = args[0];
			if (callback != null) callback(s2c);
		}
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private GetGuideInfoRResponse(s2c: GetGuideInfoR_LoginGame_S2C, args: any[], cmd: number = 4) {
		GuideModule.Ins.updateGuideInfo(s2c);
		//关注数据变化
		if (args != null && args.length >= 1) {
			let callback: Function = args[0];
			if (callback != null) callback(s2c);
		}
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private SetGuideInfoRResponse(s2c: SetGuideInfoR_LoginGame_S2C, args: any[], cmd: number = 6) {
		//关注数据变化
		if (args != null && args.length >= 1) {
			let callback: Function = args[0];
			if (callback != null) callback(s2c);
		}
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private PingRResponse(s2c: PingR_LoginGame_S2C, args: any[], cmd: number = 8) {
		//关注数据变化
		if (args != null && args.length >= 1) {
			let callback: Function = args[0];
			if (callback != null) callback(s2c);
		}
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private GetServerInfoRResponse(s2c: GetServerInfoR_LoginGame_S2C, args: any[], cmd: number = 10) {}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private SelectInitRoleRResponse(s2c: SelectInitRoleR_LoginGame_S2C, args: any[], cmd: number = 12) {}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	// 付费活动状态更新下推
	private RechargeSwitchPPush(s2c: RechargeSwitchP_LoginGame_S2C, args: any[]) {}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private GetLoginGameCommonInfoRResponse(s2c: GetLoginGameCommonInfoR_LoginGame_S2C, args: any[], cmd: number = 15) {
		//关注数据变化
		if (args != null && args.length >= 1) {
			let callback: Function = args[0];
			if (callback != null) callback(s2c);
		}
	} /* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private SetLocalStorageRResponse(s2c: SetLocalStorageR_LoginGame_S2C, args: any[], cmd: number = 19) {}
}
