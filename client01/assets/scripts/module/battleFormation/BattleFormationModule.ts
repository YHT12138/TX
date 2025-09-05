/*
 * @Author: yg
 * @Date: 2022/09/21
 * @Description: 多阵容模块，已废弃
 */

import { ConstLO } from "../../config/ConstLO";
import { FishLO } from "../../config/FishLO";
import { HeroLO } from "../../config/HeroLO";
import { Dictionary } from "../../extension/basecore/Dictionary";
import { List } from "../../extension/basecore/List";
import { MVCRegister } from "../../extension/basecore/MVCRegister";
import { RefClass } from "../../extension/basecore/RefDecorator";
import { BaseModule } from "../../extension/module/BaseModule";
import { BattleFormationHeroInfo_BattleFormation_S2C, BattleFormationInfo_BattleFormation_S2C, BattleFormationModuleInfo_BattleFormation_S2C, UuidInfos_BattleFormation_S2C } from "../../proxy/proto/BattleFormationProto";
import { MODULE_Common_Enum } from "../../proxy/proto/CommonProto";
import { EFishType_Fishing_Enum } from "../../proxy/proto/FishingProto";
import { Equip_GameDef_S2C, Fish_GameDef_S2C, HeroArtifact_GameDef_S2C, Hero_GameDef_S2C, Magical_GameDef_S2C, Rune_GameDef_S2C } from "../../proxy/proto/GameDefProto";
import { BattleFormationProxy } from "../../proxy/proxy/BattleFormationProxy";
import { FishingModule } from "../fishing/FishingModule";
import { FishTankModule } from "../fish_tank/FishTankModule";
import { HangUpModule } from "../hangup/HangUpModule";
import { HangUpModuleEventType } from "../hangup/HangUpModuleEventType";
import { HeroModule } from "../hero/HeroModule";
import { HeroEquipModule } from "../heroEquip/HeroEquipModule";
import { HeroArtifactModule } from "../hero_artifact/HeroArtifactModule";
import { MagicalModule } from "../magical/MagicalModule";
import { PlayerModule } from "../player/PlayerModule";
import { RuneModule } from "../rune/RuneModule";
import { BattleFormationProxyCallEnum } from "./types/BattleFormationEnum";
import { BattleFormationModuleEventType } from "./types/BattleFormationModuleEventType";
import { BattleFormationUtil } from "./utils/BattleFormationUtil";

@RefClass
@MVCRegister
export class BattleFormationModule extends BaseModule<BattleFormationModuleEventType> {
    private static _instance: BattleFormationModule;
    public static get Ins(): BattleFormationModule {
        if (!BattleFormationModule._instance) {
            BattleFormationModule._instance = new BattleFormationModule();
        }
        return BattleFormationModule._instance;
    }

    /**主队teamId */
    public readonly MainTeamId = 0;

    /**最大队伍数量 */
    public get maxBattleFormationNum(): number {
        return +ConstLO.get('MaxBattleFormationNum').constValue;
    }

    /**模块id和队伍id映射表 */
    private _moduleId2TeamIdMap = new Dictionary<MODULE_Common_Enum, number>();
    /**队伍id和队伍完整信息映射表 */
    private _teamId2TeamInfoMap = new Dictionary<number, BattleFormationInfo_BattleFormation_S2C>();

    /**所有队伍英雄数据 */
    /**队伍英雄uuid与信息映射表 */
    private _uuid2HeroInfoMap = new Dictionary<number, Dictionary<string, Hero_GameDef_S2C>>();
    /**队伍上阵英雄位置和uuid映射表 */
    private _pos2HeroMap = new Dictionary<number, Dictionary<number, string>>();
    /**主队英雄uuid和队伍英雄uuid映射表，a映射b上阵生成c(a和b都是主队uuid，c是队伍uuid，指向b，c和a是同一英雄且使用b的装备和等级)，这里记录a -> c */
    private _mainHeroUuid2TeamUuidMap = new Dictionary<number, Dictionary<string, string>>();
    /**队伍英雄uuid和主队英雄uuid映射表，a映射b上阵生成c(a和b都是主队uuid，c是队伍uuid，指向b，c和a是同一英雄且使用b的装备和等级)，这里记录c -> a */
    private _teamUuid2MainHeroUuidMap = new Dictionary<number, Dictionary<string, string>>();
    /**
     * 主队被映射英雄subtype和主队映射该英雄的原英雄uuid映射表，a映射b上阵生成c(a和b都是主队uuid，c是队伍uuid，指向b，c和a是同一英雄且使用b的装备和等级)，这里记录b的subtype -> a
     * 记录需要特殊显示英雄的subtype和要使用等级数据的主队英雄uuid（a映射b生成c后，c所在队伍里的b要使用a的等级显示）
     * 使用subtype作为key的原因是这里依赖了每种英雄只有一个
     * 现阶段只有阵上英雄有映射关系和可培养，若需全队可培养则该字段无效，需要后端提供所有已映射英雄的关系（在阵下的b需要可培养的话就需要后端双向映射，为b也生成一个队伍里的实体）
     */
    private _subType2MainHeroUuidMap = new Dictionary<number, Dictionary<number, string>>();

    /**所有队伍卡械数据 */
    /**队伍卡械uuid与信息映射表 */
    private _uuid2ArtifactInfoMap = new Dictionary<number, Dictionary<string, HeroArtifact_GameDef_S2C>>();
    /**队伍英雄uuid与所穿戴队伍卡械uuid映射表 */
    private _heroUuid2ArtifactMap = new Dictionary<number, Dictionary<string, string>>();
    /**主队卡械uuid与队伍卡械uuid数组映射表（可堆叠时一个主队uuid会对应多个队伍uuid） */
    private _mainArtifactUuid2TeamUuidMap = new Dictionary<number, Dictionary<string, string[]>>();

    /**所有队伍护身符数据 */
    /**队伍护身符uuid与信息映射表 */
    private _uuid2RuneInfoMap = new Dictionary<number, Dictionary<string, Rune_GameDef_S2C>>();
    /**队伍英雄uuid与所穿戴队伍护身符uuid数组映射表，数组下标代表护身符位置 */
    private _heroUuid2RuneMap = new Dictionary<number, Dictionary<string, string[]>>();
    /**主队护身符uuid与队伍护身符uuid数组映射表（可堆叠时一个主队uuid会对应多个队伍uuid） */
    private _mainRuneUuid2TeamUuidMap = new Dictionary<number, Dictionary<string, string[]>>();

    /**所有队伍武器数据 */
    /**队伍武器uuid与信息映射表 */
    private _uuid2MagicalInfoMap = new Dictionary<number, Dictionary<string, Magical_GameDef_S2C>>();
    /**队伍英雄uuid与所穿戴队伍武器uuid映射表 */
    private _heroUuid2MagicalMap = new Dictionary<number, Dictionary<string, string>>();
    /**主队武器uuid与队伍武器uuid数组映射表（可堆叠时一个主队uuid会对应多个队伍uuid） */
    private _mainMaigcalUuid2TeamUuidMap = new Dictionary<number, Dictionary<string, string[]>>();

