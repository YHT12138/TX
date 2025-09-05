/*
 * @Author: yg
 * @Date: 2021/10/25
 * @Description: 英雄相关工具
 */

import { AvatarLO } from "../../../config/AvatarLO";
import { ConstLO } from "../../../config/ConstLO";
import { HeroLO } from "../../../config/HeroLO";
import { HeroSectionLO } from "../../../config/HeroSectionLO";
import { HeroUpgradeCostsLO } from "../../../config/HeroUpgradeCostsLO";
import { HeroUpstarCostsLO } from "../../../config/HeroUpstarCostsLO";
import { COLOR_2_FONT_COLOR, SKILL_CODE } from "../../../core/constant/ClientEnum";
import { AudioMgr } from "../../../extension/audio/AudioMgr";
import { Hero_GameDef_S2C } from "../../../proxy/proto/GameDefProto";
import { EntityDataLoader } from "../../common/entites/EntityDataLoader";
import { HeroAltarModule } from "../../heroAltar/HeroAltarModule";
import { SummonerModule } from "../../summoner/SummonerModule";
import { HeroModule } from "../HeroModule";

export class HeroUtils {
    private static heroUpLevelCostMap: { [level: number]: number[][] } = {};
    private static heroStar2CodeMap: { [subtype: number]: { [star: number]: number } } = {};

    public static heroMaxStar = 40;

    private static _heroMaxLevel = -1;
    /**英雄配置的最高等级 */
    public static get heroMaxLevel(): number {
        if (this._heroMaxLevel == -1) {
            HeroUpgradeCostsLO.store.foreach((level, cfg) => {
                if (level > this._heroMaxLevel) this._heroMaxLevel = level;
            });
        }
        return this._heroMaxLevel;
    }

    /**英雄升级消耗 */
    private static _upLevelCost: number[];
    public static get upLevelCost(): number[] {
        if (!this._upLevelCost) {
            this._upLevelCost = JSON.parse(ConstLO.get('HeroUpgradeSimpleCosts').constValue);
        }
        return this._upLevelCost;
    }

    /**获取英雄当前可达到的最高等级，不判断主公等级 也不判断祭坛*/
    public static getHeroMaxLevel(heroCode: number, sectionLevel: number): number;
    public static getHeroMaxLevel(hero: Hero_GameDef_S2C): number;
    public static getHeroMaxLevel(heroOrCode: Hero_GameDef_S2C | number, secLevel?: number): number {
        let code: number;
        let sectionLevel: number;
        if (typeof heroOrCode === "number") {
            code = heroOrCode;
            sectionLevel = secLevel ?? 0;
        } else {
            code = heroOrCode.code;
            sectionLevel = heroOrCode.sectionLevel ?? 0;
        }
        let secMaxLevel = this.getMaxLevelBySecLevel(sectionLevel);
        return Math.min(secMaxLevel || Number.POSITIVE_INFINITY, this.heroMaxLevel);
    }

    /**获取英雄当前可达到的最高等级，判断主公等级 */
    public static getHeroMaxLevelWithMaster(hero: Hero_GameDef_S2C,): number {
        let masterLevel = SummonerModule.Ins.info?.level ?? 0;
        return Math.min(this.getHeroMaxLevel(hero), masterLevel);
    }

    /**判断英雄是否达到进阶等级 */
    public static isUpSectionLevel(hero: Hero_GameDef_S2C): boolean {
        // 配置是对应阶起始等级
        let sectionCfg = HeroSectionLO.get(hero.sectionLevel + 1);
        if (sectionCfg) {
            return hero.level === sectionCfg.level;
        }
        return false;
    }

    private static _heroMaxSection = 0
    public static get heroMaxSection() {
        if (this._heroMaxSection == 0) {
            let allCfgs = HeroSectionLO.store;
            for (let i = allCfgs.length - 1; i >= 0; --i) {
                let cfg = allCfgs.getValueByIndex(i);
                // 注意这里是粗略判断，处于边界时认为是上一阶
                if (this._heroMaxSection < cfg.id) {
                    this._heroMaxSection = cfg.id
                }
            }
        }
        return this._heroMaxSection
    }

    /**根据主公信息判断英雄是否可进阶，注意这里不判断是否已经满足英雄本身的进阶限制 */
    public static checkCanUpSectionWithMaster(hero: Hero_GameDef_S2C): boolean {
        let masterSectioinLevel = SummonerModule.Ins.info?.sectionLevel ?? 0;
        return masterSectioinLevel > hero.sectionLevel;
    }

