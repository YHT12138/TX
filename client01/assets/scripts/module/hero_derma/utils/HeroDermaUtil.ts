/*
 * @Author: yg
 * @Date: 2022/09/01
 * @Description: 英雄皮肤工具
 */

import { HeroDermaLO } from "../../../config/HeroDermaLO";
import { HeroLO } from "../../../config/HeroLO";

export class HeroDermaUtil {
    /**英雄皮肤映射表 */
    private static subType2DermaCfgCfgMap: { [subType: number]: HeroDermaLO[] } = {};

    /**获取英雄所有皮肤配置 */
    public static getHeroSkinCfgsByCode(code: number): HeroDermaLO[] {
        let heroCfg = HeroLO.get(code);
        return this.getHeroSkinCfgsBySubType(heroCfg.subType);
    }

    /**获取英雄所有皮肤配置 */
    public static getHeroSkinCfgsBySubType(subType: number): HeroDermaLO[] {
        if (!this.subType2DermaCfgCfgMap[subType]) {
            this.subType2DermaCfgCfgMap[subType] = [];
            HeroDermaLO.store.foreach((dermaCode, cfg) => {
                if (cfg.subType == subType) this.subType2DermaCfgCfgMap[subType].push(cfg);
            });
            this.subType2DermaCfgCfgMap[subType].sort((a, b) => {
                return a.code - b.code;
            })
        }
        return this.subType2DermaCfgCfgMap[subType];
    }

    /**清理数据 */
    public static clearCache(): void {
        this.subType2DermaCfgCfgMap = {};
    }
}