/*
 * @Author: yg
 * @Date: 2021/11/30
 * @Description: 排位赛相关工具
 */

import { QualifyingLevelLO } from "../../../config/QualifyingLevelLO";
import { TimerManager } from "../../../core/manager/TimerManager";
import { QualifyingModule } from "../QualifyingModule";
import { QualifyingOpenInfo, QualifyingStage } from "../types/QualifyingEnum";

export class QualifyingUtils {
    private static qualifyingLevel2StageMap: { [level: number]: number };
    private static qualifyingLevelMaxStarMap: { [stage: number]: number };

    private static _maxCfgLevel: number = -1;
    private static get maxCfgLevel(): number {
        if (this._maxCfgLevel == -1) {
            let allCfgs = QualifyingLevelLO.store;
            //暂时屏蔽
            this._maxCfgLevel = allCfgs.getValueByIndex(allCfgs.length - 1).code;
        }
        return this._maxCfgLevel;
    }

    /**获取最大星级 */
    public static getMaxStarByLevel(level: number): number {
        let stage = this.getStageByLevel(level);
        if (!this.qualifyingLevelMaxStarMap) {
            this.qualifyingLevelMaxStarMap = {};
            QualifyingLevelLO.store.foreach((level, cfg) => {
                let stage = cfg.stage;
                let star = cfg.stars;
                if (this.qualifyingLevelMaxStarMap[stage] == undefined) {
                    this.qualifyingLevelMaxStarMap[stage] = star;
                } else {
                    if (this.qualifyingLevelMaxStarMap[stage] < star) {
                        this.qualifyingLevelMaxStarMap[stage] = star;
                    }
                }
            });
        }
        return this.qualifyingLevelMaxStarMap[stage] ?? 0;
    }

    /**获取对应阶 */
    public static getStageByLevel(level: number): number {
        if (!this.qualifyingLevel2StageMap) {
            this.qualifyingLevel2StageMap = {};
            QualifyingLevelLO.store.foreach((level, cfg) => {
                this.qualifyingLevel2StageMap[level] = cfg.stage;
            });
        }
        return this.qualifyingLevel2StageMap[Math.min(level, this.maxCfgLevel)] ?? 0;
    }

    /**获取对应等级配置 */
    public static getLevelCfg(level: number): QualifyingLevelLO | undefined {
        if (level > this.maxCfgLevel) {
            let maxCfg = QualifyingLevelLO.get(this.maxCfgLevel);
            let newCfg = new QualifyingLevelLO();
            let newStars = maxCfg.stars + level - this.maxCfgLevel;
            for (let key in maxCfg) {
                if (key == '_code') {
                    newCfg[key] = level;
                } else if (key == '_stars') {
                    newCfg[key] = newStars;
                } else if (key == '_strName') {
                    let maxCfgName = maxCfg[key];
                    newCfg[key] = maxCfgName.replace(maxCfg.stars.toString(), newStars.toString());
                } else {
                    newCfg[key] = maxCfg[key];
                }
            }
            return newCfg;
        } else {
            return QualifyingLevelLO.get(level);
        }
    }

    /**获取排位赛开启信息 */
    public static getQualifyingOpenInfo(): QualifyingOpenInfo {
        let curServerTime = TimerManager.Ins.getServerTime(false);
        let initTime = QualifyingModule.Ins.qualifyingInitTime;
        let ret: QualifyingOpenInfo = {
            stage: QualifyingStage.Unopen,
            initTime: initTime,
            leftEndTime: 0,
            leftNextOpenTime: 0
        }
        if (initTime <= curServerTime) {
            let qualifyingCycleTime = QualifyingModule.Ins.qualifyingCycleTime;
            let qualifyingCycleIntervalTime = QualifyingModule.Ins.qualifyingCycleIntervalTime;
            let cycleTotal = qualifyingCycleTime + qualifyingCycleIntervalTime;
            let curCycleTime = (curServerTime - initTime) % cycleTotal;
            if (curCycleTime >= qualifyingCycleTime) {
                ret.stage = QualifyingStage.WaitOpen;
                ret.leftNextOpenTime = cycleTotal - curCycleTime;
            } else {
                ret.stage = QualifyingStage.Open;
                ret.leftEndTime = qualifyingCycleTime - curCycleTime;
            }
        }
        return ret;
    }

    /**获取段位名字 */
    public static getLevelName(level: number): string {
        let cfg = this.getLevelCfg(level);
        if (cfg) {
            let maxStar = this.getMaxStarByLevel(level);
            return cfg.strName + (maxStar > 0 ? ` ${cfg.stars}星` : '');
        }
        return '未知段位';
    }

    /**清理数据 */
    public static clearCache(): void {
        this.qualifyingLevel2StageMap = undefined;
        this.qualifyingLevelMaxStarMap = undefined;
    }
}