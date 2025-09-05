// 此代码自动生成,只允许修改处理方法. @version:24;
import { SocketMgr } from "../../extension/socket/SocketMgr";
import { VestageEquip_GameDef_S2C, SoulJade_GameDef_S2C, TreasureJewelAttrInfo_GameDef_S2C, Immortal_GameDef_S2C, TimeItem_GameDef_S2C, SlotUuidInfo_GameDef_S2C, VestageRole_GameDef_S2C, TypeInfo_GameDef_S2C, CodeCostInfo_GameDef_S2C, SBasePet_GameDef_S2C, RewardTargeted_GameDef_S2C, HorseEquip_GameDef_S2C, Role_GameDef_S2C, RoleTaskInfo_GameDef_S2C, Horse_GameDef_S2C, Fashion_GameDef_S2C, VestageHero_GameDef_S2C, MopUpRecord_GameDef_S2C, RiskMap_GameDef_S2C, SPosition_GameDef_S2C, HeroResonate_GameDef_S2C, GuildSkill_GameDef_S2C, GuildSkillCoreInfo_GameDef_S2C, TeamCommonRankItem_GameDef_S2C, CommonRankItem_GameDef_S2C, ChallengeInfo_GameDef_S2C, Team_GameDef_S2C, TeamMember_GameDef_S2C, BaseInfo_GameDef_S2C, ModuleBaseInfo_GameDef_S2C, GuildBaseInfo_GameDef_S2C, Treasure_GameDef_S2C, PetResonance_GameDef_S2C, Pet_GameDef_S2C, SkillInfo_GameDef_S2C, HeroArtifact_GameDef_S2C, Hero_GameDef_S2C, HeroSkill_GameDef_S2C, TeamBattleRecord_GameDef_S2C, BattleMemberRecord_GameDef_S2C, SimplePet_GameDef_S2C, SimpleHero_GameDef_S2C, BattleRecord_GameDef_S2C, exploredInfo_GameDef_S2C, PlayerMoney_GameDef_S2C, Equip_GameDef_S2C, SClientCost_GameDef_S2C, UuidCostInfo_GameDef_S2C, TreasureCostInfo_GameDef_S2C, HeroEquipCostInfo_GameDef_S2C, HeroCostInfo_GameDef_S2C, SClientRewardPreview_GameDef_S2C, SClientReward_GameDef_S2C, SCost_GameDef_S2C, SReward_GameDef_S2C, HeroDerma_GameDef_S2C, GuildRequireInfo_GameDef_S2C, SPos_GameDef_S2C, RoleSkill_GameDef_S2C, RoleSkillTreeInfo_GameDef_S2C, Summoner_GameDef_S2C, Rune_GameDef_S2C, SimpleTeamInfo_GameDef_S2C, Magical_GameDef_S2C, entryInfo_GameDef_S2C, SummonerDerma_GameDef_S2C, Fish_GameDef_S2C, TransformHero_GameDef_S2C, TitleInfo_GameDef_S2C, Title_GameDef_S2C, PublicPlayerInfo_GameDef_S2C, PetMailBaseInfo_GameDef_S2C, PetMailHeroInfo_GameDef_S2C, PetMailPlayerInfo_GameDef_S2C, SummonerTitle_GameDef_S2C, TeamInfo_GameDef_S2C, Frame_GameDef_S2C, HeroArtifactBaptizeAttr_GameDef_S2C, Vehicle_GameDef_S2C, VehicleInfo_GameDef_S2C, Halo_GameDef_S2C } from "../proto/GameDefProto";
import { GameDefDefine } from "../define/GameDefDefine";


export class GameDefProxy {
	private static m_Ins: GameDefProxy;
	public static get Ins(): GameDefProxy {
		if (this.m_Ins == null) {
			this.m_Ins = new GameDefProxy();
		}
		return this.m_Ins;
	}

	private _m: number = 16;
	private _s: SocketMgr = SocketMgr.Ins;

