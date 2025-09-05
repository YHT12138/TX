
import { ListItemRenderComponent } from "../../../component/ui/list/ListItemRenderComponent";
import { AvatarLO } from "../../../config/AvatarLO";
import { HeroLO } from "../../../config/HeroLO";
import { HeroSectionLO } from "../../../config/HeroSectionLO";
import { HeroUpgradeCostsLO } from "../../../config/HeroUpgradeCostsLO";
import { HeroUpstarCostsLO } from "../../../config/HeroUpstarCostsLO";
import { SkillBaseLO } from "../../../config/SkillBaseLO";
import { HERO_RACE_CONFIG, PROFESSION_CONFIG, SKILL_CODE } from "../../../core/constant/ClientEnum";
import { GeneralConfig } from "../../../core/constant/GeneralConfig";
import { IChosenItemDataInfo } from "../../../core/view/interfaces/IChosenItemDataInfo";
import { EEntityType_Common_Enum } from "../../../proxy/proto/CommonProto";
import { Hero_GameDef_S2C } from "../../../proxy/proto/GameDefProto";
import { EntityDataLoader } from "../../common/entites/EntityDataLoader";
import { HeroDataLoader } from "../../common/entites/loader/HeroDataLoader";
import { HeroModule } from "../HeroModule";
import { HeroVo } from "./HeroVo";

const { ccclass } = cc._decorator;

@ccclass
export class HeroDataComponent extends ListItemRenderComponent<IChosenItemDataInfo> {

    private maxAttr = {
        code: 0,
        attr: []
    }
    baseConfig?: HeroLO
    upstarConfig?: HeroUpstarCostsLO
    upgradeConfig?: HeroUpgradeCostsLO
    sectionConfig?: HeroSectionLO
    heroLoader?: HeroDataLoader;

    onLoad() {
        super.onLoad && super.onLoad()
    }

    dataChanged() {
        let code = this.data?.vo?.code
        if (code) {
            this.baseConfig = HeroLO.get(code);
            this.heroLoader = EntityDataLoader.Ins.getDataLoaderByTypeCode(EEntityType_Common_Enum.EEntityTypeHero, code) as HeroDataLoader;
        }
        super.dataChanged()
    }

    public updateDataByUuid(uuid: string) {
        if (!this.data) return
        let vo = this.data?.vo
        if (vo) {
            if (uuid == vo.uuid) return
            let hero = HeroModule.Ins.getHero(uuid)
            if (hero)
                vo = new HeroVo(hero);
            else vo = new HeroVo();
            this.data.vo = vo
        } else {
            let hero = HeroModule.Ins.getHero(uuid)
            if (hero)
                vo = new HeroVo(hero);
            else vo = new HeroVo();
            this.data.vo = vo
        }
        this.dataChanged()
    }

    chosen() {
        return { active: !!this.data?.chosen }
    }

    baseitem() {
        if (!this.data) return {}
        let vo = this.data.vo as Hero_GameDef_S2C
        if (vo && vo.uuid) {
            let loader = EntityDataLoader.Ins.getDataLoader({
                uuid: this.data.vo.uuid,
                code: this.data.vo.code,
                num: 1,
                type: EEntityType_Common_Enum.EEntityTypeHero
            })
            return { data: loader };
        }
        return {
            data: this.data.vo
        }
    }

    heroName() {
        if (!this.data) return {}
        let code = this.data.vo?.code
        if (code) {
            return { string: HeroModule.Ins.getHeroNameFromCode(code) }
        }
        return { string: "" }
    }
    heroNameImg() {
        // if (!this.data) return {}
        // let code = this.data.vo?.code
        // if (code) {
        //     let config = HeroLO.get(code)
        //     if (config)
        //         return { source: `ui/heroName/${config.nameImg}.png` }
        // }
        return { string: "" }
    }

    perfressionIcon() {
        if (!this.data) return {}
        let code = this.data.vo?.code
        if (code) {
            let config = HeroLO.get(code)
            if (config) {
                let profession = config.profession
                if (config.isVoidHero && this.data.vo?.boundHeroUuid) {
                    let bindHero = HeroModule.Ins.getHero(this.data.vo?.boundHeroUuid)
                    if (bindHero) {
                        profession = HeroLO.get(bindHero.code)?.profession
                    }
                }
                return { source: PROFESSION_CONFIG[profession]?.icon || "" }
            }
        }
        return { source: "" }
    }
    ratityIcon() {
        if (!this.data) return {}
        let code = this.data.vo?.code
        if (code) {
            return { source: GeneralConfig.getHeroTierTag(code) || "" }
        }
        return { source: "" }
    }
    raceIcon() {
        if (!this.data) return {}
        let code = this.data.vo?.code
        if (code) {
            let config = HeroLO.get(code)
            if (config)
                return { source: HERO_RACE_CONFIG[config.race].raceIcon }
        }
        return { source: "" }
    }
    raceIconBig() {
        if (!this.data) return {}
        let code = this.data.vo?.code
        if (code) {
            let config = HeroLO.get(code)
            if (config)
                return { source: HERO_RACE_CONFIG[config.race].raceIconBig }
        }
        return { source: "" }
    }

    heroCode() {
        return { code: this.data?.vo?.code }
    }
    heroSpine() {
        if (this.data?.vo?.code)
            return { source: this.heroLoader.model };
        return { source: "" }
    }

