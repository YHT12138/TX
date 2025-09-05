/*
 * @Author: yg
 * @Date: 2022/08/19
 * @Description: 武器工具类
 */

import { ItemLO } from "../../../config/ItemLO";
import { MagicalArtifactUpgradeLO } from "../../../config/MagicalArtifactUpgradeLO";
import { MagicalLO } from "../../../config/MagicalLO";
import { MagicalPositionAttrLO } from "../../../config/MagicalPositionAttrLO";
import { MagicalReformStarLO } from "../../../config/MagicalReformStarLO";
import { MagicalSectionLO } from "../../../config/MagicalSectionLO";
import { MagicalSkillMapLO } from "../../../config/MagicalSkillMapLO";
import { MagicalUpgradeLO } from "../../../config/MagicalUpgradeLO";
import { MagicalUpstarLO } from "../../../config/MagicalUpstarLO";
import { Dictionary } from "../../../extension/basecore/Dictionary";
import { List } from "../../../extension/basecore/List";
import { entryInfo_GameDef_S2C, Magical_GameDef_S2C } from "../../../proxy/proto/GameDefProto";
import { MagicalType_Magical_Enum } from "../../../proxy/proto/MagicalProto";
import { EPropType_Prop_Enum } from "../../../proxy/proto/PropProto";
import { EntityDataLoader } from "../../common/entites/EntityDataLoader";
import { MagicalModule } from "../MagicalModule";

export class MagicalUtil {
    private static magicalUpLevelCfgMap: { [code: number]: MagicalUpgradeLO[] } = {};
    private static magicalAttrUpStarCfgMap: { [id: number]: MagicalUpstarLO[] } = {};
    private static magicalAttrUpStarAttrsCfgMap: { [pos: number]: MagicalPositionAttrLO[] } = {};
    private static magicalMaxLevelMap: { [code: number]: number } = {};
    private static magicalSkillItemCodeList = new List<number>();
    private static magicalRandomAttrNumMap: { [code: number]: [number, number] } = {};

    private static magicalTransformLevelCfgMap: { [code: number]: MagicalArtifactUpgradeLO[] } = {};
    private static magicalTransformSectionCfgMap: { [code: number]: MagicalSectionLO[] } = {};
    private static magicalTransformSkillCfgMap: { [id: number]: number[] } = {};

    /**获取对应等级的武器配置 */
    public static getMagicalUpLevelCfg(code: number, level: number): MagicalUpgradeLO | undefined {
        if (!this.magicalUpLevelCfgMap[code]) {
            this.magicalUpLevelCfgMap[code] = [];
            MagicalUpgradeLO.store.forEach((cfg) => {
                if (cfg.code == code) {
                    this.magicalUpLevelCfgMap[code][cfg.level] = cfg;
                }
            })
        }
        return this.magicalUpLevelCfgMap[code][level];
    }

    /**获取词条对应等级的升星配置 */
    public static getMagicalAttrUpStarCfg(id: number, level: number): MagicalUpstarLO | undefined {
        if (!this.magicalAttrUpStarCfgMap[id]) {
            this.magicalAttrUpStarCfgMap[id] = [];
            MagicalUpstarLO.store.forEach((cfg) => {
                if (cfg.code == id) {
                    this.magicalAttrUpStarCfgMap[id][cfg.level] = cfg;
                }
            })
        }
        return this.magicalAttrUpStarCfgMap[id][level];
    }

    /**获取武器最大等级 */
    public static getMagicalMaxLevel(code: number): number {
        if (!this.magicalMaxLevelMap[code]) {
            if (!this.magicalUpLevelCfgMap[code]) {
                this.getMagicalUpLevelCfg(code, 0);
            }
            this.magicalMaxLevelMap[code] = this.magicalUpLevelCfgMap[code].length - 1;
        }
        return this.magicalMaxLevelMap[code];
    }

    /**判断武器是否满级 */
    public static isMagicalMaxLevel(magical: Magical_GameDef_S2C): boolean {
        return magical.level >= this.getMagicalMaxLevel(magical.code);
    }

    /**获取武器最大星级 */
    public static getMagicalMaxStar(): number {
        let pos = 1;
        this.getMagicalUpStarPosCfg(pos, 0);
        let cfgs = this.magicalAttrUpStarAttrsCfgMap[pos];
        return cfgs[cfgs.length - 1].level;
    }

    /**获取对应位置对应等级武器升星消耗的道具数量 */
    public static getMagicalUpStarCostNum(pos: number, level: number): number {
        let cfg = this.getMagicalUpStarPosCfg(pos, level);
        return cfg?.entityCost ?? 0;
    }

    /**判断对应武器对应词条本轮是否可升星 */
    public static isMagicalCanUpStar(magical: Magical_GameDef_S2C, info: entryInfo_GameDef_S2C): boolean {
        let star = magical.starLevel;
        return info.level < (star + 1);
    }

