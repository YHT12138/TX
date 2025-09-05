import { HeroArtifactLO } from "../../../config/HeroArtifactLO";
import { HeroArtifactSectionLO } from "../../../config/HeroArtifactSectionLO";
import { HeroArtifactUpgradeLO } from "../../../config/HeroArtifactUpgradeLO";
import { HeroArtifact_GameDef_S2C } from "../../../proxy/proto/GameDefProto";
import { EntityDataLoader } from "../../common/entites/EntityDataLoader";
import { HeroArtifactModule } from "../../hero_artifact/HeroArtifactModule";

export class ToyTransformUtil {
    /**获取风物志对应阶突破配置 */
    public static getToySecCfg(code: number, secLevel: number): HeroArtifactSectionLO | undefined {
        let allCfgs = HeroArtifactSectionLO.store;
        for (let i = 0; i < allCfgs.length; ++i) {
            let cfg = allCfgs.get(i);
            if (cfg.code == code && cfg.id == secLevel + 1) return cfg;
        }
    }

    /** 获取改造（升级）配置 */
    public static _getUpGradeConfig(toyInfo: HeroArtifact_GameDef_S2C, isReadNext: Boolean): HeroArtifactUpgradeLO {
        let configUpGrade = HeroArtifactUpgradeLO.store;
        for (let i = 0; i < configUpGrade.length; i++) {
            let value = configUpGrade[i];
            if (value.code == toyInfo.code && value.level == toyInfo.level) {
                if (isReadNext == false) return value;
                let nextLineConfig = configUpGrade[i + 1];
                if (nextLineConfig &&
                    nextLineConfig.code == toyInfo.code &&
                    nextLineConfig.level == toyInfo.level + 1) {
                    return nextLineConfig;
                }
                return undefined;
            }
        }
        return undefined;
    }

    /** 获取突破（升阶）配置 */
    public static _getUpSectionConfig(toyInfo: HeroArtifact_GameDef_S2C, isReadNext: Boolean): HeroArtifactSectionLO {
        let configUpSection = HeroArtifactSectionLO.store;
        for (let i = 0; i < configUpSection.length; i++) {
            let value = configUpSection[i];
            if (value.code == toyInfo.code && value.id == toyInfo.sectionLevel) {
                if (isReadNext == false) return value;
                let nextLineConfig = configUpSection[i + 1];
                if (nextLineConfig &&
                    nextLineConfig.code == toyInfo.code &&
                    nextLineConfig.id == toyInfo.sectionLevel + 1) {
                    return nextLineConfig;
                }
                return undefined;
            }
        }
        return undefined;
    }

    /** 突破时筛选出可消耗的风物志 */
    public static checkCondition(conditions: number[][], toy: HeroArtifact_GameDef_S2C): boolean {
        let toyCfg = HeroArtifactLO.get(toy.code);
        if (toyCfg) {
            for (let i = 0; i < conditions.length; ++i) {
                let condition = conditions[i];
                if (toyCfg.step == condition[0] && toyCfg.sectionLevel == condition[1]) return true;
            }
        }
        return false;
    }

    /** 突破时是否有满足条件的可消耗风物志 */
    public static checkHaveBreakCostToy(toyInfo: HeroArtifact_GameDef_S2C): boolean {
        let cnt = 0;

        let artifactList = HeroArtifactModule.Ins.artifactList;
        let curSecLevel = toyInfo.sectionLevel ?? 0;
        let costCfg = ToyTransformUtil.getToySecCfg(toyInfo.code, curSecLevel);
        if (costCfg) {
            let costConditions = JSON.parse(costCfg.costs);
            let originToyUuid = toyInfo.uuid;

            artifactList.forEach((toy, index) => {
                if (toy.uuid != originToyUuid && this.checkCondition(costConditions, toy) && toy.level == 1) {
                    let toyNum = toy.num ?? 1;
                    for (let i = 0; i < toyNum; ++i) {
                        let fakeUuid = `${toy.uuid}#${i}`;
                        cnt++;
                    }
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

    /** 判断改造时是否有足够的道具 */
    public static checkHaveTransformCosts(toyInfo: HeroArtifact_GameDef_S2C): boolean {
        let config = ToyTransformUtil._getUpGradeConfig(toyInfo, true);
        if (config) {
            let costs = JSON.parse(config.costs);
            return EntityDataLoader.Ins.checkEnough(costs);
        }
        return false;
    }

    /** 获取改造所需消耗的消耗道具 */
    public static getTransformCost(): number[][] | undefined {
        let configTransform = HeroArtifactUpgradeLO.store;
        for (let i = 0; i < configTransform.length; i++) {
            let costs = JSON.parse(configTransform[i].costs);
            if (costs && costs.length > 0) {
                return costs;
            }
        }
        return [];
    }

    /** 是否有一个可以改造的风物志 */
    public static checkHaveToyCanTransform(): boolean {
        let artifactList = HeroArtifactModule.Ins.artifactList;
        for (let i = 0; i < artifactList.length; i++) {
            let value = artifactList[i];
            let nextConfig = ToyTransformUtil._getUpSectionConfig(value, true); // 筛选出还没改造完的
            if (nextConfig == undefined) continue;
            return true;
        }
        return false;
    }
}
