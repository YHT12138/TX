// 此代码自动生成,只允许修改处理方法. @version:24;
import { AgentMgr } from "../../core/agent/AgentMgr";
import { SocketMgr } from "../../extension/socket/SocketMgr";
import { LoginR_Login_S2C, Login_Login_C2S, Role_Login_S2C } from "../proto/LoginProto";
import { LoginDefine } from "../define/LoginDefine";


export class LoginProxy {
	private static m_Ins:LoginProxy;
	public static get Ins():LoginProxy {
		if (this.m_Ins == null) {
			this.m_Ins = new LoginProxy();
		}
		return this.m_Ins;
	}

	private _m:number = 1;
	private _s:SocketMgr = SocketMgr.Ins;

	public constructor() {
		this._s.registerModuleName(this._m, "LoginProxy");
		this._s.register(this._m, 1, "Role", Role_Login_S2C, LoginDefine.Role_Login_S2C_Def);
		this._s.register(this._m, 2, "Login", Login_Login_C2S, LoginDefine.Login_Login_C2S_Def);
		this._s.register(this._m, 3, "LoginR", LoginR_Login_S2C, LoginDefine.LoginR_Login_S2C_Def, this.LoginRResponse.bind(this), false, true);
	}
	//登陆		
	public LoginRequest(c2s:Login_Login_C2S, args?:any[]) {
		this._s.send(this._m, 2, c2s, args);
	}

	//*************************************************************/
	//	以上代码由工具生成，将自动覆盖，禁止在上方区域内写代码 !!!
	//	以上代码由工具生成，将自动覆盖，禁止在上方区域内写代码 !!!
	//	以上代码由工具生成，将自动覆盖，禁止在上方区域内写代码 !!!
	//*************************************************************/@EndFlag



	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	//登陆返回信息		
	private LoginRResponse(s2c:LoginR_Login_S2C, args:any[], cmd:number = 3) {
		if (s2c.err > 0) {
			this._s.showError(this._m, cmd, s2c.err);
		}
		
		//关注数据变化
		if (args != null && args.length >= 1)
		{
		  	let callback:Function = args[0];
		  	if (callback != null)
				callback(s2c);
		}
	}
}