    /**判断对应武器对应词条是否可升星且满足消耗 */
    public static isMagicalEnoughUpStar(magical: Magical_GameDef_S2C, info: entryInfo_GameDef_S2C, pos: number): boolean {
        if (this.isMagicalCanUpStar(magical, info)) {
            let level = info.level;
            let cfg = this.getMagicalUpStarPosCfg(pos, level + 1);
            if (cfg) {
                let needNum = cfg.entityCost;
                let magicalItemNum = MagicalModule.Ins.getMagicalUpItemNum(MagicalType_Magical_Enum.Star);
                let magicalNum = 0;
                MagicalModule.Ins.uuid2MagicalMap.foreach((uuid, bagMagical) => {
                    if (bagMagical.code == magical.code && uuid != magical.uuid) {
                        if (bagMagical.isInit && !bagMagical.heroUuid) magicalNum += bagMagical.num;
                    }
                })
                return (magicalItemNum + magicalNum) >= needNum;
            }
        }
        return false;
    }

    /**获取武器技能item列表 */
    public static getMagicalSkillItemList(): List<number> {
        if (!this.magicalSkillItemCodeList.length) {
            ItemLO.store.foreach((code, cfg) => {
                if (cfg.type == EPropType_Prop_Enum.EPropTypeMagicalEngrave) {
                    this.magicalSkillItemCodeList.push(code);
                }
            })
        }
        return this.magicalSkillItemCodeList;
    }

    /**获取武器对应等级的升星位置配置 */
    public static getMagicalUpStarPosCfg(pos: number, level: number): MagicalPositionAttrLO {
        if (!this.magicalAttrUpStarAttrsCfgMap[pos]) {
            this.magicalAttrUpStarAttrsCfgMap[pos] = [];
            MagicalPositionAttrLO.store.forEach((cfg) => {
                if (cfg.code == pos) {
                    this.magicalAttrUpStarAttrsCfgMap[pos][cfg.level] = cfg;
                }
            })
        }
        return this.magicalAttrUpStarAttrsCfgMap[pos][level];
    }

    /**获取武器对应等级的升星属性 */
    public static getMagicalUpStarAttr(pos: number, level: number): number[][] | undefined {
        let cfg = this.getMagicalUpStarPosCfg(pos, level);
        if (cfg) {
            return JSON.parse(cfg.attr);
        }
        return undefined;
    }

    /**获取武器升星总属性 */
    public static getMagicalUpStarTotalAttrs(magical: Magical_GameDef_S2C): number[][] {
        let attrObj: { [type: number]: number } = {};
        for (let i = 0; i < magical?.entry?.length; ++i) {
            let pos = magical.entry.getKeyByIndex(i);
            let info = magical.entry.getValueByIndex(i);
            let attr = this.getMagicalUpStarAttr(pos, info.level);
            if (attrObj[attr[0][0]] == undefined) attrObj[attr[0][0]] = 0;
            attrObj[attr[0][0]] += attr[0][1];
        }
        let result: number[][] = [];
        for (let type in attrObj) {
            result.push([+type, attrObj[type]]);
        }
        return result;
    }

    /**获取对应武器随机词条最大最小数量 */
    public static getMagicalRandomAttrNum(code: number): [number, number] {
        if (!this.magicalRandomAttrNumMap[code]) {
            let cfg = MagicalLO.get(code);
            let initEntryNum: [number, number[][]] = JSON.parse(cfg?.initEntryNum);
            let min = Number.MAX_SAFE_INTEGER, max = Number.MIN_SAFE_INTEGER;
            if (initEntryNum) {
                initEntryNum[1].forEach((numInfo) => {
                    let num = numInfo[0];
                    if (num > max) max = num;
                    if (num < min) min = num;
                })
            }
            this.magicalRandomAttrNumMap[code] = [min, max];
        }
        return this.magicalRandomAttrNumMap[code];
    }

    /**获取武器改造对应等级升级配置 */
    public static getMagicalTransformLevelCfg(code: number, level: number): MagicalArtifactUpgradeLO | undefined {
        if (!this.magicalTransformLevelCfgMap[code]) {
            this.magicalTransformLevelCfgMap[code] = [];
            MagicalArtifactUpgradeLO.store.forEach((cfg) => {
                if (cfg.code == code) {
                    this.magicalTransformLevelCfgMap[code][cfg.level] = cfg;
                }
            })
        }
        return this.magicalTransformLevelCfgMap[code][level];
    }

    /**获取武器改造对应阶配置 */
    public static getMagicalTransformSectionCfg(code: number, section: number): MagicalSectionLO | undefined {
        if (!this.magicalTransformSectionCfgMap[code]) {
            this.magicalTransformSectionCfgMap[code] = [];
            MagicalSectionLO.store.forEach((cfg) => {
                if (cfg.code == code) {
                    this.magicalTransformSectionCfgMap[code][cfg.id] = cfg;
                }
            })
        }
        return this.magicalTransformSectionCfgMap[code][section];
    }

    /**获取武器改造对应大阶段配置 */
    public static getMagicalTransformStarCfg(code: number, star: number): MagicalReformStarLO | undefined {
        return MagicalReformStarLO.get(star);
    }

