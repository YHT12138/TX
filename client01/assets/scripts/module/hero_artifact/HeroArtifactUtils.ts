/*
 * @Author: yg
 * @Date: 2021/10/28
 * @Description: 卡械相关工具
 */

import { HeroArtifactLO } from "../../config/HeroArtifactLO";
import { UnlockMgr } from "../../core/utils/UnlockMgr";
import { MODULE_Common_Enum } from "../../proxy/proto/CommonProto";

export class HeroArtifactUtils {
    /**判断卡械是否有升星功能 */
    public static isArtifactHaveUpStarCapacity(code: number): boolean {
        if (UnlockMgr.Ins.checkPass(MODULE_Common_Enum.HeroArtifactUpStar, false).allow) {
            let cfg = HeroArtifactLO.get(code);
            if (cfg && cfg.sectionMax) {
                return true;
            }
        }
        return false;
    }

    /**获取卡械满星配置 */
    public static getArtifactMaxStarCfg(code: number): HeroArtifactLO {
        let cfg = HeroArtifactLO.get(code);
        let subType = cfg.subType;
        let maxStar = cfg.sectionMax;
        if (cfg.sectionLevel < maxStar) {
            let allcfgs = HeroArtifactLO.store.getValues().getArray();
            for (let temp of allcfgs) {
                if (temp.subType == subType && temp.sectionLevel == maxStar) {
                    return temp;
                }
            }
        } else {
            return cfg;
        }
    }
}