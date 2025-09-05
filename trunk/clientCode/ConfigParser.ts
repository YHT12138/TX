// ConfigParser.ts
// 此代码自动生成,不要手动修改.

import { BinaryReader } from "../extension/stream/buffer/BinaryReader";
import { Dictionary } from "../extension/basecore/Dictionary";
import { ILateUpdate } from "../extension/update/ILateUpdate";
import { UpdateMgr } from "../extension/update/UpdateMgr";
import { LogMgr } from "../extension/log/LogMgr";
import { ConfigParserOutVo } from "../core/config/ConfigParserOutVo";
import { ConifgParserEventType } from "../extension/eventListener/types/ConifgParserEventType";
import { Listener } from "../extension/eventListener/Listener";
import { NNoticeLO } from "./NNoticeLO";
import { AbattoirHeroLO } from "./AbattoirHeroLO";
import { AbattoirRobotLO } from "./AbattoirRobotLO";
import { AbyssMazeLO } from "./AbyssMazeLO";
import { AbyssMazeConditionLO } from "./AbyssMazeConditionLO";
import { AbyssMazeLimitLO } from "./AbyssMazeLimitLO";
import { AbyssMazeEventLO } from "./AbyssMazeEventLO";
import { ActivityCopyLO } from "./ActivityCopyLO";
import { ActivityElementLO } from "./ActivityElementLO";
import { ActivityImgLO } from "./ActivityImgLO";
import { ActivityTaskLO } from "./ActivityTaskLO";
import { ArenaChallengeRewardLO } from "./ArenaChallengeRewardLO";
import { ArenaHRankRewardLO } from "./ArenaHRankRewardLO";
import { ArenaRankRewardLO } from "./ArenaRankRewardLO";
import { ArenaRewardsLO } from "./ArenaRewardsLO";
import { AttributeDescLO } from "./AttributeDescLO";
import { AvatarLO } from "./AvatarLO";
import { BroadcastLO } from "./BroadcastLO";
import { BroadcastLinkLO } from "./BroadcastLinkLO";
import { BroadcastSentencesLO } from "./BroadcastSentencesLO";
import { BuffLO } from "./BuffLO";
import { BuffResLO } from "./BuffResLO";
import { CanyonLO } from "./CanyonLO";
import { CanyonAchievementLO } from "./CanyonAchievementLO";
import { CanyonBuffPoolLO } from "./CanyonBuffPoolLO";
import { CanyonLevelLO } from "./CanyonLevelLO";
import { ChampionLO } from "./ChampionLO";
import { ConstTestLO } from "./ConstTestLO";
import { CreepLO } from "./CreepLO";
import { CreepFactorLO } from "./CreepFactorLO";
import { CreepLevelLO } from "./CreepLevelLO";
import { CrystalTowerLO } from "./CrystalTowerLO";
import { CrystalTowerTargetLO } from "./CrystalTowerTargetLO";
import { CycleActivityLO } from "./CycleActivityLO";
import { DailyFortressLO } from "./DailyFortressLO";
import { DailyStageLO } from "./DailyStageLO";
import { DailyFortressChapterLO } from "./DailyFortressChapterLO";
import { DailyFortressStageLO } from "./DailyFortressStageLO";
import { DailyTaskBoxRewardLO } from "./DailyTaskBoxRewardLO";
import { EightDiagramAttrAddLO } from "./EightDiagramAttrAddLO";
import { EightDiagramBoxLO } from "./EightDiagramBoxLO";
import { EightDiagramBuildingLO } from "./EightDiagramBuildingLO";
import { EightDiagramChapterLO } from "./EightDiagramChapterLO";
import { EightDiagramCreepLO } from "./EightDiagramCreepLO";
import { EightDiagramFeatureLO } from "./EightDiagramFeatureLO";
import { EightDiagramFeatureUpgradeLO } from "./EightDiagramFeatureUpgradeLO";
import { EightDiagramItemLO } from "./EightDiagramItemLO";
import { EightDiagramStageLO } from "./EightDiagramStageLO";
import { EliminationArenaConstLO } from "./EliminationArenaConstLO";
import { EliminationArenaQuizLO } from "./EliminationArenaQuizLO";
import { EliminationArenaRuleLO } from "./EliminationArenaRuleLO";
import { EntranceTimeLO } from "./EntranceTimeLO";
import { EquipLO } from "./EquipLO";
import { EquipSuitLO } from "./EquipSuitLO";
import { EquipUpgradeCostsLO } from "./EquipUpgradeCostsLO";
import { EquipUpsectionCostsLO } from "./EquipUpsectionCostsLO";
import { FishLO } from "./FishLO";
import { FishColorLO } from "./FishColorLO";
import { FishEquipLO } from "./FishEquipLO";
import { FishEquipUpgradeLO } from "./FishEquipUpgradeLO";
import { FishHandbookLO } from "./FishHandbookLO";
import { FishTypeLO } from "./FishTypeLO";
import { FishingAttrDescLO } from "./FishingAttrDescLO";
import { FishingBoxProgressLO } from "./FishingBoxProgressLO";
import { FishingBoxUpgradeLO } from "./FishingBoxUpgradeLO";
import { FishingEscapeLO } from "./FishingEscapeLO";
import { FishingExpLO } from "./FishingExpLO";
import { FishingGroundLO } from "./FishingGroundLO";
import { FishingAttrPoolLO } from "./FishingAttrPoolLO";
import { FishingColorPoolLO } from "./FishingColorPoolLO";
import { FishRandomOrderLO } from "./FishRandomOrderLO";
import { FishRandomStarLO } from "./FishRandomStarLO";
import { FriendCansLO } from "./FriendCansLO";
import { FriendPetInteractLO } from "./FriendPetInteractLO";
import { FriendPetMailLO } from "./FriendPetMailLO";
import { FriendPetRecordLO } from "./FriendPetRecordLO";
import { FriendPetWorkEndLO } from "./FriendPetWorkEndLO";
import { GashaponEntryLO } from "./GashaponEntryLO";
import { GashaponItemsLO } from "./GashaponItemsLO";
import { GashaponTimesLO } from "./GashaponTimesLO";
import { GiftLO } from "./GiftLO";
import { GuideFlowLO } from "./GuideFlowLO";
import { GuideStepLO } from "./GuideStepLO";
import { GuildAvatarLO } from "./GuildAvatarLO";
import { GuildDailyActNumRewardLO } from "./GuildDailyActNumRewardLO";
import { GuildIconLO } from "./GuildIconLO";
import { GuildLevelUpgradeLO } from "./GuildLevelUpgradeLO";
import { GuildRandomNameLO } from "./GuildRandomNameLO";
import { GuildSkillLO } from "./GuildSkillLO";
import { GuildSkillResetLO } from "./GuildSkillResetLO";
import { GuildTranscriptLO } from "./GuildTranscriptLO";
import { GuildTranscriptRankingLO } from "./GuildTranscriptRankingLO";
import { GuildWarBreakBloodLO } from "./GuildWarBreakBloodLO";
import { GuildFortressAreaInfoLO } from "./GuildFortressAreaInfoLO";
import { GuildFortressGridInfoLO } from "./GuildFortressGridInfoLO";
import { GuildFortressGridMonthInfoLO } from "./GuildFortressGridMonthInfoLO";
import { GuildFortressGridTypeLO } from "./GuildFortressGridTypeLO";
import { GuildFortressMapContLO } from "./GuildFortressMapContLO";
import { HaloLO } from "./HaloLO";
import { HaloAttrSkillLO } from "./HaloAttrSkillLO";
import { HaloBlessingLO } from "./HaloBlessingLO";
import { HaloUpgradeLO } from "./HaloUpgradeLO";
import { HaloUpgradeTotalLO } from "./HaloUpgradeTotalLO";
import { HaloUpstarLO } from "./HaloUpstarLO";
import { HangUpLO } from "./HangUpLO";
import { HangUpChapterLO } from "./HangUpChapterLO";
import { HangUpCreepLO } from "./HangUpCreepLO";
import { HangUpTurretLO } from "./HangUpTurretLO";
import { HangUpCompetitionLO } from "./HangUpCompetitionLO";
import { HangUpCompetitionChapterLO } from "./HangUpCompetitionChapterLO";
import { HangUpCompetitionCreepLO } from "./HangUpCompetitionCreepLO";
import { HangUpCompetitionEncounterLO } from "./HangUpCompetitionEncounterLO";
import { HangUpCompetitionInspireLO } from "./HangUpCompetitionInspireLO";
import { HangUpCompetitionTurretLO } from "./HangUpCompetitionTurretLO";
import { HeroLO } from "./HeroLO";
import { HeroArtifactLO } from "./HeroArtifactLO";
import { HeroArtifactBaptizeLO } from "./HeroArtifactBaptizeLO";
import { HeroArtifactExplainLO } from "./HeroArtifactExplainLO";
import { HeroArtifactSectionLO } from "./HeroArtifactSectionLO";
import { HeroArtifactUpgradeLO } from "./HeroArtifactUpgradeLO";
import { HeroAwakeLO } from "./HeroAwakeLO";
import { HeroChallengeBuffLO } from "./HeroChallengeBuffLO";
import { HeroChallengeCreepLO } from "./HeroChallengeCreepLO";
import { HeroChallengePoolLO } from "./HeroChallengePoolLO";
import { HeroChallengeStageLO } from "./HeroChallengeStageLO";
import { HeroDermaLO } from "./HeroDermaLO";
import { HeroFosterLO } from "./HeroFosterLO";
import { HeroHandbookLO } from "./HeroHandbookLO";
import { HeroLevelDermaLO } from "./HeroLevelDermaLO";
import { HeroRollbackLO } from "./HeroRollbackLO";
import { HeroSectionLO } from "./HeroSectionLO";
import { HeroStarHandbookLO } from "./HeroStarHandbookLO";
import { HeroTransformLO } from "./HeroTransformLO";
import { HeroUpgradeCostsLO } from "./HeroUpgradeCostsLO";
import { HeroUpstarCostsLO } from "./HeroUpstarCostsLO";
import { HeroAltarOpenConsLO } from "./HeroAltarOpenConsLO";
import { HonorOrderLevelLO } from "./HonorOrderLevelLO";
import { ItemLO } from "./ItemLO";
import { ItemTypeLO } from "./ItemTypeLO";
import { MagicalLO } from "./MagicalLO";
import { MagicalArtifactUpgradeLO } from "./MagicalArtifactUpgradeLO";
import { MagicalExtremeLO } from "./MagicalExtremeLO";
import { MagicalPoolLO } from "./MagicalPoolLO";
import { MagicalPositionAttrLO } from "./MagicalPositionAttrLO";
import { MagicalReformStarLO } from "./MagicalReformStarLO";
import { MagicalSectionLO } from "./MagicalSectionLO";
import { MagicalSkillMapLO } from "./MagicalSkillMapLO";
import { MagicalUpgradeLO } from "./MagicalUpgradeLO";
import { MagicalUpstarLO } from "./MagicalUpstarLO";
import { MailLO } from "./MailLO";
import { MainWayLO } from "./MainWayLO";
import { MinigameLO } from "./MinigameLO";
import { MiniGameLineLO } from "./MiniGameLineLO";
import { MiniGameMatch3MapLO } from "./MiniGameMatch3MapLO";
import { MiniGamePipeLevelLO } from "./MiniGamePipeLevelLO";
import { MiniGameSaveGoatMapLO } from "./MiniGameSaveGoatMapLO";
import { ModuleHelpLO } from "./ModuleHelpLO";
import { ModuleOpenLO } from "./ModuleOpenLO";
import { NameLO } from "./NameLO";
import { NewMagpieEventLO } from "./NewMagpieEventLO";
import { NewMagpieLayerLO } from "./NewMagpieLayerLO";
import { NihilityLO } from "./NihilityLO";
import { OperationLO } from "./OperationLO";
import { PlatformGiftLO } from "./PlatformGiftLO";
import { PlayerLevelUpgradeLO } from "./PlayerLevelUpgradeLO";
import { ProfBossLO } from "./ProfBossLO";
import { ProfPagodaLO } from "./ProfPagodaLO";
import { ProfPagodaTeam1LO } from "./ProfPagodaTeam1LO";
import { ProfPagodaTeam2LO } from "./ProfPagodaTeam2LO";
import { ProfPagodaTeam3LO } from "./ProfPagodaTeam3LO";
import { PropertyColorLO } from "./PropertyColorLO";
import { PublicBuyCostLO } from "./PublicBuyCostLO";
import { QualifyingBattleTimesLO } from "./QualifyingBattleTimesLO";
import { QualifyingHLevelLO } from "./QualifyingHLevelLO";
import { QualifyingIsRewardLO } from "./QualifyingIsRewardLO";
import { QualifyingLevelLO } from "./QualifyingLevelLO";
import { RankServersLO } from "./RankServersLO";
import { RankingRewardLO } from "./RankingRewardLO";
import { RechargeLevelLO } from "./RechargeLevelLO";
import { RefreshShopLO } from "./RefreshShopLO";
import { RefreshShopPokemonLO } from "./RefreshShopPokemonLO";
import { RelationRewardLO } from "./RelationRewardLO";
import { ResChangeLO } from "./ResChangeLO";
import { RuneLO } from "./RuneLO";
import { RuneCombineLO } from "./RuneCombineLO";
import { RuneSuitLO } from "./RuneSuitLO";
import { RuneUnlockLO } from "./RuneUnlockLO";
import { SecondAchievementLevelLO } from "./SecondAchievementLevelLO";
import { SecondAchievementTaskLO } from "./SecondAchievementTaskLO";
import { ServerBossBossLO } from "./ServerBossBossLO";
import { ServerBossTargetLO } from "./ServerBossTargetLO";
import { ShopLO } from "./ShopLO";
import { ShopWorkLO } from "./ShopWorkLO";
import { SkillBaseLO } from "./SkillBaseLO";
import { SkillEffectLO } from "./SkillEffectLO";
import { SoulJadeLO } from "./SoulJadeLO";
import { SoulJadeUnlockLO } from "./SoulJadeUnlockLO";
import { SoulJadeUpgradeLO } from "./SoulJadeUpgradeLO";
import { StaircaseTowerLO } from "./StaircaseTowerLO";
import { StorySubLO } from "./StorySubLO";
import { SummonerDermaLO } from "./SummonerDermaLO";
import { SummonerDestinyLO } from "./SummonerDestinyLO";
import { SummonerFrameLO } from "./SummonerFrameLO";
import { SummonerTitleLO } from "./SummonerTitleLO";
import { SummonerUpGradeLO } from "./SummonerUpGradeLO";
import { SummonerUpSectionLO } from "./SummonerUpSectionLO";
import { TargetRewardsLO } from "./TargetRewardsLO";
import { TargetTaskChapterLO } from "./TargetTaskChapterLO";
import { TaskLO } from "./TaskLO";
import { TeamExpeditionLO } from "./TeamExpeditionLO";
import { TitleLO } from "./TitleLO";
import { TouchGoldHandRewardsLO } from "./TouchGoldHandRewardsLO";
import { TowerLO } from "./TowerLO";
import { ToyMakerEntryLO } from "./ToyMakerEntryLO";
import { ToyMakerGradeLO } from "./ToyMakerGradeLO";
import { ToyMakerPoolLO } from "./ToyMakerPoolLO";
import { TrialBossBossLO } from "./TrialBossBossLO";
import { TrialBossTargetLO } from "./TrialBossTargetLO";
import { UnlockLO } from "./UnlockLO";
import { VehiclesLO } from "./VehiclesLO";
import { VehiclesRefineLO } from "./VehiclesRefineLO";
import { VehiclesSectionLO } from "./VehiclesSectionLO";
import { VehiclesUpgradeLO } from "./VehiclesUpgradeLO";
import { VehiclesUpgradeTotalLO } from "./VehiclesUpgradeTotalLO";
import { VipLO } from "./VipLO";
import { VipUpgradeLO } from "./VipUpgradeLO";
import { VoidDungeonLO } from "./VoidDungeonLO";
import { VoidDungeonCreepLO } from "./VoidDungeonCreepLO";
import { VoidDungeonPoolLO } from "./VoidDungeonPoolLO";
import { WayLO } from "./WayLO";
import { WeekTaskBoxRewardLO } from "./WeekTaskBoxRewardLO";


