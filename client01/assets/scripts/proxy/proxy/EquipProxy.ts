// 此代码自动生成,只允许修改处理方法. @version:24;
import { AudioConfig } from "../../extension/audio/AudioConfig";
import { AudioMgr } from "../../extension/audio/AudioMgr";
import { SocketMgr } from "../../extension/socket/SocketMgr";
import { EntityDataParser } from "../../module/common/entites/EntityDataParser";
import { HeroEquipModule } from "../../module/heroEquip/HeroEquipModule";
import { GetEquipInfo_Equip_C2S, GetEquipInfoR_Equip_S2C, EquipUpGrade_Equip_C2S, EquipUpGradeR_Equip_S2C, EquipUpSection_Equip_C2S, EquipUpSectionR_Equip_S2C, EquipInfoP_Equip_S2C, RollBackEquip_Equip_C2S, RollBackEquipR_Equip_S2C, RollBackEquipPreview_Equip_C2S, RollBackEquipPreviewR_Equip_S2C, EquipOneKeyUpGrade_Equip_C2S, EquipOneKeyUpGradeR_Equip_S2C, OneKeyRollBackEquipPreview_Equip_C2S, OneKeyRollBackEquipPreviewR_Equip_S2C, OneKeyRollBackEquip_Equip_C2S, OneKeyRollBackEquipR_Equip_S2C } from "../proto/EquipProto";
import { EquipDefine } from "../define/EquipDefine";


export class EquipProxy {
	private static m_Ins:EquipProxy;
	public static get Ins():EquipProxy {
		if (this.m_Ins == null) {
			this.m_Ins = new EquipProxy();
		}
		return this.m_Ins;
	}

	private _m:number = 24;
	private _s:SocketMgr = SocketMgr.Ins;

	public constructor() {
		this._s.registerModuleName(this._m, "EquipProxy");
		this._s.register(this._m, 1, "GetEquipInfo", GetEquipInfo_Equip_C2S, null);
		this._s.register(this._m, 2, "GetEquipInfoR", GetEquipInfoR_Equip_S2C, EquipDefine.GetEquipInfoR_Equip_S2C_Def, this.GetEquipInfoRResponse.bind(this));
		this._s.register(this._m, 3, "EquipUpGrade", EquipUpGrade_Equip_C2S, EquipDefine.EquipUpGrade_Equip_C2S_Def);
		this._s.register(this._m, 4, "EquipUpGradeR", EquipUpGradeR_Equip_S2C, EquipDefine.EquipUpGradeR_Equip_S2C_Def, this.EquipUpGradeRResponse.bind(this));
		this._s.register(this._m, 5, "EquipUpSection", EquipUpSection_Equip_C2S, EquipDefine.EquipUpSection_Equip_C2S_Def);
		this._s.register(this._m, 6, "EquipUpSectionR", EquipUpSectionR_Equip_S2C, EquipDefine.EquipUpSectionR_Equip_S2C_Def, this.EquipUpSectionRResponse.bind(this));
		this._s.register(this._m, 7, "EquipInfoP", EquipInfoP_Equip_S2C, EquipDefine.EquipInfoP_Equip_S2C_Def, this.EquipInfoPPush.bind(this));
		this._s.register(this._m, 8, "RollBackEquip", RollBackEquip_Equip_C2S, EquipDefine.RollBackEquip_Equip_C2S_Def);
		this._s.register(this._m, 9, "RollBackEquipR", RollBackEquipR_Equip_S2C, EquipDefine.RollBackEquipR_Equip_S2C_Def, this.RollBackEquipRResponse.bind(this));
		this._s.register(this._m, 10, "RollBackEquipPreview", RollBackEquipPreview_Equip_C2S, EquipDefine.RollBackEquipPreview_Equip_C2S_Def);
		this._s.register(this._m, 11, "RollBackEquipPreviewR", RollBackEquipPreviewR_Equip_S2C, EquipDefine.RollBackEquipPreviewR_Equip_S2C_Def, this.RollBackEquipPreviewRResponse.bind(this));
		this._s.register(this._m, 12, "EquipOneKeyUpGrade", EquipOneKeyUpGrade_Equip_C2S, EquipDefine.EquipOneKeyUpGrade_Equip_C2S_Def);
		this._s.register(this._m, 13, "EquipOneKeyUpGradeR", EquipOneKeyUpGradeR_Equip_S2C, EquipDefine.EquipOneKeyUpGradeR_Equip_S2C_Def, this.EquipOneKeyUpGradeRResponse.bind(this));
		this._s.register(this._m, 14, "OneKeyRollBackEquipPreview", OneKeyRollBackEquipPreview_Equip_C2S, EquipDefine.OneKeyRollBackEquipPreview_Equip_C2S_Def);
		this._s.register(this._m, 15, "OneKeyRollBackEquipPreviewR", OneKeyRollBackEquipPreviewR_Equip_S2C, EquipDefine.OneKeyRollBackEquipPreviewR_Equip_S2C_Def, this.OneKeyRollBackEquipPreviewRResponse.bind(this));
		this._s.register(this._m, 16, "OneKeyRollBackEquip", OneKeyRollBackEquip_Equip_C2S, EquipDefine.OneKeyRollBackEquip_Equip_C2S_Def);
		this._s.register(this._m, 17, "OneKeyRollBackEquipR", OneKeyRollBackEquipR_Equip_S2C, EquipDefine.OneKeyRollBackEquipR_Equip_S2C_Def, this.OneKeyRollBackEquipRResponse.bind(this));
	}
	public GetEquipInfoRequest(args?:any[]) {
		this._s.send(this._m, 1, null, args);
	}