	public constructor() {
		this._s.registerModuleName(this._m, "GameDefProxy");
		this._s.register(this._m, 1, "SReward", SReward_GameDef_S2C, GameDefDefine.SReward_GameDef_S2C_Def);
		this._s.register(this._m, 2, "SCost", SCost_GameDef_S2C, GameDefDefine.SCost_GameDef_S2C_Def);
		this._s.register(this._m, 3, "SClientReward", SClientReward_GameDef_S2C, GameDefDefine.SClientReward_GameDef_S2C_Def);
		this._s.register(this._m, 4, "SClientRewardPreview", SClientRewardPreview_GameDef_S2C, GameDefDefine.SClientRewardPreview_GameDef_S2C_Def);
		this._s.register(this._m, 5, "HeroCostInfo", HeroCostInfo_GameDef_S2C, GameDefDefine.HeroCostInfo_GameDef_S2C_Def);
		this._s.register(this._m, 6, "HeroEquipCostInfo", HeroEquipCostInfo_GameDef_S2C, GameDefDefine.HeroEquipCostInfo_GameDef_S2C_Def);
		this._s.register(this._m, 7, "TreasureCostInfo", TreasureCostInfo_GameDef_S2C, GameDefDefine.TreasureCostInfo_GameDef_S2C_Def);
		this._s.register(this._m, 8, "UuidCostInfo", UuidCostInfo_GameDef_S2C, GameDefDefine.UuidCostInfo_GameDef_S2C_Def);
		this._s.register(this._m, 9, "SClientCost", SClientCost_GameDef_S2C, GameDefDefine.SClientCost_GameDef_S2C_Def);
		this._s.register(this._m, 10, "PlayerMoney", PlayerMoney_GameDef_S2C, GameDefDefine.PlayerMoney_GameDef_S2C_Def);
		this._s.register(this._m, 11, "exploredInfo", exploredInfo_GameDef_S2C, GameDefDefine.exploredInfo_GameDef_S2C_Def);
		this._s.register(this._m, 12, "BattleRecord", BattleRecord_GameDef_S2C, GameDefDefine.BattleRecord_GameDef_S2C_Def);
		this._s.register(this._m, 13, "SimpleHero", SimpleHero_GameDef_S2C, GameDefDefine.SimpleHero_GameDef_S2C_Def);
		this._s.register(this._m, 14, "SimplePet", SimplePet_GameDef_S2C, GameDefDefine.SimplePet_GameDef_S2C_Def);
		this._s.register(this._m, 15, "BattleMemberRecord", BattleMemberRecord_GameDef_S2C, GameDefDefine.BattleMemberRecord_GameDef_S2C_Def);
		this._s.register(this._m, 16, "TeamBattleRecord", TeamBattleRecord_GameDef_S2C, GameDefDefine.TeamBattleRecord_GameDef_S2C_Def);
		this._s.register(this._m, 17, "HeroSkill", HeroSkill_GameDef_S2C, GameDefDefine.HeroSkill_GameDef_S2C_Def);
		this._s.register(this._m, 18, "Hero", Hero_GameDef_S2C, GameDefDefine.Hero_GameDef_S2C_Def);
		this._s.register(this._m, 19, "HeroArtifactBaptizeAttr", HeroArtifactBaptizeAttr_GameDef_S2C, GameDefDefine.HeroArtifactBaptizeAttr_GameDef_S2C_Def);
		this._s.register(this._m, 20, "HeroArtifact", HeroArtifact_GameDef_S2C, GameDefDefine.HeroArtifact_GameDef_S2C_Def);
		this._s.register(this._m, 21, "SkillInfo", SkillInfo_GameDef_S2C, GameDefDefine.SkillInfo_GameDef_S2C_Def);
		this._s.register(this._m, 22, "Pet", Pet_GameDef_S2C, GameDefDefine.Pet_GameDef_S2C_Def);
		this._s.register(this._m, 23, "PetResonance", PetResonance_GameDef_S2C, GameDefDefine.PetResonance_GameDef_S2C_Def);
		this._s.register(this._m, 24, "TreasureJewelAttrInfo", TreasureJewelAttrInfo_GameDef_S2C, GameDefDefine.TreasureJewelAttrInfo_GameDef_S2C_Def);
		this._s.register(this._m, 25, "Treasure", Treasure_GameDef_S2C, GameDefDefine.Treasure_GameDef_S2C_Def);
		this._s.register(this._m, 26, "GuildBaseInfo", GuildBaseInfo_GameDef_S2C, GameDefDefine.GuildBaseInfo_GameDef_S2C_Def);
		this._s.register(this._m, 27, "ModuleBaseInfo", ModuleBaseInfo_GameDef_S2C, GameDefDefine.ModuleBaseInfo_GameDef_S2C_Def);
		this._s.register(this._m, 28, "BaseInfo", BaseInfo_GameDef_S2C, GameDefDefine.BaseInfo_GameDef_S2C_Def);
		this._s.register(this._m, 29, "TeamMember", TeamMember_GameDef_S2C, GameDefDefine.TeamMember_GameDef_S2C_Def);
		this._s.register(this._m, 30, "Team", Team_GameDef_S2C, GameDefDefine.Team_GameDef_S2C_Def);
		this._s.register(this._m, 31, "ChallengeInfo", ChallengeInfo_GameDef_S2C, GameDefDefine.ChallengeInfo_GameDef_S2C_Def);
		this._s.register(this._m, 32, "CommonRankItem", CommonRankItem_GameDef_S2C, GameDefDefine.CommonRankItem_GameDef_S2C_Def);
		this._s.register(this._m, 33, "TeamCommonRankItem", TeamCommonRankItem_GameDef_S2C, GameDefDefine.TeamCommonRankItem_GameDef_S2C_Def);
		this._s.register(this._m, 34, "GuildSkillCoreInfo", GuildSkillCoreInfo_GameDef_S2C, GameDefDefine.GuildSkillCoreInfo_GameDef_S2C_Def);
		this._s.register(this._m, 35, "GuildSkill", GuildSkill_GameDef_S2C, GameDefDefine.GuildSkill_GameDef_S2C_Def);
		this._s.register(this._m, 36, "HeroResonate", HeroResonate_GameDef_S2C, GameDefDefine.HeroResonate_GameDef_S2C_Def);
		this._s.register(this._m, 37, "Equip", Equip_GameDef_S2C, GameDefDefine.Equip_GameDef_S2C_Def);
		this._s.register(this._m, 38, "SPos", SPos_GameDef_S2C, GameDefDefine.SPos_GameDef_S2C_Def);
		this._s.register(this._m, 39, "SPosition", SPosition_GameDef_S2C, GameDefDefine.SPosition_GameDef_S2C_Def);
		this._s.register(this._m, 40, "RiskMap", RiskMap_GameDef_S2C, GameDefDefine.RiskMap_GameDef_S2C_Def);
		this._s.register(this._m, 41, "MopUpRecord", MopUpRecord_GameDef_S2C, GameDefDefine.MopUpRecord_GameDef_S2C_Def);
		this._s.register(this._m, 42, "VestageHero", VestageHero_GameDef_S2C, GameDefDefine.VestageHero_GameDef_S2C_Def);
		this._s.register(this._m, 43, "Fashion", Fashion_GameDef_S2C, GameDefDefine.Fashion_GameDef_S2C_Def);
		this._s.register(this._m, 44, "Horse", Horse_GameDef_S2C, GameDefDefine.Horse_GameDef_S2C_Def);
		this._s.register(this._m, 45, "RoleTaskInfo", RoleTaskInfo_GameDef_S2C, GameDefDefine.RoleTaskInfo_GameDef_S2C_Def);
		this._s.register(this._m, 46, "Role", Role_GameDef_S2C, GameDefDefine.Role_GameDef_S2C_Def);
		this._s.register(this._m, 47, "HorseEquip", HorseEquip_GameDef_S2C, GameDefDefine.HorseEquip_GameDef_S2C_Def);
		this._s.register(this._m, 48, "RewardTargeted", RewardTargeted_GameDef_S2C, GameDefDefine.RewardTargeted_GameDef_S2C_Def);
		this._s.register(this._m, 49, "SBasePet", SBasePet_GameDef_S2C, GameDefDefine.SBasePet_GameDef_S2C_Def);
		this._s.register(this._m, 50, "CodeCostInfo", CodeCostInfo_GameDef_S2C, GameDefDefine.CodeCostInfo_GameDef_S2C_Def);
		this._s.register(this._m, 51, "TypeInfo", TypeInfo_GameDef_S2C, GameDefDefine.TypeInfo_GameDef_S2C_Def);
		this._s.register(this._m, 52, "VestageRole", VestageRole_GameDef_S2C, GameDefDefine.VestageRole_GameDef_S2C_Def);
		this._s.register(this._m, 53, "SlotUuidInfo", SlotUuidInfo_GameDef_S2C, GameDefDefine.SlotUuidInfo_GameDef_S2C_Def);
		this._s.register(this._m, 54, "TimeItem", TimeItem_GameDef_S2C, GameDefDefine.TimeItem_GameDef_S2C_Def);
		this._s.register(this._m, 55, "Immortal", Immortal_GameDef_S2C, GameDefDefine.Immortal_GameDef_S2C_Def);
		this._s.register(this._m, 56, "HeroDerma", HeroDerma_GameDef_S2C, GameDefDefine.HeroDerma_GameDef_S2C_Def);
		this._s.register(this._m, 57, "GuildRequireInfo", GuildRequireInfo_GameDef_S2C, GameDefDefine.GuildRequireInfo_GameDef_S2C_Def);
		this._s.register(this._m, 58, "VestageEquip", VestageEquip_GameDef_S2C, GameDefDefine.VestageEquip_GameDef_S2C_Def);
		this._s.register(this._m, 59, "RoleSkillTreeInfo", RoleSkillTreeInfo_GameDef_S2C, GameDefDefine.RoleSkillTreeInfo_GameDef_S2C_Def);
		this._s.register(this._m, 60, "RoleSkill", RoleSkill_GameDef_S2C, GameDefDefine.RoleSkill_GameDef_S2C_Def);
		this._s.register(this._m, 61, "Summoner", Summoner_GameDef_S2C, GameDefDefine.Summoner_GameDef_S2C_Def);
		this._s.register(this._m, 62, "Rune", Rune_GameDef_S2C, GameDefDefine.Rune_GameDef_S2C_Def);
		this._s.register(this._m, 63, "SimpleTeamInfo", SimpleTeamInfo_GameDef_S2C, GameDefDefine.SimpleTeamInfo_GameDef_S2C_Def);
		this._s.register(this._m, 64, "entryInfo", entryInfo_GameDef_S2C, GameDefDefine.entryInfo_GameDef_S2C_Def);
		this._s.register(this._m, 65, "Magical", Magical_GameDef_S2C, GameDefDefine.Magical_GameDef_S2C_Def);
		//this._s.register(this._m, 66, "Halo", Halo_GameDef_S2C, GameDefDefine.Halo_GameDef_S2C_Def);
		this._s.register(this._m, 66, "SummonerDerma", SummonerDerma_GameDef_S2C, GameDefDefine.SummonerDerma_GameDef_S2C_Def);
		this._s.register(this._m, 67, "SummonerTitle", SummonerTitle_GameDef_S2C, GameDefDefine.SummonerTitle_GameDef_S2C_Def);
		this._s.register(this._m, 68, "Fish", Fish_GameDef_S2C, GameDefDefine.Fish_GameDef_S2C_Def);
		this._s.register(this._m, 69, "TransformHero", TransformHero_GameDef_S2C, GameDefDefine.TransformHero_GameDef_S2C_Def);
		this._s.register(this._m, 70, "Title", Title_GameDef_S2C, GameDefDefine.Title_GameDef_S2C_Def);
		this._s.register(this._m, 71, "PetMailBaseInfo", PetMailBaseInfo_GameDef_S2C, GameDefDefine.PetMailBaseInfo_GameDef_S2C_Def);
		this._s.register(this._m, 72, "PetMailHeroInfo", PetMailHeroInfo_GameDef_S2C, GameDefDefine.PetMailHeroInfo_GameDef_S2C_Def);
		this._s.register(this._m, 73, "PetMailPlayerInfo", PetMailPlayerInfo_GameDef_S2C, GameDefDefine.PetMailPlayerInfo_GameDef_S2C_Def);
		this._s.register(this._m, 74, "TeamInfo", TeamInfo_GameDef_S2C, GameDefDefine.TeamInfo_GameDef_S2C_Def);
		this._s.register(this._m, 75, "Frame", Frame_GameDef_S2C, GameDefDefine.Frame_GameDef_S2C_Def);
		this._s.register(this._m, 76, "VehicleInfo", VehicleInfo_GameDef_S2C, GameDefDefine.VehicleInfo_GameDef_S2C_Def);
		this._s.register(this._m, 77, "Vehicle", Vehicle_GameDef_S2C, GameDefDefine.Vehicle_GameDef_S2C_Def);
		this._s.register(this._m, 78, "SoulJade", SoulJade_GameDef_S2C, GameDefDefine.SoulJade_GameDef_S2C_Def);
	}
	//*************************************************************/
	//	以上代码由工具生成，将自动覆盖，禁止在上方区域内写代码 !!!
	//	以上代码由工具生成，将自动覆盖，禁止在上方区域内写代码 !!!
	//	以上代码由工具生成，将自动覆盖，禁止在上方区域内写代码 !!!
	//*************************************************************/@EndFlag




}