    /**获取武器改造对应技能配置 */
    public static getMagicalTransformSkillCfg(id: number, star: number): number {
        if (!this.magicalTransformSkillCfgMap[id]) {
            this.magicalTransformSkillCfgMap[id] = [];
            MagicalSkillMapLO.store.forEach((cfg) => {
                if (cfg.code == id) {
                    this.magicalTransformSkillCfgMap[id][cfg.id] = cfg.skill;
                }
            })
        }
        return this.magicalTransformSkillCfgMap[id][star];
    }

    /** 改造进阶时筛选出可消耗的武器 */
    public static checkTransformCondition(conditions: number[][], magicalCode: number, starLevel: number, entry?: Dictionary<number, entryInfo_GameDef_S2C>): boolean {
        let magicalCfg = MagicalLO.get(magicalCode);
        if (magicalCfg) {
            for (let i = 0; i < conditions.length; ++i) {
                // 品质，星级，数量
                let condition = conditions[i];
                if (magicalCfg.color == condition[0] && starLevel == condition[1]) {
                    let match = true;
                    for (let i = 0; i < entry?.length; ++i) {
                        let entryInfo = entry.getValueByIndex(i);
                        if (entryInfo.level != starLevel) {
                            match = false;
                            break;
                        }
                    }
                    if (match) return true;
                }
            }
        }
        return false;
    }

    /** 获取改造所需消耗的消耗道具 */
    public static getTransformCost(): number[][] {
        let configTransform = MagicalArtifactUpgradeLO.store;
        for (let i = 0; i < configTransform.length; i++) {
            let costs: number[][] = JSON.parse(configTransform.get(i).costs);
            if (costs && costs.length > 0) {
                return costs;
            }
        }
        return [];
    }

    /** 获取改造升星所需消耗的消耗道具 */
    public static getTransformUpStarCost(): number[][] {
        let configTransform = MagicalReformStarLO.store;
        for (let i = 0; i < configTransform.length; i++) {
            let costs: number[][] = JSON.parse(configTransform.get(i).costs);
            if (costs && costs.length > 0) {
                return costs;
            }
        }
        return [];
    }

    /** 武器是否可以改造 */
    public static isMagicalCanTransform(magical: Magical_GameDef_S2C): boolean {
        let maxStar = MagicalUtil.getMagicalMaxStar();
        let starLevel = magical.starLevel ?? 0;
        if (starLevel < maxStar) return false;
        let curStarLevel = magical.reformStar ?? 0;
        let nextConfig = MagicalUtil.getMagicalTransformStarCfg(magical.code, curStarLevel + 1);
        if (!nextConfig) return false;

        return true;
    }

    /**检查武器改造是否可大突破，注意，这里不检查是否在大突破阶级 */
    public static isMagicalCanUpTransformStar(magical: Magical_GameDef_S2C): boolean {
        let star = magical.reformStar ?? 0;
        let config = MagicalUtil.getMagicalTransformStarCfg(magical.code, star + 1);
        if (config) {
            let costs = JSON.parse(config.costs);
            return EntityDataLoader.Ins.checkEnough(costs);
        }
        return false;
    }

    /**检查武器改造是否可进阶，注意，这里不检查是否在进阶等级 */
    public static isMagicalCanUpTransformSection(magical: Magical_GameDef_S2C): boolean {
        let cnt = 0;

        // 这里有问题，应该多个条件分开判断，目前配置只有一个条件所以可以正常运行，暂时没时间改了
        let curSecLevel = magical.reformSection ?? 0;
        let costCfg = MagicalUtil.getMagicalTransformSectionCfg(magical.code, curSecLevel + 1);
        if (costCfg) {
            let costConditions = JSON.parse(costCfg.costs);
            let originMagicalUuid = magical.uuid;

            MagicalModule.Ins.uuid2MagicalMap.foreach((uuid, info) => {
                if (info.uuid != originMagicalUuid && MagicalUtil.checkTransformCondition(costConditions, info.code, info.starLevel, info.entry) && !info.reformLevel) {
                    let magicalNum = info.num ?? 1;
                    cnt += magicalNum;
                }
            })

            let sum = 0;
            for (let i = 0; i < costConditions.length; i++) {
                sum += costConditions[i][2];
            }
            return cnt >= sum;
        }
        return false;
    }

    /**检查武器改造是否可升级 */
    public static isMagicalCanUpTransformLevel(magical: Magical_GameDef_S2C): boolean {
        let level = magical.reformLevel ?? 0;
        let config = MagicalUtil.getMagicalTransformLevelCfg(magical.code, level + 1);
        if (config) {
            let costs = JSON.parse(config.costs);
            return EntityDataLoader.Ins.checkEnough(costs);
        }
        return false;
    }

    /**清理数据 */
    public static clearCache(): void {
        this.magicalUpLevelCfgMap = {};
        this.magicalAttrUpStarCfgMap = {};
        this.magicalMaxLevelMap = {};
        this.magicalAttrUpStarAttrsCfgMap = {};
        this.magicalSkillItemCodeList.clear();
        this.magicalRandomAttrNumMap = {};

        this.magicalTransformLevelCfgMap = {};
        this.magicalTransformSectionCfgMap = {};
        this.magicalTransformSkillCfgMap = {};
    }
}