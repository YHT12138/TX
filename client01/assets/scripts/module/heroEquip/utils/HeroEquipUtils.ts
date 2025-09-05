/*
 * @Author: yg
 * @Date: 2021/12/08
 * @Description: 传承卡工具
 */

import { ConstLO } from "../../../config/ConstLO";
import { EquipSuitLO } from "../../../config/EquipSuitLO";
import { EquipUpgradeCostsLO } from "../../../config/EquipUpgradeCostsLO";
import { EquipUpsectionCostsLO } from "../../../config/EquipUpsectionCostsLO";
import { Equip_GameDef_S2C } from "../../../proxy/proto/GameDefProto";
import { EntityDataLoader } from "../../common/entites/EntityDataLoader";
import { HeroAltarModule } from "../../heroAltar/HeroAltarModule";
import { SummonerModule } from "../../summoner/SummonerModule";
import { HeroEquipModule } from "../HeroEquipModule";

export class HeroEquipUtils {
    private static equipUpLevelCfgMap: { [code: number]: number[] } = {};
    private static equipUpLevelCostMap: { [code: number]: number[][][] } = {};

    /**英雄升级消耗 */
    private static _upLevelCost: number[];
    public static get upLevelCost(): number[] {
        if (!this._upLevelCost) {
            this._upLevelCost = JSON.parse(ConstLO.get('EquipUpgradeSimpleCosts').constValue);
        }
        return this._upLevelCost;
    }

    public static initEquipUpLevelCfgMapByCode(code: number): void {
        if (!this.equipUpLevelCfgMap[code]) {
            this.equipUpLevelCfgMap[code] = [];
            let allCfgs = EquipUpgradeCostsLO.store;
            let tempCfg: EquipUpgradeCostsLO;
            for (let i = 0; i < allCfgs.length; i++) {
                tempCfg = allCfgs.get(i);
                if (tempCfg.code == code) {
                    this.equipUpLevelCfgMap[code][tempCfg.level] = i;
                }
            }
        }
    }

    /**获取装备对应等级的消耗配置 */
    public static getEquipLevelCostCfg(code: number, level: number): EquipUpgradeCostsLO | undefined {
        this.initEquipUpLevelCfgMapByCode(code);
        let index = this.equipUpLevelCfgMap[code][level];
        return EquipUpgradeCostsLO.store.get(index);
    }

    /**获取装备对应阶的消耗配置 */
    public static getEquipSectionCostCfg(code: number, sectionLevel: number): EquipUpsectionCostsLO | undefined {
        let allCfgs = EquipUpsectionCostsLO.store;
        for (let i = 0; i < allCfgs.length; i++) {
            const cfg = allCfgs.get(i);
            if (cfg.code == code && cfg.level == sectionLevel) {
                return cfg;
            }
        }
    }

    /**装备最高等级 */
    private static _maxLevel = -1;
    public static get maxLevel(): number {
        if (this._maxLevel == -1) {
            EquipUpgradeCostsLO.store.forEach((cfg, index) => {
                if (cfg.level > this._maxLevel) this._maxLevel = cfg.level;
            });
        }
        return this._maxLevel;
    }

    /**获取最大等级 */
    public static getMaxLevel(code: number, secLevel: number): number {
        return this.getSectionMaxLevel(code, secLevel) || this.maxLevel;
    }

    /**获取当前可达到的最高等级，判断主公等级 */
    public static getMaxLevelWithMaster(equip: Equip_GameDef_S2C): number {
        let masterLevel = SummonerModule.Ins.info?.level ?? 0;
        return Math.min(this.getMaxLevel(equip.code, equip.sectionLevel), masterLevel);
    }

    /**获取装备对应阶最高等级，不存在则返回0 */
    public static getSectionMaxLevel(code: number, sectionLevel: number): number {
        // 取下一阶的起始等级即可
        let sectionConfig = this.getEquipSectionCostCfg(code, sectionLevel + 1);
        return sectionConfig?.equipLevel ?? 0;
    }

    /**判断是否达到进阶等级 */
    public static isUpSectionLevel(equip: Equip_GameDef_S2C): boolean {
        return equip.level === this.getSectionMaxLevel(equip.code, equip.sectionLevel);
    }

    /**判断是否可进阶 */
    public static checkCanUpSectionWithMaster(equip: Equip_GameDef_S2C): boolean {
        // let masterSectioinLevel = SummonerModule.Ins.info?.sectionLevel ?? 0;
        // return masterSectioinLevel > magical.sectionLevel;
        // 改为根据等级判定
        let masterLevel = SummonerModule.Ins.info?.level ?? 0;
        return masterLevel > equip.level;
    }

    /**判断是否可升级 */
    public static checkCanUpLevelWithMaster(equip: Equip_GameDef_S2C): boolean {
        let masterLevel = SummonerModule.Ins.info?.level ?? 0;
        return masterLevel > equip.level;
    }

    /**获取装备可提升的等级及对应消耗 */
    public static getCanUpLevelAndCostInfo(code: number, curLevel: number, maxLevel: number, levelStep = [1, 5, 10, 50]): { upLevel: number, cost: number[][] } {
        let result = { upLevel: levelStep[0], cost: [] };
        let costMap: { [code: number]: { type: number, num: number } } = {};
        let haveMap: { [code: number]: number } = {};
        let stepIndex = 0;
        if (curLevel < maxLevel) {
            let enough = true;
            for (let level = curLevel + 1; level <= maxLevel; level++) {
                let costs = this.getEquipLevelCfgCost(code, level);
                costs.forEach((cost) => {
                    let type = cost[0];
                    let code = cost[1];
                    if (!costMap[code]) costMap[code] = { type: type, num: 0 };
                    if (!haveMap[code]) haveMap[code] = EntityDataLoader.Ins.getDataLoaderByTypeCode(type, code).hasNum;
                    costMap[code].num += cost[2];
                    if (costMap[code].num > haveMap[code]) enough = false;
                })
                let curStep = levelStep[stepIndex];
                if ((enough || stepIndex == 0) && level - curLevel == curStep) {
                    result.upLevel = curStep;
                    result.cost = this.getCostArrayByCostMap(costMap);
                    ++stepIndex;
                }
                if (!enough || stepIndex >= levelStep.length) break;
            }
        } else {
            result.cost = this.getEquipLevelCfgCost(code, curLevel + 1);
        }
        return result;
    }

