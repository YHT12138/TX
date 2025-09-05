// 此代码自动生成,不要手动修改.
import { IC2S } from "../../extension/proxys/protocol/IC2S";
import { IS2C } from "../../extension/proxys/protocol/IS2C";
import { SClientReward_GameDef_S2C, PlayerMoney_GameDef_S2C, SClientCost_GameDef_S2C, Role_GameDef_S2C } from "./GameDefProto";
import { Dictionary } from "../../extension/basecore/Dictionary";
import { List } from "../../extension/basecore/List";


export class addItem_Test_C2S implements IC2S {
	//optional int64 code = 1;
	code?:number;

	//optional uint32 num = 2;
	num?:number;
}

export class addItemR_Test_S2C implements IS2C {
	//optional int64 err = 1;
	err?:number;

	//optional gameDef.SClientReward clientReward = 2;
	clientReward?:SClientReward_GameDef_S2C;
}

export class addHero_Test_C2S implements IC2S {
	//optional int64 id = 1;
	id?:number;
}

export class addHeroR_Test_S2C implements IS2C {
	//optional int64 err = 1;
	err?:number;

	//optional gameDef.SClientReward clientReward = 2;
	clientReward?:SClientReward_GameDef_S2C;
}

export class addMoney_Test_C2S implements IC2S {
	//optional int64 code = 1;
	code?:number;

	//optional uint32 num = 2;
	num?:number;
}

export class addMoneyR_Test_S2C implements IS2C {
	//optional int64 err = 1;
	err?:number;

	//optional gameDef.PlayerMoney playerMoney = 2;
	playerMoney?:PlayerMoney_GameDef_S2C;
}

export class SendSystemMail_Test_C2S implements IC2S {
	//optional string key = 1;
	key?:string;

	//没有则传"【】"
	propertys?:string;

	//没有则传"【】"
	attachs?:string;
}

export class SendSystemMailR_Test_S2C implements IS2C {
	//optional int64 err = 1;
	err?:number;
}

export class ModifyPlayerLevel_Test_C2S implements IC2S {
	//optional uint32 level = 1;
	level?:number;
}

export class ModifyPlayerLevelR_Test_S2C implements IS2C {
	//optional int64 err = 1;
	err?:number;
}

export class SetVipLevel_Test_C2S implements IC2S {
	//optional uint32 level = 1;
	level?:number;
}

export class SetVipLevelR_Test_S2C implements IS2C {
	//optional int64 err = 1;
	err?:number;

	//optional gameDef.SClientReward clientReward = 2;
	clientReward?:SClientReward_GameDef_S2C;
}

export class UpdateTimeByBackStageP_Test_S2C implements IS2C {
}

export class cdlTest_Test_S2C implements IS2C {
	//optional string test3 = 1;
	test3?:string;
}

export class SetTowerLayer_Test_C2S implements IC2S {
	//optional int64 layer = 1;
	layer?:number;
}

export class SetTowerLayerR_Test_S2C implements IS2C {
	//optional int64 err = 1;
	err?:number;
}

export class addExp_Test_C2S implements IC2S {
	//optional uint32 code = 1;
	code?:number;

	//optional uint32 num = 2;
	num?:number;
}

export class addExpR_Test_S2C implements IS2C {
	//optional int64 err = 1;
	err?:number;

	//optional gameDef.SClientReward clientReward = 2;
	clientReward?:SClientReward_GameDef_S2C;
}

export class sendSystemMessage_Test_C2S implements IC2S {
	//消息内容
	content?:string;
}

export class sendSystemMessageR_Test_S2C implements IS2C {
	//optional int64 err = 1;
	err?:number;
}

export class addVit_Test_C2S implements IC2S {
	//optional uint32 num = 1;
	num?:number;
}

export class addVitR_Test_S2C implements IS2C {
	//optional uint32 err = 1;
	err?:number;
}

export class setActivityCurrentNum_Test_C2S implements IC2S {
	// 活动类型
	type?:number;

	// 精灵code
	code?:number;

	// 精灵数、通关数、十连抽数、、、
	num?:number;
}