    /**所有队伍鱼数据 */
    /**队伍鱼uuid与信息映射表 */
    private _uuid2FishInfoMap = new Dictionary<number, Dictionary<string, Fish_GameDef_S2C>>();
    /**队伍英雄uuid与所穿戴队伍鱼全部信息映射表，key为鱼类型，数组下标代表鱼在该类型下的位置 */
    private _heroUuid2FishMap = new Dictionary<number, Dictionary<string, Dictionary<EFishType_Fishing_Enum, string[]>>>();
    /**主队鱼uuid与队伍鱼uuid数组映射表（可堆叠时一个主队uuid会对应多个队伍uuid） */
    private _mainFishUuid2TeamUuidMap = new Dictionary<number, Dictionary<string, string[]>>();


    /**是否已请求过模块数据 */
    private _requiredModuleData: boolean;

    /**是否拉取了所有模块阵容信息 */
    private _getAllTeamInfoSucc = false;

    // 避免重复发送事件
    private _moduleId2TeamIdMapDirty = false;
    private _teamId2TeamInfoMapDirty = false;

    public constructor() {
        super();
    }

    private _clear(): void {
        this._requiredModuleData = false;
        this._moduleId2TeamIdMap.clear();
        this._clearAllTeamInfo();
    }

    private _clearAllTeamInfo(): void {
        this._teamId2TeamInfoMap.clear();

        this._uuid2HeroInfoMap.clear();
        this._pos2HeroMap.clear();
        this._mainHeroUuid2TeamUuidMap.clear();
        this._teamUuid2MainHeroUuidMap.clear();
        this._subType2MainHeroUuidMap.clear();

        this._uuid2ArtifactInfoMap.clear();
        this._heroUuid2ArtifactMap.clear();
        this._mainArtifactUuid2TeamUuidMap.clear();

        this._uuid2RuneInfoMap.clear();
        this._heroUuid2RuneMap.clear();
        this._mainRuneUuid2TeamUuidMap.clear();

        this._uuid2MagicalInfoMap.clear();
        this._heroUuid2MagicalMap.clear();
        this._mainMaigcalUuid2TeamUuidMap.clear();

        this._uuid2FishInfoMap.clear();
        this._heroUuid2FishMap.clear();
        this._mainFishUuid2TeamUuidMap.clear();
    }

    private _getModuleData(): void {
        if (!this._requiredModuleData && BattleFormationUtil.isTeamUnlock(1, false)) {
            BattleFormationProxy.Ins.GetBattleFormationInfoRequest([]);
            this._requiredModuleData = true;
        }
    }

    public onEnterGame(): void {
        this._getModuleData();
        HangUpModule.Ins.addListener(HangUpModuleEventType.ChallengeInfoUpdate, this._getModuleData, this);
    }

    public onExitGame(): void {
        this._clear();

        HangUpModule.Ins.removeListener(HangUpModuleEventType.ChallengeInfoUpdate, this._getModuleData, this);
    }

    public onLoad(): void {

    }

    public onUpdateData(): void {

    }

    private _checkDispatch(): void {
        if (this._moduleId2TeamIdMapDirty) {
            this._moduleId2TeamIdMapDirty = false;
            this.dispatchEvent(BattleFormationModuleEventType.ModuleTeamInfoUpdate);
        }
        if (this._teamId2TeamInfoMapDirty) {
            this._teamId2TeamInfoMapDirty = false;
            this.dispatchEvent(BattleFormationModuleEventType.BattleFormationInfoUpdate);
        }
    }

    private _updateTeamHeroInfo(teamId: number, infos: List<Hero_GameDef_S2C>, isFull = true): void {
        let infoMap = this._uuid2HeroInfoMap.getValue(teamId);
        if (!infoMap) {
            infoMap = new Dictionary<string, Hero_GameDef_S2C>();
            this._uuid2HeroInfoMap.add(teamId, infoMap);
        }
        let pos2HeroMap = this._pos2HeroMap.getValue(teamId);
        if (!pos2HeroMap) {
            pos2HeroMap = new Dictionary<number, string>();
            this._pos2HeroMap.add(teamId, pos2HeroMap);
        }
        let mainUuid2TeamUuidMap = this._mainHeroUuid2TeamUuidMap.getValue(teamId);
        if (!mainUuid2TeamUuidMap) {
            mainUuid2TeamUuidMap = new Dictionary<string, string>();
            this._mainHeroUuid2TeamUuidMap.add(teamId, mainUuid2TeamUuidMap);
        }
        let teamUuid2MainHeroUuidMap = this._teamUuid2MainHeroUuidMap.getValue(teamId);
        if (!teamUuid2MainHeroUuidMap) {
            teamUuid2MainHeroUuidMap = new Dictionary<string, string>();
            this._teamUuid2MainHeroUuidMap.add(teamId, teamUuid2MainHeroUuidMap);
        }
        let subType2MainHeroUuidMap = this._subType2MainHeroUuidMap.getValue(teamId);
        if (!subType2MainHeroUuidMap) {
            subType2MainHeroUuidMap = new Dictionary<number, string>();
            this._subType2MainHeroUuidMap.add(teamId, subType2MainHeroUuidMap);
        }
        if (isFull) {
            infoMap.clear();
            pos2HeroMap.clear();
            mainUuid2TeamUuidMap.clear();
            teamUuid2MainHeroUuidMap.clear();
            subType2MainHeroUuidMap.clear();
        }
        infos?.forEach((info) => {
            infoMap.add(info.uuid, info);
        })

        pos2HeroMap.clear();
        mainUuid2TeamUuidMap.clear();
        teamUuid2MainHeroUuidMap.clear();
        subType2MainHeroUuidMap.clear();
        let heroModule = HeroModule.Ins;
        let mainHeroSubType2UuidMap = heroModule.subtype2UuidMap;
        infoMap.foreach((uuid, hero) => {
            if (hero.originalUuid) {
                // 这里的逻辑依赖英雄模块数据先初始化和每个种类英雄只有一个
                let teamHeroSubType = HeroLO.get(hero.code).subType;
                let mainHeroUuid = mainHeroSubType2UuidMap[teamHeroSubType];
                if (mainHeroUuid) {
                    mainUuid2TeamUuidMap.add(mainHeroUuid, uuid);
                    teamUuid2MainHeroUuidMap.add(uuid, mainHeroUuid);
                    if (hero.pos) {
                        pos2HeroMap.add(hero.pos, uuid);
                        let originHeroInfo = heroModule.getHero(hero.originalUuid);
                        let originHeroSubType = HeroLO.get(originHeroInfo.code).subType;
                        subType2MainHeroUuidMap.add(originHeroSubType, mainHeroUuid);
                    }
                } else {
                    // 后端推送可能在英雄数据没有初始化时就下来，这时候获取不到数据也无所谓，等多队伍模块接口数据返回时会重新初始化数据
                    if (heroModule.getHeroInfoRequestDone) {
                        this.logWarning('数据错误，找不到主队英雄uuid', hero);
                    }
                }
            }
        })
    }

