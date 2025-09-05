import { ConstLO } from "../../config/ConstLO";
import { HeroLO } from "../../config/HeroLO";
import { HeroUpgradeCostsLO } from "../../config/HeroUpgradeCostsLO";
import { SummonerUpGradeLO } from "../../config/SummonerUpGradeLO";
import { HeroUtils } from "../hero/utils/HeroUtils";

/*
 * @Descripttion:
 * @version:
 * @Author: yf
 * @Date: 2023-06-27 10:41:52
 * @LastEditors: yf
 * @LastEditTime: 2023-07-25 16:51:05
 */
export class HeroAltarConfig {

    private static _instance: HeroAltarConfig;
    public static get Ins(): HeroAltarConfig {
        if (!this._instance) {
            this._instance = new HeroAltarConfig();
        }
        return this._instance;
    }

    private _heroSubtypeCount = 0
    public get heroSubtypeCount() {
        if (!this._heroSubtypeCount) {
            let config = HeroLO
            let map = {}
            config.store.foreach((key, c) => {
                map[c.subType] = true
            })
            this._heroSubtypeCount = Object.keys(map).length
        }
        return this._heroSubtypeCount
    }

    //理论上可以达到的最大等级
    private _theoryMaxLevel = 0
    public get theoryMaxLevel() {
        if (this._theoryMaxLevel == 0) {
            let maxHeroUpLevel = HeroUpgradeCostsLO.store.length
            let maxSummonerUpLevel = SummonerUpGradeLO.store.length
            let AltarHeroHeroMaxLevel = parseInt(ConstLO.get("AltarHeroHeroMaxLevel").constValue)
            let heroMaxLevel = HeroUtils.heroMaxLevel
            this._theoryMaxLevel = Math.min(maxHeroUpLevel, maxSummonerUpLevel, heroMaxLevel + this.heroSubtypeCount * AltarHeroHeroMaxLevel)
        }
        return this._theoryMaxLevel
    }

    //     SERVER	string	any
    // 	AltarMaxNumber	60	共鸣槽的最大数量
    // 	AltarInitialNumber	2	共鸣槽的初始数量
    // 	AltarOpenCons	[[1,1,100]]	共鸣槽的解锁消耗
    // 	AltarInitialHeroes	5	1阶段共鸣的等级最高的几个英雄
    // 	AltarHeroLevel	5000	祭坛进阶需要的宠物等级
    // 	AltarHeroAwakeLevel	5	祭坛进阶需要的队员特训等级
    // 	AltarHeroHeroMaxLevel	5000	每个符合改造条件的宠物提升多少最大等级
    // 	AltarAdvanceFactor	5	进阶后的每一级分为x个
    // END	AltarAdvanceEquip	20	共鸣等级最高的x件装备


}