export class setActivityCurrentNumR_Test_S2C implements IS2C {
	//optional uint32 err = 1;
	err?:number;
}

export class setChampionNum_Test_C2S implements IC2S {
	//optional uint32 num = 1;
	num?:number;
}

export class setChampionNumR_Test_S2C implements IS2C {
	//optional int64 err = 1;
	err?:number;
}

export class openWorldTower_Test_C2S implements IC2S {
}

export class openWorldTowerR_Test_S2C implements IS2C {
	//optional uint32 err = 1;
	err?:number;
}

export class openMultiServerManor_Test_C2S implements IC2S {
}

export class openMultiServerManorR_Test_S2C implements IS2C {
	//optional int64 err = 1;
	err?:number;
}

export class addHeroNew_Test_C2S implements IC2S {
	//optional uint32 code = 1;
	code?:number;

	//optional uint32 num = 2;
	num?:number;
}

export class addHeroNewR_Test_S2C implements IS2C {
	//optional uint32 err = 1;
	err?:number;

	//optional gameDef.SClientReward clientReward = 2;
	clientReward?:SClientReward_GameDef_S2C;
}

export class addHeroEquip_Test_C2S implements IC2S {
	//optional uint32 code = 1;
	code?:number;

	//optional uint32 num = 2;
	num?:number;
}

export class addHeroEquipR_Test_S2C implements IS2C {
	//optional int32 err = 1;
	err?:number;

	//optional gameDef.SClientReward clientReward = 2;
	clientReward?:SClientReward_GameDef_S2C;
}

export class addHeroArtifact_Test_C2S implements IC2S {
	//optional uint32 code = 1;
	code?:number;

	//optional uint32 num = 2;
	num?:number;
}

export class addHeroArtifactR_Test_S2C implements IS2C {
	//optional int32 err = 1;
	err?:number;

	//optional gameDef.SClientReward clientReward = 2;
	clientReward?:SClientReward_GameDef_S2C;
}

export class addPet_Test_C2S implements IC2S {
	//optional uint32 code = 1;
	code?:number;

	//optional uint32 num = 2;
	num?:number;
}

export class addPetR_Test_S2C implements IS2C {
	//optional int32 err = 1;
	err?:number;

	//optional gameDef.SClientReward clientReward = 2;
	clientReward?:SClientReward_GameDef_S2C;
}

export class addTreasure_Test_C2S implements IC2S {
	//optional uint32 code = 1;
	code?:number;

	//optional uint32 num = 2;
	num?:number;
}

export class addTreasureR_Test_S2C implements IS2C {
	//optional int32 err = 1;
	err?:number;

	//optional gameDef.SClientReward clientReward = 2;
	clientReward?:SClientReward_GameDef_S2C;
}

export class SBattleEntity_Test_S2C implements IS2C {
	//optional uint32 code = 1;
	code?:number;

	// 普攻
	nSkill?:number;

	// 主动技能id
	aSkill?:number;

	//被动技能列表（只传需要触发条件的）
	pSkills:List<number>;

	// 实体类型
	entityType?:number;

	// 转生等级
	sectionLevel?:number;
}

export class BattleTest_Test_C2S implements IC2S {
	//攻方 攻方空，默认用己方阵容
	attacks:List<SBattleEntity_Test_S2C>;

	//守方
	defence:List<SBattleEntity_Test_S2C>;
}

export class BattleTestR_Test_S2C implements IS2C {
	//optional uint32 err = 1;
	err?:number;
}

export class WchessBattleTest_Test_C2S implements IC2S {
	//repeated uint32 attackTeam = 1;
	attackTeam:List<number>;

	//repeated uint32 defenceTeam = 2;
	defenceTeam:List<number>;
}

export class WchessBattleTestR_Test_S2C implements IS2C {
	//optional uint32 err = 1;
	err?:number;
}

export class riskUnlock_Test_C2S implements IC2S {
}

export class riskUnlockR_Test_S2C implements IS2C {
	//optional int32 err = 1;
	err?:number;
}