    private _updateTeamArtifactInfo(teamId: number, infos: List<HeroArtifact_GameDef_S2C>, isFull = true): void {
        let infoMap = this._uuid2ArtifactInfoMap.getValue(teamId);
        if (!infoMap) {
            infoMap = new Dictionary<string, HeroArtifact_GameDef_S2C>();
            this._uuid2ArtifactInfoMap.add(teamId, infoMap);
        }
        let heroUuid2ArtifactMap = this._heroUuid2ArtifactMap.getValue(teamId);
        if (!heroUuid2ArtifactMap) {
            heroUuid2ArtifactMap = new Dictionary<string, string>();
            this._heroUuid2ArtifactMap.add(teamId, heroUuid2ArtifactMap);
        }
        let mainArtifactUuid2TeamUuidMap = this._mainArtifactUuid2TeamUuidMap.getValue(teamId);
        if (!mainArtifactUuid2TeamUuidMap) {
            mainArtifactUuid2TeamUuidMap = new Dictionary<string, string[]>();
            this._mainArtifactUuid2TeamUuidMap.add(teamId, mainArtifactUuid2TeamUuidMap);
        }
        if (isFull) {
            infoMap.clear();
            heroUuid2ArtifactMap.clear();
            mainArtifactUuid2TeamUuidMap.clear();
        }
        infos?.forEach((info) => {
            infoMap.add(info.uuid, info);
        })

        heroUuid2ArtifactMap.clear();
        mainArtifactUuid2TeamUuidMap.clear();
        infoMap.foreach((uuid, artifact) => {
            if (artifact.heroUuid) heroUuid2ArtifactMap.add(artifact.heroUuid, uuid);
            if (artifact.originalUuid) {
                let artifacts = mainArtifactUuid2TeamUuidMap.getValue(artifact.originalUuid);
                if (!artifacts) {
                    artifacts = [];
                    mainArtifactUuid2TeamUuidMap.add(artifact.originalUuid, artifacts);
                }
                artifacts.push(uuid);
            }
        })
    }

    private _updateTeamRuneInfo(teamId: number, infos: List<Rune_GameDef_S2C>, isFull = true): void {
        let infoMap = this._uuid2RuneInfoMap.getValue(teamId);
        if (!infoMap) {
            infoMap = new Dictionary<string, Rune_GameDef_S2C>();
            this._uuid2RuneInfoMap.add(teamId, infoMap);
        }
        let heroUuid2RuneMap = this._heroUuid2RuneMap.getValue(teamId);
        if (!heroUuid2RuneMap) {
            heroUuid2RuneMap = new Dictionary<string, string[]>();
            this._heroUuid2RuneMap.add(teamId, heroUuid2RuneMap);
        }
        let mainRuneUuid2TeamUuidMap = this._mainRuneUuid2TeamUuidMap.getValue(teamId);
        if (!mainRuneUuid2TeamUuidMap) {
            mainRuneUuid2TeamUuidMap = new Dictionary<string, string[]>();
            this._mainRuneUuid2TeamUuidMap.add(teamId, mainRuneUuid2TeamUuidMap);
        }
        if (isFull) {
            infoMap.clear();
            heroUuid2RuneMap.clear();
            mainRuneUuid2TeamUuidMap.clear();
        }
        infos?.forEach((info) => {
            infoMap.add(info.uuid, info);
        })

        heroUuid2RuneMap.clear();
        mainRuneUuid2TeamUuidMap.clear();
        infoMap.foreach((uuid, rune) => {
            if (rune.heroUuid) {
                let heroRunes = heroUuid2RuneMap.getValue(rune.heroUuid);
                if (!heroRunes) {
                    heroRunes = [];
                    heroUuid2RuneMap.add(rune.heroUuid, heroRunes);
                }
                heroRunes[rune.pos] = uuid;
            }
            if (rune.originalUuid) {
                let runes = mainRuneUuid2TeamUuidMap.getValue(rune.originalUuid);
                if (!runes) {
                    runes = [];
                    mainRuneUuid2TeamUuidMap.add(rune.originalUuid, runes);
                }
                runes.push(uuid);
            }
        })
    }

    private _updateTeamMagicalInfo(teamId: number, infos: List<Magical_GameDef_S2C>, isFull = true): void {
        let infoMap = this._uuid2MagicalInfoMap.getValue(teamId);
        if (!infoMap) {
            infoMap = new Dictionary<string, Magical_GameDef_S2C>();
            this._uuid2MagicalInfoMap.add(teamId, infoMap);
        }
        let heroUuid2MagicalMap = this._heroUuid2MagicalMap.getValue(teamId);
        if (!heroUuid2MagicalMap) {
            heroUuid2MagicalMap = new Dictionary<string, string>();
            this._heroUuid2MagicalMap.add(teamId, heroUuid2MagicalMap);
        }
        let mainMaigcalUuid2TeamUuidMap = this._mainMaigcalUuid2TeamUuidMap.getValue(teamId);
        if (!mainMaigcalUuid2TeamUuidMap) {
            mainMaigcalUuid2TeamUuidMap = new Dictionary<string, string[]>();
            this._mainMaigcalUuid2TeamUuidMap.add(teamId, mainMaigcalUuid2TeamUuidMap);
        }
        if (isFull) {
            infoMap.clear();
            heroUuid2MagicalMap.clear();
            mainMaigcalUuid2TeamUuidMap.clear();
        }
        infos?.forEach((info) => {
            infoMap.add(info.uuid, info);
        })

        heroUuid2MagicalMap.clear();
        mainMaigcalUuid2TeamUuidMap.clear();
        infoMap.foreach((uuid, magical) => {
            if (magical.heroUuid) heroUuid2MagicalMap.add(magical.heroUuid, uuid);
            if (magical.originalUuid) {
                let magicals = mainMaigcalUuid2TeamUuidMap.getValue(magical.originalUuid);
                if (!magicals) {
                    magicals = [];
                    mainMaigcalUuid2TeamUuidMap.add(magical.originalUuid, magicals);
                }
                magicals.push(uuid);
            }
        })
    }

    private _updateTeamFishInfo(teamId: number, infos: List<Fish_GameDef_S2C>, isFull = true): void {
        let infoMap = this._uuid2FishInfoMap.getValue(teamId);
        if (!infoMap) {
            infoMap = new Dictionary<string, Fish_GameDef_S2C>();
            this._uuid2FishInfoMap.add(teamId, infoMap);
        }
        let heroUuid2FishMap = this._heroUuid2FishMap.getValue(teamId);
        if (!heroUuid2FishMap) {
            heroUuid2FishMap = new Dictionary<string, Dictionary<number, string[]>>();
            this._heroUuid2FishMap.add(teamId, heroUuid2FishMap);
        }
        let mainFishUuid2TeamUuidMap = this._mainFishUuid2TeamUuidMap.getValue(teamId);
        if (!mainFishUuid2TeamUuidMap) {
            mainFishUuid2TeamUuidMap = new Dictionary<string, string[]>();
            this._mainFishUuid2TeamUuidMap.add(teamId, mainFishUuid2TeamUuidMap);
        }
        if (isFull) {
            infoMap.clear();
            heroUuid2FishMap.clear();
            mainFishUuid2TeamUuidMap.clear();
        }
        infos?.forEach((info) => {
            infoMap.add(info.uuid, info);
        })

        heroUuid2FishMap.clear();
        mainFishUuid2TeamUuidMap.clear();
        infoMap.foreach((uuid, fish) => {
            if (fish.heroUuid && fish.pos) {
                let heroFishMap = heroUuid2FishMap.getValue(fish.heroUuid);
                if (!heroFishMap) {
                    heroFishMap = new Dictionary<EFishType_Fishing_Enum, string[]>();
                    heroUuid2FishMap.add(fish.heroUuid, heroFishMap);
                }
                let fishCfg = FishLO.get(fish.code);
                let fishs = heroFishMap.getValue(fishCfg.type);
                if (!fishs) {
                    fishs = [];
                    heroFishMap.add(fishCfg.type, fishs);
                }
                fishs[fish.pos] = fish.uuid;
            }
            if (fish.originalUuid) {
                let fishs = mainFishUuid2TeamUuidMap.getValue(fish.originalUuid);
                if (!fishs) {
                    fishs = [];
                    mainFishUuid2TeamUuidMap.add(fish.originalUuid, fishs);
                }
                fishs.push(uuid);
            }
        })
    }