export class ConfigParser extends Listener<ConifgParserEventType, ConfigParser>  implements ILateUpdate{
    public static version:number = 0;
    public static branch:string;
    private _dic:Dictionary<string, (buffer:BinaryReader, row:number, count:number, out?:ConfigParserOutVo)=>number>;
    private _doneHandler:()=>void;
    private _speed:number;
    private _minSpeed:number;
    private _buffer:BinaryReader;
    private _end:number;
    private _count:number;
    private _out:ConfigParserOutVo = new ConfigParserOutVo();
    private _fms:number = 0;
    private _maxDeltaTime:number = 0;

    private createLoDic(isDelay:boolean) {
        this._dic = new Dictionary<string, (buffer:BinaryReader, row:number, count:number, out:ConfigParserOutVo)=>number>();
		this._dic.add("NNoticeLO", isDelay ? NNoticeLO.init.bind(NNoticeLO) :NNoticeLO.parse.bind(NNoticeLO));
		this._dic.add("AbattoirHeroLO", isDelay ? AbattoirHeroLO.init.bind(AbattoirHeroLO) :AbattoirHeroLO.parse.bind(AbattoirHeroLO));
		this._dic.add("AbattoirRobotLO", isDelay ? AbattoirRobotLO.init.bind(AbattoirRobotLO) :AbattoirRobotLO.parse.bind(AbattoirRobotLO));
		this._dic.add("AbyssMazeLO", isDelay ? AbyssMazeLO.init.bind(AbyssMazeLO) :AbyssMazeLO.parse.bind(AbyssMazeLO));
		this._dic.add("AbyssMazeConditionLO", isDelay ? AbyssMazeConditionLO.init.bind(AbyssMazeConditionLO) :AbyssMazeConditionLO.parse.bind(AbyssMazeConditionLO));
		this._dic.add("AbyssMazeLimitLO", isDelay ? AbyssMazeLimitLO.init.bind(AbyssMazeLimitLO) :AbyssMazeLimitLO.parse.bind(AbyssMazeLimitLO));
		this._dic.add("AbyssMazeEventLO", isDelay ? AbyssMazeEventLO.init.bind(AbyssMazeEventLO) :AbyssMazeEventLO.parse.bind(AbyssMazeEventLO));
		this._dic.add("ActivityCopyLO", isDelay ? ActivityCopyLO.init.bind(ActivityCopyLO) :ActivityCopyLO.parse.bind(ActivityCopyLO));
		this._dic.add("ActivityElementLO", isDelay ? ActivityElementLO.init.bind(ActivityElementLO) :ActivityElementLO.parse.bind(ActivityElementLO));
		this._dic.add("ActivityImgLO", isDelay ? ActivityImgLO.init.bind(ActivityImgLO) :ActivityImgLO.parse.bind(ActivityImgLO));
		this._dic.add("ActivityTaskLO", isDelay ? ActivityTaskLO.init.bind(ActivityTaskLO) :ActivityTaskLO.parse.bind(ActivityTaskLO));
		this._dic.add("ArenaChallengeRewardLO", isDelay ? ArenaChallengeRewardLO.init.bind(ArenaChallengeRewardLO) :ArenaChallengeRewardLO.parse.bind(ArenaChallengeRewardLO));
		this._dic.add("ArenaHRankRewardLO", isDelay ? ArenaHRankRewardLO.init.bind(ArenaHRankRewardLO) :ArenaHRankRewardLO.parse.bind(ArenaHRankRewardLO));
		this._dic.add("ArenaRankRewardLO", isDelay ? ArenaRankRewardLO.init.bind(ArenaRankRewardLO) :ArenaRankRewardLO.parse.bind(ArenaRankRewardLO));
		this._dic.add("ArenaRewardsLO", isDelay ? ArenaRewardsLO.init.bind(ArenaRewardsLO) :ArenaRewardsLO.parse.bind(ArenaRewardsLO));
		this._dic.add("AttributeDescLO", isDelay ? AttributeDescLO.init.bind(AttributeDescLO) :AttributeDescLO.parse.bind(AttributeDescLO));
		this._dic.add("AvatarLO", isDelay ? AvatarLO.init.bind(AvatarLO) :AvatarLO.parse.bind(AvatarLO));
		this._dic.add("BroadcastLO", isDelay ? BroadcastLO.init.bind(BroadcastLO) :BroadcastLO.parse.bind(BroadcastLO));
		this._dic.add("BroadcastLinkLO", isDelay ? BroadcastLinkLO.init.bind(BroadcastLinkLO) :BroadcastLinkLO.parse.bind(BroadcastLinkLO));
		this._dic.add("BroadcastSentencesLO", isDelay ? BroadcastSentencesLO.init.bind(BroadcastSentencesLO) :BroadcastSentencesLO.parse.bind(BroadcastSentencesLO));
		this._dic.add("BuffLO", isDelay ? BuffLO.init.bind(BuffLO) :BuffLO.parse.bind(BuffLO));
		this._dic.add("BuffResLO", isDelay ? BuffResLO.init.bind(BuffResLO) :BuffResLO.parse.bind(BuffResLO));
		this._dic.add("CanyonLO", isDelay ? CanyonLO.init.bind(CanyonLO) :CanyonLO.parse.bind(CanyonLO));
		this._dic.add("CanyonAchievementLO", isDelay ? CanyonAchievementLO.init.bind(CanyonAchievementLO) :CanyonAchievementLO.parse.bind(CanyonAchievementLO));
		this._dic.add("CanyonBuffPoolLO", isDelay ? CanyonBuffPoolLO.init.bind(CanyonBuffPoolLO) :CanyonBuffPoolLO.parse.bind(CanyonBuffPoolLO));
		this._dic.add("CanyonLevelLO", isDelay ? CanyonLevelLO.init.bind(CanyonLevelLO) :CanyonLevelLO.parse.bind(CanyonLevelLO));
		this._dic.add("ChampionLO", isDelay ? ChampionLO.init.bind(ChampionLO) :ChampionLO.parse.bind(ChampionLO));
		this._dic.add("ConstTestLO", isDelay ? ConstTestLO.init.bind(ConstTestLO) :ConstTestLO.parse.bind(ConstTestLO));
		this._dic.add("CreepLO", isDelay ? CreepLO.init.bind(CreepLO) :CreepLO.parse.bind(CreepLO));
		this._dic.add("CreepFactorLO", isDelay ? CreepFactorLO.init.bind(CreepFactorLO) :CreepFactorLO.parse.bind(CreepFactorLO));
		this._dic.add("CreepLevelLO", isDelay ? CreepLevelLO.init.bind(CreepLevelLO) :CreepLevelLO.parse.bind(CreepLevelLO));
		this._dic.add("CrystalTowerLO", isDelay ? CrystalTowerLO.init.bind(CrystalTowerLO) :CrystalTowerLO.parse.bind(CrystalTowerLO));
		this._dic.add("CrystalTowerTargetLO", isDelay ? CrystalTowerTargetLO.init.bind(CrystalTowerTargetLO) :CrystalTowerTargetLO.parse.bind(CrystalTowerTargetLO));
		this._dic.add("CycleActivityLO", isDelay ? CycleActivityLO.init.bind(CycleActivityLO) :CycleActivityLO.parse.bind(CycleActivityLO));
		this._dic.add("DailyFortressLO", isDelay ? DailyFortressLO.init.bind(DailyFortressLO) :DailyFortressLO.parse.bind(DailyFortressLO));
		this._dic.add("DailyStageLO", isDelay ? DailyStageLO.init.bind(DailyStageLO) :DailyStageLO.parse.bind(DailyStageLO));
		this._dic.add("DailyFortressChapterLO", isDelay ? DailyFortressChapterLO.init.bind(DailyFortressChapterLO) :DailyFortressChapterLO.parse.bind(DailyFortressChapterLO));
		this._dic.add("DailyFortressStageLO", isDelay ? DailyFortressStageLO.init.bind(DailyFortressStageLO) :DailyFortressStageLO.parse.bind(DailyFortressStageLO));
		this._dic.add("DailyTaskBoxRewardLO", isDelay ? DailyTaskBoxRewardLO.init.bind(DailyTaskBoxRewardLO) :DailyTaskBoxRewardLO.parse.bind(DailyTaskBoxRewardLO));
		this._dic.add("EightDiagramAttrAddLO", isDelay ? EightDiagramAttrAddLO.init.bind(EightDiagramAttrAddLO) :EightDiagramAttrAddLO.parse.bind(EightDiagramAttrAddLO));
		this._dic.add("EightDiagramBoxLO", isDelay ? EightDiagramBoxLO.init.bind(EightDiagramBoxLO) :EightDiagramBoxLO.parse.bind(EightDiagramBoxLO));
		this._dic.add("EightDiagramBuildingLO", isDelay ? EightDiagramBuildingLO.init.bind(EightDiagramBuildingLO) :EightDiagramBuildingLO.parse.bind(EightDiagramBuildingLO));
		this._dic.add("EightDiagramChapterLO", isDelay ? EightDiagramChapterLO.init.bind(EightDiagramChapterLO) :EightDiagramChapterLO.parse.bind(EightDiagramChapterLO));
		this._dic.add("EightDiagramCreepLO", isDelay ? EightDiagramCreepLO.init.bind(EightDiagramCreepLO) :EightDiagramCreepLO.parse.bind(EightDiagramCreepLO));
		this._dic.add("EightDiagramFeatureLO", isDelay ? EightDiagramFeatureLO.init.bind(EightDiagramFeatureLO) :EightDiagramFeatureLO.parse.bind(EightDiagramFeatureLO));
		this._dic.add("EightDiagramFeatureUpgradeLO", isDelay ? EightDiagramFeatureUpgradeLO.init.bind(EightDiagramFeatureUpgradeLO) :EightDiagramFeatureUpgradeLO.parse.bind(EightDiagramFeatureUpgradeLO));
		this._dic.add("EightDiagramItemLO", isDelay ? EightDiagramItemLO.init.bind(EightDiagramItemLO) :EightDiagramItemLO.parse.bind(EightDiagramItemLO));
		this._dic.add("EightDiagramStageLO", isDelay ? EightDiagramStageLO.init.bind(EightDiagramStageLO) :EightDiagramStageLO.parse.bind(EightDiagramStageLO));
		this._dic.add("EliminationArenaConstLO", isDelay ? EliminationArenaConstLO.init.bind(EliminationArenaConstLO) :EliminationArenaConstLO.parse.bind(EliminationArenaConstLO));
		this._dic.add("EliminationArenaQuizLO", isDelay ? EliminationArenaQuizLO.init.bind(EliminationArenaQuizLO) :EliminationArenaQuizLO.parse.bind(EliminationArenaQuizLO));
		this._dic.add("EliminationArenaRuleLO", isDelay ? EliminationArenaRuleLO.init.bind(EliminationArenaRuleLO) :EliminationArenaRuleLO.parse.bind(EliminationArenaRuleLO));
		this._dic.add("EntranceTimeLO", isDelay ? EntranceTimeLO.init.bind(EntranceTimeLO) :EntranceTimeLO.parse.bind(EntranceTimeLO));
		this._dic.add("EquipLO", isDelay ? EquipLO.init.bind(EquipLO) :EquipLO.parse.bind(EquipLO));
		this._dic.add("EquipSuitLO", isDelay ? EquipSuitLO.init.bind(EquipSuitLO) :EquipSuitLO.parse.bind(EquipSuitLO));
		this._dic.add("EquipUpgradeCostsLO", isDelay ? EquipUpgradeCostsLO.init.bind(EquipUpgradeCostsLO) :EquipUpgradeCostsLO.parse.bind(EquipUpgradeCostsLO));
		this._dic.add("EquipUpsectionCostsLO", isDelay ? EquipUpsectionCostsLO.init.bind(EquipUpsectionCostsLO) :EquipUpsectionCostsLO.parse.bind(EquipUpsectionCostsLO));
		this._dic.add("FishLO", isDelay ? FishLO.init.bind(FishLO) :FishLO.parse.bind(FishLO));
		this._dic.add("FishColorLO", isDelay ? FishColorLO.init.bind(FishColorLO) :FishColorLO.parse.bind(FishColorLO));
		this._dic.add("FishEquipLO", isDelay ? FishEquipLO.init.bind(FishEquipLO) :FishEquipLO.parse.bind(FishEquipLO));
		this._dic.add("FishEquipUpgradeLO", isDelay ? FishEquipUpgradeLO.init.bind(FishEquipUpgradeLO) :FishEquipUpgradeLO.parse.bind(FishEquipUpgradeLO));
		this._dic.add("FishHandbookLO", isDelay ? FishHandbookLO.init.bind(FishHandbookLO) :FishHandbookLO.parse.bind(FishHandbookLO));
		this._dic.add("FishTypeLO", isDelay ? FishTypeLO.init.bind(FishTypeLO) :FishTypeLO.parse.bind(FishTypeLO));
		this._dic.add("FishingAttrDescLO", isDelay ? FishingAttrDescLO.init.bind(FishingAttrDescLO) :FishingAttrDescLO.parse.bind(FishingAttrDescLO));
		this._dic.add("FishingBoxProgressLO", isDelay ? FishingBoxProgressLO.init.bind(FishingBoxProgressLO) :FishingBoxProgressLO.parse.bind(FishingBoxProgressLO));
		this._dic.add("FishingBoxUpgradeLO", isDelay ? FishingBoxUpgradeLO.init.bind(FishingBoxUpgradeLO) :FishingBoxUpgradeLO.parse.bind(FishingBoxUpgradeLO));
		this._dic.add("FishingEscapeLO", isDelay ? FishingEscapeLO.init.bind(FishingEscapeLO) :FishingEscapeLO.parse.bind(FishingEscapeLO));
		this._dic.add("FishingExpLO", isDelay ? FishingExpLO.init.bind(FishingExpLO) :FishingExpLO.parse.bind(FishingExpLO));
		this._dic.add("FishingGroundLO", isDelay ? FishingGroundLO.init.bind(FishingGroundLO) :FishingGroundLO.parse.bind(FishingGroundLO));
		this._dic.add("FishingAttrPoolLO", isDelay ? FishingAttrPoolLO.init.bind(FishingAttrPoolLO) :FishingAttrPoolLO.parse.bind(FishingAttrPoolLO));
		this._dic.add("FishingColorPoolLO", isDelay ? FishingColorPoolLO.init.bind(FishingColorPoolLO) :FishingColorPoolLO.parse.bind(FishingColorPoolLO));
		this._dic.add("FishRandomOrderLO", isDelay ? FishRandomOrderLO.init.bind(FishRandomOrderLO) :FishRandomOrderLO.parse.bind(FishRandomOrderLO));
		this._dic.add("FishRandomStarLO", isDelay ? FishRandomStarLO.init.bind(FishRandomStarLO) :FishRandomStarLO.parse.bind(FishRandomStarLO));
		this._dic.add("FriendCansLO", isDelay ? FriendCansLO.init.bind(FriendCansLO) :FriendCansLO.parse.bind(FriendCansLO));
		this._dic.add("FriendPetInteractLO", isDelay ? FriendPetInteractLO.init.bind(FriendPetInteractLO) :FriendPetInteractLO.parse.bind(FriendPetInteractLO));
		this._dic.add("FriendPetMailLO", isDelay ? FriendPetMailLO.init.bind(FriendPetMailLO) :FriendPetMailLO.parse.bind(FriendPetMailLO));
		this._dic.add("FriendPetRecordLO", isDelay ? FriendPetRecordLO.init.bind(FriendPetRecordLO) :FriendPetRecordLO.parse.bind(FriendPetRecordLO));
		this._dic.add("FriendPetWorkEndLO", isDelay ? FriendPetWorkEndLO.init.bind(FriendPetWorkEndLO) :FriendPetWorkEndLO.parse.bind(FriendPetWorkEndLO));
		this._dic.add("GashaponEntryLO", isDelay ? GashaponEntryLO.init.bind(GashaponEntryLO) :GashaponEntryLO.parse.bind(GashaponEntryLO));
		this._dic.add("GashaponItemsLO", isDelay ? GashaponItemsLO.init.bind(GashaponItemsLO) :GashaponItemsLO.parse.bind(GashaponItemsLO));
		this._dic.add("GashaponTimesLO", isDelay ? GashaponTimesLO.init.bind(GashaponTimesLO) :GashaponTimesLO.parse.bind(GashaponTimesLO));
		this._dic.add("GiftLO", isDelay ? GiftLO.init.bind(GiftLO) :GiftLO.parse.bind(GiftLO));
		this._dic.add("GuideFlowLO", isDelay ? GuideFlowLO.init.bind(GuideFlowLO) :GuideFlowLO.parse.bind(GuideFlowLO));
		this._dic.add("GuideStepLO", isDelay ? GuideStepLO.init.bind(GuideStepLO) :GuideStepLO.parse.bind(GuideStepLO));
		this._dic.add("GuildAvatarLO", isDelay ? GuildAvatarLO.init.bind(GuildAvatarLO) :GuildAvatarLO.parse.bind(GuildAvatarLO));
		this._dic.add("GuildDailyActNumRewardLO", isDelay ? GuildDailyActNumRewardLO.init.bind(GuildDailyActNumRewardLO) :GuildDailyActNumRewardLO.parse.bind(GuildDailyActNumRewardLO));
		this._dic.add("GuildIconLO", isDelay ? GuildIconLO.init.bind(GuildIconLO) :GuildIconLO.parse.bind(GuildIconLO));
		this._dic.add("GuildLevelUpgradeLO", isDelay ? GuildLevelUpgradeLO.init.bind(GuildLevelUpgradeLO) :GuildLevelUpgradeLO.parse.bind(GuildLevelUpgradeLO));
		this._dic.add("GuildRandomNameLO", isDelay ? GuildRandomNameLO.init.bind(GuildRandomNameLO) :GuildRandomNameLO.parse.bind(GuildRandomNameLO));
		this._dic.add("GuildSkillLO", isDelay ? GuildSkillLO.init.bind(GuildSkillLO) :GuildSkillLO.parse.bind(GuildSkillLO));
		this._dic.add("GuildSkillResetLO", isDelay ? GuildSkillResetLO.init.bind(GuildSkillResetLO) :GuildSkillResetLO.parse.bind(GuildSkillResetLO));
		this._dic.add("GuildTranscriptLO", isDelay ? GuildTranscriptLO.init.bind(GuildTranscriptLO) :GuildTranscriptLO.parse.bind(GuildTranscriptLO));
		this._dic.add("GuildTranscriptRankingLO", isDelay ? GuildTranscriptRankingLO.init.bind(GuildTranscriptRankingLO) :GuildTranscriptRankingLO.parse.bind(GuildTranscriptRankingLO));
		this._dic.add("GuildWarBreakBloodLO", isDelay ? GuildWarBreakBloodLO.init.bind(GuildWarBreakBloodLO) :GuildWarBreakBloodLO.parse.bind(GuildWarBreakBloodLO));
		this._dic.add("GuildFortressAreaInfoLO", isDelay ? GuildFortressAreaInfoLO.init.bind(GuildFortressAreaInfoLO) :GuildFortressAreaInfoLO.parse.bind(GuildFortressAreaInfoLO));
		this._dic.add("GuildFortressGridInfoLO", isDelay ? GuildFortressGridInfoLO.init.bind(GuildFortressGridInfoLO) :GuildFortressGridInfoLO.parse.bind(GuildFortressGridInfoLO));
		this._dic.add("GuildFortressGridMonthInfoLO", isDelay ? GuildFortressGridMonthInfoLO.init.bind(GuildFortressGridMonthInfoLO) :GuildFortressGridMonthInfoLO.parse.bind(GuildFortressGridMonthInfoLO));
		this._dic.add("GuildFortressGridTypeLO", isDelay ? GuildFortressGridTypeLO.init.bind(GuildFortressGridTypeLO) :GuildFortressGridTypeLO.parse.bind(GuildFortressGridTypeLO));
		this._dic.add("GuildFortressMapContLO", isDelay ? GuildFortressMapContLO.init.bind(GuildFortressMapContLO) :GuildFortressMapContLO.parse.bind(GuildFortressMapContLO));
		this._dic.add("HaloLO", isDelay ? HaloLO.init.bind(HaloLO) :HaloLO.parse.bind(HaloLO));
		this._dic.add("HaloAttrSkillLO", isDelay ? HaloAttrSkillLO.init.bind(HaloAttrSkillLO) :HaloAttrSkillLO.parse.bind(HaloAttrSkillLO));
		this._dic.add("HaloBlessingLO", isDelay ? HaloBlessingLO.init.bind(HaloBlessingLO) :HaloBlessingLO.parse.bind(HaloBlessingLO));
		this._dic.add("HaloUpgradeLO", isDelay ? HaloUpgradeLO.init.bind(HaloUpgradeLO) :HaloUpgradeLO.parse.bind(HaloUpgradeLO));
		this._dic.add("HaloUpgradeTotalLO", isDelay ? HaloUpgradeTotalLO.init.bind(HaloUpgradeTotalLO) :HaloUpgradeTotalLO.parse.bind(HaloUpgradeTotalLO));
		this._dic.add("HaloUpstarLO", isDelay ? HaloUpstarLO.init.bind(HaloUpstarLO) :HaloUpstarLO.parse.bind(HaloUpstarLO));
		this._dic.add("HangUpLO", isDelay ? HangUpLO.init.bind(HangUpLO) :HangUpLO.parse.bind(HangUpLO));
		this._dic.add("HangUpChapterLO", isDelay ? HangUpChapterLO.init.bind(HangUpChapterLO) :HangUpChapterLO.parse.bind(HangUpChapterLO));
		this._dic.add("HangUpCreepLO", isDelay ? HangUpCreepLO.init.bind(HangUpCreepLO) :HangUpCreepLO.parse.bind(HangUpCreepLO));
		this._dic.add("HangUpTurretLO", isDelay ? HangUpTurretLO.init.bind(HangUpTurretLO) :HangUpTurretLO.parse.bind(HangUpTurretLO));
		this._dic.add("HangUpCompetitionLO", isDelay ? HangUpCompetitionLO.init.bind(HangUpCompetitionLO) :HangUpCompetitionLO.parse.bind(HangUpCompetitionLO));
		this._dic.add("HangUpCompetitionChapterLO", isDelay ? HangUpCompetitionChapterLO.init.bind(HangUpCompetitionChapterLO) :HangUpCompetitionChapterLO.parse.bind(HangUpCompetitionChapterLO));
		this._dic.add("HangUpCompetitionCreepLO", isDelay ? HangUpCompetitionCreepLO.init.bind(HangUpCompetitionCreepLO) :HangUpCompetitionCreepLO.parse.bind(HangUpCompetitionCreepLO));
		this._dic.add("HangUpCompetitionEncounterLO", isDelay ? HangUpCompetitionEncounterLO.init.bind(HangUpCompetitionEncounterLO) :HangUpCompetitionEncounterLO.parse.bind(HangUpCompetitionEncounterLO));
		this._dic.add("HangUpCompetitionInspireLO", isDelay ? HangUpCompetitionInspireLO.init.bind(HangUpCompetitionInspireLO) :HangUpCompetitionInspireLO.parse.bind(HangUpCompetitionInspireLO));
		this._dic.add("HangUpCompetitionTurretLO", isDelay ? HangUpCompetitionTurretLO.init.bind(HangUpCompetitionTurretLO) :HangUpCompetitionTurretLO.parse.bind(HangUpCompetitionTurretLO));
		this._dic.add("HeroLO", isDelay ? HeroLO.init.bind(HeroLO) :HeroLO.parse.bind(HeroLO));
		this._dic.add("HeroArtifactLO", isDelay ? HeroArtifactLO.init.bind(HeroArtifactLO) :HeroArtifactLO.parse.bind(HeroArtifactLO));
		this._dic.add("HeroArtifactBaptizeLO", isDelay ? HeroArtifactBaptizeLO.init.bind(HeroArtifactBaptizeLO) :HeroArtifactBaptizeLO.parse.bind(HeroArtifactBaptizeLO));
		this._dic.add("HeroArtifactExplainLO", isDelay ? HeroArtifactExplainLO.init.bind(HeroArtifactExplainLO) :HeroArtifactExplainLO.parse.bind(HeroArtifactExplainLO));
		this._dic.add("HeroArtifactSectionLO", isDelay ? HeroArtifactSectionLO.init.bind(HeroArtifactSectionLO) :HeroArtifactSectionLO.parse.bind(HeroArtifactSectionLO));
		this._dic.add("HeroArtifactUpgradeLO", isDelay ? HeroArtifactUpgradeLO.init.bind(HeroArtifactUpgradeLO) :HeroArtifactUpgradeLO.parse.bind(HeroArtifactUpgradeLO));
		this._dic.add("HeroAwakeLO", isDelay ? HeroAwakeLO.init.bind(HeroAwakeLO) :HeroAwakeLO.parse.bind(HeroAwakeLO));
		this._dic.add("HeroChallengeBuffLO", isDelay ? HeroChallengeBuffLO.init.bind(HeroChallengeBuffLO) :HeroChallengeBuffLO.parse.bind(HeroChallengeBuffLO));
		this._dic.add("HeroChallengeCreepLO", isDelay ? HeroChallengeCreepLO.init.bind(HeroChallengeCreepLO) :HeroChallengeCreepLO.parse.bind(HeroChallengeCreepLO));
		this._dic.add("HeroChallengePoolLO", isDelay ? HeroChallengePoolLO.init.bind(HeroChallengePoolLO) :HeroChallengePoolLO.parse.bind(HeroChallengePoolLO));
		this._dic.add("HeroChallengeStageLO", isDelay ? HeroChallengeStageLO.init.bind(HeroChallengeStageLO) :HeroChallengeStageLO.parse.bind(HeroChallengeStageLO));
		this._dic.add("HeroDermaLO", isDelay ? HeroDermaLO.init.bind(HeroDermaLO) :HeroDermaLO.parse.bind(HeroDermaLO));
		this._dic.add("HeroFosterLO", isDelay ? HeroFosterLO.init.bind(HeroFosterLO) :HeroFosterLO.parse.bind(HeroFosterLO));
		this._dic.add("HeroHandbookLO", isDelay ? HeroHandbookLO.init.bind(HeroHandbookLO) :HeroHandbookLO.parse.bind(HeroHandbookLO));
		this._dic.add("HeroLevelDermaLO", isDelay ? HeroLevelDermaLO.init.bind(HeroLevelDermaLO) :HeroLevelDermaLO.parse.bind(HeroLevelDermaLO));
		this._dic.add("HeroRollbackLO", isDelay ? HeroRollbackLO.init.bind(HeroRollbackLO) :HeroRollbackLO.parse.bind(HeroRollbackLO));
		this._dic.add("HeroSectionLO", isDelay ? HeroSectionLO.init.bind(HeroSectionLO) :HeroSectionLO.parse.bind(HeroSectionLO));
		this._dic.add("HeroStarHandbookLO", isDelay ? HeroStarHandbookLO.init.bind(HeroStarHandbookLO) :HeroStarHandbookLO.parse.bind(HeroStarHandbookLO));
		this._dic.add("HeroTransformLO", isDelay ? HeroTransformLO.init.bind(HeroTransformLO) :HeroTransformLO.parse.bind(HeroTransformLO));
		this._dic.add("HeroUpgradeCostsLO", isDelay ? HeroUpgradeCostsLO.init.bind(HeroUpgradeCostsLO) :HeroUpgradeCostsLO.parse.bind(HeroUpgradeCostsLO));
		this._dic.add("HeroUpstarCostsLO", isDelay ? HeroUpstarCostsLO.init.bind(HeroUpstarCostsLO) :HeroUpstarCostsLO.parse.bind(HeroUpstarCostsLO));
		this._dic.add("HeroAltarOpenConsLO", isDelay ? HeroAltarOpenConsLO.init.bind(HeroAltarOpenConsLO) :HeroAltarOpenConsLO.parse.bind(HeroAltarOpenConsLO));
		this._dic.add("HonorOrderLevelLO", isDelay ? HonorOrderLevelLO.init.bind(HonorOrderLevelLO) :HonorOrderLevelLO.parse.bind(HonorOrderLevelLO));
		this._dic.add("ItemLO", isDelay ? ItemLO.init.bind(ItemLO) :ItemLO.parse.bind(ItemLO));
		this._dic.add("ItemTypeLO", isDelay ? ItemTypeLO.init.bind(ItemTypeLO) :ItemTypeLO.parse.bind(ItemTypeLO));
		this._dic.add("MagicalLO", isDelay ? MagicalLO.init.bind(MagicalLO) :MagicalLO.parse.bind(MagicalLO));
		this._dic.add("MagicalArtifactUpgradeLO", isDelay ? MagicalArtifactUpgradeLO.init.bind(MagicalArtifactUpgradeLO) :MagicalArtifactUpgradeLO.parse.bind(MagicalArtifactUpgradeLO));
		this._dic.add("MagicalExtremeLO", isDelay ? MagicalExtremeLO.init.bind(MagicalExtremeLO) :MagicalExtremeLO.parse.bind(MagicalExtremeLO));
		this._dic.add("MagicalPoolLO", isDelay ? MagicalPoolLO.init.bind(MagicalPoolLO) :MagicalPoolLO.parse.bind(MagicalPoolLO));
		this._dic.add("MagicalPositionAttrLO", isDelay ? MagicalPositionAttrLO.init.bind(MagicalPositionAttrLO) :MagicalPositionAttrLO.parse.bind(MagicalPositionAttrLO));
		this._dic.add("MagicalReformStarLO", isDelay ? MagicalReformStarLO.init.bind(MagicalReformStarLO) :MagicalReformStarLO.parse.bind(MagicalReformStarLO));
		this._dic.add("MagicalSectionLO", isDelay ? MagicalSectionLO.init.bind(MagicalSectionLO) :MagicalSectionLO.parse.bind(MagicalSectionLO));
		this._dic.add("MagicalSkillMapLO", isDelay ? MagicalSkillMapLO.init.bind(MagicalSkillMapLO) :MagicalSkillMapLO.parse.bind(MagicalSkillMapLO));
		this._dic.add("MagicalUpgradeLO", isDelay ? MagicalUpgradeLO.init.bind(MagicalUpgradeLO) :MagicalUpgradeLO.parse.bind(MagicalUpgradeLO));
		this._dic.add("MagicalUpstarLO", isDelay ? MagicalUpstarLO.init.bind(MagicalUpstarLO) :MagicalUpstarLO.parse.bind(MagicalUpstarLO));
		this._dic.add("MailLO", isDelay ? MailLO.init.bind(MailLO) :MailLO.parse.bind(MailLO));
		this._dic.add("MainWayLO", isDelay ? MainWayLO.init.bind(MainWayLO) :MainWayLO.parse.bind(MainWayLO));
		this._dic.add("MinigameLO", isDelay ? MinigameLO.init.bind(MinigameLO) :MinigameLO.parse.bind(MinigameLO));
		this._dic.add("MiniGameLineLO", isDelay ? MiniGameLineLO.init.bind(MiniGameLineLO) :MiniGameLineLO.parse.bind(MiniGameLineLO));
		this._dic.add("MiniGameMatch3MapLO", isDelay ? MiniGameMatch3MapLO.init.bind(MiniGameMatch3MapLO) :MiniGameMatch3MapLO.parse.bind(MiniGameMatch3MapLO));
		this._dic.add("MiniGamePipeLevelLO", isDelay ? MiniGamePipeLevelLO.init.bind(MiniGamePipeLevelLO) :MiniGamePipeLevelLO.parse.bind(MiniGamePipeLevelLO));
		this._dic.add("MiniGameSaveGoatMapLO", isDelay ? MiniGameSaveGoatMapLO.init.bind(MiniGameSaveGoatMapLO) :MiniGameSaveGoatMapLO.parse.bind(MiniGameSaveGoatMapLO));
		this._dic.add("ModuleHelpLO", isDelay ? ModuleHelpLO.init.bind(ModuleHelpLO) :ModuleHelpLO.parse.bind(ModuleHelpLO));
		this._dic.add("ModuleOpenLO", isDelay ? ModuleOpenLO.init.bind(ModuleOpenLO) :ModuleOpenLO.parse.bind(ModuleOpenLO));
		this._dic.add("NameLO", isDelay ? NameLO.init.bind(NameLO) :NameLO.parse.bind(NameLO));
		this._dic.add("NewMagpieEventLO", isDelay ? NewMagpieEventLO.init.bind(NewMagpieEventLO) :NewMagpieEventLO.parse.bind(NewMagpieEventLO));
		this._dic.add("NewMagpieLayerLO", isDelay ? NewMagpieLayerLO.init.bind(NewMagpieLayerLO) :NewMagpieLayerLO.parse.bind(NewMagpieLayerLO));
		this._dic.add("NihilityLO", isDelay ? NihilityLO.init.bind(NihilityLO) :NihilityLO.parse.bind(NihilityLO));
		this._dic.add("OperationLO", isDelay ? OperationLO.init.bind(OperationLO) :OperationLO.parse.bind(OperationLO));
		this._dic.add("PlatformGiftLO", isDelay ? PlatformGiftLO.init.bind(PlatformGiftLO) :PlatformGiftLO.parse.bind(PlatformGiftLO));
		this._dic.add("PlayerLevelUpgradeLO", isDelay ? PlayerLevelUpgradeLO.init.bind(PlayerLevelUpgradeLO) :PlayerLevelUpgradeLO.parse.bind(PlayerLevelUpgradeLO));
		this._dic.add("ProfBossLO", isDelay ? ProfBossLO.init.bind(ProfBossLO) :ProfBossLO.parse.bind(ProfBossLO));
		this._dic.add("ProfPagodaLO", isDelay ? ProfPagodaLO.init.bind(ProfPagodaLO) :ProfPagodaLO.parse.bind(ProfPagodaLO));
		this._dic.add("ProfPagodaTeam1LO", isDelay ? ProfPagodaTeam1LO.init.bind(ProfPagodaTeam1LO) :ProfPagodaTeam1LO.parse.bind(ProfPagodaTeam1LO));
		this._dic.add("ProfPagodaTeam2LO", isDelay ? ProfPagodaTeam2LO.init.bind(ProfPagodaTeam2LO) :ProfPagodaTeam2LO.parse.bind(ProfPagodaTeam2LO));
		this._dic.add("ProfPagodaTeam3LO", isDelay ? ProfPagodaTeam3LO.init.bind(ProfPagodaTeam3LO) :ProfPagodaTeam3LO.parse.bind(ProfPagodaTeam3LO));
		this._dic.add("PropertyColorLO", isDelay ? PropertyColorLO.init.bind(PropertyColorLO) :PropertyColorLO.parse.bind(PropertyColorLO));
		this._dic.add("PublicBuyCostLO", isDelay ? PublicBuyCostLO.init.bind(PublicBuyCostLO) :PublicBuyCostLO.parse.bind(PublicBuyCostLO));
		this._dic.add("QualifyingBattleTimesLO", isDelay ? QualifyingBattleTimesLO.init.bind(QualifyingBattleTimesLO) :QualifyingBattleTimesLO.parse.bind(QualifyingBattleTimesLO));
		this._dic.add("QualifyingHLevelLO", isDelay ? QualifyingHLevelLO.init.bind(QualifyingHLevelLO) :QualifyingHLevelLO.parse.bind(QualifyingHLevelLO));
		this._dic.add("QualifyingIsRewardLO", isDelay ? QualifyingIsRewardLO.init.bind(QualifyingIsRewardLO) :QualifyingIsRewardLO.parse.bind(QualifyingIsRewardLO));
		this._dic.add("QualifyingLevelLO", isDelay ? QualifyingLevelLO.init.bind(QualifyingLevelLO) :QualifyingLevelLO.parse.bind(QualifyingLevelLO));
		this._dic.add("RankServersLO", isDelay ? RankServersLO.init.bind(RankServersLO) :RankServersLO.parse.bind(RankServersLO));
		this._dic.add("RankingRewardLO", isDelay ? RankingRewardLO.init.bind(RankingRewardLO) :RankingRewardLO.parse.bind(RankingRewardLO));
		this._dic.add("RechargeLevelLO", isDelay ? RechargeLevelLO.init.bind(RechargeLevelLO) :RechargeLevelLO.parse.bind(RechargeLevelLO));
		this._dic.add("RefreshShopLO", isDelay ? RefreshShopLO.init.bind(RefreshShopLO) :RefreshShopLO.parse.bind(RefreshShopLO));
		this._dic.add("RefreshShopPokemonLO", isDelay ? RefreshShopPokemonLO.init.bind(RefreshShopPokemonLO) :RefreshShopPokemonLO.parse.bind(RefreshShopPokemonLO));
		this._dic.add("RelationRewardLO", isDelay ? RelationRewardLO.init.bind(RelationRewardLO) :RelationRewardLO.parse.bind(RelationRewardLO));
		this._dic.add("ResChangeLO", isDelay ? ResChangeLO.init.bind(ResChangeLO) :ResChangeLO.parse.bind(ResChangeLO));
		this._dic.add("RuneLO", isDelay ? RuneLO.init.bind(RuneLO) :RuneLO.parse.bind(RuneLO));
		this._dic.add("RuneCombineLO", isDelay ? RuneCombineLO.init.bind(RuneCombineLO) :RuneCombineLO.parse.bind(RuneCombineLO));
		this._dic.add("RuneSuitLO", isDelay ? RuneSuitLO.init.bind(RuneSuitLO) :RuneSuitLO.parse.bind(RuneSuitLO));
		this._dic.add("RuneUnlockLO", isDelay ? RuneUnlockLO.init.bind(RuneUnlockLO) :RuneUnlockLO.parse.bind(RuneUnlockLO));
		this._dic.add("SecondAchievementLevelLO", isDelay ? SecondAchievementLevelLO.init.bind(SecondAchievementLevelLO) :SecondAchievementLevelLO.parse.bind(SecondAchievementLevelLO));
		this._dic.add("SecondAchievementTaskLO", isDelay ? SecondAchievementTaskLO.init.bind(SecondAchievementTaskLO) :SecondAchievementTaskLO.parse.bind(SecondAchievementTaskLO));
		this._dic.add("ServerBossBossLO", isDelay ? ServerBossBossLO.init.bind(ServerBossBossLO) :ServerBossBossLO.parse.bind(ServerBossBossLO));
		this._dic.add("ServerBossTargetLO", isDelay ? ServerBossTargetLO.init.bind(ServerBossTargetLO) :ServerBossTargetLO.parse.bind(ServerBossTargetLO));
		this._dic.add("ShopLO", isDelay ? ShopLO.init.bind(ShopLO) :ShopLO.parse.bind(ShopLO));
		this._dic.add("ShopWorkLO", isDelay ? ShopWorkLO.init.bind(ShopWorkLO) :ShopWorkLO.parse.bind(ShopWorkLO));
		this._dic.add("SkillBaseLO", isDelay ? SkillBaseLO.init.bind(SkillBaseLO) :SkillBaseLO.parse.bind(SkillBaseLO));
		this._dic.add("SkillEffectLO", isDelay ? SkillEffectLO.init.bind(SkillEffectLO) :SkillEffectLO.parse.bind(SkillEffectLO));
		this._dic.add("SoulJadeLO", isDelay ? SoulJadeLO.init.bind(SoulJadeLO) :SoulJadeLO.parse.bind(SoulJadeLO));
		this._dic.add("SoulJadeUnlockLO", isDelay ? SoulJadeUnlockLO.init.bind(SoulJadeUnlockLO) :SoulJadeUnlockLO.parse.bind(SoulJadeUnlockLO));
		this._dic.add("SoulJadeUpgradeLO", isDelay ? SoulJadeUpgradeLO.init.bind(SoulJadeUpgradeLO) :SoulJadeUpgradeLO.parse.bind(SoulJadeUpgradeLO));
		this._dic.add("StaircaseTowerLO", isDelay ? StaircaseTowerLO.init.bind(StaircaseTowerLO) :StaircaseTowerLO.parse.bind(StaircaseTowerLO));
		this._dic.add("StorySubLO", isDelay ? StorySubLO.init.bind(StorySubLO) :StorySubLO.parse.bind(StorySubLO));
		this._dic.add("SummonerDermaLO", isDelay ? SummonerDermaLO.init.bind(SummonerDermaLO) :SummonerDermaLO.parse.bind(SummonerDermaLO));
		this._dic.add("SummonerDestinyLO", isDelay ? SummonerDestinyLO.init.bind(SummonerDestinyLO) :SummonerDestinyLO.parse.bind(SummonerDestinyLO));
		this._dic.add("SummonerFrameLO", isDelay ? SummonerFrameLO.init.bind(SummonerFrameLO) :SummonerFrameLO.parse.bind(SummonerFrameLO));
		this._dic.add("SummonerTitleLO", isDelay ? SummonerTitleLO.init.bind(SummonerTitleLO) :SummonerTitleLO.parse.bind(SummonerTitleLO));
		this._dic.add("SummonerUpGradeLO", isDelay ? SummonerUpGradeLO.init.bind(SummonerUpGradeLO) :SummonerUpGradeLO.parse.bind(SummonerUpGradeLO));
		this._dic.add("SummonerUpSectionLO", isDelay ? SummonerUpSectionLO.init.bind(SummonerUpSectionLO) :SummonerUpSectionLO.parse.bind(SummonerUpSectionLO));
		this._dic.add("TargetRewardsLO", isDelay ? TargetRewardsLO.init.bind(TargetRewardsLO) :TargetRewardsLO.parse.bind(TargetRewardsLO));
		this._dic.add("TargetTaskChapterLO", isDelay ? TargetTaskChapterLO.init.bind(TargetTaskChapterLO) :TargetTaskChapterLO.parse.bind(TargetTaskChapterLO));
		this._dic.add("TaskLO", isDelay ? TaskLO.init.bind(TaskLO) :TaskLO.parse.bind(TaskLO));
		this._dic.add("TeamExpeditionLO", isDelay ? TeamExpeditionLO.init.bind(TeamExpeditionLO) :TeamExpeditionLO.parse.bind(TeamExpeditionLO));
		this._dic.add("TitleLO", isDelay ? TitleLO.init.bind(TitleLO) :TitleLO.parse.bind(TitleLO));
		this._dic.add("TouchGoldHandRewardsLO", isDelay ? TouchGoldHandRewardsLO.init.bind(TouchGoldHandRewardsLO) :TouchGoldHandRewardsLO.parse.bind(TouchGoldHandRewardsLO));
		this._dic.add("TowerLO", isDelay ? TowerLO.init.bind(TowerLO) :TowerLO.parse.bind(TowerLO));
		this._dic.add("ToyMakerEntryLO", isDelay ? ToyMakerEntryLO.init.bind(ToyMakerEntryLO) :ToyMakerEntryLO.parse.bind(ToyMakerEntryLO));
		this._dic.add("ToyMakerGradeLO", isDelay ? ToyMakerGradeLO.init.bind(ToyMakerGradeLO) :ToyMakerGradeLO.parse.bind(ToyMakerGradeLO));
		this._dic.add("ToyMakerPoolLO", isDelay ? ToyMakerPoolLO.init.bind(ToyMakerPoolLO) :ToyMakerPoolLO.parse.bind(ToyMakerPoolLO));
		this._dic.add("TrialBossBossLO", isDelay ? TrialBossBossLO.init.bind(TrialBossBossLO) :TrialBossBossLO.parse.bind(TrialBossBossLO));
		this._dic.add("TrialBossTargetLO", isDelay ? TrialBossTargetLO.init.bind(TrialBossTargetLO) :TrialBossTargetLO.parse.bind(TrialBossTargetLO));
		this._dic.add("UnlockLO", isDelay ? UnlockLO.init.bind(UnlockLO) :UnlockLO.parse.bind(UnlockLO));
		this._dic.add("VehiclesLO", isDelay ? VehiclesLO.init.bind(VehiclesLO) :VehiclesLO.parse.bind(VehiclesLO));
		this._dic.add("VehiclesRefineLO", isDelay ? VehiclesRefineLO.init.bind(VehiclesRefineLO) :VehiclesRefineLO.parse.bind(VehiclesRefineLO));
		this._dic.add("VehiclesSectionLO", isDelay ? VehiclesSectionLO.init.bind(VehiclesSectionLO) :VehiclesSectionLO.parse.bind(VehiclesSectionLO));
		this._dic.add("VehiclesUpgradeLO", isDelay ? VehiclesUpgradeLO.init.bind(VehiclesUpgradeLO) :VehiclesUpgradeLO.parse.bind(VehiclesUpgradeLO));
		this._dic.add("VehiclesUpgradeTotalLO", isDelay ? VehiclesUpgradeTotalLO.init.bind(VehiclesUpgradeTotalLO) :VehiclesUpgradeTotalLO.parse.bind(VehiclesUpgradeTotalLO));
		this._dic.add("VipLO", isDelay ? VipLO.init.bind(VipLO) :VipLO.parse.bind(VipLO));
		this._dic.add("VipUpgradeLO", isDelay ? VipUpgradeLO.init.bind(VipUpgradeLO) :VipUpgradeLO.parse.bind(VipUpgradeLO));
		this._dic.add("VoidDungeonLO", isDelay ? VoidDungeonLO.init.bind(VoidDungeonLO) :VoidDungeonLO.parse.bind(VoidDungeonLO));
		this._dic.add("VoidDungeonCreepLO", isDelay ? VoidDungeonCreepLO.init.bind(VoidDungeonCreepLO) :VoidDungeonCreepLO.parse.bind(VoidDungeonCreepLO));
		this._dic.add("VoidDungeonPoolLO", isDelay ? VoidDungeonPoolLO.init.bind(VoidDungeonPoolLO) :VoidDungeonPoolLO.parse.bind(VoidDungeonPoolLO));
		this._dic.add("WayLO", isDelay ? WayLO.init.bind(WayLO) :WayLO.parse.bind(WayLO));
		this._dic.add("WeekTaskBoxRewardLO", isDelay ? WeekTaskBoxRewardLO.init.bind(WeekTaskBoxRewardLO) :WeekTaskBoxRewardLO.parse.bind(WeekTaskBoxRewardLO));

    }