export class BattleTime_Test_C2S implements IC2S {
	// 战斗次数
	num?:number;
}

export class BattleTimeR_Test_S2C implements IS2C {
	//optional uint32 err = 1;
	err?:number;
}

export class UpHeroMax_Test_C2S implements IC2S {
}

export class UpHeroMaxR_Test_S2C implements IS2C {
	//optional int32 err = 1;
	err?:number;
}

export class EnterNextLayer_Test_C2S implements IC2S {
}

export class EnterNextLayerR_Test_S2C implements IS2C {
	//optional uint32 err = 1;
	err?:number;
}

export class EnterPreLayer_Test_C2S implements IC2S {
}

export class EnterPreLayerR_Test_S2C implements IS2C {
	//optional uint32 err = 1;
	err?:number;
}

export class AddStarHero_Test_C2S implements IC2S {
}

export class AddStarHeroR_Test_S2C implements IS2C {
	//optional int32 err = 1;
	err?:number;

	//optional gameDef.SClientReward clientReward = 2;
	clientReward?:SClientReward_GameDef_S2C;
}

export class DebugOpenServerBoss_Test_C2S implements IC2S {
}

export class DebugOpenServerBossR_Test_S2C implements IS2C {
	//optional int32 err = 1;
	err?:number;
}

export class AddRiskMap_Test_C2S implements IC2S {
	//optional uint32 code = 1;
	code?:number;

	//optional uint32 num = 2;
	num?:number;
}

export class AddRiskMapR_Test_S2C implements IS2C {
	//optional int32 err = 1;
	err?:number;

	//optional gameDef.SClientReward clientReward = 2;
	clientReward?:SClientReward_GameDef_S2C;
}

export class RiskTaskUnlock_Test_C2S implements IC2S {
}

export class RiskTaskUnlockR_Test_S2C implements IS2C {
	//optional int32 err = 1;
	err?:number;
}

export class TestGashapon_Test_C2S implements IC2S {
	//optional uint32 num = 1;
	num?:number;
}

export class TestGashaponR_Test_S2C implements IS2C {
	//optional int32 err = 1;
	err?:number;
}

export class HeroChallengeNextModel_Test_C2S implements IC2S {
}

export class HeroChallengeNextModelR_Test_S2C implements IS2C {
	//optional int32 err = 1;
	err?:number;
}

export class HeroChallengeJump_Test_C2S implements IC2S {
	//optional uint32 num = 1;
	num?:number;
}

export class HeroChallengeJumpR_Test_S2C implements IS2C {
	//optional int32 err = 1;
	err?:number;
}

export class FinishWchess_Test_C2S implements IC2S {
}

export class FinishWchessR_Test_S2C implements IS2C {
	//optional uint32 err = 1;
	err?:number;
}

export class AddWchessGrade_Test_C2S implements IC2S {
	//optional uint32 num = 1;
	num?:number;
}

export class AddWchessGradeR_Test_S2C implements IS2C {
	//optional int32 err = 1;
	err?:number;
}

export class TriggerDemon_Test_C2S implements IC2S {
}

export class TriggerDemonR_Test_S2C implements IS2C {
	//optional int32 err = 1;
	err?:number;
}

export class SetTeamExpeditionNum_Test_C2S implements IC2S {
	//optional int32 num = 1;
	num?:number;
}

export class SetTeamExpeditionNumR_Test_S2C implements IS2C {
	//optional int32 err = 1;
	err?:number;
}

export class EnrollTeamArena_Test_C2S implements IC2S {
}

export class EnrollTeamArenaR_Test_S2C implements IS2C {
	//optional int32 err = 1;
	err?:number;
}

export class TeamArenaRandomMember_Test_C2S implements IC2S {
}

export class TeamArenaRandomMemberR_Test_S2C implements IS2C {
	//optional int32 err = 1;
	err?:number;
}

export class AddHeroDerma_Test_C2S implements IC2S {
	//optional uint32 code = 1;
	code?:number;

	//optional uint32 num = 2;
	num?:number;
}