    /**根据主公信息判断英雄是否可升级 */
    public static checkCanUpLevelWithMaster(hero: Hero_GameDef_S2C): boolean {
        let masterLevel = SummonerModule.Ins.info?.level ?? 0;
        return masterLevel > hero.level;
    }

    /**获取从x级升n级需要的消耗 */
    public static getUpLevelCosts(curLevel: number, upLevel: number): number[][] {
        let totalCosts = [];
        if (upLevel > 0) {
            for (let i = 0; i < upLevel; i++) {
                let costs = this.getHeroLevelCfgCost(curLevel + i);
                costs.forEach((cost) => {
                    let find = false;
                    for (let i = 0; i < totalCosts.length; i++) {
                        if (totalCosts[i][0] == cost[0] && totalCosts[i][1] == cost[1]) {
                            totalCosts[i][2] += cost[2];
                            find = true;
                            break;
                        }
                    }
                    if (!find) totalCosts.push(cost);
                })
            }
        }
        return totalCosts;
    }

    /**获取英雄可提升的等级及对应消耗 */
    public static getCanUpLevelAndCostInfo(curLevel: number, maxLevel: number, levelStep = [1, 5, 10, 50]): { upLevel: number, cost: number[][] } {
        let result = { upLevel: levelStep[0], cost: [] };
        let costMap: { [code: number]: { type: number, num: number } } = {};
        let haveMap: { [code: number]: number } = {};
        let stepIndex = 0;
        if (curLevel < maxLevel) {
            let enough = true;
            for (let level = curLevel; level < maxLevel; level++) {
                let costs = this.getHeroLevelCfgCost(level);
                costs.forEach((cost) => {
                    let type = cost[0];
                    let code = cost[1];
                    if (!costMap[code]) costMap[code] = { type: type, num: 0 };
                    if (!haveMap[code]) haveMap[code] = EntityDataLoader.Ins.getDataLoaderByTypeCode(type, code).hasNum;
                    costMap[code].num += cost[2];
                    if (costMap[code].num > haveMap[code]) enough = false;
                })
                let curStep = levelStep[stepIndex];
                if ((enough || stepIndex == 0) && level - curLevel == curStep - 1) {
                    result.upLevel = curStep;
                    result.cost = this.getCostArrayByCostMap(costMap);
                    ++stepIndex;
                }
                if (!enough || stepIndex >= levelStep.length) break;
            }
        } else {
            result.cost = this.getHeroLevelCfgCost(curLevel);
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

    /**获取英雄名后缀 */
    public static getHeroNameSuffix(heroOrSection: Hero_GameDef_S2C | number): string {
        let result = '';
        let secLevel = heroOrSection instanceof Hero_GameDef_S2C ? heroOrSection.sectionLevel : heroOrSection;
        if (secLevel > 0) {
            result += `+${secLevel}`;
        }
        return result;
    }

    /**判断是否可以无损换将 */
    public static isCanLosslessPutDownHero(): boolean {
        return true;
    }

    /**判断是否可以重生下阵 */
    public static isCanRebornPutDownHero(uuid: string): boolean {
        let heroLevel = HeroModule.Ins.getHero(uuid)?.level ?? 0;
        let isAltarHero = HeroAltarModule.Ins.isAltarHero(uuid);
        return heroLevel > 1 && !isAltarHero;
    }

    /**获取英雄名字颜色 */
    public static getHeroNameColor(heroOrCode: Hero_GameDef_S2C | number): cc.Color {
        let code = heroOrCode instanceof Hero_GameDef_S2C ? heroOrCode.code : heroOrCode;
        let heroCfg = HeroLO.get(code);
        return cc.color().fromHEX(COLOR_2_FONT_COLOR[heroCfg.color]);
    }

    /**获取英雄对应等级的阶数 */
    public static getHeroSectionByLevel(level: number): number {
        let allCfgs = HeroSectionLO.store;
        for (let i = allCfgs.length - 1; i >= 0; --i) {
            let cfg = allCfgs.getValueByIndex(i);
            // 注意这里是粗略判断，处于边界时认为是上一阶
            if (level > cfg.level) {
                return cfg.id;
            }
        }
        return 0;
    }

    /**获取英雄外观 */
    public static getHeroAvatar(code: number): AvatarLO {
        let heroConfig = HeroLO.get(code);
        if (heroConfig) {
            return AvatarLO.get(heroConfig.avatarCode);
        }
    }

    /** 随机播放英雄声音 **/
    public static playHeroVoice(code: number) {
        // 2024年8月13日 屏蔽英雄声音
        let avatar = HeroUtils.getHeroAvatar(code);
        if (!avatar || !avatar.talks) return false;
        let name = avatar.talks.getRandom();
        if (name && name != "") {
            AudioMgr.Ins.playVoice(name, true);
        }
    }

    /**英雄是否满星 */
    public static isHeroMaxStar(code: number): boolean {
        let upStarCfg = HeroUpstarCostsLO.get(code);
        let heroConfig = HeroLO.get(code)
        return !upStarCfg?.nextCode || (!!heroConfig?.isVoidHero);
    }

    /**获取英雄升星需求玩家等级 */
    public static getHeroUpStarNeedPlayerLevel(code: number): number {
        let upStarCfg = HeroUpstarCostsLO.get(code);
        return upStarCfg?.level ?? 0;
    }

    /**获取英雄升星消耗 */
    public static getHeroUpStarCost(code: number): number[][] {
        let upStarCfg = HeroUpstarCostsLO.get(code);
        return JSON.parse(upStarCfg?.costs);
    }

    /**获取英雄对应阶可激活的技能，没有则返回0 */
    public static getHeroActiveSkillBySecLevel(code: number, secLevel: number): number {
        let heroCfg = HeroLO.get(code);
        let targetSecCfg = HeroSectionLO.get(secLevel);
        if (!targetSecCfg) return 0
        let skillUnlock = JSON.parse(heroCfg.skillUnlock);
        let skillPos = skillUnlock.indexOf(targetSecCfg.id);
        if (skillPos != -1) {
            let skillCode = heroCfg[SKILL_CODE[skillPos]];
            if (skillCode) {
                return skillCode;
            }
        }
        return 0;
    }

    /**获取英雄进阶消耗 */
    public static getHeroUpSectionCost(curSecLevel: number): number[][] {
        let upSecCfg = HeroSectionLO.get(curSecLevel + 1);
        return JSON.parse(upSecCfg?.costs);
    }

    /**获取英雄对应阶的最大等级，没有配置则返回0 */
    public static getMaxLevelBySecLevel(sectionLevel: number): number {
        // 配置是对应阶起始等级
        let sectionCfg = HeroSectionLO.get(sectionLevel + 1);
        return sectionCfg?.level ?? 0;
    }

    /**获取英雄对应等级配置的消耗 */
    public static getHeroLevelCfgCost(level: number): number[][] {
        if (!this.heroUpLevelCostMap[level]) {
            let upgradeConfig = HeroUpgradeCostsLO.get(level);
            let costs: number[][] = upgradeConfig ? [[this.upLevelCost[0], this.upLevelCost[1], upgradeConfig.costs]] : [];
            this.heroUpLevelCostMap[level] = costs;
        }
        let temp = [];
        for (let i = 0; i < this.heroUpLevelCostMap[level].length; ++i) {
            let cost = this.heroUpLevelCostMap[level][i];
            if (cost) {
                temp[i] = [];
                for (let j = 0; j < cost.length; ++j) {
                    temp[i].push(cost[j]);
                }
            }
        }
        return temp;
    }


    /**获取英雄最大升级等级 */
    public static getHeroLevelUpMaxLevel() {
        let upgradeConfig = HeroUpgradeCostsLO.store
        return upgradeConfig.length
    }

    /**获取英雄对应星级的code */
    public static getHeroCodeByStar(subtype: number, star: number): number | undefined {
        if (!Object.keys(this.heroStar2CodeMap).length) {
            HeroLO.store.foreach((code, cfg) => {
                let subtype = cfg.subType;
                if (!this.heroStar2CodeMap[subtype]) this.heroStar2CodeMap[subtype] = {};
                this.heroStar2CodeMap[subtype][cfg.initStar] = code;
            })
        }
        return this.heroStar2CodeMap[subtype][star];
    }

    /**清理缓存数据，排除配置可能会更新的问题 */
    public static clearCache(): void {
        this.heroUpLevelCostMap = {};
        this.heroStar2CodeMap = {};
        this._heroMaxLevel = -1;
        this._upLevelCost = undefined;
    }

    //英雄背景
    public static getHeroBgByColor(Color: number) {
        switch (Color) {
            case 2:
                return '#8BF99B' //绿色
            case 3:
                return '#455A8B' //蓝色
            case 4:
                return '#8154AE'//紫色
            case 5:
                return '#DC6938'//橙色
            case 6:
                return '#C94048'//红色
            case 7:
                return '#FFC24D'//金色
            default:
                return "";
        }
        // 红色#C83D56(200,61,86)
        // 橙色#D96645(217,102,69)
        // 紫色#8A5AA7(138,90,167)
        // 蓝色#5C779D(92,119,157)
        // 灰色#5D5D5D(93,93,93)
    }
}