    public updateTeamFormationInfo(info: BattleFormationInfo_BattleFormation_S2C, dispatchEvent = true): void {
        if (info?.teamId) {
            let teamId = info.teamId;
            this._teamId2TeamInfoMap.add(teamId, info);
            this._updateTeamHeroInfo(teamId, info.heroList);
            this._updateTeamArtifactInfo(teamId, info.heroArtifactList);
            this._updateTeamRuneInfo(teamId, info.runeList);
            this._updateTeamMagicalInfo(teamId, info.magicalList);
            this._updateTeamFishInfo(teamId, info.fishList);
            this._teamId2TeamInfoMapDirty = true;
            if (dispatchEvent) this._checkDispatch();
        }
    }

    public updateTeamId2TeamInfoMap(infos: List<BattleFormationInfo_BattleFormation_S2C>, isFull = true): void {
        if (isFull) {
            this._getAllTeamInfoSucc = true;
            this._clearAllTeamInfo();
            this._teamId2TeamInfoMapDirty = true;
        }
        infos?.forEach((info) => {
            this.updateTeamFormationInfo(info);
        });
        this._checkDispatch();
    }

    public updateModuleId2TeamIdMap(infos: List<BattleFormationModuleInfo_BattleFormation_S2C>, isFull = true): void {
        if (isFull) {
            this._moduleId2TeamIdMap.clear();
            this._moduleId2TeamIdMapDirty = true;
        }
        infos?.forEach((info) => {
            this._moduleId2TeamIdMap.add(info.moduleId, info.teamId);
            this._moduleId2TeamIdMapDirty = true;
        });
        this._checkDispatch();
    }

    /**获取对应队伍阵上英雄和位置映射表，没有英雄数据则返回主队映射信息 */
    public getUuid2BattlePosMap(teamId: number): { [mainUuid: string]: number } {
        let teamHeroDic = this._uuid2HeroInfoMap.getValue(teamId);
        let teamUuid2MainHeroUuidMap = this._teamUuid2MainHeroUuidMap.getValue(teamId);
        if (teamHeroDic?.length && teamUuid2MainHeroUuidMap?.length) {
            let ret: { [mainUuid: string]: number } = {};
            this._pos2HeroMap.getValue(teamId)?.foreach((pos, teamHeroUuid) => {
                let hero = teamHeroDic.getValue(teamHeroUuid);
                if (!hero.originalUuid || !hero.pos) this.logWarning('多队伍上阵英雄信息错误', pos, hero.pos, hero.originalUuid);
                let mainHerouuid = teamUuid2MainHeroUuidMap.getValue(hero.uuid);
                ret[mainHerouuid] = pos;
            })
            return ret;
        }
        return HeroModule.Ins.getUuid2BattlePosMap();
    }

    /**获取模块所使用的队伍id */
    public getTeamId(moduleId: MODULE_Common_Enum): number {
        return this._moduleId2TeamIdMap.getValue(moduleId) ?? this.MainTeamId;
    }

    /**获取队伍战力 */
    public getTeamFightCap(teamId: number): number {
        if (this._uuid2HeroInfoMap.getValue(teamId)?.length) {
            return this._teamId2TeamInfoMap.getValue(teamId)?.fightCap ?? 0;
        }
        return PlayerModule.Ins.playerInfo.fightCap;
    }

    /**
     * 获取队伍映射英雄数据
     * @param teamId 队伍id
     * @param mainHeroUuid 主队伍英雄uuid
     * @returns 对应队伍英雄数据，没有则返回空（a映射b生成c，这里传a拿到c）
     */
    public getTeamHero(teamId: number, mainHeroUuid: string): Hero_GameDef_S2C | undefined {
        let mainUuid2TeamUuidMap = this._mainHeroUuid2TeamUuidMap.getValue(teamId);
        if (mainUuid2TeamUuidMap) {
            let teamHeroUuid = mainUuid2TeamUuidMap.getValue(mainHeroUuid);
            if (teamHeroUuid) {
                return this._uuid2HeroInfoMap.getValue(teamId)?.getValue(teamHeroUuid);
            }
        }
        return undefined;
    }

    /**
     * 获取队伍英雄置物坊等级
     * @param teamId 队伍id
     * @param mainHeroUuid 主队伍英雄uuid
     * @returns 对应队伍英雄置物坊等级，没有英雄则返回1
     */
    public getTeamHeroFishTankLevel(teamId: number, mainHeroUuid: string): number {
        // 置物坊等级会映射，但后端没有在多队伍的英雄里填对应等级信息
        let teamHero = BattleFormationModule.Ins.getTeamHero(teamId, mainHeroUuid);
        if (teamHero?.originalUuid) {
            let fishTankClientInfoS2C = FishTankModule.Ins.getFishTankClientInfoByUuid(teamHero.originalUuid);
            return fishTankClientInfoS2C?.level ?? 1;
        }
        return 1;
    }

    /**
     * 获取队伍英雄映射的主队uuid
     * @param teamId 队伍id
     * @param teamHeroUuid 对应队伍英雄uuid
     * @returns 对应主队英雄uuid，没有则返回空（a映射b生成c，这里传c拿到a）
     */
    public getMainHero(teamId: number, teamHeroUuid: string): string {
        let teamHeroDic = this._uuid2HeroInfoMap.getValue(teamId);
        let teamUuid2MainHeroUuidMap = this._teamUuid2MainHeroUuidMap.getValue(teamId);
        if (teamHeroDic?.length && teamUuid2MainHeroUuidMap?.length) {
            let teamHero = teamHeroDic.getValue(teamHeroUuid);
            if (teamHero) {
                let mainHerouuid = teamUuid2MainHeroUuidMap.getValue(teamHero.uuid);
                return mainHerouuid ?? '';
            }
        }
        return '';
    }

    /**获取队伍映射卡械uuid数组 */
    private _getTeamArtifactUuids(teamId: number, mainArtifactUuid: string): string[] {
        let mainArtifactUuid2TeamUuidMap = this._mainArtifactUuid2TeamUuidMap.getValue(teamId);
        if (mainArtifactUuid2TeamUuidMap) {
            let teamArtifactUuids = mainArtifactUuid2TeamUuidMap.getValue(mainArtifactUuid);
            return teamArtifactUuids ?? [];
        }
        return [];
    }

