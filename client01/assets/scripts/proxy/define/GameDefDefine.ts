// 此代码自动生成,不要手动修改.
import { IProtoDefine } from "../../extension/proxys/protocol/IProtoDefine";
import { PBType } from "../../extension/proxys/protocol/PBType";
import { PFType } from "../../extension/proxys/protocol/PFType";
import { PWType } from "../../extension/proxys/protocol/PWType";
import { SReward_GameDef_S2C, Hero_GameDef_S2C, Rune_GameDef_S2C, Equip_GameDef_S2C, HeroArtifact_GameDef_S2C, Magical_GameDef_S2C, SummonerDerma_GameDef_S2C, HeroDerma_GameDef_S2C, Fish_GameDef_S2C, SummonerTitle_GameDef_S2C, SoulJade_GameDef_S2C, Frame_GameDef_S2C, Vehicle_GameDef_S2C, Halo_GameDef_S2C, SCost_GameDef_S2C, UuidCostInfo_GameDef_S2C, BaseInfo_GameDef_S2C, SBasePet_GameDef_S2C, SimpleHero_GameDef_S2C, Team_GameDef_S2C, HeroSkill_GameDef_S2C, HeroArtifactBaptizeAttr_GameDef_S2C, SkillInfo_GameDef_S2C, TreasureJewelAttrInfo_GameDef_S2C, GuildRequireInfo_GameDef_S2C, GuildBaseInfo_GameDef_S2C, ModuleBaseInfo_GameDef_S2C, TeamMember_GameDef_S2C, GuildSkillCoreInfo_GameDef_S2C, SPosition_GameDef_S2C, TypeInfo_GameDef_S2C, RoleTaskInfo_GameDef_S2C, RoleSkillTreeInfo_GameDef_S2C, entryInfo_GameDef_S2C, PetMailBaseInfo_GameDef_S2C, PetMailHeroInfo_GameDef_S2C } from "../proto/GameDefProto";
import { Dictionary } from "../../extension/basecore/Dictionary";
export class GameDefDefine {