    private static getCostArrayByCostMap(costMap: { [code: number]: { type: number, num: number } }): number[][] {
        let result: number[][] = [];
        for (let code in costMap) {
            let costInfo = costMap[code];
            result.push([costInfo.type, +code, costInfo.num]);
        }
        return result;
    }

    /**是否可以一键重生装备 */
    public static isCanOneKeyReborn(heroUuid: string): boolean {
        let equips = HeroEquipModule.Ins.getHeroEquips(heroUuid);
        let canReborn = false;
        for (let i = 0; i < equips.length; i++) {
            if (equips[i].level > 1) {
                canReborn = true;
                break;
            }
        }
        return canReborn;
    }

    /**是否可以一键升级装备 */
    public static isCanOneKeyUpLevel(heroUuid: string): boolean {
        // 后端规则：每次升一级（能进阶则进阶），不同等级装备从低往高升级，同等级装备顺序(code从小到大排序)升级
        // 四件装备等级均不同时：找最小等级 -> (1件)升级至第二小等级 -> (2件)升级至第三小等级 -> (3件)升级至第四小等级 -> 四件装备顺序升级
        // 前端只需找到最小等级装备判断是否可升级即可
        let isAltarHero = HeroAltarModule.Ins.isAltarHero(heroUuid);
        if (isAltarHero) return false;

        let equips = HeroEquipModule.Ins.getHeroEquips(heroUuid);
        if (equips.length) {
            let minLevelEquip: Equip_GameDef_S2C;
            equips.forEach((equip) => {
                if (!minLevelEquip || minLevelEquip.level > equip.level) {
                    minLevelEquip = equip;
                }
            })
            if (this.isUpSectionLevel(minLevelEquip)) {
                if (this.checkCanUpSectionWithMaster(minLevelEquip)) {
                    let cost = this.getUpSectionCost(minLevelEquip.code, minLevelEquip.sectionLevel);
                    if (EntityDataLoader.Ins.checkEnough(cost, false)) return true;
                }
            } else {
                if (minLevelEquip.level < this.getMaxLevelWithMaster(minLevelEquip)) {
                    let cost = this.getEquipLevelCfgCost(minLevelEquip.code, minLevelEquip.level + 1);
                    if (EntityDataLoader.Ins.checkEnough(cost, false)) return true;
                }
            }
        }
        return false;
    }

    /**
     * 获取装备进阶消耗
     * @param code 装备code
     * @param secLevel 装备当前等级
     * @returns 进阶消耗
     */
    public static getUpSectionCost(code: number, secLevel: number): number[][] {
        let nextUpSectionCfg = this.getEquipSectionCostCfg(code, secLevel + 1);
        if (nextUpSectionCfg) {
            return this.getEquipLevelCfgCost(code, nextUpSectionCfg.equipLevel + 1);
        }
        return [];
    }

    /**套装信息 */
    private static _suitMap: { [secLevel: number]: { needNum: number, attrs: number[][] }[] };
    public static get suitMap() {
        if (!this._suitMap) {
            this._suitMap = {};
            EquipSuitLO.store.forEach((cfg, index) => {
                if (!this._suitMap[cfg.type]) this._suitMap[cfg.type] = [];
                this._suitMap[cfg.type].push({ needNum: cfg.num, attrs: JSON.parse(cfg.attrAdd) });
            });
            for (let secLevel in this._suitMap) {
                this._suitMap[secLevel].sort((a, b) => a.needNum - b.needNum);
            }
        }
        return this._suitMap;
    }

    /**判断是否存在对应阶套装 */
    public static checkHaveSuit(equipSecLevel: number): boolean {
        return !!this.suitMap[equipSecLevel]?.length;
    }

    /**获取英雄对应阶套装数量 */
    public static getHeroSuitNum(heroUuid: string, equipSecLevel: number): number {
        let num = 0;
        if (this.checkHaveSuit(equipSecLevel)) {
            HeroEquipModule.Ins.getHeroEquips(heroUuid).forEach((equip) => {
                if (equip.sectionLevel == equipSecLevel) num++;
            });
        }
        return num;
    }

    /**获取装备对应等级配置的消耗 */
    public static getEquipLevelCfgCost(code: number, level: number): number[][] {
        if (!this.equipUpLevelCostMap[code]) {
            this.equipUpLevelCostMap[code] = [];
        }
        if (!this.equipUpLevelCostMap[code][level]) {
            let upgradeConfig = this.getEquipLevelCostCfg(code, level);
            let costs: number[][] = upgradeConfig ? [[this.upLevelCost[0], this.upLevelCost[1], upgradeConfig.costs]] : [];
            this.equipUpLevelCostMap[code][level] = costs;
        }
        return this.equipUpLevelCostMap[code][level];
    }

    /**清理缓存数据，排除配置可能会更新的问题 */
    public static clearCache(): void {
        this.equipUpLevelCfgMap = {};
        this.equipUpLevelCostMap = {};
        this._upLevelCost = undefined;
    }
}