import { CreepLO } from "../../../config/CreepLO";
import { SkillVo } from "../../../core/behavior_tree/BehaviorGloableDef";
import { List } from "../../../extension/basecore/List";
import { BattleEntityType_Battle_Enum, EBattleSide_Battle_Enum, EBattleType_Battle_Enum, PositionType_Battle_Enum } from "../../../proxy/proto/BattleProto";
import { SBattleEntity_BattleDef_S2C, SBattleTeam_BattleDef_S2C } from "../../../proxy/proto/BattleDefProto";
import { EEntityType_Common_Enum } from "../../../proxy/proto/CommonProto";
import { EntityDataLoader } from "../../common/entites/EntityDataLoader";
import { HeroModule } from "../../hero/HeroModule";
import { BattelFormationData, BattleTeamData } from "../data/BattleDataDefine";
import { BATTLE_ENTITY_POS, BATTLE_TORCH_ENTITY_POS, FIGHT_POS, BATTLE_ENTITY_POS_HANGUP, BATTLE_ENTITY_POS_CANYON, BattleCampPosType, BATTLE_ENTITY_POS_HANGUP_BOSS, BattlePosConfigType } from "../define/BattleClientDef";
import { SimpleHero_GameDef_S2C } from "../../../proxy/proto/GameDefProto";
import { HeroLO } from "../../../config/HeroLO";
import { PlayerModule } from "../../player/PlayerModule";
import { BattleModuleConfig } from "../vos/BattleModuleConfig";
import { AvatarLO } from "../../../config/AvatarLO";
import { DirectionType } from "../../../core/behavior_tree/types/DirectionType";
import { PosUtils } from "../../../core/utils/PosUtils";
import { HeroDataLoader } from "../../common/entites/loader/HeroDataLoader";
import { BattleVo } from "../vos/BattleVo";

/**
 * 
 * chenxia
 * @export
 * @class BattleUtils
 */
export class BattleUtils {
    public static GetCampByID(id: number): number {
        return Math.floor(id / 1000)
    }

    public static getDirectionByID(campPos: BattleCampPosType): DirectionType {
        return campPos == BattleCampPosType.Left ? DirectionType.Front : DirectionType.Back;
    }

    public static getPosTagByID(id: number): number {
        //TODO奇怪的逻辑
        if (id % 100 == 0) {
            return Math.floor(id / 1000) % 100;
        } else {
            return id % 100;
        }
    }

    public static GetPosByID(id: number, posConfigType: BattlePosConfigType, campPos: BattleCampPosType, out?: cc.Vec3): cc.Vec3 {
        let POS_CONFIG
        if (posConfigType == BattlePosConfigType.Hangup) {
            POS_CONFIG = BATTLE_ENTITY_POS_HANGUP;
        } else if (posConfigType == BattlePosConfigType.HangupBoss) {
            POS_CONFIG = BATTLE_ENTITY_POS_HANGUP_BOSS;
        } else if (posConfigType == BattlePosConfigType.Canyon) {
            POS_CONFIG = BATTLE_ENTITY_POS_CANYON;
        } else {
            POS_CONFIG = BATTLE_ENTITY_POS;
        }

        let posCampFlag = campPos == BattleCampPosType.Left ? 1 : 2;

        if (id % 100 == 0) {
            let pos = BattleUtils.getPosTagByID(id);
            let posFlag = `${posCampFlag}${pos}`
            let posOffset = POS_CONFIG[posFlag.toString()];
            // BattleLog.log(this, "查看1", posFlag, posOffset)
            return PosUtils.Ins.implXYZ(posOffset[0], posOffset[1], 0, out);
        } else if (id % 100 == 97 || id % 100 == 99) {
            let pos = BattleUtils.getPosTagByID(id);
            let posFlag = `${posCampFlag}${pos}`
            let posOffset = BATTLE_TORCH_ENTITY_POS[posFlag.toString()];
            // BattleLog.log(this, "查看1", posFlag, posOffset)
            return PosUtils.Ins.implXYZ(posOffset[0], posOffset[1], 0, out);
        } else {
            let pos = BattleUtils.getPosTagByID(id);
            // let posOffsetID = FIGHT_POS[PositionType_Battle_Enum.Normal][camp][Number(pos)]
            let posFlag = `${posCampFlag}${pos}`
            let posOffset = POS_CONFIG[posFlag.toString()];
            // BattleLog.log(this, "查看2", posFlag, posOffset)
            return PosUtils.Ins.implXYZ(posOffset[0], posOffset[1], 0, out);
        }
    }

    public static GetSkillVosByEffectID(skillVoList: List<SkillVo>, effectID: number): List<SkillVo> {
        let ret = new List<SkillVo>();
        for (let i = 0; i < skillVoList.length; i++) {
            const element = skillVoList.get(i);
            if (element.effectId == effectID) {
                ret.push(element);
            }
        }
        return ret
    }