    /**
     * @description: 写入数据，但是在使用时才解析
     * @param {BinaryReader} buffer
     */
    public writeBinaryDataWhenRead(buffer:BinaryReader):boolean {
        this.createLoDic(true);
        this.dispatchEvent(ConifgParserEventType.Start);
        ConfigParser.version = buffer.readInt();
        ConfigParser.branch = buffer.readString();

        while (this._dic.length > 0) {
            let name = this._dic.getKeyByIndex(0);
            let fun = this._dic.getValueByIndex(0);
            try {
                let len = buffer.readInt();
                let count = buffer.readInt();
                let end = buffer.offset + len;
                fun(buffer, len, count);
                this._dic.removeAt(0);

                //读完一张表
                if (buffer.offset != end) {
                    LogMgr.logError(`读取【${name}时发生错误，请检查配置！！】`);
                    this.dispatchEvent(ConifgParserEventType.ReadTabelError);
                    this.clearListeners();
                    return false;
                }
            } catch {
                LogMgr.logError(`读取【${name}时发生错误，请检查配置！！】`);
                this.dispatchEvent(ConifgParserEventType.ReadTabelError);
                this.clearListeners();
                return false;
            }
        }

        //全部解析完
        this.dispatchEvent(ConifgParserEventType.Complete);
        this.clearListeners();
        return true;
    }

