import { HeroTransformLO } from "../../../config/HeroTransformLO";
import { HeroModule } from "../../hero/HeroModule";
import { HeroTransformModule } from "../HeroTransformModule";

const CONFIG_NAME: string[] = [
    "体能特训",
    "意识特训",
    "技巧特训",
    "心境特训",
    "对抗特训",
    "特训完成"
];

const NUM: string[] = [
    "未特训",
    "Ⅰ",
    "Ⅱ",
    "Ⅲ",
    "Ⅳ",
    "Ⅴ"
]

export class HeroTransformUtil {
    private static _heroCode2CfgList: { [code: number]: HeroTransformLO[] } = undefined;
    private static _keyLevel: number[] = null

    private static _getCfgListMap(): void {
        if (!this._heroCode2CfgList) {
            this._heroCode2CfgList = {};
            HeroTransformLO.store.forEach((cfg) => {
                if (!this._heroCode2CfgList[cfg.code]) this._heroCode2CfgList[cfg.code] = [];
                this._heroCode2CfgList[cfg.code][cfg.transformLevel] = cfg;
            });
        }
    }

    public static get keyLevel() {
        if (!this._keyLevel) {
            this._keyLevel = []
            let config = HeroTransformLO.store
            for (let index in config) {
                let item = config[index]
                if (item.type && this._keyLevel.indexOf(item.transformLevel) < 0) {
                    this._keyLevel.push(item.transformLevel)
                }
            }
            this._keyLevel.sort((a, b) => a - b)
        }
        return this._keyLevel
    }


    /** 获取传入等级的当前配置 */
    public static getHeroTransformCurCfg(code: number, transformLevel: number): HeroTransformLO | undefined {
        if (code == undefined || transformLevel == undefined) return undefined;

        this._getCfgListMap();
        if (this._heroCode2CfgList[code]) return this._heroCode2CfgList[code][transformLevel];
    }

    /** 获取传入等级的下一级配置 */
    public static getHeroTransformNextCfg(code: number, transformLevel: number): HeroTransformLO | undefined {
        if (code == undefined || transformLevel == undefined) return undefined;

        this._getCfgListMap();
        if (this._heroCode2CfgList[code]) return this._heroCode2CfgList[code][transformLevel + 1];
    }

    /** 获取传入英雄 code 的突破技能天赋 */
    public static getHeroTransformSkillList(code: number): number[][] | undefined {
        this._getCfgListMap();
        let list = this._heroCode2CfgList[code];
        if (!list?.length) return undefined;
        let skillList: number[][] = [];
        for (let i = 0; i < list.length; i++) {
            let skill: number[] = JSON.parse(list[i].talent);
            if (skill == undefined || skill.length <= 0) continue;
            skillList.push(skill);
        }
        if (skillList.length != 5) {
            console.error(i18n`队士特训奥义配置信息错误`);
            return undefined;
        }
        return skillList;
    }

    /** 是否有英雄可以改造（不包括已经改造完全的英雄） */
    public static checkHaveHeroCanTransform(): boolean {
        for (let i = 0; i < HeroModule.Ins.heroList.length; i++) {
            let heroInfo = HeroModule.Ins.heroList[i];
            let heroTransformInfo = HeroTransformModule.Ins.getHeroTransformInfo(heroInfo.uuid);
            let transformLevel = heroTransformInfo?.transformLevel ?? 0;
            if (HeroTransformUtil.getHeroTransformNextCfg(heroInfo.code, transformLevel)) {
                return true;
            }
        }
        return false;
    }

    /** 根据改造等级获取阶段名称 */
    public static getTransformName(transformLevel: number): string {
        let sectionLevel = Math.floor(transformLevel / 6);
        let transLevel = transformLevel % 6;
        if (transLevel == 0) return i18n`未特训`;
        return i18n`${i18n(CONFIG_NAME[sectionLevel])}.${NUM[transLevel]}阶段`;
    }

    /** 获取英雄改造阶段 */
    public static getTransformSectionByLevel(transformLevel: number): number {
        transformLevel = transformLevel || 0;
        return Math.floor(transformLevel / 6);
    }

    public static clearCache(): void {
        this._heroCode2CfgList = undefined;
    }
}