	public EquipUpGradeRequest(c2s:EquipUpGrade_Equip_C2S, args?:any[]) {
		this._s.send(this._m, 3, c2s, args);
	}

	public EquipUpSectionRequest(c2s:EquipUpSection_Equip_C2S, args?:any[]) {
		this._s.send(this._m, 5, c2s, args);
	}

	public RollBackEquipRequest(c2s:RollBackEquip_Equip_C2S, args?:any[]) {
		this._s.send(this._m, 8, c2s, args);
	}

	public RollBackEquipPreviewRequest(c2s:RollBackEquipPreview_Equip_C2S, args?:any[]) {
		this._s.send(this._m, 10, c2s, args);
	}

	// 一键升级		
	public EquipOneKeyUpGradeRequest(c2s:EquipOneKeyUpGrade_Equip_C2S, args?:any[]) {
		this._s.send(this._m, 12, c2s, args);
	}

	// 一键重置预览		
	public OneKeyRollBackEquipPreviewRequest(c2s:OneKeyRollBackEquipPreview_Equip_C2S, args?:any[]) {
		this._s.send(this._m, 14, c2s, args);
	}

	// 一键重置		
	public OneKeyRollBackEquipRequest(c2s:OneKeyRollBackEquip_Equip_C2S, args?:any[]) {
		this._s.send(this._m, 16, c2s, args);
	}

	//*************************************************************/
	//	以上代码由工具生成，将自动覆盖，禁止在上方区域内写代码 !!!
	//	以上代码由工具生成，将自动覆盖，禁止在上方区域内写代码 !!!
	//	以上代码由工具生成，将自动覆盖，禁止在上方区域内写代码 !!!
	//*************************************************************/@EndFlag



	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private GetEquipInfoRResponse(s2c:GetEquipInfoR_Equip_S2C, args:any[], cmd:number = 2) {


		HeroEquipModule.Ins.addEquipList(s2c.equipList);
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private EquipUpGradeRResponse(s2c:EquipUpGradeR_Equip_S2C, args:any[], cmd:number = 4) {


		AudioMgr.Ins.playSound(AudioConfig.UI_Equip);
		EntityDataParser.Ins.handleClientRewardAndCost(undefined, s2c.clientCost, false);
		HeroEquipModule.Ins.addEquip(s2c.equip);
		if (args[0] instanceof Function) args[0]();
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private EquipUpSectionRResponse(s2c:EquipUpSectionR_Equip_S2C, args:any[], cmd:number = 6) {


		AudioMgr.Ins.playSound(AudioConfig.UI_Equip);
		EntityDataParser.Ins.handleClientRewardAndCost(undefined, s2c.clientCost, false);
		HeroEquipModule.Ins.addEquip(s2c.equip);
		if (args[0] instanceof Function) args[0]();
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private EquipInfoPPush(s2c:EquipInfoP_Equip_S2C, args:any[]) {
		HeroEquipModule.Ins.addEquipList(s2c.equipList);
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private RollBackEquipRResponse(s2c:RollBackEquipR_Equip_S2C, args:any[], cmd:number = 9) {


		EntityDataParser.Ins.handleClientRewardAndCost(s2c.clientReward, s2c.clientCost, true);
		HeroEquipModule.Ins.addEquip(s2c.equip);
		if (args[0] instanceof Function) args[0](s2c);
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private RollBackEquipPreviewRResponse(s2c:RollBackEquipPreviewR_Equip_S2C, args:any[], cmd:number = 11) {


		if (args[0] instanceof Function) args[0](s2c);
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private EquipOneKeyUpGradeRResponse(s2c:EquipOneKeyUpGradeR_Equip_S2C, args:any[], cmd:number = 13) {


		AudioMgr.Ins.playSound(AudioConfig.UI_Equip);
		EntityDataParser.Ins.handleClientRewardAndCost(undefined, s2c.clientCost, false);
		HeroEquipModule.Ins.addEquipList(s2c.equipList);
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private OneKeyRollBackEquipPreviewRResponse(s2c:OneKeyRollBackEquipPreviewR_Equip_S2C, args:any[], cmd:number = 15) {


		if (args[0] instanceof Function) args[0](s2c);
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private OneKeyRollBackEquipRResponse(s2c:OneKeyRollBackEquipR_Equip_S2C, args:any[], cmd:number = 17) {


		EntityDataParser.Ins.handleClientRewardAndCost(s2c.clientReward, s2c.clientCost, true);
		HeroEquipModule.Ins.addEquipList(s2c.equipList);
	}
}