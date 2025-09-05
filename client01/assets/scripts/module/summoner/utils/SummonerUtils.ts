/*
 * @Author: yg
 * @Date: 2022/04/22
 * @Description: 主公工具函数
 */

import { ConstLO } from "../../../config/ConstLO";
import { SummonerDestinyLO } from "../../../config/SummonerDestinyLO";
import { SummonerUpGradeLO } from "../../../config/SummonerUpGradeLO";
import { SummonerUpSectionLO } from "../../../config/SummonerUpSectionLO";
import { ResPathUtils } from "../../../core/utils/ResPathUtils";
import { UnlockMgr } from "../../../core/utils/UnlockMgr";
import { MODEL_QUALITY } from "../../../extension/game/GameSpine";
import { MODULE_Common_Enum } from "../../../proxy/proto/CommonProto";
import { EntityDataLoader } from "../../common/entites/EntityDataLoader";
import { HeroModule } from "../../hero/HeroModule";
import { HeroAltarModule } from "../../heroAltar/HeroAltarModule";
import { SummonerModule } from "../SummonerModule";
import { SummonerSkinModule } from "../SummonerSkinModule";

export class SummonerUtils {
    private static summonerUpLevelCostMap: { [level: number]: number[][] } = {};

    private static _summonerMaxLevel = -1;
    /**主公配置的最高等级 */
    public static get summonerMaxLevel(): number {
        if (this._summonerMaxLevel == -1) {
            SummonerUpGradeLO.store.foreach((level, cfg) => {
                if (level > this._summonerMaxLevel) this._summonerMaxLevel = level;
            });
        }
        return this._summonerMaxLevel;
    }

    /**主公升级消耗 */
    private static _upLevelCost: number[];
    public static get upLevelCost(): number[] {
        if (!this._upLevelCost) {
            this._upLevelCost = JSON.parse(ConstLO.get('SummonerUpgradeSimpleCosts').constValue);
        }
        return this._upLevelCost;
    }

    /**获取主公对应阶最大等级*/
    public static getSectionMaxLevel(secLevel: number): number {
        let secCfg = SummonerUpSectionLO.get(secLevel + 1);
        return Math.min(secCfg?.levelLimit ?? Number.POSITIVE_INFINITY, this.summonerMaxLevel);
    }

    /**返回主公实际可以到达的最大等级 */
    public static getTrueMaxLevel(maxLevel: number): { maxLevel: number, limit: number } {
        let bagHeroLevel = HeroModule.Ins.getTopHeroMinLevel();
        let trueMaxLevel = maxLevel;
        let limit = 0;
        for (let i = maxLevel; i >= 0; --i) {
            let levelConfig = SummonerUpGradeLO.get(i);
            let heroLevelLimit = levelConfig.heroLevelLimit;
            if (bagHeroLevel >= heroLevelLimit) {
                trueMaxLevel = i == maxLevel ? maxLevel : levelConfig.level;
                break;
            } else {
                limit = heroLevelLimit;
            }
        }
        let altarMaxLevel = HeroAltarModule.Ins.info.levelMax
        trueMaxLevel = Math.min(trueMaxLevel, altarMaxLevel)
        return { maxLevel: trueMaxLevel, limit: limit }
    }

