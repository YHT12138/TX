// 此代码自动生成,只允许修改处理方法. @version:24;
import { VoidDungeonLO } from "../../config/VoidDungeonLO";
import { Dictionary } from "../../extension/basecore/Dictionary";
import { SocketMgr } from "../../extension/socket/SocketMgr";
import { HeroModule } from "../../module/hero/HeroModule";
import { EHeroEventType } from "../../module/hero/types/EHeroEventType";
import { VoidDungeonDefine } from "../define/VoidDungeonDefine";
import { HeroesPool_VoidDungeon_S2C, VoidDungeonInfo_VoidDungeon_S2C, GetVoidDugeonInfo_VoidDungeon_C2S, GetVoidDugeonInfoR_VoidDungeon_S2C, PutOnHero_VoidDungeon_C2S, PutOnHeroR_VoidDungeon_S2C, ChallengeDungeon_VoidDungeon_C2S, ChallengeDungeonR_VoidDungeon_S2C } from "../proto/VoidDungeonProto";


export class VoidDungeonProxy {
	private static m_Ins: VoidDungeonProxy;
	public static get Ins(): VoidDungeonProxy {
		if (this.m_Ins == null) {
			this.m_Ins = new VoidDungeonProxy();
		}
		return this.m_Ins;
	}

	private _m: number = 96;
	private _s: SocketMgr = SocketMgr.Ins;

	public constructor() {
		this._s.registerModuleName(this._m, "VoidDungeonProxy");
		this._s.register(this._m, 1, "HeroesPool", HeroesPool_VoidDungeon_S2C, VoidDungeonDefine.HeroesPool_VoidDungeon_S2C_Def);
		this._s.register(this._m, 2, "VoidDungeonInfo", VoidDungeonInfo_VoidDungeon_S2C, VoidDungeonDefine.VoidDungeonInfo_VoidDungeon_S2C_Def);
		this._s.register(this._m, 3, "GetVoidDugeonInfo", GetVoidDugeonInfo_VoidDungeon_C2S, null);
		this._s.register(this._m, 4, "GetVoidDugeonInfoR", GetVoidDugeonInfoR_VoidDungeon_S2C, VoidDungeonDefine.GetVoidDugeonInfoR_VoidDungeon_S2C_Def, this.GetVoidDugeonInfoRResponse.bind(this));
		this._s.register(this._m, 5, "PutOnHero", PutOnHero_VoidDungeon_C2S, VoidDungeonDefine.PutOnHero_VoidDungeon_C2S_Def);
		this._s.register(this._m, 6, "PutOnHeroR", PutOnHeroR_VoidDungeon_S2C, VoidDungeonDefine.PutOnHeroR_VoidDungeon_S2C_Def, this.PutOnHeroRResponse.bind(this));
		this._s.register(this._m, 7, "ChallengeDungeon", ChallengeDungeon_VoidDungeon_C2S, VoidDungeonDefine.ChallengeDungeon_VoidDungeon_C2S_Def);
		this._s.register(this._m, 8, "ChallengeDungeonR", ChallengeDungeonR_VoidDungeon_S2C, VoidDungeonDefine.ChallengeDungeonR_VoidDungeon_S2C_Def, this.ChallengeDungeonRResponse.bind(this));
	}
	public GetVoidDugeonInfoRequest(args?: any[]) {
		this._s.send(this._m, 3, null, args);
	}

	public PutOnHeroRequest(c2s: PutOnHero_VoidDungeon_C2S, args?: any[]) {
		this._s.send(this._m, 5, c2s, args);
	}

	public ChallengeDungeonRequest(c2s: ChallengeDungeon_VoidDungeon_C2S, args?: any[]) {
		this._s.send(this._m, 7, c2s, args);
	}

	//*************************************************************/
	//	以上代码由工具生成，将自动覆盖，禁止在上方区域内写代码 !!!
	//	以上代码由工具生成，将自动覆盖，禁止在上方区域内写代码 !!!
	//	以上代码由工具生成，将自动覆盖，禁止在上方区域内写代码 !!!
	//*************************************************************/@EndFlag



	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private GetVoidDugeonInfoRResponse(s2c: GetVoidDugeonInfoR_VoidDungeon_S2C, args: any[], cmd: number = 4) {
		if (s2c) {
			if (!s2c.info.dungeonRewardDt) s2c.info.dungeonRewardDt = new Dictionary()
			if (!s2c.info.teamInfoes) s2c.info.teamInfoes = new Dictionary()
			HeroModule.Ins.voidDungeonInfo.info = s2c.info
			HeroModule.Ins.voidDungeonInfo.heroes = s2c.heroes
		} else {
			HeroModule.Ins.voidDungeonInfo.info = undefined
			HeroModule.Ins.voidDungeonInfo.heroes = undefined
		}
		HeroModule.Ins.dispatchEvent(EHeroEventType.GetVoidDugeonInfoRResponse)
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private PutOnHeroRResponse(s2c: PutOnHeroR_VoidDungeon_S2C, args: any[], cmd: number = 6) {
		HeroModule.Ins.dispatchEvent(EHeroEventType.VoidDugeonPutOnHeroRResponse)

	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private ChallengeDungeonRResponse(s2c: ChallengeDungeonR_VoidDungeon_S2C, args: any[], cmd: number = 8) {
		s2c.dungeonRewardDt && s2c.dungeonRewardDt.foreach((key, value) => {
			HeroModule.Ins.voidDungeonInfo.info.dungeonRewardDt.setValue(key, value)
		})
		let id = args[0]
		let type = VoidDungeonLO.get(id).type
		HeroModule.Ins.voidDungeonInfo.info.heroesPool.setValue(type, s2c.heroesPool)
	}
}