    /**获取队伍卡械可用数量 */
    public getTeamArtifactCanUseNum(teamId: number, mainArtifactUuid: string): number {
        let mainArtifact = HeroArtifactModule.Ins.getArtifact(mainArtifactUuid);
        let teamArtifactUuids = this._getTeamArtifactUuids(teamId, mainArtifactUuid);
        if (teamArtifactUuids?.length) {
            let num = mainArtifact.num;
            let teamArtifactDic = this._uuid2ArtifactInfoMap.getValue(teamId);
            for (let teamArtifactUuid of teamArtifactUuids) {
                let teamArtifact = teamArtifactDic?.getValue(teamArtifactUuid);
                if (teamArtifact?.heroUuid) num--;
            }
            return num;
        } else {
            return mainArtifact.num;
        }
    }

    /**
     * 获取队伍映射卡械数据，(可穿戴卡械有堆叠，若需找到唯一对应的则要传递英雄uuid，否则只返回第一个)
     * @param teamId 队伍id
     * @param mainArtifactUuid 主队伍卡械uuid
     * @param mainHeroUuid 主队伍英雄uuid，传递该值代表查找对应英雄穿戴的对应卡械，不传则取第一个
     * @returns 对应队伍卡械数据，没有则返回空
     */
    public getTeamArtifacrt(teamId: number, mainArtifactUuid: string, mainHeroUuid?: string): HeroArtifact_GameDef_S2C | undefined {
        let teamArtifactUuids = this._getTeamArtifactUuids(teamId, mainArtifactUuid);
        if (teamArtifactUuids?.length) {
            let teamArtifactDic = this._uuid2ArtifactInfoMap.getValue(teamId);
            if (mainHeroUuid) {
                for (let teamArtifactUuid of teamArtifactUuids) {
                    let teamArtifact = teamArtifactDic?.getValue(teamArtifactUuid);
                    if (teamArtifact?.heroUuid) {
                        let mainUuid = this.getMainHero(teamId, teamArtifact.heroUuid);
                        if (mainUuid == mainHeroUuid) return teamArtifact;
                    }
                }
            } else {
                return teamArtifactDic?.getValue(teamArtifactUuids[0]);
            }
        }
        return undefined;
    }

    /**获取队伍映射护身符uuid数组 */
    private _getTeamRuneUuids(teamId: number, mainRuneUuid: string): string[] {
        let mainRuneUuid2TeamUuidMap = this._mainRuneUuid2TeamUuidMap.getValue(teamId);
        if (mainRuneUuid2TeamUuidMap) {
            let teamRuneUuids = mainRuneUuid2TeamUuidMap.getValue(mainRuneUuid);
            return teamRuneUuids ?? [];
        }
        return [];
    }

    /**获取队伍卡械可用数量 */
    public getTeamRuneCanUseNum(teamId: number, mainRuneUuid: string): number {
        let mianRune = RuneModule.Ins.getRuneByUuid(mainRuneUuid);
        let teamRuneUuids = this._getTeamRuneUuids(teamId, mainRuneUuid);
        if (teamRuneUuids?.length) {
            let num = mianRune.num;
            let teamRuneDic = this._uuid2RuneInfoMap.getValue(teamId);
            for (let teamRuneUuid of teamRuneUuids) {
                let teamRune = teamRuneDic?.getValue(teamRuneUuid);
                if (teamRune?.heroUuid) num--;
            }
            return num;
        } else {
            return mianRune.num;
        }
    }

    /**
     * 获取队伍映射护身符数据，(可穿戴护身符有堆叠，若需找到唯一对应的则要传递英雄uuid，否则只返回第一个)
     * @param teamId 队伍id
     * @param mainRuneUuid 主队伍护身符uuid
     * @param mainHeroUuid 主队伍英雄uuid，传递该值代表查找对应英雄穿戴的对应护身符，不传则取第一个
     * @param targetRunePos 护身符上阵位置，与mainHeroUuid连用，可找到对应位置护身符数据
     * @returns 对应队伍护身符数据，没有则返回空
     */
    public getTeamRune(teamId: number, mainRuneUuid: string, mainHeroUuid?: string, targetRunePos?: number): Rune_GameDef_S2C | undefined {
        let teamRuneUuids = this._getTeamRuneUuids(teamId, mainRuneUuid);
        if (teamRuneUuids?.length) {
            let teamRuneDic = this._uuid2RuneInfoMap.getValue(teamId);
            if (mainHeroUuid) {
                for (let teamRuneUuid of teamRuneUuids) {
                    let teamRune = teamRuneDic?.getValue(teamRuneUuid);
                    if (teamRune?.heroUuid) {
                        let mainUuid = this.getMainHero(teamId, teamRune.heroUuid);
                        if (mainUuid == mainHeroUuid) {
                            if (targetRunePos) {
                                if (teamRune.pos == targetRunePos) return teamRune;
                            } else {
                                return teamRune;
                            }
                        }
                    }
                }
            } else {
                return teamRuneDic?.getValue(teamRuneUuids[0]);
            }
        }
        return undefined;
    }

    /**
     * 获取队伍映射武器数据，(可穿戴武器没有堆叠，可以找到唯一对应的)
     * @param teamId 队伍id
     * @param mainMagicalUuid 主队伍武器uuid
     * @returns 对应队伍武器数据，没有则返回空
     */
    public getTeamMagical(teamId: number, mainMagicalUuid: string): Magical_GameDef_S2C | undefined {
        let mainMaigcalUuid2TeamUuidMap = this._mainMaigcalUuid2TeamUuidMap.getValue(teamId);
        if (mainMaigcalUuid2TeamUuidMap) {
            let teamMagicalUuids = mainMaigcalUuid2TeamUuidMap.getValue(mainMagicalUuid);
            if (teamMagicalUuids?.length) {
                return this._uuid2MagicalInfoMap.getValue(teamId)?.getValue(teamMagicalUuids[0]);
            }
        }
        return undefined;
    }

    /**
     * 获取队伍映射鱼数据，(可穿戴鱼没有堆叠，可以找到唯一对应的)
     * @param teamId 队伍id
     * @param mainFishUuid 主队伍鱼uuid
     * @returns 对应队伍鱼数据，没有则返回空
     */
    public getTeamFish(teamId: number, mainFishUuid: string): Fish_GameDef_S2C | undefined {
        let mainFishUuid2TeamUuidMap = this._mainFishUuid2TeamUuidMap.getValue(teamId);
        if (mainFishUuid2TeamUuidMap) {
            let teamFishUuids = mainFishUuid2TeamUuidMap.getValue(mainFishUuid);
            if (teamFishUuids?.length) {
                return this._uuid2FishInfoMap.getValue(teamId)?.getValue(teamFishUuids[0]);
            }
        }
        return undefined;
    }

    /**获取对应队伍英雄所穿戴的主队武器uuid */
    public getTeamHeroMainMagicalUuid(teamId: number, mainHeroUuid: string): string {
        let teamHero = this.getTeamHero(teamId, mainHeroUuid);
        if (teamHero) {
            let teamHeroUuid2MagicalDic = this._heroUuid2MagicalMap.getValue(teamId);
            if (teamHeroUuid2MagicalDic?.length) {
                let teamMagicalUuid = teamHeroUuid2MagicalDic.getValue(teamHero.uuid);
                if (teamMagicalUuid) {
                    let teamMagicalDic = this._uuid2MagicalInfoMap.getValue(teamId);
                    return teamMagicalDic.getValue(teamMagicalUuid).originalUuid;
                }
            }
        }
        return '';
    }