    /**获取主公可提升的等级及对应消耗 */
    public static getCanUpLevelAndCostInfo(curLevel: number, maxLevel: number, levelStep = [1, 5, 10, 50]): { upLevel: number, cost: number[][] } {
        let result = { upLevel: levelStep[0], cost: [] };
        let costMap: { [code: number]: { type: number, num: number } } = {};
        let haveMap: { [code: number]: number } = {};
        let stepIndex = 0;
        if (curLevel < maxLevel) {
            let enough = true;
            for (let level = curLevel + 1; level <= maxLevel; level++) {
                let costs = this.getSummonerLevelCfgCost(level)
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
            result.cost = this.getSummonerLevelCfgCost(curLevel + 1)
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

    /**判断主公是否达到进阶等级 */
    public static isUpSectionLevel(): boolean {
        let info = SummonerModule.Ins.info;
        if (info) {
            let secCfg = SummonerUpSectionLO.get(info.sectionLevel + 1);
            if (secCfg) {
                return info.level === secCfg.levelLimit;
            }
        }
        return false;
    }

    /**获取主公模型名字 */
    public static getSummonerModel(): string {
        let a = SummonerSkinModule.Ins.getSummonCurWearSkin()
        return a
    }


    /**获取主公皮肤路径 */
    public static getSummonerSkinPath(skinCode?: number) {
        let a = skinCode != undefined ? SummonerSkinModule.Ins.getSummonerSkinByCode(skinCode) : SummonerSkinModule.Ins.getSummonCurWearSkin();
        let b = ResPathUtils.getModelPath(`${a}/${a}`);
        return b
    }


    /**获取主公模型 */
    public static getSummonerModelQuality(isBig = true): number {
        return isBig ? MODEL_QUALITY.HIGH : MODEL_QUALITY.LOW;
    }

    /**获取主公进阶消耗 */
    public static getSummonerUpSectionCost(curSecLevel: number): number[][] {
        let upSecCfg = SummonerUpSectionLO.get(curSecLevel + 1);
        return JSON.parse(upSecCfg?.cost);
    }

    /**获取主公对应等级配置的消耗 */
    public static getSummonerLevelCfgCost(level: number): number[][] {
        if (!this.summonerUpLevelCostMap[level]) {
            let upgradeConfig = SummonerUpGradeLO.get(level);
            let costs: number[][] = upgradeConfig ? [[this.upLevelCost[0], this.upLevelCost[1], upgradeConfig.cost]] : [];
            this.summonerUpLevelCostMap[level] = costs;
        }
        return this.summonerUpLevelCostMap[level];
    }

    /**获取天命id所对应的技能code，没有则返回0 */
    public static getDestinySkillCode(id: number): number {
        let cfg = SummonerDestinyLO.get(id);
        if (cfg?.desSkill) {
            return JSON.parse(cfg.desSkill)[0];
        }
        return 0;
    }

    /**判断天命是否满级 */
    public static isDestinyMax(): boolean {
        let curCode = SummonerModule.Ins.info?.destinyLevel ?? 0;
        return !SummonerDestinyLO.get(curCode + 1);
    }

    /**是否可操作出招设置 */
    public static isCanOperateBattleSkill(): boolean {
        // 解锁且存在技能
        if (UnlockMgr.Ins.checkPass(MODULE_Common_Enum.SummonerDestiny, false).allow) {
            let curPassId = SummonerModule.Ins.info?.destinyLevel ?? 0;
            let allCfgs = SummonerDestinyLO.store;
            for (let i = 0; i < allCfgs.length; ++i) {
                let id = allCfgs.getKeyByIndex(i);
                if (curPassId >= id) {
                    let cfg = allCfgs.getValueByIndex(i);
                    if (cfg.desSkill) return true;
                } else {
                    return false;
                }
            }
        }
        return false;
    }


    private static _maxSection = -1
    public static get maxSection() {
        if (this._maxSection == -1) {
            let allCfgs = SummonerUpSectionLO.store;
            for (let i = allCfgs.length - 1; i >= 0; --i) {
                let cfg = allCfgs.getValueByIndex(i);
                // 注意这里是粗略判断，处于边界时认为是上一阶
                if (this._maxSection < cfg.sectionLevel) {
                    this._maxSection = cfg.sectionLevel
                }
            }
        }
        return this._maxSection
    }

    /**清理缓存数据，排除配置可能会更新的问题 */
    public static clearCache(): void {
        this.summonerUpLevelCostMap = {};
        this._summonerMaxLevel = -1;
        this._maxSection = -1;
        this._upLevelCost = undefined;
    }
}