	public static SReward_GameDef_S2C_Def(): Dictionary<number, IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, { n: "type", ft: PFType.Optional, wt: PWType.Base, bt: PBType.int64 });
		dic.add(2, { n: "code", ft: PFType.Optional, wt: PWType.Base, bt: PBType.int64 });
		dic.add(3, { n: "num", ft: PFType.Optional, wt: PWType.Base, bt: PBType.int64 });
		dic.add(4, { n: "expiredDt", ft: PFType.Optional, wt: PWType.Base, bt: PBType.int64 });
		dic.add(5, { n: "playerLevel", ft: PFType.Optional, wt: PWType.Base, bt: PBType.int64 });
		return dic;
	}

	public static SCost_GameDef_S2C_Def(): Dictionary<number, IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, { n: "type", ft: PFType.Optional, wt: PWType.Base, bt: PBType.int64 });
		dic.add(2, { n: "code", ft: PFType.Optional, wt: PWType.Base, bt: PBType.int64 });
		dic.add(3, { n: "num", ft: PFType.Optional, wt: PWType.Base, bt: PBType.int64 });
		dic.add(4, { n: "expiredDt", ft: PFType.Optional, wt: PWType.Base, bt: PBType.int64 });
		dic.add(5, { n: "playerLevel", ft: PFType.Optional, wt: PWType.Base, bt: PBType.int64 });
		return dic;
	}

	public static SClientReward_GameDef_S2C_Def(): Dictionary<number, IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, { n: "money", ft: PFType.Repeated, wt: PWType.Auto, bt: PBType.object, refCls: SReward_GameDef_S2C });
		dic.add(2, { n: "exp", ft: PFType.Repeated, wt: PWType.Auto, bt: PBType.object, refCls: SReward_GameDef_S2C });
		dic.add(3, { n: "items", ft: PFType.Repeated, wt: PWType.Auto, bt: PBType.object, refCls: SReward_GameDef_S2C });
		dic.add(4, { n: "heros", ft: PFType.Repeated, wt: PWType.Auto, bt: PBType.object, refCls: Hero_GameDef_S2C });
		dic.add(5, { n: "runes", ft: PFType.Repeated, wt: PWType.Auto, bt: PBType.object, refCls: Rune_GameDef_S2C });
		dic.add(6, { n: "equips", ft: PFType.Repeated, wt: PWType.Auto, bt: PBType.object, refCls: Equip_GameDef_S2C });
		dic.add(7, { n: "heroArtifacts", ft: PFType.Repeated, wt: PWType.Auto, bt: PBType.object, refCls: HeroArtifact_GameDef_S2C });
		dic.add(8, { n: "magicals", ft: PFType.Repeated, wt: PWType.Auto, bt: PBType.object, refCls: Magical_GameDef_S2C });
		dic.add(9, { n: "summonerDermas", ft: PFType.Repeated, wt: PWType.Auto, bt: PBType.object, refCls: SummonerDerma_GameDef_S2C });
		dic.add(10, { n: "heroDermas", ft: PFType.Repeated, wt: PWType.Auto, bt: PBType.object, refCls: HeroDerma_GameDef_S2C });
		dic.add(11, { n: "fishes", ft: PFType.Repeated, wt: PWType.Auto, bt: PBType.object, refCls: Fish_GameDef_S2C });
		dic.add(12, { n: "summonerTitles", ft: PFType.Repeated, wt: PWType.Auto, bt: PBType.object, refCls: SummonerTitle_GameDef_S2C });
		dic.add(13, { n: "frames", ft: PFType.Repeated, wt: PWType.Auto, bt: PBType.object, refCls: Frame_GameDef_S2C });
		dic.add(14, { n: "vehicles", ft: PFType.Repeated, wt: PWType.Auto, bt: PBType.object, refCls: Vehicle_GameDef_S2C });
		dic.add(15, { n: "soulJade", ft: PFType.Repeated, wt: PWType.Auto, bt: PBType.object, refCls: SoulJade_GameDef_S2C });
		//dic.add(15, {n:"halos", ft:PFType.Repeated, wt:PWType.Auto, bt:PBType.object, refCls:Halo_GameDef_S2C});
		return dic;
	}

	public static SClientRewardPreview_GameDef_S2C_Def(): Dictionary<number, IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, { n: "rewards", ft: PFType.Repeated, wt: PWType.Auto, bt: PBType.object, refCls: SReward_GameDef_S2C });
		return dic;
	}

	public static HeroCostInfo_GameDef_S2C_Def(): Dictionary<number, IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, { n: "heroUuid", ft: PFType.Optional, wt: PWType.Auto, bt: PBType.string });
		dic.add(2, { n: "num", ft: PFType.Optional, wt: PWType.Base, bt: PBType.uint32 });
		return dic;
	}

	public static HeroEquipCostInfo_GameDef_S2C_Def(): Dictionary<number, IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, { n: "equipUuid", ft: PFType.Optional, wt: PWType.Auto, bt: PBType.string });
		dic.add(2, { n: "num", ft: PFType.Optional, wt: PWType.Base, bt: PBType.uint32 });
		return dic;
	}

	public static TreasureCostInfo_GameDef_S2C_Def(): Dictionary<number, IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, { n: "treasureUuid", ft: PFType.Optional, wt: PWType.Auto, bt: PBType.string });
		dic.add(2, { n: "num", ft: PFType.Optional, wt: PWType.Base, bt: PBType.uint32 });
		return dic;
	}

	public static UuidCostInfo_GameDef_S2C_Def(): Dictionary<number, IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, { n: "uuid", ft: PFType.Optional, wt: PWType.Auto, bt: PBType.string });
		dic.add(2, { n: "num", ft: PFType.Optional, wt: PWType.Base, bt: PBType.uint32 });
		return dic;
	}

	public static SClientCost_GameDef_S2C_Def(): Dictionary<number, IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, { n: "money", ft: PFType.Repeated, wt: PWType.Auto, bt: PBType.object, refCls: SCost_GameDef_S2C });
		dic.add(2, { n: "exp", ft: PFType.Repeated, wt: PWType.Auto, bt: PBType.object, refCls: SCost_GameDef_S2C });
		dic.add(3, { n: "items", ft: PFType.Repeated, wt: PWType.Auto, bt: PBType.object, refCls: SCost_GameDef_S2C });
		dic.add(4, { n: "heroUuids", ft: PFType.Repeated, wt: PWType.Auto, bt: PBType.string });
		dic.add(5, { n: "runes", ft: PFType.Repeated, wt: PWType.Auto, bt: PBType.object, refCls: UuidCostInfo_GameDef_S2C });
		dic.add(6, { n: "equips", ft: PFType.Repeated, wt: PWType.Auto, bt: PBType.string });
		dic.add(7, { n: "heroArtifacts", ft: PFType.Repeated, wt: PWType.Auto, bt: PBType.object, refCls: UuidCostInfo_GameDef_S2C });
		dic.add(8, { n: "magicals", ft: PFType.Repeated, wt: PWType.Auto, bt: PBType.object, refCls: Magical_GameDef_S2C });
		dic.add(9, { n: "summonerDermas", ft: PFType.Repeated, wt: PWType.Auto, bt: PBType.object, refCls: SummonerDerma_GameDef_S2C });
		dic.add(10, { n: "heroDermas", ft: PFType.Repeated, wt: PWType.Auto, bt: PBType.object, refCls: HeroDerma_GameDef_S2C });
		dic.add(11, { n: "fisheUuids", ft: PFType.Repeated, wt: PWType.Auto, bt: PBType.string });
		dic.add(12, { n: "soulJade", ft: PFType.Repeated, wt: PWType.Auto, bt: PBType.object, refCls: UuidCostInfo_GameDef_S2C });
		//dic.add(12, { n: "halos", ft: PFType.Repeated, wt: PWType.Auto, bt: PBType.object, refCls: Halo_GameDef_S2C });
		return dic;
	}

	public static PlayerMoney_GameDef_S2C_Def(): Dictionary<number, IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, { n: "money", ft: PFType.Repeated, wt: PWType.Auto, bt: PBType.int64 });
		return dic;
	}

	public static exploredInfo_GameDef_S2C_Def(): Dictionary<number, IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, { n: "id", ft: PFType.Optional, wt: PWType.Base, bt: PBType.uint32 });
		dic.add(2, { n: "beginRewardTime", ft: PFType.Optional, wt: PWType.Base, bt: PBType.uint32 });
		dic.add(3, { n: "winTime", ft: PFType.Optional, wt: PWType.Base, bt: PBType.uint32 });
		dic.add(4, { n: "level", ft: PFType.Optional, wt: PWType.Base, bt: PBType.uint32 });
		dic.add(5, { n: "rLevel", ft: PFType.Optional, wt: PWType.Base, bt: PBType.uint32 });
		return dic;
	}

	public static BattleRecord_GameDef_S2C_Def(): Dictionary<number, IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, { n: "challengerId", ft: PFType.Optional, wt: PWType.Base, bt: PBType.uint64 });
		dic.add(2, { n: "playerId", ft: PFType.Optional, wt: PWType.Base, bt: PBType.uint64 });
		dic.add(3, { n: "battleDt", ft: PFType.Optional, wt: PWType.Base, bt: PBType.uint64 });
		dic.add(4, { n: "result", ft: PFType.Optional, wt: PWType.Base, bt: PBType.uint32 });
		dic.add(5, { n: "battleUuid", ft: PFType.Optional, wt: PWType.Auto, bt: PBType.string });
		dic.add(6, { n: "attackBaseInfo", ft: PFType.Optional, wt: PWType.Auto, bt: PBType.object, refCls: BaseInfo_GameDef_S2C });
		dic.add(7, { n: "attackKeyStr", ft: PFType.Optional, wt: PWType.Auto, bt: PBType.string });
		dic.add(8, { n: "defenceKeyStr", ft: PFType.Optional, wt: PWType.Auto, bt: PBType.string });
		dic.add(9, { n: "attackTeam", ft: PFType.Repeated, wt: PWType.Auto, bt: PBType.object, refCls: SBasePet_GameDef_S2C });
		dic.add(10, { n: "defenceTeam", ft: PFType.Repeated, wt: PWType.Auto, bt: PBType.object, refCls: SBasePet_GameDef_S2C });
		dic.add(11, { n: "defenceBaseInfo", ft: PFType.Optional, wt: PWType.Auto, bt: PBType.object, refCls: BaseInfo_GameDef_S2C });
		dic.add(12, { n: "rewards", ft: PFType.Optional, wt: PWType.Auto, bt: PBType.string });
		return dic;
	}

	public static SimpleHero_GameDef_S2C_Def(): Dictionary<number, IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(2, { n: "code", ft: PFType.Optional, wt: PWType.Base, bt: PBType.int32 });
		dic.add(3, { n: "level", ft: PFType.Optional, wt: PWType.Base, bt: PBType.int32 });
		dic.add(4, { n: "pos", ft: PFType.Optional, wt: PWType.Base, bt: PBType.uint32 });
		dic.add(5, { n: "starLevel", ft: PFType.Optional, wt: PWType.Base, bt: PBType.uint32 });
		dic.add(7, { n: "battlePos", ft: PFType.Optional, wt: PWType.Base, bt: PBType.uint32 });
		dic.add(8, { n: "entityType", ft: PFType.Optional, wt: PWType.Base, bt: PBType.uint32 });
		dic.add(9, { n: "dermaCode", ft: PFType.Optional, wt: PWType.Base, bt: PBType.uint32 });
		dic.add(10, { n: "transformLevel", ft: PFType.Optional, wt: PWType.Base, bt: PBType.uint32 });
		return dic;
	}

	public static SimplePet_GameDef_S2C_Def(): Dictionary<number, IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, { n: "uuid", ft: PFType.Optional, wt: PWType.Auto, bt: PBType.string });
		dic.add(2, { n: "code", ft: PFType.Optional, wt: PWType.Base, bt: PBType.int32 });
		dic.add(3, { n: "level", ft: PFType.Optional, wt: PWType.Base, bt: PBType.int32 });
		dic.add(4, { n: "starLevel", ft: PFType.Optional, wt: PWType.Base, bt: PBType.uint32 });
		dic.add(5, { n: "fightCap", ft: PFType.Optional, wt: PWType.Base, bt: PBType.uint64 });
		dic.add(6, { n: "dermaCode", ft: PFType.Optional, wt: PWType.Base, bt: PBType.uint32 });
		dic.add(7, { n: "pos", ft: PFType.Optional, wt: PWType.Base, bt: PBType.uint32 });
		dic.add(8, { n: "exclusiveLevel", ft: PFType.Optional, wt: PWType.Base, bt: PBType.int32 });
		return dic;
	}

	public static BattleMemberRecord_GameDef_S2C_Def(): Dictionary<number, IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, { n: "challengerId", ft: PFType.Optional, wt: PWType.Base, bt: PBType.uint64 });
		dic.add(2, { n: "beChallengerId", ft: PFType.Optional, wt: PWType.Base, bt: PBType.uint64 });
		dic.add(3, { n: "battleDt", ft: PFType.Optional, wt: PWType.Base, bt: PBType.uint64 });
		dic.add(4, { n: "result", ft: PFType.Optional, wt: PWType.Base, bt: PBType.uint32 });
		dic.add(7, { n: "battleUuid", ft: PFType.Optional, wt: PWType.Auto, bt: PBType.string });
		dic.add(9, { n: "cHeroList", ft: PFType.Repeated, wt: PWType.Auto, bt: PBType.object, refCls: SimpleHero_GameDef_S2C });
		dic.add(10, { n: "bHeroList", ft: PFType.Repeated, wt: PWType.Auto, bt: PBType.object, refCls: SimpleHero_GameDef_S2C });
		return dic;
	}

	public static TeamBattleRecord_GameDef_S2C_Def(): Dictionary<number, IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, { n: "challengerTeamId", ft: PFType.Optional, wt: PWType.Base, bt: PBType.int64 });
		dic.add(2, { n: "teamId", ft: PFType.Optional, wt: PWType.Base, bt: PBType.int64 });
		dic.add(3, { n: "battleDt", ft: PFType.Optional, wt: PWType.Base, bt: PBType.uint64 });
		dic.add(4, { n: "result", ft: PFType.Optional, wt: PWType.Base, bt: PBType.uint32 });
		dic.add(7, { n: "battleUuid", ft: PFType.Optional, wt: PWType.Auto, bt: PBType.string });
		dic.add(8, { n: "team", ft: PFType.Optional, wt: PWType.Auto, bt: PBType.object, refCls: Team_GameDef_S2C });
		dic.add(9, { n: "tPKey", ft: PFType.Optional, wt: PWType.Base, bt: PBType.uint32 });
		dic.add(10, { n: "tRKey", ft: PFType.Optional, wt: PWType.Base, bt: PBType.uint32 });
		dic.add(12, { n: "challengerTeam", ft: PFType.Optional, wt: PWType.Auto, bt: PBType.object, refCls: Team_GameDef_S2C });
		return dic;
	}

	public static HeroSkill_GameDef_S2C_Def(): Dictionary<number, IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, { n: "code", ft: PFType.Optional, wt: PWType.Base, bt: PBType.uint32 });
		return dic;
	}

	public static Hero_GameDef_S2C_Def(): Dictionary<number, IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, { n: "uuid", ft: PFType.Optional, wt: PWType.Auto, bt: PBType.string });
		dic.add(2, { n: "code", ft: PFType.Optional, wt: PWType.Base, bt: PBType.int32 });
		dic.add(3, { n: "level", ft: PFType.Optional, wt: PWType.Base, bt: PBType.int32 });
		dic.add(4, { n: "exp", ft: PFType.Optional, wt: PWType.Base, bt: PBType.uint64 });
		dic.add(5, { n: "attr", ft: PFType.Map, wt: PWType.Auto, bt: PBType.uint32, vft: PFType.Null, vwt: PWType.Base, vbt: PBType.uint64 });
		dic.add(6, { n: "pos", ft: PFType.Optional, wt: PWType.Base, bt: PBType.uint32 });
		dic.add(7, { n: "starLevel", ft: PFType.Optional, wt: PWType.Base, bt: PBType.uint32 });
		dic.add(8, { n: "skillList", ft: PFType.Repeated, wt: PWType.Auto, bt: PBType.object, refCls: HeroSkill_GameDef_S2C });
		dic.add(9, { n: "sectionLevel", ft: PFType.Optional, wt: PWType.Base, bt: PBType.uint32 });
		dic.add(10, { n: "fightCap", ft: PFType.Optional, wt: PWType.Base, bt: PBType.uint64 });
		dic.add(11, { n: "awakeLevel", ft: PFType.Optional, wt: PWType.Base, bt: PBType.uint32 });
		dic.add(12, { n: "originalUuid", ft: PFType.Optional, wt: PWType.Auto, bt: PBType.string });
		dic.add(13, { n: "haloAttr", ft: PFType.Map, wt: PWType.Auto, bt: PBType.uint32, vft: PFType.Null, vwt: PWType.Base, vbt: PBType.uint64 });
		dic.add(15, { n: "dermaCode", ft: PFType.Optional, wt: PWType.Base, bt: PBType.int32 });
		dic.add(17, { n: "isLocked", ft: PFType.Optional, wt: PWType.Base, bt: PBType.bool });
		dic.add(20, { n: "version", ft: PFType.Optional, wt: PWType.Base, bt: PBType.uint32 });
		dic.add(21, { n: "isDead", ft: PFType.Optional, wt: PWType.Base, bt: PBType.bool });
		dic.add(22, { n: "transformLevel", ft: PFType.Optional, wt: PWType.Base, bt: PBType.uint32 });
		dic.add(23, { n: "transformBuffList", ft: PFType.Repeated, wt: PWType.Auto, bt: PBType.uint64 });
		dic.add(24, { n: "fishTankLevel", ft: PFType.Optional, wt: PWType.Base, bt: PBType.uint32 });
		dic.add(25, { n: "boundHeroUuid", ft: PFType.Optional, wt: PWType.Auto, bt: PBType.string });
		dic.add(26, { n: "fosterLevel", ft: PFType.Optional, wt: PWType.Base, bt: PBType.uint32 });
		dic.add(27, { n: "fosterAttr", ft: PFType.Map, wt: PWType.Auto, bt: PBType.uint32, vft: PFType.Null, vwt: PWType.Base, vbt: PBType.uint64 });
		dic.add(28, { n: "profession", ft: PFType.Optional, wt: PWType.Base, bt: PBType.uint32 });
		return dic;
	}

	public static HeroArtifactBaptizeAttr_GameDef_S2C_Def(): Dictionary<number, IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, { n: "isLock", ft: PFType.Optional, wt: PWType.Base, bt: PBType.bool });
		dic.add(2, { n: "attrCode", ft: PFType.Optional, wt: PWType.Base, bt: PBType.uint32 });
		dic.add(3, { n: "attrValue", ft: PFType.Optional, wt: PWType.Base, bt: PBType.uint64 });
		return dic;
	}

	public static HeroArtifact_GameDef_S2C_Def(): Dictionary<number, IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, { n: "uuid", ft: PFType.Optional, wt: PWType.Auto, bt: PBType.string });
		dic.add(2, { n: "code", ft: PFType.Optional, wt: PWType.Base, bt: PBType.uint32 });
		dic.add(3, { n: "level", ft: PFType.Optional, wt: PWType.Base, bt: PBType.uint32 });
		dic.add(4, { n: "exp", ft: PFType.Optional, wt: PWType.Base, bt: PBType.uint64 });
		dic.add(5, { n: "sectionLevel", ft: PFType.Optional, wt: PWType.Base, bt: PBType.uint32 });
		dic.add(7, { n: "attr", ft: PFType.Map, wt: PWType.Auto, bt: PBType.uint32, vft: PFType.Null, vwt: PWType.Base, vbt: PBType.uint64 });
		dic.add(8, { n: "heroUuid", ft: PFType.Optional, wt: PWType.Auto, bt: PBType.string });
		dic.add(9, { n: "num", ft: PFType.Optional, wt: PWType.Base, bt: PBType.uint32 });
		dic.add(10, { n: "fightCap", ft: PFType.Optional, wt: PWType.Base, bt: PBType.uint64 });
		dic.add(11, { n: "originalUuid", ft: PFType.Optional, wt: PWType.Auto, bt: PBType.string });
		dic.add(12, { n: "skillList", ft: PFType.Repeated, wt: PWType.Auto, bt: PBType.object, refCls: HeroSkill_GameDef_S2C });
		dic.add(13, { n: "isInit", ft: PFType.Optional, wt: PWType.Base, bt: PBType.bool });
		dic.add(14, { n: "isLocked", ft: PFType.Optional, wt: PWType.Base, bt: PBType.bool });
		dic.add(15, { n: "totalBaptizeCount", ft: PFType.Optional, wt: PWType.Base, bt: PBType.uint32 });
		dic.add(16, { n: "baptizeAttr", ft: PFType.Map, wt: PWType.Auto, bt: PBType.uint32, vft: PFType.Null, vwt: PWType.Auto, vbt: PBType.object, refCls: HeroArtifactBaptizeAttr_GameDef_S2C });
		dic.add(17, { n: "baptizePopup", ft: PFType.Optional, wt: PWType.Base, bt: PBType.bool });
		return dic;
	}

	public static SkillInfo_GameDef_S2C_Def(): Dictionary<number, IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, { n: "code", ft: PFType.Optional, wt: PWType.Base, bt: PBType.uint32 });
		dic.add(2, { n: "pos", ft: PFType.Optional, wt: PWType.Base, bt: PBType.uint32 });
		return dic;
	}

	public static Pet_GameDef_S2C_Def(): Dictionary<number, IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, { n: "uuid", ft: PFType.Optional, wt: PWType.Auto, bt: PBType.string });
		dic.add(2, { n: "code", ft: PFType.Optional, wt: PWType.Base, bt: PBType.int32 });
		dic.add(3, { n: "level", ft: PFType.Optional, wt: PWType.Base, bt: PBType.int32 });
		dic.add(4, { n: "exp", ft: PFType.Optional, wt: PWType.Base, bt: PBType.uint64 });
		dic.add(5, { n: "attr", ft: PFType.Optional, wt: PWType.Auto, bt: PBType.string });
		dic.add(6, { n: "pos", ft: PFType.Optional, wt: PWType.Base, bt: PBType.uint32 });
		dic.add(7, { n: "starLevel", ft: PFType.Optional, wt: PWType.Base, bt: PBType.uint32 });
		dic.add(8, { n: "skillList", ft: PFType.Repeated, wt: PWType.Auto, bt: PBType.object, refCls: SkillInfo_GameDef_S2C });
		dic.add(9, { n: "sectionLevel", ft: PFType.Optional, wt: PWType.Base, bt: PBType.uint32 });
		dic.add(10, { n: "fightCap", ft: PFType.Optional, wt: PWType.Base, bt: PBType.uint64 });
		dic.add(11, { n: "battlePos", ft: PFType.Optional, wt: PWType.Base, bt: PBType.uint32 });
		dic.add(12, { n: "originalAttr", ft: PFType.Optional, wt: PWType.Auto, bt: PBType.string });
		dic.add(13, { n: "isLock", ft: PFType.Optional, wt: PWType.Base, bt: PBType.bool });
		dic.add(14, { n: "defendLevel", ft: PFType.Optional, wt: PWType.Base, bt: PBType.int32 });
		dic.add(15, { n: "isFollowed", ft: PFType.Optional, wt: PWType.Base, bt: PBType.bool });
		dic.add(16, { n: "exclusiveLevel", ft: PFType.Optional, wt: PWType.Base, bt: PBType.int32 });
		dic.add(17, { n: "isAltar", ft: PFType.Optional, wt: PWType.Base, bt: PBType.bool });
		dic.add(18, { n: "isAltarInit", ft: PFType.Optional, wt: PWType.Base, bt: PBType.bool });
		dic.add(19, { n: "dermaCode", ft: PFType.Optional, wt: PWType.Base, bt: PBType.uint32 });
		dic.add(20, { n: "talentId", ft: PFType.Optional, wt: PWType.Base, bt: PBType.uint32 });
		dic.add(21, { n: "siteList", ft: PFType.Repeated, wt: PWType.Auto, bt: PBType.uint32 });
		dic.add(22, { n: "isHire", ft: PFType.Optional, wt: PWType.Base, bt: PBType.bool });
		dic.add(23, { n: "refineLevel", ft: PFType.Optional, wt: PWType.Base, bt: PBType.uint32 });
		dic.add(24, { n: "isTalentAltar", ft: PFType.Optional, wt: PWType.Base, bt: PBType.bool });
		return dic;
	}

	public static PetResonance_GameDef_S2C_Def(): Dictionary<number, IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, { n: "subType", ft: PFType.Optional, wt: PWType.Base, bt: PBType.uint32 });
		dic.add(2, { n: "order", ft: PFType.Optional, wt: PWType.Base, bt: PBType.uint32 });
		return dic;
	}

	public static TreasureJewelAttrInfo_GameDef_S2C_Def(): Dictionary<number, IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, { n: "attr", ft: PFType.Map, wt: PWType.Auto, bt: PBType.uint32, vft: PFType.Null, vwt: PWType.Base, vbt: PBType.uint64 });
		return dic;
	}

	public static Treasure_GameDef_S2C_Def(): Dictionary<number, IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, { n: "uuid", ft: PFType.Optional, wt: PWType.Auto, bt: PBType.string });
		dic.add(2, { n: "code", ft: PFType.Optional, wt: PWType.Base, bt: PBType.uint32 });
		dic.add(3, { n: "level", ft: PFType.Optional, wt: PWType.Base, bt: PBType.int32 });
		dic.add(4, { n: "attr", ft: PFType.Map, wt: PWType.Auto, bt: PBType.uint32, vft: PFType.Null, vwt: PWType.Base, vbt: PBType.uint64 });
		dic.add(5, { n: "heroUuid", ft: PFType.Optional, wt: PWType.Auto, bt: PBType.string });
		dic.add(6, { n: "num", ft: PFType.Optional, wt: PWType.Base, bt: PBType.uint32 });
		dic.add(7, { n: "fightCap", ft: PFType.Optional, wt: PWType.Base, bt: PBType.uint64 });
		dic.add(8, { n: "jewelAttr", ft: PFType.Map, wt: PWType.Auto, bt: PBType.uint32, vft: PFType.Null, vwt: PWType.Auto, vbt: PBType.object, refCls: TreasureJewelAttrInfo_GameDef_S2C });
		dic.add(9, { n: "jewelLevel", ft: PFType.Map, wt: PWType.Auto, bt: PBType.uint32, vft: PFType.Null, vwt: PWType.Base, vbt: PBType.uint32 });
		return dic;
	}

	public static GuildBaseInfo_GameDef_S2C_Def(): Dictionary<number, IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, { n: "id", ft: PFType.Optional, wt: PWType.Base, bt: PBType.uint32 });
		dic.add(2, { n: "name", ft: PFType.Optional, wt: PWType.Auto, bt: PBType.string });
		dic.add(3, { n: "avatar", ft: PFType.Optional, wt: PWType.Auto, bt: PBType.string });
		dic.add(4, { n: "fightCap", ft: PFType.Optional, wt: PWType.Base, bt: PBType.uint64 });
		dic.add(5, { n: "level", ft: PFType.Optional, wt: PWType.Base, bt: PBType.uint32 });
		dic.add(6, { n: "serverId", ft: PFType.Optional, wt: PWType.Base, bt: PBType.int32 });
		dic.add(7, { n: "serverName", ft: PFType.Optional, wt: PWType.Auto, bt: PBType.string });
		dic.add(8, { n: "num", ft: PFType.Optional, wt: PWType.Base, bt: PBType.uint32 });
		dic.add(9, { n: "notice", ft: PFType.Optional, wt: PWType.Auto, bt: PBType.string });
		dic.add(10, { n: "presidentId", ft: PFType.Optional, wt: PWType.Base, bt: PBType.int64 });
		dic.add(11, { n: "presidentName", ft: PFType.Optional, wt: PWType.Auto, bt: PBType.string });
		dic.add(12, { n: "icon", ft: PFType.Optional, wt: PWType.Auto, bt: PBType.string });
		dic.add(13, { n: "requireInfo", ft: PFType.Optional, wt: PWType.Auto, bt: PBType.object, refCls: GuildRequireInfo_GameDef_S2C });
		dic.add(14, { n: "inviteContent", ft: PFType.Optional, wt: PWType.Auto, bt: PBType.string });
		dic.add(15, { n: "originalServerId", ft: PFType.Optional, wt: PWType.Base, bt: PBType.int32 });
		return dic;
	}

	public static ModuleBaseInfo_GameDef_S2C_Def(): Dictionary<number, IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, { n: "moduleId", ft: PFType.Optional, wt: PWType.Base, bt: PBType.uint32 });
		dic.add(2, { n: "code", ft: PFType.Optional, wt: PWType.Base, bt: PBType.uint32 });
		dic.add(3, { n: "extra", ft: PFType.Optional, wt: PWType.Auto, bt: PBType.string });
		return dic;
	}

	public static BaseInfo_GameDef_S2C_Def(): Dictionary<number, IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, { n: "playerId", ft: PFType.Optional, wt: PWType.Base, bt: PBType.int64 });
		dic.add(2, { n: "name", ft: PFType.Optional, wt: PWType.Auto, bt: PBType.string });
		dic.add(3, { n: "offlineTime", ft: PFType.Optional, wt: PWType.Base, bt: PBType.int64 });
		dic.add(4, { n: "fightCap", ft: PFType.Optional, wt: PWType.Base, bt: PBType.uint64 });
		dic.add(5, { n: "avatar", ft: PFType.Optional, wt: PWType.Auto, bt: PBType.string });
		dic.add(7, { n: "level", ft: PFType.Optional, wt: PWType.Base, bt: PBType.int64 });
		dic.add(8, { n: "vipLevel", ft: PFType.Optional, wt: PWType.Base, bt: PBType.int64 });
		dic.add(9, { n: "serverId", ft: PFType.Optional, wt: PWType.Base, bt: PBType.int32 });
		dic.add(10, { n: "serverName", ft: PFType.Optional, wt: PWType.Auto, bt: PBType.string });
		dic.add(11, { n: "guild", ft: PFType.Optional, wt: PWType.Auto, bt: PBType.object, refCls: GuildBaseInfo_GameDef_S2C });
		dic.add(12, { n: "frame", ft: PFType.Optional, wt: PWType.Auto, bt: PBType.string });
		dic.add(13, { n: "uuid", ft: PFType.Optional, wt: PWType.Auto, bt: PBType.string });
		dic.add(14, { n: "ext", ft: PFType.Optional, wt: PWType.Auto, bt: PBType.string });
		dic.add(15, { n: "username", ft: PFType.Optional, wt: PWType.Auto, bt: PBType.string });
		dic.add(16, { n: "platform", ft: PFType.Optional, wt: PWType.Auto, bt: PBType.string });
		dic.add(17, { n: "originalServerId", ft: PFType.Optional, wt: PWType.Base, bt: PBType.int32 });
		dic.add(18, { n: "moduleBaseList", ft: PFType.Repeated, wt: PWType.Auto, bt: PBType.object, refCls: ModuleBaseInfo_GameDef_S2C });
		dic.add(19, { n: "riskLayer", ft: PFType.Optional, wt: PWType.Base, bt: PBType.uint32 });
		dic.add(20, { n: "chattingCode", ft: PFType.Optional, wt: PWType.Base, bt: PBType.uint32 });
		dic.add(21, { n: "dermaCode", ft: PFType.Optional, wt: PWType.Base, bt: PBType.uint32 });
		dic.add(22, { n: "titleCode", ft: PFType.Optional, wt: PWType.Base, bt: PBType.uint32 });
		return dic;
	}

	public static TeamMember_GameDef_S2C_Def(): Dictionary<number, IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, { n: "baseInfo", ft: PFType.Optional, wt: PWType.Auto, bt: PBType.object, refCls: BaseInfo_GameDef_S2C });
		dic.add(2, { n: "key", ft: PFType.Optional, wt: PWType.Base, bt: PBType.uint32 });
		dic.add(3, { n: "team", ft: PFType.Repeated, wt: PWType.Auto, bt: PBType.object, refCls: SBasePet_GameDef_S2C });
		return dic;
	}

	public static Team_GameDef_S2C_Def(): Dictionary<number, IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, { n: "id", ft: PFType.Optional, wt: PWType.Base, bt: PBType.int64 });
		dic.add(2, { n: "name", ft: PFType.Optional, wt: PWType.Auto, bt: PBType.string });
		dic.add(3, { n: "leader", ft: PFType.Optional, wt: PWType.Base, bt: PBType.int64 });
		dic.add(4, { n: "members", ft: PFType.Repeated, wt: PWType.Auto, bt: PBType.object, refCls: TeamMember_GameDef_S2C });
		dic.add(5, { n: "serverId", ft: PFType.Optional, wt: PWType.Base, bt: PBType.uint32 });
		dic.add(6, { n: "serverName", ft: PFType.Optional, wt: PWType.Auto, bt: PBType.string });
		dic.add(7, { n: "fightCap", ft: PFType.Optional, wt: PWType.Base, bt: PBType.uint64 });
		dic.add(8, { n: "password", ft: PFType.Optional, wt: PWType.Auto, bt: PBType.string });
		dic.add(9, { n: "isAutoAgree", ft: PFType.Optional, wt: PWType.Base, bt: PBType.bool });
		dic.add(10, { n: "applyLeaders", ft: PFType.Repeated, wt: PWType.Auto, bt: PBType.int64 });
		dic.add(11, { n: "hangUpSectionId", ft: PFType.Optional, wt: PWType.Base, bt: PBType.int64 });
		return dic;
	}

	public static ChallengeInfo_GameDef_S2C_Def(): Dictionary<number, IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, { n: "count", ft: PFType.Optional, wt: PWType.Base, bt: PBType.uint32 });
		dic.add(2, { n: "buyCount", ft: PFType.Optional, wt: PWType.Base, bt: PBType.uint32 });
		return dic;
	}

	public static CommonRankItem_GameDef_S2C_Def(): Dictionary<number, IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, { n: "rank", ft: PFType.Optional, wt: PWType.Base, bt: PBType.uint32 });
		dic.add(2, { n: "key", ft: PFType.Optional, wt: PWType.Base, bt: PBType.uint64 });
		dic.add(3, { n: "playerBaseInfo", ft: PFType.Optional, wt: PWType.Auto, bt: PBType.object, refCls: BaseInfo_GameDef_S2C });
		dic.add(4, { n: "guildBaseInfo", ft: PFType.Optional, wt: PWType.Auto, bt: PBType.object, refCls: GuildBaseInfo_GameDef_S2C });
		dic.add(5, { n: "additionInfo", ft: PFType.Optional, wt: PWType.Auto, bt: PBType.string });
		return dic;
	}

	public static TeamCommonRankItem_GameDef_S2C_Def(): Dictionary<number, IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, { n: "rank", ft: PFType.Optional, wt: PWType.Base, bt: PBType.uint32 });
		dic.add(2, { n: "key", ft: PFType.Optional, wt: PWType.Base, bt: PBType.uint64 });
		dic.add(3, { n: "team", ft: PFType.Optional, wt: PWType.Auto, bt: PBType.object, refCls: Team_GameDef_S2C });
		return dic;
	}

	public static GuildSkillCoreInfo_GameDef_S2C_Def(): Dictionary<number, IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, { n: "professionType", ft: PFType.Optional, wt: PWType.Base, bt: PBType.uint32 });
		dic.add(2, { n: "skill", ft: PFType.Optional, wt: PWType.Auto, bt: PBType.string });
		return dic;
	}

	public static GuildSkill_GameDef_S2C_Def(): Dictionary<number, IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, { n: "skillList", ft: PFType.Repeated, wt: PWType.Auto, bt: PBType.object, refCls: GuildSkillCoreInfo_GameDef_S2C });
		dic.add(2, { n: "resetNum", ft: PFType.Optional, wt: PWType.Base, bt: PBType.uint32 });
		return dic;
	}

	public static HeroResonate_GameDef_S2C_Def(): Dictionary<number, IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, { n: "subType", ft: PFType.Optional, wt: PWType.Base, bt: PBType.uint32 });
		dic.add(2, { n: "order", ft: PFType.Optional, wt: PWType.Base, bt: PBType.uint32 });
		return dic;
	}

	public static Equip_GameDef_S2C_Def(): Dictionary<number, IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, { n: "uuid", ft: PFType.Optional, wt: PWType.Auto, bt: PBType.string });
		dic.add(2, { n: "code", ft: PFType.Optional, wt: PWType.Base, bt: PBType.uint32 });
		dic.add(3, { n: "level", ft: PFType.Optional, wt: PWType.Base, bt: PBType.uint32 });
		dic.add(4, { n: "sectionLevel", ft: PFType.Optional, wt: PWType.Base, bt: PBType.uint32 });
		dic.add(5, { n: "attr", ft: PFType.Map, wt: PWType.Auto, bt: PBType.uint32, vft: PFType.Null, vwt: PWType.Base, vbt: PBType.uint64 });
		dic.add(7, { n: "fightCap", ft: PFType.Optional, wt: PWType.Base, bt: PBType.uint64 });
		dic.add(8, { n: "pos", ft: PFType.Optional, wt: PWType.Base, bt: PBType.uint32 });
		dic.add(10, { n: "heroUuid", ft: PFType.Optional, wt: PWType.Auto, bt: PBType.string });
		dic.add(11, { n: "originalUuid", ft: PFType.Optional, wt: PWType.Auto, bt: PBType.string });
		dic.add(12, { n: "isAltar", ft: PFType.Optional, wt: PWType.Base, bt: PBType.bool });
		return dic;
	}

	public static SPos_GameDef_S2C_Def(): Dictionary<number, IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, { n: "x", ft: PFType.Optional, wt: PWType.Base, bt: PBType.uint32 });
		dic.add(2, { n: "y", ft: PFType.Optional, wt: PWType.Base, bt: PBType.uint32 });
		return dic;
	}

	public static SPosition_GameDef_S2C_Def(): Dictionary<number, IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, { n: "x", ft: PFType.Optional, wt: PWType.Base, bt: PBType.uint32 });
		dic.add(2, { n: "y", ft: PFType.Optional, wt: PWType.Base, bt: PBType.uint32 });
		dic.add(3, { n: "position", ft: PFType.Optional, wt: PWType.Auto, bt: PBType.object, refCls: SPosition_GameDef_S2C });
		dic.add(4, { n: "type", ft: PFType.Optional, wt: PWType.Base, bt: PBType.uint32 });
		dic.add(5, { n: "num", ft: PFType.Optional, wt: PWType.Base, bt: PBType.uint32 });
		return dic;
	}

	public static RiskMap_GameDef_S2C_Def(): Dictionary<number, IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, { n: "uuid", ft: PFType.Optional, wt: PWType.Auto, bt: PBType.string });
		dic.add(2, { n: "code", ft: PFType.Optional, wt: PWType.Base, bt: PBType.uint32 });
		dic.add(3, { n: "position", ft: PFType.Optional, wt: PWType.Auto, bt: PBType.object, refCls: SPosition_GameDef_S2C });
		return dic;
	}

	public static MopUpRecord_GameDef_S2C_Def(): Dictionary<number, IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, { n: "result", ft: PFType.Optional, wt: PWType.Base, bt: PBType.uint32 });
		dic.add(2, { n: "rewardShow", ft: PFType.Repeated, wt: PWType.Auto, bt: PBType.object, refCls: SReward_GameDef_S2C });
		dic.add(3, { n: "baseInfo", ft: PFType.Optional, wt: PWType.Auto, bt: PBType.object, refCls: BaseInfo_GameDef_S2C });
		return dic;
	}

	public static VestageHero_GameDef_S2C_Def(): Dictionary<number, IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, { n: "uuid", ft: PFType.Optional, wt: PWType.Auto, bt: PBType.string });
		dic.add(2, { n: "code", ft: PFType.Optional, wt: PWType.Base, bt: PBType.int32 });
		dic.add(3, { n: "level", ft: PFType.Optional, wt: PWType.Base, bt: PBType.int32 });
		dic.add(4, { n: "attr", ft: PFType.Map, wt: PWType.Auto, bt: PBType.uint32, vft: PFType.Null, vwt: PWType.Base, vbt: PBType.uint64 });
		dic.add(5, { n: "pos", ft: PFType.Optional, wt: PWType.Base, bt: PBType.uint32 });
		dic.add(6, { n: "starLevel", ft: PFType.Optional, wt: PWType.Base, bt: PBType.uint32 });
		dic.add(7, { n: "skillList", ft: PFType.Repeated, wt: PWType.Auto, bt: PBType.object, refCls: HeroSkill_GameDef_S2C });
		dic.add(8, { n: "fightCap", ft: PFType.Optional, wt: PWType.Base, bt: PBType.uint64 });
		dic.add(9, { n: "haloAttr", ft: PFType.Optional, wt: PWType.Auto, bt: PBType.string });
		dic.add(10, { n: "dermaCode", ft: PFType.Optional, wt: PWType.Base, bt: PBType.int32 });
		dic.add(11, { n: "anger", ft: PFType.Optional, wt: PWType.Base, bt: PBType.uint32 });
		dic.add(12, { n: "maxAnger", ft: PFType.Optional, wt: PWType.Base, bt: PBType.uint32 });
		dic.add(13, { n: "life", ft: PFType.Optional, wt: PWType.Base, bt: PBType.uint64 });
		dic.add(14, { n: "maxLife", ft: PFType.Optional, wt: PWType.Base, bt: PBType.uint64 });
		return dic;
	}

	public static Fashion_GameDef_S2C_Def(): Dictionary<number, IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, { n: "uuid", ft: PFType.Optional, wt: PWType.Auto, bt: PBType.string });
		dic.add(2, { n: "code", ft: PFType.Optional, wt: PWType.Base, bt: PBType.uint32 });
		dic.add(3, { n: "level", ft: PFType.Optional, wt: PWType.Base, bt: PBType.uint32 });
		dic.add(4, { n: "attr", ft: PFType.Map, wt: PWType.Auto, bt: PBType.uint32, vft: PFType.Null, vwt: PWType.Base, vbt: PBType.uint64 });
		dic.add(5, { n: "skillList", ft: PFType.Repeated, wt: PWType.Auto, bt: PBType.object, refCls: SkillInfo_GameDef_S2C });
		dic.add(6, { n: "fightCap", ft: PFType.Optional, wt: PWType.Base, bt: PBType.uint64 });
		dic.add(7, { n: "pos", ft: PFType.Optional, wt: PWType.Base, bt: PBType.uint32 });
		dic.add(8, { n: "starLevel", ft: PFType.Optional, wt: PWType.Base, bt: PBType.uint32 });
		dic.add(9, { n: "typeList", ft: PFType.Repeated, wt: PWType.Auto, bt: PBType.object, refCls: TypeInfo_GameDef_S2C });
		return dic;
	}

	public static Horse_GameDef_S2C_Def(): Dictionary<number, IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, { n: "uuid", ft: PFType.Optional, wt: PWType.Auto, bt: PBType.string });
		dic.add(2, { n: "code", ft: PFType.Optional, wt: PWType.Base, bt: PBType.uint32 });
		dic.add(3, { n: "level", ft: PFType.Optional, wt: PWType.Base, bt: PBType.uint32 });
		dic.add(4, { n: "starLevel", ft: PFType.Optional, wt: PWType.Base, bt: PBType.uint32 });
		dic.add(5, { n: "attr", ft: PFType.Map, wt: PWType.Auto, bt: PBType.uint32, vft: PFType.Null, vwt: PWType.Base, vbt: PBType.uint64 });
		dic.add(6, { n: "skillList", ft: PFType.Repeated, wt: PWType.Auto, bt: PBType.object, refCls: HeroSkill_GameDef_S2C });
		dic.add(7, { n: "fightCap", ft: PFType.Optional, wt: PWType.Base, bt: PBType.uint64 });
		dic.add(8, { n: "pos", ft: PFType.Optional, wt: PWType.Base, bt: PBType.uint32 });
		dic.add(9, { n: "exp", ft: PFType.Optional, wt: PWType.Base, bt: PBType.uint64 });
		dic.add(10, { n: "transformList", ft: PFType.Optional, wt: PWType.Auto, bt: PBType.string });
		return dic;
	}

	public static RoleTaskInfo_GameDef_S2C_Def(): Dictionary<number, IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, { n: "code", ft: PFType.Optional, wt: PWType.Base, bt: PBType.uint32 });
		dic.add(2, { n: "num", ft: PFType.Optional, wt: PWType.Base, bt: PBType.uint32 });
		dic.add(3, { n: "typ", ft: PFType.Optional, wt: PWType.Base, bt: PBType.uint64 });
		return dic;
	}

	public static Role_GameDef_S2C_Def(): Dictionary<number, IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, { n: "uuid", ft: PFType.Optional, wt: PWType.Auto, bt: PBType.string });
		dic.add(2, { n: "code", ft: PFType.Optional, wt: PWType.Base, bt: PBType.uint32 });
		dic.add(3, { n: "level", ft: PFType.Optional, wt: PWType.Base, bt: PBType.uint32 });
		dic.add(4, { n: "attr", ft: PFType.Optional, wt: PWType.Auto, bt: PBType.string });
		dic.add(5, { n: "totalSkillList", ft: PFType.Repeated, wt: PWType.Auto, bt: PBType.object, refCls: SkillInfo_GameDef_S2C });
		dic.add(6, { n: "riskSkillList", ft: PFType.Repeated, wt: PWType.Auto, bt: PBType.object, refCls: SkillInfo_GameDef_S2C });
		dic.add(7, { n: "challengeSkillList", ft: PFType.Repeated, wt: PWType.Auto, bt: PBType.object, refCls: SkillInfo_GameDef_S2C });
		dic.add(8, { n: "fightCap", ft: PFType.Optional, wt: PWType.Base, bt: PBType.uint64 });
		dic.add(9, { n: "pos", ft: PFType.Optional, wt: PWType.Base, bt: PBType.uint32 });
		dic.add(10, { n: "exp", ft: PFType.Optional, wt: PWType.Base, bt: PBType.uint64 });
		dic.add(11, { n: "sectionLevel", ft: PFType.Optional, wt: PWType.Base, bt: PBType.uint32 });
		dic.add(12, { n: "roleTaskList", ft: PFType.Repeated, wt: PWType.Auto, bt: PBType.object, refCls: RoleTaskInfo_GameDef_S2C });
		return dic;
	}

	public static HorseEquip_GameDef_S2C_Def(): Dictionary<number, IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, { n: "uuid", ft: PFType.Optional, wt: PWType.Auto, bt: PBType.string });
		dic.add(2, { n: "code", ft: PFType.Optional, wt: PWType.Base, bt: PBType.uint32 });
		dic.add(3, { n: "num", ft: PFType.Optional, wt: PWType.Base, bt: PBType.uint32 });
		dic.add(4, { n: "horseUuid", ft: PFType.Optional, wt: PWType.Auto, bt: PBType.string });
		dic.add(5, { n: "fightCap", ft: PFType.Optional, wt: PWType.Base, bt: PBType.uint64 });
		dic.add(6, { n: "attr", ft: PFType.Optional, wt: PWType.Auto, bt: PBType.string });
		dic.add(7, { n: "isInit", ft: PFType.Optional, wt: PWType.Base, bt: PBType.bool });
		return dic;
	}

	public static RewardTargeted_GameDef_S2C_Def(): Dictionary<number, IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, { n: "rewardId", ft: PFType.Optional, wt: PWType.Base, bt: PBType.uint32 });
		dic.add(2, { n: "dt", ft: PFType.Optional, wt: PWType.Base, bt: PBType.uint64 });
		return dic;
	}

	public static SBasePet_GameDef_S2C_Def(): Dictionary<number, IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, { n: "code", ft: PFType.Optional, wt: PWType.Base, bt: PBType.uint32 });
		dic.add(2, { n: "pos", ft: PFType.Optional, wt: PWType.Base, bt: PBType.uint32 });
		dic.add(3, { n: "level", ft: PFType.Optional, wt: PWType.Base, bt: PBType.uint32 });
		dic.add(4, { n: "dermaCode", ft: PFType.Optional, wt: PWType.Base, bt: PBType.uint32 });
		dic.add(5, { n: "transformLevel", ft: PFType.Optional, wt: PWType.Base, bt: PBType.uint32 });
		dic.add(6, { n: "fightCap", ft: PFType.Optional, wt: PWType.Base, bt: PBType.uint64 });
		return dic;
	}

	public static CodeCostInfo_GameDef_S2C_Def(): Dictionary<number, IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, { n: "code", ft: PFType.Optional, wt: PWType.Base, bt: PBType.uint32 });
		dic.add(2, { n: "num", ft: PFType.Optional, wt: PWType.Base, bt: PBType.uint32 });
		return dic;
	}

	public static TypeInfo_GameDef_S2C_Def(): Dictionary<number, IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, { n: "type", ft: PFType.Optional, wt: PWType.Base, bt: PBType.uint32 });
		dic.add(2, { n: "code", ft: PFType.Optional, wt: PWType.Base, bt: PBType.uint32 });
		dic.add(3, { n: "site", ft: PFType.Optional, wt: PWType.Base, bt: PBType.uint32 });
		return dic;
	}

	public static VestageRole_GameDef_S2C_Def(): Dictionary<number, IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, { n: "uuid", ft: PFType.Optional, wt: PWType.Auto, bt: PBType.string });
		dic.add(2, { n: "code", ft: PFType.Optional, wt: PWType.Base, bt: PBType.int32 });
		dic.add(3, { n: "level", ft: PFType.Optional, wt: PWType.Base, bt: PBType.int32 });
		dic.add(4, { n: "attr", ft: PFType.Optional, wt: PWType.Auto, bt: PBType.string });
		dic.add(5, { n: "totalSkillList", ft: PFType.Repeated, wt: PWType.Auto, bt: PBType.object, refCls: SkillInfo_GameDef_S2C });
		dic.add(6, { n: "riskSkillList", ft: PFType.Repeated, wt: PWType.Auto, bt: PBType.object, refCls: SkillInfo_GameDef_S2C });
		dic.add(7, { n: "challengeSkillList", ft: PFType.Repeated, wt: PWType.Auto, bt: PBType.object, refCls: SkillInfo_GameDef_S2C });
		dic.add(8, { n: "fightCap", ft: PFType.Optional, wt: PWType.Base, bt: PBType.uint64 });
		dic.add(9, { n: "pos", ft: PFType.Optional, wt: PWType.Base, bt: PBType.uint32 });
		dic.add(10, { n: "anger", ft: PFType.Optional, wt: PWType.Base, bt: PBType.uint32 });
		dic.add(11, { n: "maxAnger", ft: PFType.Optional, wt: PWType.Base, bt: PBType.uint32 });
		dic.add(12, { n: "life", ft: PFType.Optional, wt: PWType.Base, bt: PBType.uint64 });
		dic.add(13, { n: "maxLife", ft: PFType.Optional, wt: PWType.Base, bt: PBType.uint64 });
		dic.add(14, { n: "sectionLevel", ft: PFType.Optional, wt: PWType.Base, bt: PBType.uint32 });
		return dic;
	}

	public static SlotUuidInfo_GameDef_S2C_Def(): Dictionary<number, IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, { n: "uuid", ft: PFType.Optional, wt: PWType.Auto, bt: PBType.string });
		dic.add(2, { n: "slotNum", ft: PFType.Optional, wt: PWType.Base, bt: PBType.uint32 });
		return dic;
	}

	public static TimeItem_GameDef_S2C_Def(): Dictionary<number, IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, { n: "code", ft: PFType.Optional, wt: PWType.Base, bt: PBType.uint64 });
		dic.add(2, { n: "num", ft: PFType.Optional, wt: PWType.Base, bt: PBType.uint64 });
		dic.add(3, { n: "dt", ft: PFType.Optional, wt: PWType.Base, bt: PBType.int64 });
		return dic;
	}

	public static Immortal_GameDef_S2C_Def(): Dictionary<number, IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, { n: "uuid", ft: PFType.Optional, wt: PWType.Auto, bt: PBType.string });
		dic.add(2, { n: "subType", ft: PFType.Optional, wt: PWType.Base, bt: PBType.uint32 });
		dic.add(3, { n: "sectionLevel", ft: PFType.Optional, wt: PWType.Base, bt: PBType.uint32 });
		dic.add(4, { n: "attr", ft: PFType.Optional, wt: PWType.Auto, bt: PBType.string });
		dic.add(5, { n: "heroUuid", ft: PFType.Optional, wt: PWType.Auto, bt: PBType.string });
		dic.add(6, { n: "num", ft: PFType.Optional, wt: PWType.Base, bt: PBType.uint32 });
		dic.add(7, { n: "fightCap", ft: PFType.Optional, wt: PWType.Base, bt: PBType.uint64 });
		dic.add(8, { n: "baptizeAttr", ft: PFType.Optional, wt: PWType.Auto, bt: PBType.string });
		dic.add(9, { n: "newBaptizeAttr", ft: PFType.Optional, wt: PWType.Auto, bt: PBType.string });
		dic.add(10, { n: "orderList", ft: PFType.Repeated, wt: PWType.Auto, bt: PBType.uint32 });
		dic.add(11, { n: "newOrderList", ft: PFType.Repeated, wt: PWType.Auto, bt: PBType.uint32 });
		dic.add(12, { n: "slotNum", ft: PFType.Optional, wt: PWType.Base, bt: PBType.uint32 });
		dic.add(13, { n: "isLocked", ft: PFType.Optional, wt: PWType.Base, bt: PBType.bool });
		dic.add(14, { n: "originalUuid", ft: PFType.Optional, wt: PWType.Auto, bt: PBType.string });
		dic.add(15, { n: "exp", ft: PFType.Optional, wt: PWType.Base, bt: PBType.uint64 });
		dic.add(16, { n: "lockList", ft: PFType.Repeated, wt: PWType.Auto, bt: PBType.uint32 });
		dic.add(17, { n: "score", ft: PFType.Optional, wt: PWType.Base, bt: PBType.uint32 });
		return dic;
	}

	public static HeroDerma_GameDef_S2C_Def(): Dictionary<number, IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, { n: "uuid", ft: PFType.Optional, wt: PWType.Auto, bt: PBType.string });
		dic.add(2, { n: "code", ft: PFType.Optional, wt: PWType.Base, bt: PBType.uint32 });
		dic.add(3, { n: "level", ft: PFType.Optional, wt: PWType.Base, bt: PBType.uint32 });
		dic.add(8, { n: "heroUuid", ft: PFType.Optional, wt: PWType.Auto, bt: PBType.string });
		dic.add(10, { n: "fightCap", ft: PFType.Optional, wt: PWType.Base, bt: PBType.uint64 });
		return dic;
	}

	public static GuildRequireInfo_GameDef_S2C_Def(): Dictionary<number, IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, { n: "requireFightCap", ft: PFType.Optional, wt: PWType.Base, bt: PBType.uint64 });
		dic.add(2, { n: "agreeAll", ft: PFType.Optional, wt: PWType.Base, bt: PBType.bool });
		dic.add(3, { n: "requireLevel", ft: PFType.Optional, wt: PWType.Base, bt: PBType.uint32 });
		return dic;
	}

	public static VestageEquip_GameDef_S2C_Def(): Dictionary<number, IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, { n: "uuid", ft: PFType.Optional, wt: PWType.Auto, bt: PBType.string });
		dic.add(2, { n: "code", ft: PFType.Optional, wt: PWType.Base, bt: PBType.uint32 });
		dic.add(3, { n: "level", ft: PFType.Optional, wt: PWType.Base, bt: PBType.uint32 });
		dic.add(4, { n: "attr", ft: PFType.Map, wt: PWType.Auto, bt: PBType.uint32, vft: PFType.Null, vwt: PWType.Base, vbt: PBType.uint64 });
		dic.add(5, { n: "heroUuid", ft: PFType.Optional, wt: PWType.Auto, bt: PBType.string });
		dic.add(6, { n: "num", ft: PFType.Optional, wt: PWType.Base, bt: PBType.uint32 });
		dic.add(7, { n: "fightCap", ft: PFType.Optional, wt: PWType.Base, bt: PBType.uint64 });
		return dic;
	}

	public static RoleSkillTreeInfo_GameDef_S2C_Def(): Dictionary<number, IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, { n: "treeId", ft: PFType.Optional, wt: PWType.Base, bt: PBType.uint32 });
		dic.add(2, { n: "num", ft: PFType.Optional, wt: PWType.Base, bt: PBType.uint64 });
		return dic;
	}

	public static RoleSkill_GameDef_S2C_Def(): Dictionary<number, IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, { n: "skillInfo", ft: PFType.Map, wt: PWType.Auto, bt: PBType.uint64, vft: PFType.Null, vwt: PWType.Base, vbt: PBType.uint64 });
		dic.add(2, { n: "skillTreeList", ft: PFType.Repeated, wt: PWType.Auto, bt: PBType.object, refCls: RoleSkillTreeInfo_GameDef_S2C });
		return dic;
	}

	public static Summoner_GameDef_S2C_Def(): Dictionary<number, IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(2, { n: "level", ft: PFType.Optional, wt: PWType.Base, bt: PBType.uint32 });
		dic.add(4, { n: "sectionLevel", ft: PFType.Optional, wt: PWType.Base, bt: PBType.uint32 });
		dic.add(7, { n: "clickAttack", ft: PFType.Optional, wt: PWType.Base, bt: PBType.uint64 });
		dic.add(8, { n: "destinyLevel", ft: PFType.Optional, wt: PWType.Base, bt: PBType.uint32 });
		dic.add(9, { n: "destinySlot", ft: PFType.Map, wt: PWType.Auto, bt: PBType.uint32, vft: PFType.Null, vwt: PWType.Base, vbt: PBType.uint64 });
		dic.add(10, { n: "dermaCode", ft: PFType.Optional, wt: PWType.Base, bt: PBType.uint64 });
		dic.add(11, { n: "titleCode", ft: PFType.Optional, wt: PWType.Base, bt: PBType.uint64 });
		dic.add(12, { n: "vehicleCode", ft: PFType.Optional, wt: PWType.Base, bt: PBType.uint64 });
		return dic;
	}

	public static Rune_GameDef_S2C_Def(): Dictionary<number, IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, { n: "uuid", ft: PFType.Optional, wt: PWType.Auto, bt: PBType.string });
		dic.add(2, { n: "code", ft: PFType.Optional, wt: PWType.Base, bt: PBType.uint64 });
		dic.add(3, { n: "level", ft: PFType.Optional, wt: PWType.Base, bt: PBType.uint32 });
		dic.add(4, { n: "heroUuid", ft: PFType.Optional, wt: PWType.Auto, bt: PBType.string });
		dic.add(5, { n: "attr", ft: PFType.Map, wt: PWType.Auto, bt: PBType.uint32, vft: PFType.Null, vwt: PWType.Base, vbt: PBType.uint64 });
		dic.add(6, { n: "pos", ft: PFType.Optional, wt: PWType.Base, bt: PBType.uint32 });
		dic.add(7, { n: "num", ft: PFType.Optional, wt: PWType.Base, bt: PBType.uint64 });
		dic.add(8, { n: "originalUuid", ft: PFType.Optional, wt: PWType.Auto, bt: PBType.string });
		dic.add(9, { n: "choseAttr", ft: PFType.Map, wt: PWType.Auto, bt: PBType.uint32, vft: PFType.Null, vwt: PWType.Base, vbt: PBType.uint64 });
		return dic;
	}

	public static SimpleTeamInfo_GameDef_S2C_Def(): Dictionary<number, IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, { n: "fightCap", ft: PFType.Optional, wt: PWType.Base, bt: PBType.uint64 });
		dic.add(2, { n: "team", ft: PFType.Repeated, wt: PWType.Auto, bt: PBType.object, refCls: SimpleHero_GameDef_S2C });
		return dic;
	}

	public static entryInfo_GameDef_S2C_Def(): Dictionary<number, IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, { n: "id", ft: PFType.Optional, wt: PWType.Base, bt: PBType.uint64 });
		dic.add(2, { n: "level", ft: PFType.Optional, wt: PWType.Base, bt: PBType.uint32 });
		dic.add(3, { n: "isShow", ft: PFType.Optional, wt: PWType.Base, bt: PBType.bool });
		return dic;
	}

	public static Magical_GameDef_S2C_Def(): Dictionary<number, IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, { n: "uuid", ft: PFType.Optional, wt: PWType.Auto, bt: PBType.string });
		dic.add(2, { n: "code", ft: PFType.Optional, wt: PWType.Base, bt: PBType.uint64 });
		dic.add(3, { n: "level", ft: PFType.Optional, wt: PWType.Base, bt: PBType.uint32 });
		dic.add(4, { n: "heroUuid", ft: PFType.Optional, wt: PWType.Auto, bt: PBType.string });
		dic.add(5, { n: "entry", ft: PFType.Map, wt: PWType.Auto, bt: PBType.uint32, vft: PFType.Null, vwt: PWType.Auto, vbt: PBType.object, refCls: entryInfo_GameDef_S2C });
		dic.add(6, { n: "starLevel", ft: PFType.Optional, wt: PWType.Base, bt: PBType.uint32 });
		dic.add(7, { n: "isInit", ft: PFType.Optional, wt: PWType.Base, bt: PBType.bool });
		dic.add(8, { n: "exp", ft: PFType.Optional, wt: PWType.Base, bt: PBType.uint64 });
		dic.add(9, { n: "num", ft: PFType.Optional, wt: PWType.Base, bt: PBType.uint32 });
		dic.add(10, { n: "originalUuid", ft: PFType.Optional, wt: PWType.Auto, bt: PBType.string });
		dic.add(11, { n: "reformLevel", ft: PFType.Optional, wt: PWType.Base, bt: PBType.int32 });
		dic.add(12, { n: "reformSection", ft: PFType.Optional, wt: PWType.Base, bt: PBType.int32 });
		dic.add(13, { n: "reformStar", ft: PFType.Optional, wt: PWType.Base, bt: PBType.int32 });
		dic.add(14, { n: "extremeLevel", ft: PFType.Optional, wt: PWType.Base, bt: PBType.int32 });
		dic.add(15, { n: "extremeSkill", ft: PFType.Optional, wt: PWType.Base, bt: PBType.int64 });
		return dic;
	}

	public static SoulJade_GameDef_S2C_Def(): Dictionary<number, IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, { n: "uuid", ft: PFType.Optional, wt: PWType.Auto, bt: PBType.string });
		dic.add(2, { n: "code", ft: PFType.Optional, wt: PWType.Base, bt: PBType.uint64 });
		dic.add(3, { n: "pos", ft: PFType.Optional, wt: PWType.Base, bt: PBType.uint32 });
		dic.add(4, { n: "level", ft: PFType.Optional, wt: PWType.Base, bt: PBType.uint32 });
		dic.add(5, { n: "heroUuid", ft: PFType.Optional, wt: PWType.Auto, bt: PBType.string });
		dic.add(6, { n: "num", ft: PFType.Optional, wt: PWType.Base, bt: PBType.uint32 });
		dic.add(7, { n: "originalUuid", ft: PFType.Optional, wt: PWType.Auto, bt: PBType.string });
		return dic;
	}

	public static Halo_GameDef_S2C_Def(): Dictionary<number, IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, { n: "uuid", ft: PFType.Optional, wt: PWType.Auto, bt: PBType.string });
		dic.add(2, { n: "code", ft: PFType.Optional, wt: PWType.Base, bt: PBType.uint64 });
		dic.add(3, { n: "level", ft: PFType.Optional, wt: PWType.Base, bt: PBType.uint32 });
		dic.add(4, { n: "starLevel", ft: PFType.Optional, wt: PWType.Base, bt: PBType.uint32 });
		dic.add(5, { n: "heroUuid", ft: PFType.Optional, wt: PWType.Auto, bt: PBType.string });
		dic.add(6, { n: "blessPoint", ft: PFType.Optional, wt: PWType.Base, bt: PBType.uint64 });
		dic.add(7, { n: "num", ft: PFType.Optional, wt: PWType.Base, bt: PBType.uint32 });
		dic.add(8, { n: "originalUuid", ft: PFType.Optional, wt: PWType.Auto, bt: PBType.string });
		return dic;
	}

	public static SummonerDerma_GameDef_S2C_Def(): Dictionary<number, IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, { n: "uuid", ft: PFType.Optional, wt: PWType.Auto, bt: PBType.string });
		dic.add(2, { n: "code", ft: PFType.Optional, wt: PWType.Base, bt: PBType.uint64 });
		dic.add(3, { n: "pos", ft: PFType.Optional, wt: PWType.Base, bt: PBType.uint32 });
		return dic;
	}

	public static SummonerTitle_GameDef_S2C_Def(): Dictionary<number, IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, { n: "uuid", ft: PFType.Optional, wt: PWType.Auto, bt: PBType.string });
		dic.add(2, { n: "code", ft: PFType.Optional, wt: PWType.Base, bt: PBType.uint64 });
		dic.add(3, { n: "pos", ft: PFType.Optional, wt: PWType.Base, bt: PBType.uint32 });
		dic.add(4, { n: "expiredDt", ft: PFType.Optional, wt: PWType.Base, bt: PBType.uint64 });
		return dic;
	}

	public static Fish_GameDef_S2C_Def(): Dictionary<number, IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, { n: "uuid", ft: PFType.Optional, wt: PWType.Auto, bt: PBType.string });
		dic.add(2, { n: "code", ft: PFType.Optional, wt: PWType.Base, bt: PBType.uint64 });
		dic.add(3, { n: "attr", ft: PFType.Map, wt: PWType.Auto, bt: PBType.uint32, vft: PFType.Null, vwt: PWType.Base, vbt: PBType.uint64 });
		dic.add(4, { n: "size", ft: PFType.Optional, wt: PWType.Base, bt: PBType.uint32 });
		dic.add(5, { n: "isNewSize", ft: PFType.Optional, wt: PWType.Base, bt: PBType.bool });
		dic.add(6, { n: "isNewHandBook", ft: PFType.Optional, wt: PWType.Base, bt: PBType.bool });
		dic.add(7, { n: "dt", ft: PFType.Optional, wt: PWType.Base, bt: PBType.uint32 });
		dic.add(8, { n: "num", ft: PFType.Optional, wt: PWType.Base, bt: PBType.uint32 });
		dic.add(9, { n: "pos", ft: PFType.Optional, wt: PWType.Base, bt: PBType.uint32 });
		dic.add(10, { n: "originalUuid", ft: PFType.Optional, wt: PWType.Auto, bt: PBType.string });
		dic.add(11, { n: "heroUuid", ft: PFType.Optional, wt: PWType.Auto, bt: PBType.string });
		return dic;
	}

	public static TransformHero_GameDef_S2C_Def(): Dictionary<number, IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, { n: "uuid", ft: PFType.Optional, wt: PWType.Auto, bt: PBType.string });
		dic.add(2, { n: "transformLevel", ft: PFType.Optional, wt: PWType.Base, bt: PBType.uint32 });
		dic.add(3, { n: "transformBuffList", ft: PFType.Repeated, wt: PWType.Auto, bt: PBType.uint64 });
		dic.add(4, { n: "transformPoolList", ft: PFType.Repeated, wt: PWType.Auto, bt: PBType.uint32 });
		return dic;
	}

	public static Title_GameDef_S2C_Def(): Dictionary<number, IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, { n: "id", ft: PFType.Optional, wt: PWType.Base, bt: PBType.int32 });
		dic.add(2, { n: "time", ft: PFType.Optional, wt: PWType.Base, bt: PBType.int32 });
		return dic;
	}

	public static PetMailBaseInfo_GameDef_S2C_Def(): Dictionary<number, IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, { n: "playerId", ft: PFType.Optional, wt: PWType.Base, bt: PBType.int64 });
		dic.add(2, { n: "name", ft: PFType.Optional, wt: PWType.Auto, bt: PBType.string });
		dic.add(3, { n: "fightCap", ft: PFType.Optional, wt: PWType.Base, bt: PBType.uint64 });
		dic.add(4, { n: "avatar", ft: PFType.Optional, wt: PWType.Auto, bt: PBType.string });
		dic.add(5, { n: "level", ft: PFType.Optional, wt: PWType.Base, bt: PBType.int64 });
		dic.add(6, { n: "frame", ft: PFType.Optional, wt: PWType.Auto, bt: PBType.string });
		return dic;
	}

	public static PetMailHeroInfo_GameDef_S2C_Def(): Dictionary<number, IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, { n: "code", ft: PFType.Optional, wt: PWType.Base, bt: PBType.int32 });
		dic.add(2, { n: "level", ft: PFType.Optional, wt: PWType.Base, bt: PBType.int32 });
		dic.add(3, { n: "pos", ft: PFType.Optional, wt: PWType.Base, bt: PBType.uint32 });
		dic.add(4, { n: "starLevel", ft: PFType.Optional, wt: PWType.Base, bt: PBType.uint32 });
		dic.add(5, { n: "sectionLevel", ft: PFType.Optional, wt: PWType.Base, bt: PBType.uint32 });
		dic.add(6, { n: "dermaCode", ft: PFType.Optional, wt: PWType.Base, bt: PBType.int32 });
		dic.add(7, { n: "transformLevel", ft: PFType.Optional, wt: PWType.Base, bt: PBType.uint32 });
		return dic;
	}

	public static PetMailPlayerInfo_GameDef_S2C_Def(): Dictionary<number, IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, { n: "baseInfo", ft: PFType.Optional, wt: PWType.Auto, bt: PBType.object, refCls: PetMailBaseInfo_GameDef_S2C });
		dic.add(2, { n: "heroList", ft: PFType.Repeated, wt: PWType.Auto, bt: PBType.object, refCls: PetMailHeroInfo_GameDef_S2C });
		return dic;
	}

	public static TeamInfo_GameDef_S2C_Def(): Dictionary<number, IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, { n: "heros", ft: PFType.Map, wt: PWType.Auto, bt: PBType.uint32, vft: PFType.Null, vwt: PWType.Auto, vbt: PBType.string });
		dic.add(2, { n: "fightCap", ft: PFType.Optional, wt: PWType.Base, bt: PBType.uint64 });
		return dic;
	}

	public static Frame_GameDef_S2C_Def(): Dictionary<number, IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, { n: "frameId", ft: PFType.Optional, wt: PWType.Base, bt: PBType.uint64 });
		dic.add(2, { n: "expiredDt", ft: PFType.Optional, wt: PWType.Base, bt: PBType.uint64 });
		return dic;
	}

	public static VehicleInfo_GameDef_S2C_Def(): Dictionary<number, IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, { n: "level", ft: PFType.Optional, wt: PWType.Base, bt: PBType.uint32 });
		dic.add(2, { n: "refineLv", ft: PFType.Optional, wt: PWType.Base, bt: PBType.uint32 });
		dic.add(3, { n: "vehicleList", ft: PFType.Repeated, wt: PWType.Auto, bt: PBType.object, refCls: Vehicle_GameDef_S2C });
		return dic;
	}

	public static Vehicle_GameDef_S2C_Def(): Dictionary<number, IProtoDefine> {
		let dic = new Dictionary<number, IProtoDefine>();
		dic.add(1, { n: "code", ft: PFType.Optional, wt: PWType.Base, bt: PBType.uint32 });
		dic.add(2, { n: "heroUuid", ft: PFType.Optional, wt: PWType.Auto, bt: PBType.string });
		dic.add(3, { n: "starLv", ft: PFType.Optional, wt: PWType.Base, bt: PBType.uint32 });
		return dic;
	}

}