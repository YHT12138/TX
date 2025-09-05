// 此代码自动生成,只允许修改处理方法. @version:24;
import { SocketMgr } from "../../extension/socket/SocketMgr";
import { HaloModule } from "../../module/halo/HaloModule";
import { HaloDefine } from "../define/HaloDefine";
import { GetHaloInfo_Halo_C2S, GetHaloInfoR_Halo_S2C, PutOnHalo_Halo_C2S, PutOnHaloR_Halo_S2C, PutDownHalo_Halo_C2S, PutDownHaloR_Halo_S2C, UpGradeHalo_Halo_C2S, UpGradeHaloR_Halo_S2C, UpStarHalo_Halo_C2S, UpStarHaloR_Halo_S2C, ExchangeAttrSkill_Halo_C2S, ExchangeAttrSkillR_Halo_S2C, UpGradeBless_Halo_C2S, UpGradeBlessR_Halo_S2C, ExtendHalo_Halo_C2S, ExtendHaloR_Halo_S2C, PushHaloListP_Halo_S2C } from "../proto/HaloProto";


export class HaloProxy {
	private static m_Ins:HaloProxy;
	public static get Ins():HaloProxy {
		if (this.m_Ins == null) {
			this.m_Ins = new HaloProxy();
		}
		return this.m_Ins;
	}

	private _m:number = 103;
	private _s:SocketMgr = SocketMgr.Ins;

	public constructor() {
		this._s.registerModuleName(this._m, "HaloProxy");
		this._s.register(this._m, 1, "GetHaloInfo", GetHaloInfo_Halo_C2S, null);
		this._s.register(this._m, 2, "GetHaloInfoR", GetHaloInfoR_Halo_S2C, HaloDefine.GetHaloInfoR_Halo_S2C_Def, this.GetHaloInfoRResponse.bind(this));
		this._s.register(this._m, 3, "PutOnHalo", PutOnHalo_Halo_C2S, HaloDefine.PutOnHalo_Halo_C2S_Def);
		this._s.register(this._m, 4, "PutOnHaloR", PutOnHaloR_Halo_S2C, HaloDefine.PutOnHaloR_Halo_S2C_Def, this.PutOnHaloRResponse.bind(this));
		this._s.register(this._m, 5, "PutDownHalo", PutDownHalo_Halo_C2S, HaloDefine.PutDownHalo_Halo_C2S_Def);
		this._s.register(this._m, 6, "PutDownHaloR", PutDownHaloR_Halo_S2C, HaloDefine.PutDownHaloR_Halo_S2C_Def, this.PutDownHaloRResponse.bind(this));
		this._s.register(this._m, 7, "UpGradeHalo", UpGradeHalo_Halo_C2S, HaloDefine.UpGradeHalo_Halo_C2S_Def);
		this._s.register(this._m, 8, "UpGradeHaloR", UpGradeHaloR_Halo_S2C, HaloDefine.UpGradeHaloR_Halo_S2C_Def, this.UpGradeHaloRResponse.bind(this));
		this._s.register(this._m, 9, "UpStarHalo", UpStarHalo_Halo_C2S, HaloDefine.UpStarHalo_Halo_C2S_Def);
		this._s.register(this._m, 10, "UpStarHaloR", UpStarHaloR_Halo_S2C, HaloDefine.UpStarHaloR_Halo_S2C_Def, this.UpStarHaloRResponse.bind(this));
		this._s.register(this._m, 11, "ExchangeAttrSkill", ExchangeAttrSkill_Halo_C2S, HaloDefine.ExchangeAttrSkill_Halo_C2S_Def);
		this._s.register(this._m, 12, "ExchangeAttrSkillR", ExchangeAttrSkillR_Halo_S2C, HaloDefine.ExchangeAttrSkillR_Halo_S2C_Def, this.ExchangeAttrSkillRResponse.bind(this));
		this._s.register(this._m, 13, "UpGradeBless", UpGradeBless_Halo_C2S, HaloDefine.UpGradeBless_Halo_C2S_Def);
		this._s.register(this._m, 14, "UpGradeBlessR", UpGradeBlessR_Halo_S2C, HaloDefine.UpGradeBlessR_Halo_S2C_Def, this.UpGradeBlessRResponse.bind(this));
		this._s.register(this._m, 15, "ExtendHalo", ExtendHalo_Halo_C2S, HaloDefine.ExtendHalo_Halo_C2S_Def);
		this._s.register(this._m, 16, "ExtendHaloR", ExtendHaloR_Halo_S2C, HaloDefine.ExtendHaloR_Halo_S2C_Def, this.ExtendHaloRResponse.bind(this));
		this._s.register(this._m, 17, "PushHaloListP", PushHaloListP_Halo_S2C, HaloDefine.PushHaloListP_Halo_S2C_Def, this.PushHaloListPPush.bind(this));
	}
	public GetHaloInfoRequest(args?:any[]) {
		this._s.send(this._m, 1, null, args);
	}