    /**获取对应队伍英雄所穿戴的主队卡械uuid */
    public getTeamHeroMainArtifactUuid(teamId: number, mainHeroUuid: string): string {
        let teamHero = this.getTeamHero(teamId, mainHeroUuid);
        if (teamHero) {
            let teamHeroUuid2ArtifactDic = this._heroUuid2ArtifactMap.getValue(teamId);
            if (teamHeroUuid2ArtifactDic?.length) {
                let teamArtifactUuid = teamHeroUuid2ArtifactDic.getValue(teamHero.uuid);
                if (teamArtifactUuid) {
                    let teamArtifactDic = this._uuid2ArtifactInfoMap.getValue(teamId);
                    return teamArtifactDic.getValue(teamArtifactUuid).originalUuid;
                }
            }
        }
        return '';
    }

    /**获取对应队伍英雄所穿戴的主队护身符uuids */
    public getTeamHeroMainRuneUuids(teamId: number, mainHeroUuid: string): string[] {
        let result: string[] = [];
        let teamHero = this.getTeamHero(teamId, mainHeroUuid);
        if (teamHero) {
            let teamHeroUuid2RuneDic = this._heroUuid2RuneMap.getValue(teamId);
            if (teamHeroUuid2RuneDic?.length) {
                let teamRuneUuids = teamHeroUuid2RuneDic.getValue(teamHero.uuid);
                if (teamRuneUuids?.length) {
                    let teamRuneDic = this._uuid2RuneInfoMap.getValue(teamId);
                    for (let i = 0; i < teamRuneUuids.length; ++i) {
                        let teamRuneUuid = teamRuneUuids[i];
                        if (teamRuneUuid) {
                            result[i] = teamRuneDic.getValue(teamRuneUuid).originalUuid;
                        }
                    }
                }
            }
        }
        return result;
    }

    /**获取对应队伍英雄所穿戴的装备列表 */
    public getTeamHeroMainEquips(teamId: number, mainHeroUuid: string): Equip_GameDef_S2C[] {
        let teamHero = this.getTeamHero(teamId, mainHeroUuid);
        let trueHeroUuid = teamHero?.originalUuid ?? mainHeroUuid;
        return HeroEquipModule.Ins.getHeroEquips(trueHeroUuid);
    }

    /**获取对应队伍英雄所穿戴的鱼信息 */
    public getTeamHeroMainFishUuidsInfo(teamId: number, mainHeroUuid: string): Dictionary<EFishType_Fishing_Enum, string[]> {
        let result = new Dictionary<EFishType_Fishing_Enum, string[]>();
        let teamHero = this.getTeamHero(teamId, mainHeroUuid);
        if (teamHero) {
            let teamHeroUuid2FishDic = this._heroUuid2FishMap.getValue(teamId);
            if (teamHeroUuid2FishDic?.length) {
                let teamFishUuids = teamHeroUuid2FishDic.getValue(teamHero.uuid);
                if (teamFishUuids?.length) {
                    let teamFishDic = this._uuid2FishInfoMap.getValue(teamId);
                    teamFishUuids.foreach((type, teamFishUuids) => {
                        if (teamFishUuids?.length) {
                            let mainFishUuids: string[] = [];
                            result.add(type, mainFishUuids);
                            for (let i = 0; i < teamFishUuids.length; ++i) {
                                let teamFishUuid = teamFishUuids[i];
                                if (teamFishUuid) {
                                    let originalUuid = teamFishDic.getValue(teamFishUuid).originalUuid;
                                    let fish = FishingModule.Ins.getFish(originalUuid);
                                    if (fish) {
                                        mainFishUuids[i] = originalUuid;
                                    } else {
                                        this.logWarning('多队伍鱼信息错误，找不到原始的鱼');
                                    }
                                }
                            }
                        }
                    })
                }
            }
        }
        return result;
    }

    /**获取队伍阵上英雄数量 */
    public getTeamFormationHeroNum(teamId: number): number {
        return this._pos2HeroMap.getValue(teamId)?.length ?? 0;
    }

    /**获取队伍当前阵上英雄完整数据列表 */
    public getTeamFormationHeroInfoList(teamId: number): List<BattleFormationHeroInfo_BattleFormation_S2C> {
        let battleFormationHeroList = new List<BattleFormationHeroInfo_BattleFormation_S2C>();
        let uuid2PosMap = this.getUuid2BattlePosMap(teamId);
        for (let mainUuid in uuid2PosMap) {
            let originHeroUuid = this.getTeamHero(teamId, mainUuid)?.originalUuid ?? mainUuid;
            let pos = uuid2PosMap[mainUuid];
            let allInfo = this.getTeamHeroAllInfo(teamId, mainUuid);
            battleFormationHeroList.push({
                heroUuid: mainUuid,
                pos: pos,
                originalHeroUuid: originHeroUuid,
                magicalUuids: allInfo.magicalUuids,
                heroArtifactUuids: allInfo.heroArtifactUuids,
                runeUuidInfos: allInfo.runeUuidInfos,
                fishUuidInfos: allInfo.fishUuidInfos
            })
        }
        return battleFormationHeroList;
    }

    /**获取队伍对应英雄所有可穿戴数据 */
    public getTeamHeroAllInfo(teamId: number, mainHeroUuid: string): { magicalUuids: List<string>, heroArtifactUuids: List<string>, runeUuidInfos: List<UuidInfos_BattleFormation_S2C>, fishUuidInfos: List<UuidInfos_BattleFormation_S2C> } {
        let magicalUuids = this._getTeamHeroMagicalUuidInfo(teamId, mainHeroUuid);
        let heroArtifactUuids = this._getTeamHeroArtifactUuidInfo(teamId, mainHeroUuid);
        let runeUuidInfos = this._getTeamHeroRuneInfo(teamId, mainHeroUuid);
        let fishUuidInfos = this._getTeamHeroFishInfo(teamId, mainHeroUuid);
        return {
            magicalUuids: magicalUuids,
            heroArtifactUuids: heroArtifactUuids,
            runeUuidInfos: runeUuidInfos,
            fishUuidInfos: fishUuidInfos
        };
    }

    /**获取队伍对应英雄所穿戴主队武器uuid，没有英雄则取主队数据 */
    private _getTeamHeroMagicalUuidInfo(teamId: number, mainHeroUuid: string): List<string> {
        let magicalUuids = new List<string>();
        let teamHero = this.getTeamHero(teamId, mainHeroUuid);
        let magicalUuid = '';
        if (teamHero) {
            magicalUuid = this.getTeamHeroMainMagicalUuid(teamId, mainHeroUuid);
        } else {
            let magical = MagicalModule.Ins.getHeroMagical(mainHeroUuid);
            if (magical) magicalUuid = magical.uuid;
        }
        magicalUuid && magicalUuids.push(magicalUuid);
        return magicalUuids;
    }

