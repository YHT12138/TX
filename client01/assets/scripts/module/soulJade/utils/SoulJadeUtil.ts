import { SoulJadeUpgradeLO } from "../../../config/SoulJadeUpgradeLO";

export class SoulJadeUtil {

    private static soulJadeUpLevelCfgMap: { [code: number]: SoulJadeUpgradeLO[] } = {};

    /**获取对应等级的魂玉配置 */
    public static getSoulJadeUpLevelCfg(code: number, level: number): SoulJadeUpgradeLO | undefined {
        if (!this.soulJadeUpLevelCfgMap[code]) {
            this.soulJadeUpLevelCfgMap[code] = [];
            SoulJadeUpgradeLO.store.forEach((cfg) => {
                if (cfg.code == code) {
                    this.soulJadeUpLevelCfgMap[code][cfg.level] = cfg;
                }
            })
        }
        return this.soulJadeUpLevelCfgMap[code][level];
    }


    /**获取对应等级的魂玉配置 */
    public static getSoulJadeUpLevelAttrNum(code: number, level: number, attrType: number): number {
        let config = this.getSoulJadeUpLevelCfg(code, level)
        let attrs = JSON.parse(config.attr);
        for (let i = 0; i < attrs.length; i++) {
            let upAttrType = attrs[i][0];
            let upAttrValue = attrs[i][1];
            if (upAttrType == attrType) {
                return upAttrValue;
            }
        }
        return 0;
    }


}