    /**
     * @description: 写入并立即解析所有数据
     * @param {BinaryReader} buffer
     */
    public writeBinaryDataImmediately(buffer:BinaryReader):boolean {
        this.createLoDic(false);
        this.dispatchEvent(ConifgParserEventType.Start);
        ConfigParser.version = buffer.readInt();
        ConfigParser.branch = buffer.readString();

        while (this._dic.length > 0) {
            let name = this._dic.getKeyByIndex(0);
            let fun = this._dic.getValueByIndex(0);
            try {
                let len = buffer.readInt();
                let count = buffer.readInt();
                let end = buffer.offset + len;
                fun(buffer, Number.MAX_SAFE_INTEGER, count, this._out);
                this._dic.removeAt(0);

                //读完一张表
                if (buffer.offset != end) {
                    LogMgr.logError(`读取【${name}时发生错误，请检查配置！！】`);
                    this.dispatchEvent(ConifgParserEventType.ReadTabelError);
                    this.clearListeners();
                    return false;
                }
            } catch {
                LogMgr.logError(`读取【${name}时发生错误，请检查配置！！】`);
                this.dispatchEvent(ConifgParserEventType.ReadTabelError);
                this.clearListeners();
                return false;
            }
        }

        //全部解析完
        this.dispatchEvent(ConifgParserEventType.Complete);
        this.clearListeners();
        return true;
    }