export class AddHeroDermaR_Test_S2C implements IS2C {
	//optional int32 err = 1;
	err?:number;

	//optional gameDef.SClientReward clientReward = 2;
	clientReward?:SClientReward_GameDef_S2C;
}

export class TeamArenaChangeDt_Test_C2S implements IC2S {
}

export class TeamArenaChangeDtR_Test_S2C implements IS2C {
	//optional int32 err = 1;
	err?:number;
}

export class AutoAccountTaskPro_Test_C2S implements IC2S {
}

export class AutoAccountTaskProR_Test_S2C implements IS2C {
	//optional int32 err = 1;
	err?:number;
}

export class ZoneBossAutoNextRound_Test_C2S implements IC2S {
}

export class ZoneBossAutoNextRoundR_Test_S2C implements IS2C {
	//optional int32 err = 1;
	err?:number;
}

export class UpdateZoneBossPro_Test_C2S implements IC2S {
	//optional uint32 type = 1;
	type?:number;

	//optional uint32 value = 2;
	value?:number;
}

export class UpdateZoneBossProR_Test_S2C implements IS2C {
	//optional int32 err = 1;
	err?:number;
}

export class AutoCompleteAchieve_Test_C2S implements IC2S {
}

export class AutoCompleteAchieveR_Test_S2C implements IS2C {
	//optional int32 err = 1;
	err?:number;
}

export class DoneWchessAchieve_Test_C2S implements IC2S {
	//optional int32 code = 1;
	code?:number;

	//optional int32 tp = 2;
	tp?:number;

	//optional int32 key = 3;
	key?:number;
}

export class DoneWchessAchieveR_Test_S2C implements IS2C {
	//optional int32 err = 1;
	err?:number;
}

export class UnlockModule_Test_C2S implements IC2S {
	//optional uint32 moduleId = 1;
	moduleId?:number;
}

export class UnlockModuleR_Test_S2C implements IS2C {
	//optional int32 err = 1;
	err?:number;
}

export class AddWchessMoney_Test_C2S implements IC2S {
	//optional uint32 num = 1;
	num?:number;
}

export class AddWchessMoneyR_Test_S2C implements IS2C {
	//optional int32 err = 1;
	err?:number;
}

export class AddWchessHero_Test_C2S implements IC2S {
	//optional uint32 code = 1;
	code?:number;

	//optional uint32 num = 2;
	num?:number;
}

export class AddWchessHeroR_Test_S2C implements IS2C {
	//optional int32 err = 1;
	err?:number;
}

export class AddManorWalkNum_Test_C2S implements IC2S {
	//optional uint32 num = 1;
	num?:number;
}

export class AddManorWalkNumR_Test_S2C implements IS2C {
	//optional int32 err = 1;
	err?:number;
}

export class RefreshManor_Test_C2S implements IC2S {
}

export class RefreshManorR_Test_S2C implements IS2C {
	//optional int32 err = 1;
	err?:number;
}

export class AddManorRobot_Test_C2S implements IC2S {
	// 0表示无公会
	guildId?:number;

	// 表示人数
	num?:number;
}

export class AddManorRobotR_Test_S2C implements IS2C {
	//optional int32 err = 1;
	err?:number;
}

export class AddStormWarRobot_Test_C2S implements IC2S {
}

export class AddStormWarRobotR_Test_S2C implements IS2C {
	//optional int32 err = 1;
	err?:number;
}

export class AddDiamondLotteryCount_Test_C2S implements IC2S {
	//optional int32 num = 1;
	num?:number;
}

export class AddDiamondLotteryCountR_Test_S2C implements IS2C {
	//optional int32 err = 1;
	err?:number;
}

export class OpenTribeBattle_Test_C2S implements IC2S {
}

export class OpenTribeBattleR_Test_S2C implements IS2C {
	//optional int32 err = 1;
	err?:number;
}

export class CloseTribeBattle_Test_C2S implements IC2S {
}

export class CloseTribeBattleR_Test_S2C implements IS2C {
	//optional int32 err = 1;
	err?:number;
}