	// 穿戴		
	public PutOnHaloRequest(c2s:PutOnHalo_Halo_C2S, args?:any[]) {
		this._s.send(this._m, 3, c2s, args);
	}

	// 卸下		
	public PutDownHaloRequest(c2s:PutDownHalo_Halo_C2S, args?:any[]) {
		this._s.send(this._m, 5, c2s, args);
	}

	// 光环升级		
	public UpGradeHaloRequest(c2s:UpGradeHalo_Halo_C2S, args?:any[]) {
		this._s.send(this._m, 7, c2s, args);
	}

	// 光环升星		
	public UpStarHaloRequest(c2s:UpStarHalo_Halo_C2S, args?:any[]) {
		this._s.send(this._m, 9, c2s, args);
	}

	// 光环继承（替换haloUuidB中除专属技能以外的属性技能中随机一个到haloUuidA）		
	public ExchangeAttrSkillRequest(c2s:ExchangeAttrSkill_Halo_C2S, args?:any[]) {
		this._s.send(this._m, 11, c2s, args);
	}

	// 光环护佑		
	public UpGradeBlessRequest(c2s:UpGradeBless_Halo_C2S, args?:any[]) {
		this._s.send(this._m, 13, c2s, args);
	}

	// 光环传承(将haloUuidB佩戴光环的等级、护佑培养度、属性技能，全部传承到haloUuidA上)		
	public ExtendHaloRequest(c2s:ExtendHalo_Halo_C2S, args?:any[]) {
		this._s.send(this._m, 15, c2s, args);
	}

	//*************************************************************/
	//	以上代码由工具生成，将自动覆盖，禁止在上方区域内写代码 !!!
	//	以上代码由工具生成，将自动覆盖，禁止在上方区域内写代码 !!!
	//	以上代码由工具生成，将自动覆盖，禁止在上方区域内写代码 !!!
	//*************************************************************/@EndFlag



	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private GetHaloInfoRResponse(s2c:GetHaloInfoR_Halo_S2C, args:any[], cmd:number = 2) {

		HaloModule.Ins.firstUpdate(s2c)
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private PutOnHaloRResponse(s2c:PutOnHaloR_Halo_S2C, args:any[], cmd:number = 4) {

	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private PutDownHaloRResponse(s2c:PutDownHaloR_Halo_S2C, args:any[], cmd:number = 6) {

	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private UpGradeHaloRResponse(s2c:UpGradeHaloR_Halo_S2C, args:any[], cmd:number = 8) {

	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private UpStarHaloRResponse(s2c:UpStarHaloR_Halo_S2C, args:any[], cmd:number = 10) {

	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private ExchangeAttrSkillRResponse(s2c:ExchangeAttrSkillR_Halo_S2C, args:any[], cmd:number = 12) {

	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private UpGradeBlessRResponse(s2c:UpGradeBlessR_Halo_S2C, args:any[], cmd:number = 14) {

	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private ExtendHaloRResponse(s2c:ExtendHaloR_Halo_S2C, args:any[], cmd:number = 16) {

	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private PushHaloListPPush(s2c:PushHaloListP_Halo_S2C, args:any[]) {


	}
}