    /**
     * @description: 写入数据，根据设备性能适配解析时长
     * @param {BinaryReader} buffer
     * @param {function} doneHandler
     * @param {number} speed
     * @param {number} minSpeed
     */
    public writeBinaryData(buffer:BinaryReader, doneHandler:()=>void, speed:number = 300000, minSpeed:number = 30000) {
        this.createLoDic(false);
        this._buffer = buffer;
        this._doneHandler = doneHandler;
        this._speed = speed;
        this._minSpeed = minSpeed;
        ConfigParser.version = buffer.readInt();
        ConfigParser.branch = buffer.readString();
        this.dispatchEvent(ConifgParserEventType.Start);
        let len = this._buffer.readInt();
        this._count = this._buffer.readInt();
        this._end = this._buffer.offset + len;
        this._fms = 1 / cc.game.getFrameRate() * 1.2;
        this._maxDeltaTime = 1 / cc.game.getFrameRate() * 5;
        UpdateMgr.Ins.addLateUpdateHandler(this);
    }

    public onLateUpdate(deltaTime:number, redo?:boolean) {
        if (this._dic.length <= 0) {
            //全部解析完;
            this.finish();
            return;
        }
        if (this._buffer.isReadEnd()) {
            LogMgr.logError("读取数据发生错误，配置表和ts不同步。");
            this.dispatchEvent(ConifgParserEventType.TsNotMatch);
            UpdateMgr.Ins.removeLateUpdateHandler(this);
            return;
        }

        deltaTime = Math.min(this._maxDeltaTime, deltaTime);

        if (!redo) {
            if (deltaTime > this._fms) {
                //处理变慢了，减少处理量以适应性能
                this._speed = Math.max(Math.floor(this._speed / 1.2), this._minSpeed);
            } else {
                //试探性的增加处理量
                this._speed = Math.max(Math.floor(this._speed * 1.2), this._minSpeed);
            }
        }

        //每次处理文件的数量
        let row = Math.max(1, Math.floor(deltaTime * this._speed));
        let name = this._dic.getKeyByIndex(0);
        let fun = this._dic.getValueByIndex(0);
        fun(this._buffer, row, this._count, this._out);
        this._count -= this._out.doCount;
        if (this._count <= 0) {
            //读完一张表
            if (this._buffer.offset != this._end) {
                LogMgr.logError(`读取【${name}时发生错误，请检查配置！！】`);
                this.dispatchEvent(ConifgParserEventType.ReadTabelError);
                this._buffer.offset = this._end;
            }
            this._dic.removeAt(0);
            if (this._buffer.offset < this._buffer.length) {
                //读下一个数据
                let len = this._buffer.readInt();
                this._count = this._buffer.readInt();
                this._end = this._buffer.offset + len;
            }
        }

        if (this._out.doRow < row) {
            //还能处理更多数据
            let addRow = row - this._out.doRow;
            deltaTime = addRow * (1 / this._speed);
            this.onLateUpdate(deltaTime, true);
        }
    }

    private finish() {
        this.dispatchEvent(ConifgParserEventType.Complete);
        UpdateMgr.Ins.removeLateUpdateHandler(this);
        if (this._doneHandler != null) {
            this._doneHandler();
        }
        this.clearListeners();
    }
}