export class ClearHeroBag_Test_C2S implements IC2S {
}

export class ClearHeroBagR_Test_S2C implements IS2C {
	//optional uint32 err = 1;
	err?:number;
}

export class OpenOrCloseManor_Test_C2S implements IC2S {
	// 1表示关闭
	isClose?:number;
}

export class OpenOrCloseManorR_Test_S2C implements IS2C {
	//optional uint32 err = 1;
	err?:number;
}

export class PeakWarAddRobot_Test_C2S implements IC2S {
}

export class PeakWarAddRobotR_Test_S2C implements IS2C {
	//optional uint32 err = 1;
	err?:number;
}

export class EnterHighLadder_Test_C2S implements IC2S {
}

export class EnterHighLadderR_Test_S2C implements IS2C {
	//optional int32 err = 1;
	err?:number;
}

export class WalkByRandom_Test_C2S implements IC2S {
}

export class WalkByRandomR_Test_S2C implements IS2C {
	//optional int32 err = 1;
	err?:number;
}

export class Test_Test_C2S implements IC2S {
	//optional string module = 1;
	module?:string;

	//optional string oper = 2;
	oper?:string;
}

export class TestR_Test_S2C implements IS2C {
	//optional int32 err = 1;
	err?:number;
}

export class addPetEquip_Test_C2S implements IC2S {
	//optional uint32 code = 1;
	code?:number;

	//optional uint32 num = 2;
	num?:number;
}

export class addPetEquipR_Test_S2C implements IS2C {
	//optional int32 err = 1;
	err?:number;

	//optional gameDef.SClientReward clientReward = 2;
	clientReward?:SClientReward_GameDef_S2C;
}

export class addRole_Test_C2S implements IC2S {
	//optional uint32 code = 1;
	code?:number;

	//optional uint32 num = 2;
	num?:number;
}

export class addRoleR_Test_S2C implements IS2C {
	//optional uint32 err = 1;
	err?:number;

	//optional gameDef.SClientReward clientReward = 2;
	clientReward?:SClientReward_GameDef_S2C;
}

export class addRoleEquip_Test_C2S implements IC2S {
	//optional uint32 code = 1;
	code?:number;

	//optional uint32 num = 2;
	num?:number;
}

export class addRoleEquipR_Test_S2C implements IS2C {
	//optional int32 err = 1;
	err?:number;

	//optional gameDef.SClientReward clientReward = 2;
	clientReward?:SClientReward_GameDef_S2C;
}

export class addHorseEquip_Test_C2S implements IC2S {
	//optional uint32 code = 1;
	code?:number;

	//optional uint32 num = 2;
	num?:number;
}

export class addHorseEquipR_Test_S2C implements IS2C {
	//optional int32 err = 1;
	err?:number;

	//optional gameDef.SClientReward clientReward = 2;
	clientReward?:SClientReward_GameDef_S2C;
}

export class addHorse_Test_C2S implements IC2S {
	//optional uint32 code = 1;
	code?:number;

	//optional uint32 num = 2;
	num?:number;
}

export class addHorseR_Test_S2C implements IS2C {
	//optional int32 err = 1;
	err?:number;

	//optional gameDef.SClientReward clientReward = 2;
	clientReward?:SClientReward_GameDef_S2C;
}

export class OperateHorseRacing_Test_C2S implements IC2S {
	// enum.OperateHorseRacingType
	type?:number;
}

export class OperateHorseRacingR_Test_S2C implements IS2C {
	//optional uint32 err = 1;
	err?:number;
}

export class PretendChallenge_Test_C2S implements IC2S {
	//optional uint32 bossCode = 1;
	bossCode?:number;

	//optional uint32 num = 2;
	num?:number;

	// 1---表示胜利， 2---表示挑战失败
	type?:number;
}

export class PretendChallengeR_Test_S2C implements IS2C {
	//optional int32 err = 1;
	err?:number;
}

export class AddSpecialPet_Test_C2S implements IC2S {
	// 场景id
	id?:number;

	//optional uint32 num = 2;
	num?:number;
}