    public static getTeamInfo(teamInfo: SBattleTeam_BattleDef_S2C, campPos: BattleCampPosType, config?: BattleModuleConfig): BattleTeamData {
        // 玩家：显示等级最高的英雄
        // 怪物：有boss显示boss，没有boss显示第一个小怪
        let isPlayer = !!(teamInfo.baseInfo || teamInfo.playerId);
        let hero: SBattleEntity_BattleDef_S2C;
        for (let i = 0; i < teamInfo.entities.length; i++) {
            let entity = teamInfo.entities.get(i);
            if (!hero) hero = entity;
            if (isPlayer) {
                if (entity.level > hero.level) hero = entity;
            } else {
                if (entity.type == BattleEntityType_Battle_Enum.Boss) hero = entity;
            }
        }

        let team = new BattleTeamData();
        team.camp = teamInfo?.camp || 0;
        team.posType = campPos;
        team.playerId = teamInfo?.baseInfo?.playerId || teamInfo?.playerId || hero?.code || 0;
        if (teamInfo?.baseInfo) {
            team.fightCap = teamInfo.baseInfo.fightCap;
            team.name = teamInfo.baseInfo.name;
        } else if (teamInfo?.playerId == PlayerModule.Ins.playerInfo.playerId) {
            let playerInfo = PlayerModule.Ins.playerInfo;
            team.fightCap = playerInfo.fightCap;
            team.name = playerInfo.name;
        } else if (config && config.getCampFightCap) {
            team.fightCap = config.getCampFightCap(teamInfo.camp);
        }

        // 实体列表可能为空
        if (hero?.code) {
            let heroLoader = EntityDataLoader.Ins.getDataLoaderByTypeCode(EEntityType_Common_Enum.EEntityTypeHero, hero.code) as HeroDataLoader;
            heroLoader.showAvatar = hero.dermaCode;
            team.avatar = heroLoader.icon;
            if (!team.name) team.name = heroLoader.name;
            team.level = hero.level || 0;
        }

        return team;
    }


    public static dealNumDisplay(num: number): string {
        if (num > 10000) {
            return `${Math.floor(num / 10) / 100}K`
        } else {
            return `${num}`;
        }
    }

    public static getHaloByTeam() {

    }


    public static getSelfBattleFormation(): BattelFormationData {

        let selfFList = HeroModule.Ins.uuidListOnPos;
        let ret = new BattelFormationData();

        for (let i = 0; i < selfFList.length; i++) {
            let uuid = selfFList[i];
            if (uuid) {
                let hero = HeroModule.Ins.getHero(uuid);
                ret.list.push({
                    code: hero.code,
                    pos: hero.pos - 1,
                    level: hero.level,
                })
            }

        }
        return ret;
    }


    public static getBattleFormationByCreepsAndPositionType(creeps: any[], camp: number, positionType: PositionType_Battle_Enum): BattelFormationData {
        let ret = new BattelFormationData();
        let posInfo = FIGHT_POS[positionType][camp];
        for (let i = 0; i < creeps.length; i++) {
            let creepCode = creeps[i][0];
            let posFlag = posInfo[i + 1];
            let creepInfo = CreepLO.get(creepCode);
            ret.list.push({
                code: creepInfo.heroId,
                pos: posFlag % 10 - 1,
                level: creepInfo.level,
            })

        }

        return ret;
    }


    public static getBattleFormationByHeroListAndPositionType(heroList: List<SimpleHero_GameDef_S2C>): BattelFormationData {
        let ret = new BattelFormationData();
        if (heroList) {
            for (let i = 0; i < heroList.length; i++) {
                let data = heroList[i];
                ret.list.push({
                    code: data.code,
                    pos: data.pos - 1,
                    level: data.level
                })
            }
        }

        return ret;
    }

    public static getHeroCfg(code: number, battleType: EBattleType_Battle_Enum): HeroLO {
        switch (battleType) {
            default:
                return HeroLO.get(code);
        }
    }

    public static getAvatarCfg(heroCode: number, battleType: EBattleType_Battle_Enum, avatarCode?: number): AvatarLO {
        switch (battleType) {
            default: {
                let trueCode = avatarCode ? avatarCode : HeroLO.get(heroCode).avatarCode;
                return AvatarLO.get(trueCode);
            }
        }
    }

    public static getAvatarCfgForSummoner(summoner: number, battleType: EBattleType_Battle_Enum, avatarCode?: number): AvatarLO {
        switch (battleType) {
            default: {
                let trueCode = avatarCode ? avatarCode : HeroLO.get(summoner).avatarCode;
                return AvatarLO.get(trueCode);
            }
        }
    }

    public static getModelBaseSpine(dermaCode: number, direction: number,playerId:number): { source: string, aniName: string } {
        if (dermaCode && direction && direction == DirectionType.Front&&playerId==PlayerModule.Ins.playerInfo.playerId) {
            return HeroModule.Ins.getHeroSkinBaseSpine(dermaCode);
        }
        return undefined
    }

    public static isBattleCampPosChanged(battleVo: BattleVo): boolean {
        let campPosChanged = false;
        for (let i = 0; i < battleVo.teams.length; i++) {
            let teamInfo = battleVo.teams.get(i);
            if (teamInfo.camp == EBattleSide_Battle_Enum.EBattleSideDefence && teamInfo.baseInfo && teamInfo.baseInfo.playerId == battleVo.watchPlayerID) {
                campPosChanged = true;
                break
            }
        }
        // if(battleVo.battleType == EBattleType_Battle_Enum.EBattleTypeBattleBack){
        //     campPosChanged = true;
        // }
        return campPosChanged;
    }
}