    /**获取队伍对应英雄所穿戴主队卡械uuid，没有英雄则取主队数据 */
    private _getTeamHeroArtifactUuidInfo(teamId: number, mainHeroUuid: string): List<string> {
        let heroArtifactUuids = new List<string>();
        let teamHero = this.getTeamHero(teamId, mainHeroUuid);
        let artifactUuid = '';
        if (teamHero) {
            artifactUuid = this.getTeamHeroMainArtifactUuid(teamId, mainHeroUuid);
        } else {
            let artifacrt = HeroArtifactModule.Ins.getHeroArtifact(mainHeroUuid);
            if (artifacrt) artifactUuid = artifacrt.uuid;
        }
        artifactUuid && heroArtifactUuids.push(artifactUuid);
        return heroArtifactUuids;
    }

    /**获取队伍对应英雄所穿戴主队护身符uuids，没有英雄则取主队数据 */
    private _getTeamHeroRuneInfo(teamId: number, mainHeroUuid: string): List<UuidInfos_BattleFormation_S2C> {
        let runeUuidInfos = new List<UuidInfos_BattleFormation_S2C>();
        let teamHero = this.getTeamHero(teamId, mainHeroUuid);
        if (teamHero) {
            let mainRuneUuids = this.getTeamHeroMainRuneUuids(teamId, mainHeroUuid);
            for (let i = 0; i < mainRuneUuids.length; ++i) {
                let mainRuneUuid = mainRuneUuids[i];
                if (mainRuneUuid) {
                    runeUuidInfos.push({ uuid: mainRuneUuid, pos: i });
                }
            }
        } else {
            let runeAllInfo = RuneModule.Ins.getHeroRunes(mainHeroUuid);
            runeAllInfo.runeInfo.forEach((rune, pos) => {
                if (rune) {
                    runeUuidInfos.push({ uuid: rune.uuid, pos: rune.pos });
                }
            });
        }
        return runeUuidInfos;
    }

    /**获取队伍对应英雄所穿戴主队鱼uuids，没有英雄则取主队数据 */
    private _getTeamHeroFishInfo(teamId: number, mainHeroUuid: string): List<UuidInfos_BattleFormation_S2C> {
        let fishUuidInfos = new List<UuidInfos_BattleFormation_S2C>();
        let teamHero = this.getTeamHero(teamId, mainHeroUuid);
        if (teamHero) {
            let uuidInfo = this.getTeamHeroMainFishUuidsInfo(teamId, mainHeroUuid);
            uuidInfo.foreach((type, mainFishUuids) => {
                for (let i = 0; i < mainFishUuids.length; ++i) {
                    let mainFishUuid = mainFishUuids[i];
                    if (mainFishUuid) {
                        fishUuidInfos.push({ uuid: mainFishUuid, pos: i });
                    }
                }
            })
        } else {
            let fishTankClientInfoS2C = FishTankModule.Ins.getFishTankClientInfoByUuid(mainHeroUuid);
            fishTankClientInfoS2C?.fishInfos?.foreach((type, info) => {
                info?.fishInfo?.forEach((info) => {
                    fishUuidInfos.push({ uuid: info.uuid, pos: info.pos });
                });
            });
        }
        return fishUuidInfos;
    }

    /**
     * 队伍英雄修改武器
     * @param teamId 队伍id
     * @param mainHeroUuid 主队英雄id
     * @param mainMagicalUuid 主队武器id，为空则卸下
     */
    public teamHeroChangeMaigcal(teamId: number, mainHeroUuid: string, mainMagicalUuid?: string): void {
        let change = false;
        let battleFormationHeroList = this.getTeamFormationHeroInfoList(teamId);
        for (let i = 0; i < battleFormationHeroList.length; ++i) {
            let heroInfo = battleFormationHeroList.get(i);
            if (heroInfo.heroUuid == mainHeroUuid) {
                if (heroInfo.magicalUuids.length) {
                    let index = 0;
                    if (heroInfo.magicalUuids.get(index) != mainMagicalUuid) {
                        change = true;
                        if (!mainMagicalUuid) {
                            // 卸下
                            heroInfo.magicalUuids.removeAt(index);
                        } else {
                            // 更换
                            heroInfo.magicalUuids.set(index, mainMagicalUuid);
                        }
                    }
                } else {
                    if (mainMagicalUuid) {
                        // 穿戴
                        change = true;
                        heroInfo.magicalUuids.add(mainMagicalUuid);
                    }
                }
                break;
            }
        }
        if (change) {
            BattleFormationProxy.Ins.ModifyBattleFormationTeamRequest({ teamId: teamId, battleFormationTeamInfo: { battleFormationHeroList: battleFormationHeroList } }, []);
        }
    }

    /**
     * 队伍英雄修改卡械
     * @param teamId 队伍id
     * @param mainHeroUuid 主队英雄id
     * @param mainArtifactUuid 主队卡械id，为空则卸下
     */
    public teamHeroChangeArtifact(teamId: number, mainHeroUuid: string, mainArtifactUuid?: string): void {
        let change = false;
        let battleFormationHeroList = this.getTeamFormationHeroInfoList(teamId);
        for (let i = 0; i < battleFormationHeroList.length; ++i) {
            let heroInfo = battleFormationHeroList.get(i);
            if (heroInfo.heroUuid == mainHeroUuid) {
                if (heroInfo.heroArtifactUuids.length) {
                    let index = 0;
                    if (heroInfo.heroArtifactUuids.get(index) != mainArtifactUuid) {
                        change = true;
                        if (!mainArtifactUuid) {
                            // 卸下
                            heroInfo.heroArtifactUuids.removeAt(index);
                        } else {
                            // 更换
                            heroInfo.heroArtifactUuids.set(index, mainArtifactUuid);
                        }
                    }
                } else {
                    if (mainArtifactUuid) {
                        // 穿戴
                        change = true;
                        heroInfo.heroArtifactUuids.add(mainArtifactUuid);
                    }
                }
                break;
            }
        }
        if (change) {
            BattleFormationProxy.Ins.ModifyBattleFormationTeamRequest({ teamId: teamId, battleFormationTeamInfo: { battleFormationHeroList: battleFormationHeroList } }, []);
        }
    }

    /**
     * 队伍英雄修改护身符
     * @param teamId 队伍id
     * @param mainHeroUuid 主队英雄id
     * @param runePos 护身符位置
     * @param mainRuneUuid 主队护身符id，为空则卸下
     */
    public teamHeroChangeRune(teamId: number, mainHeroUuid: string, runePos: number, mainRuneUuid?: string): void {
        let change = false;
        let battleFormationHeroList = this.getTeamFormationHeroInfoList(teamId);
        for (let i = 0; i < battleFormationHeroList.length; ++i) {
            let heroInfo = battleFormationHeroList.get(i);
            if (heroInfo.heroUuid == mainHeroUuid) {
                if (heroInfo.runeUuidInfos.length) {
                    let find = false;
                    for (let j = 0; j < heroInfo.runeUuidInfos.length; ++j) {
                        let info = heroInfo.runeUuidInfos.get(j);
                        if (info.pos == runePos) {
                            find = true;
                            if (info.uuid != mainRuneUuid) {
                                change = true;
                                if (!mainRuneUuid) {
                                    // 卸下
                                    heroInfo.runeUuidInfos.removeAt(j);
                                } else {
                                    // 更换
                                    info.uuid = mainRuneUuid;
                                }
                            }
                            break;
                        }
                    }
                    if (!find && mainHeroUuid) {
                        // 穿戴
                        change = true;
                        heroInfo.runeUuidInfos.add({ uuid: mainRuneUuid, pos: runePos });
                    }
                } else {
                    if (mainRuneUuid) {
                        // 穿戴
                        change = true;
                        heroInfo.runeUuidInfos.add({ uuid: mainRuneUuid, pos: runePos });
                    }
                }
                break;
            }
        }
        if (change) {
            BattleFormationProxy.Ins.ModifyBattleFormationTeamRequest({ teamId: teamId, battleFormationTeamInfo: { battleFormationHeroList: battleFormationHeroList } }, []);
        }
    }