export class AddSpecialPetR_Test_S2C implements IS2C {
	//optional uint32 err = 1;
	err?:number;
}

export class EquipCostsTest_Test_C2S implements IC2S {
	//optional uint32 type = 1;
	type?:number;

	//optional string code = 2;
	code?:string;

	//optional uint32 num = 3;
	num?:number;
}

export class EquipCostsTestR_Test_S2C implements IS2C {
	//optional int32 err = 1;
	err?:number;

	//optional gameDef.SClientCost clientCost = 2;
	clientCost?:SClientCost_GameDef_S2C;
}

export class HangUpSkipLayer_Test_C2S implements IC2S {
	//optional uint32 layer = 1;
	layer?:number;

	//optional uint32 battleTimes = 2;
	battleTimes?:number;
}

export class HangUpSkipLayerR_Test_S2C implements IS2C {
	//optional int32 err = 1;
	err?:number;
}

export class GuildBattleChangeDt_Test_C2S implements IC2S {
}

export class GuildBattleChangeDtR_Test_S2C implements IS2C {
	//optional int32 err = 1;
	err?:number;
}

export class AddGuildBattleEnrolledGuild_Test_C2S implements IC2S {
}

export class AddGuildBattleEnrolledGuildR_Test_S2C implements IS2C {
	//optional int32 err = 1;
	err?:number;
}

export class AddRewards_Test_C2S implements IC2S {
	//[[type,code,num]]
	rewards?:string;
}

export class AddRewardsR_Test_S2C implements IS2C {
	//optional uint32 err = 1;
	err?:number;

	//optional gameDef.SClientReward clientReward = 2;
	clientReward?:SClientReward_GameDef_S2C;
}

export class AddAttr_Test_C2S implements IC2S {
	//optional uint32 pos = 1;
	pos?:number;

	//【key:attrType, value:num】
	attrs:Dictionary<number,number>;
}

export class AddAttrR_Test_S2C implements IS2C {
	//optional uint32 err = 1;
	err?:number;

	//map<uint32, uint64> attrs = 2;
	attrs:Dictionary<number,number>;
}

export class FinishRoleSectionTask_Test_C2S implements IC2S {
	//optional uint32 code = 1;
	code?:number;
}

export class FinishRoleSectionTaskR_Test_S2C implements IS2C {
	//optional uint32 err = 1;
	err?:number;

	//optional gameDef.Role role = 2;
	role?:Role_GameDef_S2C;
}

export class AddHangUpQuicklyTimes_Test_C2S implements IC2S {
	//optional int32 num = 1;
	num?:number;
}

export class AddHangUpQuicklyTimesR_Test_S2C implements IS2C {
	//optional int32 err = 1;
	err?:number;
}

export class OneKeyAddPetEquip_Test_C2S implements IC2S {
}

export class OneKeyAddPetEquipR_Test_S2C implements IS2C {
	//optional int32 err = 1;
	err?:number;
}

export class HangupAddRewards_Test_C2S implements IC2S {
}

export class HangupAddRewardsR_Test_S2C implements IS2C {
	//optional int32 err = 1;
	err?:number;

	//optional gameDef.SClientReward clientReward = 2;
	clientReward?:SClientReward_GameDef_S2C;
}

export class AddGuildDevote_Test_C2S implements IC2S {
	//optional uint32 num = 1;
	num?:number;
}

export class AddGuildDevoteR_Test_S2C implements IS2C {
	//optional uint32 err = 1;
	err?:number;
}

export class GetGuildDevoteInfo_Test_C2S implements IC2S {
}

export class GetGuildDevoteInfoR_Test_S2C implements IS2C {
	//optional uint32 err = 1;
	err?:number;

	//optional uint64 num = 2;
	num?:number;
}

export class SetRaceTowerNum_Test_C2S implements IC2S {
	//optional uint32 type = 1;
	type?:number;

	//optional uint32 num = 2;
	num?:number;
}

export class SetRaceTowerNumR_Test_S2C implements IS2C {
	//optional uint32 err = 1;
	err?:number;
}

