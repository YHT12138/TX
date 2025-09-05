// 此代码自动生成,只允许修改处理方法. @version:24;
import { SocketMgr } from "../../extension/socket/SocketMgr";
import { CanyonModule } from "../../module/canyon/CanyonModule";
import { CanyonEventType } from "../../module/canyon/types/CanyonEventType";
import { CanyonHeroDefine } from "../define/CanyonHeroDefine";
import { CanyonHeroInfo_CanyonHero_S2C, CanyonHeroListP_CanyonHero_S2C, ChangeFormationR_CanyonHero_S2C, ChangeFormation_CanyonHero_C2S, ClearHeroListP_CanyonHero_S2C, GetCanyonHeroInfoR_CanyonHero_S2C, GetCanyonHeroInfo_CanyonHero_C2S, PutHeroDownR_CanyonHero_S2C, PutHeroDown_CanyonHero_C2S, PutHeroOnR_CanyonHero_S2C, PutHeroOn_CanyonHero_C2S } from "../proto/CanyonHeroProto";


export class CanyonHeroProxy {
	private static m_Ins:CanyonHeroProxy;
	public static get Ins():CanyonHeroProxy {
		if (this.m_Ins == null) {
			this.m_Ins = new CanyonHeroProxy();
		}
		return this.m_Ins;
	}

	private _m:number = 72;
	private _s:SocketMgr = SocketMgr.Ins;

	public constructor() {
		this._s.registerModuleName(this._m, "CanyonHeroProxy");
		this._s.register(this._m, 1, "CanyonHeroInfo", CanyonHeroInfo_CanyonHero_S2C, CanyonHeroDefine.CanyonHeroInfo_CanyonHero_S2C_Def);
		this._s.register(this._m, 2, "GetCanyonHeroInfo", GetCanyonHeroInfo_CanyonHero_C2S, null);
		this._s.register(this._m, 3, "GetCanyonHeroInfoR", GetCanyonHeroInfoR_CanyonHero_S2C, CanyonHeroDefine.GetCanyonHeroInfoR_CanyonHero_S2C_Def, this.GetCanyonHeroInfoRResponse.bind(this));
		this._s.register(this._m, 4, "CanyonHeroListP", CanyonHeroListP_CanyonHero_S2C, CanyonHeroDefine.CanyonHeroListP_CanyonHero_S2C_Def, this.CanyonHeroListPPush.bind(this));
		this._s.register(this._m, 5, "ClearHeroListP", ClearHeroListP_CanyonHero_S2C, null, this.ClearHeroListPPush.bind(this));
		this._s.register(this._m, 6, "ChangeFormation", ChangeFormation_CanyonHero_C2S, CanyonHeroDefine.ChangeFormation_CanyonHero_C2S_Def);
		this._s.register(this._m, 7, "ChangeFormationR", ChangeFormationR_CanyonHero_S2C, CanyonHeroDefine.ChangeFormationR_CanyonHero_S2C_Def, this.ChangeFormationRResponse.bind(this));
		this._s.register(this._m, 8, "PutHeroOn", PutHeroOn_CanyonHero_C2S, CanyonHeroDefine.PutHeroOn_CanyonHero_C2S_Def);
		this._s.register(this._m, 9, "PutHeroOnR", PutHeroOnR_CanyonHero_S2C, CanyonHeroDefine.PutHeroOnR_CanyonHero_S2C_Def, this.PutHeroOnRResponse.bind(this));
		this._s.register(this._m, 10, "PutHeroDown", PutHeroDown_CanyonHero_C2S, CanyonHeroDefine.PutHeroDown_CanyonHero_C2S_Def);
		this._s.register(this._m, 11, "PutHeroDownR", PutHeroDownR_CanyonHero_S2C, CanyonHeroDefine.PutHeroDownR_CanyonHero_S2C_Def, this.PutHeroDownRResponse.bind(this));
	}
	public GetCanyonHeroInfoRequest(args?:any[]) {
		this._s.send(this._m, 2, null, args);
	}

	// 更换阵型		
	public ChangeFormationRequest(c2s:ChangeFormation_CanyonHero_C2S, args?:any[]) {
		this._s.send(this._m, 6, c2s, args);
	}

	// 上阵		
	public PutHeroOnRequest(c2s:PutHeroOn_CanyonHero_C2S, args?:any[]) {
		this._s.send(this._m, 8, c2s, args);
	}

	// 下载		
	public PutHeroDownRequest(c2s:PutHeroDown_CanyonHero_C2S, args?:any[]) {
		this._s.send(this._m, 10, c2s, args);
	}

	//*************************************************************/
	//	以上代码由工具生成，将自动覆盖，禁止在上方区域内写代码 !!!
	//	以上代码由工具生成，将自动覆盖，禁止在上方区域内写代码 !!!
	//	以上代码由工具生成，将自动覆盖，禁止在上方区域内写代码 !!!
	//*************************************************************/@EndFlag



	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	// 清除英雄列表
	private ClearHeroListPPush(s2c:ClearHeroListP_CanyonHero_S2C, args:any[]) {}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private GetCanyonHeroInfoRResponse(s2c:GetCanyonHeroInfoR_CanyonHero_S2C, args:any[], cmd:number = 3) {


		let module = CanyonModule.Ins;
		module.heroList = s2c.heroList;
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	// 英雄列表下推，增量更新
	private CanyonHeroListPPush(s2c:CanyonHeroListP_CanyonHero_S2C, args:any[]) {
		let module = CanyonModule.Ins;
		module.heroList = s2c.heroList;
		module.dispatchEvent(CanyonEventType.CanyonHeroListPPush);
	} /* 协议发生变化时自动覆盖函数定义行，不要手动修改! */

	private ChangeFormationRResponse(s2c:ChangeFormationR_CanyonHero_S2C, args:any[], cmd:number = 7) {


		let module = CanyonModule.Ins;
		module.heroList = s2c.heroList;
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private PutHeroOnRResponse(s2c:PutHeroOnR_CanyonHero_S2C, args:any[], cmd:number = 9) {


		let module = CanyonModule.Ins;
		module.heroList = s2c.heroList;
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private PutHeroDownRResponse(s2c:PutHeroDownR_CanyonHero_S2C, args:any[], cmd:number = 11) {


		let module = CanyonModule.Ins;
		module.heroList = s2c.heroList;
		module.dispatchEvent(CanyonEventType.PutHeroDownRResponse);
	}
}