    locked() {
        if (!this.data || !this.data.vo) return { active: false }
        let info = HeroModule.Ins.getLockType(this.data.vo.uuid)
        if (info.locked)
            return { active: true }
        return { active: false }
    }


    getFullLevelAttrByType(params = "0") {
        if (this.maxAttr.code != this.data?.vo.code) {
            this.updateConfig()
            this.updateAttr()
        }
        let type = parseInt(params)
        let ret = { data: { type: type, num: 0 } }
        this.maxAttr.attr.forEach(e => {
            if (e[0] == type) {
                ret.data.num = e[1]
            }
        })
        return ret
    }

    private updateConfig() {
        if (!this.data) return
        let code = this.data.vo?.code
        if (!code) return
        this.upstarConfig = HeroUpstarCostsLO.get(code)
        let maxLevel = this.baseConfig?.maxLevel || 0
        this.upgradeConfig = HeroUpgradeCostsLO.get(maxLevel)

        let temconfig = HeroSectionLO.store
        for (let index = 0; index < temconfig.length; index++) {
            const element = temconfig.getValue(index);
            if (element && maxLevel >= element.level)
                this.sectionConfig = element
        }
    }

    private updateAttr() {
        if (!this.data) return
        if (!this.baseConfig || !this.updateConfig || !this.sectionConfig) return
        let allAttr: Array<any> = []
        let code = this.data.vo?.code
        if (!code) return

        let baseAttr = JSON.parse(this.baseConfig.baseAttr)
        let upAttr = JSON.parse(this.baseConfig.upAttr)
        let upgradeAttr = this.sectionConfig && JSON.parse(this.sectionConfig.attr) || []

        allAttr = GeneralConfig.AttrAddAttr(allAttr, baseAttr)
        upAttr = GeneralConfig.AttrMutilAttr(upAttr, this.baseConfig.maxLevel - 1)
        allAttr = GeneralConfig.AttrAddAttr(allAttr, upAttr)
        allAttr = GeneralConfig.AttrAddAttr(allAttr, upgradeAttr)

        if (this.upstarConfig) {
            let starAttr = this.upstarConfig && JSON.parse(this.upstarConfig.upAttr)
            allAttr = GeneralConfig.AttrMutilAttr(allAttr, starAttr)
        }

        let skillBaseAttr: any = []
        let skillMutilAttr: any = []
        let skillUnlock = JSON.parse(this.baseConfig.skillUnlock)
        let maxSectionLevel = this.sectionConfig && this.sectionConfig.id || 0

        for (let i = 1; i <= 5; i++) {
            let name = SKILL_CODE[i - 1]
            if (name && (<any>this.baseConfig)[name]) {
                let code = (<any>this.baseConfig)[name]
                if (maxSectionLevel >= skillUnlock[i - 1]) {
                    let config = SkillBaseLO.get(code)
                    if (config) {
                        let skillattr = JSON.parse(config.attr)
                        for (let index in skillattr) {
                            let item = skillattr[index]
                            if (item[1] >= 100000) {
                                //固定值
                                skillBaseAttr = GeneralConfig.AttrAddAttr(skillBaseAttr, [item])
                            } else {
                                skillMutilAttr = GeneralConfig.AttrAddAttr(skillMutilAttr, [item])
                            }
                        }
                    }
                }
            }
        }

        allAttr = GeneralConfig.AttrAddAttr(allAttr, skillBaseAttr)
        //乘法在generalConfig里面转换
        allAttr = GeneralConfig.AttrAddAttr(allAttr, skillMutilAttr)
        //蛋疼的0.0000004
        for (let index in allAttr) {
            allAttr[index][1] = Math.floor(allAttr[index][1])
        }
        allAttr.sort((a: any, b: any) => {
            return a[0] - b[0]
        })
        this.maxAttr.attr = (<any>allAttr)
    }

    private getSkillCodeByNameLevel(name: string, level: number, hideLevel = false, autoFollow = false) {
        if (this.baseConfig?.code != this.data?.vo.code)
            this.updateConfig()
        let skillUnlock = JSON.parse(this.baseConfig?.skillUnlock || "")
        let maxSectionLevel = this.sectionConfig?.id || 0
        for (let i = 1; i <= 5; i++) {
            if (name) {
                let code = (<any>this.baseConfig)[name]
                let unlockTips = i18n`${skillUnlock[i]}阶解锁`
                let data = {
                    code: code,
                    unlock: maxSectionLevel >= skillUnlock[i],
                    hideLevel: hideLevel,
                    unlockTips: unlockTips,
                    autoFollow: autoFollow,
                }
                return { data: data }
            }
        }
    }

    getMaxLevelSkillCodeByName(name: string) {
        return this.getSkillCodeByNameLevel(name, this.baseConfig?.maxLevel || 0)
    }

    getZeroLevelSkillCodeByName(name: string) {
        return this.getSkillCodeByNameLevel(name, 0)
    }

    heroDesc() {
        return { string: AvatarLO.get(this.baseConfig.avatarCode).desc || "" }
    }

    starData() {
        return { data: { starLevel: this.baseConfig?.initStar, forHero: true, isAltar: !!this.data?.vo?.isAltar } }
    }

    maxLevel() {
        return { string: this.baseConfig?.maxLevel || "" }
    }

    vo() {
        return { data: this.data?.vo }
    }
}