    /**
     * 队伍英雄卸下全部护身符
     * @param teamId 队伍id
     * @param mainHeroUuid 主队英雄id
     */
    public teamHeroPutDownAllRune(teamId: number, mainHeroUuid: string): void {
        let change = false;
        let battleFormationHeroList = this.getTeamFormationHeroInfoList(teamId);
        for (let i = 0; i < battleFormationHeroList.length; ++i) {
            let heroInfo = battleFormationHeroList.get(i);
            if (heroInfo.heroUuid == mainHeroUuid) {
                if (heroInfo.runeUuidInfos.length) {
                    change = true;
                    heroInfo.runeUuidInfos.clear();
                }
                break;
            }
        }
        if (change) {
            BattleFormationProxy.Ins.ModifyBattleFormationTeamRequest({ teamId: teamId, battleFormationTeamInfo: { battleFormationHeroList: battleFormationHeroList } }, []);
        }
    }

    /**
     * 队伍英雄修改鱼
     * @param teamId 队伍id
     * @param mainHeroUuid 主队英雄id
     * @param fishType 鱼类型
     * @param fishPos 鱼位置
     * @param mainFishUuid 主队鱼id，为空则卸下
     */
    public teamHeroChangeFish(teamId: number, mainHeroUuid: string, fishType: EFishType_Fishing_Enum, fishPos: number, mainFishUuid?: string): void {
        let change = false;
        let type = BattleFormationProxyCallEnum.ChangeFish;
        let battleFormationHeroList = this.getTeamFormationHeroInfoList(teamId);
        for (let i = 0; i < battleFormationHeroList.length; ++i) {
            let heroInfo = battleFormationHeroList.get(i);
            if (heroInfo.heroUuid == mainHeroUuid) {
                if (heroInfo.fishUuidInfos.length) {
                    let find = false;
                    for (let j = 0; j < heroInfo.fishUuidInfos.length; ++j) {
                        let info = heroInfo.fishUuidInfos.get(j);
                        let fish = FishingModule.Ins.getFish(info.uuid);
                        let fishCfg = FishLO.get(fish.code);
                        if (info.pos == fishPos && fishCfg.type == fishType) {
                            find = true;
                            if (info.uuid != mainFishUuid) {
                                change = true;
                                if (!mainFishUuid) {
                                    // 卸下
                                    heroInfo.fishUuidInfos.removeAt(j);
                                    type = BattleFormationProxyCallEnum.PutDownFish;
                                } else {
                                    // 更换
                                    info.uuid = mainFishUuid;
                                }
                            }
                            break;
                        }
                    }
                    if (!find && mainHeroUuid) {
                        // 穿戴
                        change = true;
                        heroInfo.fishUuidInfos.add({ uuid: mainFishUuid, pos: fishPos });
                    }
                } else {
                    if (mainFishUuid) {
                        // 穿戴
                        change = true;
                        heroInfo.fishUuidInfos.add({ uuid: mainFishUuid, pos: fishPos });
                    }
                }
                break;
            }
        }
        if (change) {
            BattleFormationProxy.Ins.ModifyBattleFormationTeamRequest({ teamId: teamId, battleFormationTeamInfo: { battleFormationHeroList: battleFormationHeroList } }, [{ source: type }]);
        }
    }

    /**获取对应队伍英雄的主队英雄uuid */
    public getTrueMainHeroUuid(teamId: number, teamHeroUuid: string): string {
        let mainHeroUuid = this.getMainHero(teamId, teamHeroUuid);
        if (!mainHeroUuid) {
            mainHeroUuid = teamHeroUuid;
        }
        return mainHeroUuid;
    }

    /**获取对应主队英雄的队伍英雄展示信息 */
    public getTrueTeamHeroInfo(teamId: number, mainHeroUuid: string): Hero_GameDef_S2C {
        let teamHero = this.getTeamHero(teamId, mainHeroUuid);
        if (teamHero) {
            return teamHero;
        } else {
            let mainHero = HeroModule.Ins.getHero(mainHeroUuid);
            let heroCfg = HeroLO.get(mainHero.code);
            // a映射b后，后端会返回c指向b，c使用b的装备和等级
            // 界面通过a找到c并显示c的数据（后端已有数据），通过b的subtype找到a并修改显示等级（互相映射，前端自己构造数据）
            let mainFakeMapUuid = this.getMainHeroBySubType(teamId, heroCfg.subType);
            if (mainFakeMapUuid) {
                let fakeMapHero: Hero_GameDef_S2C;
                // 数据正常时死循环并不会出现，这里做下预防，防止数据错误导致的死循环
                let checkedUuids = [mainHero.uuid];
                // 这里会有连续映射，吕布映射曹操，曹操映射孙悟空，则孙悟空显示吕布的原始等级数据
                while (mainFakeMapUuid && checkedUuids.indexOf(mainFakeMapUuid) == -1) {
                    checkedUuids.push(mainFakeMapUuid);
                    fakeMapHero = HeroModule.Ins.getHero(mainFakeMapUuid);
                    let fakeMapHeroCfg = HeroLO.get(fakeMapHero.code);
                    mainFakeMapUuid = this.getMainHeroBySubType(teamId, fakeMapHeroCfg.subType);
                }
                let resultHero = new Hero_GameDef_S2C();
                resultHero.uuid = mainHero.uuid;
                resultHero.code = mainHero.code;
                resultHero.dermaCode = mainHero.dermaCode;
                resultHero.starLevel = mainHero.starLevel;
                resultHero.awakeLevel = mainHero.awakeLevel;
                resultHero.transformLevel = mainHero.transformLevel;

                resultHero.level = fakeMapHero.level;
                resultHero.sectionLevel = fakeMapHero.sectionLevel;
                resultHero.pos = 0;
                return resultHero;
            } else {
                return mainHero;
            }
        }
    }

    /**
     * 获取对应类型英雄映射的主队uuid，用于映射后的特殊显示
     * @param teamId 队伍id
     * @param subType 英雄类型
     * @returns 对应主队英雄uuid，没有则返回空
     */
    public getMainHeroBySubType(teamId: number, subType: number): string {
        let subType2MainHeroUuidMap = this._subType2MainHeroUuidMap.getValue(teamId);
        if (subType2MainHeroUuidMap) {
            return subType2MainHeroUuidMap.getValue(subType) ?? '';
        }
        return '';
    }
}