export class LoadAllConfig_Test_C2S implements IC2S {
}

export class LoadAllConfigR_Test_S2C implements IS2C {
	//optional uint32 err = 1;
	err?:number;
}

export class AddModuleRewards_Test_C2S implements IC2S {
	//optional uint32 moduleId = 1;
	moduleId?:number;
}

export class AddModuleRewardsR_Test_S2C implements IS2C {
	//optional uint32 err = 1;
	err?:number;

	//optional gameDef.SClientReward clientReward = 2;
	clientReward?:SClientReward_GameDef_S2C;
}

export class MakeTestOper_Test_C2S implements IC2S {
	//optional string cmd = 1;
	cmd?:string;

	//optional string extra = 2;
	extra?:string;
}

export class MakeTestOperR_Test_S2C implements IS2C {
	//optional uint32 err = 1;
	err?:number;

	//optional gameDef.SClientReward clientReward = 2;
	clientReward?:SClientReward_GameDef_S2C;

	//optional gameDef.SClientCost clientCost = 3;
	clientCost?:SClientCost_GameDef_S2C;

	//optional string retExtra = 4;
	retExtra?:string;
}

export class PetChallengeSkip_Test_C2S implements IC2S {
	//optional int32 code = 1;
	code?:number;
}

export class PetChallengeSkipR_Test_S2C implements IS2C {
	//optional int32 err = 1;
	err?:number;
}

export class NewZoneLuckDrawUpdateInfo_Test_C2S implements IC2S {
	//optional int32 code = 1;
	code?:number;

	//optional int64 playerId = 2;
	playerId?:number;

	//optional int32 key = 3;
	key?:number;
}

export class NewZoneLuckDrawUpdateInfoR_Test_S2C implements IS2C {
	//optional int32 err = 1;
	err?:number;
}

export class GetMineSubscriberInfo_Test_C2S implements IC2S {
	//optional int32 moduleType = 1;
	moduleType?:number;
}

export class GetMineSubscriberInfoR_Test_S2C implements IS2C {
	//optional int32 err = 1;
	err?:number;

	//optional string info = 2;
	info?:string;
}

export class SubscriberTrigger_Test_C2S implements IC2S {
	//optional int32 startDt = 1;
	startDt?:number;

	//optional int32 endDt = 2;
	endDt?:number;

	//optional int32 moduleType = 3;
	moduleType?:number;
}

export class SubscriberTriggerR_Test_S2C implements IS2C {
	//optional int32 err = 1;
	err?:number;
}

export class AddSpecialPetRunestone_Test_C2S implements IC2S {
	// 符石code
	code?:number;

	// 符石等级
	level?:number;

	//optional uint32 num = 3;
	num?:number;
}

export class AddSpecialPetRunestoneR_Test_S2C implements IS2C {
	//optional uint32 err = 1;
	err?:number;

	//optional gameDef.SClientReward clientReward = 2;
	clientReward?:SClientReward_GameDef_S2C;
}

export class TriggerPushGift_Test_C2S implements IC2S {
	//optional int32 code = 1;
	code?:number;

	//optional int32 gear = 2;
	gear?:number;
}

export class TriggerPushGiftR_Test_S2C implements IS2C {
	//optional int32 err = 1;
	err?:number;
}

export class UnsetGuideInfo_Test_C2S implements IC2S {
	//新手内容
	guide?:string;
}

export class UnsetGuideInfoR_Test_S2C implements IS2C {
	//optional int32 err = 1;
	err?:number;

	//新手内容
	guide?:string;
}

export class FishingDebugFishing_Test_C2S implements IC2S {
	//optional int32 num = 1;
	num?:number;
}

export class FishingDebugFishingR_Test_S2C implements IS2C {
	//optional int32 err = 1;
	err?:number;
}

export class setProfPagodaInfo_Test_C2S implements IC2S {
	//模块id
	moduleId?:number;

	//要打的关卡
	num?:number;

	//体力
	count?:number;
}

export class setProfPagodaInfoR_Test_S2C implements IS2C {
	//optional int64 err = 1;
	err?:number;
}