/*
 * @Author: yg
 * @Date: 2022/04/22
 * @Description: 主公模块
 */

import { SkillBaseLO } from "../../config/SkillBaseLO";
import { SummonerDermaLO } from "../../config/SummonerDermaLO";
import { SummonerDestinyLO } from "../../config/SummonerDestinyLO";
import { UserCacheMgr } from "../../core/userCache/UserCacheMgr";
import { UnlockMgr } from "../../core/utils/UnlockMgr";
import { Dictionary } from "../../extension/basecore/Dictionary";
import { MVCRegister } from "../../extension/basecore/MVCRegister";
import { RefClass } from "../../extension/basecore/RefDecorator";
import { BaseModule } from "../../extension/module/BaseModule";
import { RandomUtils } from "../../extension/utils/RandomUtils";
import { MODULE_Common_Enum } from "../../proxy/proto/CommonProto";
import { Summoner_GameDef_S2C } from "../../proxy/proto/GameDefProto";
import { EPropertyType_Property_Enum } from "../../proxy/proto/PropertyProto";
import { SummonerProxy } from "../../proxy/proxy/SummonerProxy";
import { BagModule } from "../bag/BagModule";
import { BagModuleEventType } from "../bag/types/BagModuleEventType";
import { EntityDataLoader } from "../common/entites/EntityDataLoader";
import { HangUpModule } from "../hangup/HangUpModule";
import { HangUpModuleEventType } from "../hangup/HangUpModuleEventType";
import { HeroModule } from "../hero/HeroModule";
import { EHeroEventType } from "../hero/types/EHeroEventType";
import { NoticeMgr } from "../notice/NoticeMgr";
import { NoticeType } from "../notice/NoticeType";
import { WalletModule } from "../wallet/WalletModule";
import { SummonerSkinModule } from "./SummonerSkinModule";
import { SummonerModuleEventType } from "./types/SummonerModuleEventType";
import { SummonerProxyCallEnum } from "./types/SummonerProxyCallEnum";
import { SummonerUtils } from "./utils/SummonerUtils";

export const SummonerUpLevelLimitHeroNum = 5;

@RefClass
@MVCRegister
export class SummonerModule extends BaseModule<SummonerModuleEventType> {

    private static _instance: SummonerModule;
    public static get Ins(): SummonerModule {
        if (!SummonerModule._instance) {
            SummonerModule._instance = new SummonerModule();
        }
        return SummonerModule._instance;
    }

    /**基础信息 */
    private _info: Summoner_GameDef_S2C;
    public get info() {
        return this._info;
    }

    /**主公等级 */
    public get level(): number {
        if (this._info != null) {
            return this._info.level;
        }

        return 0;
    }

    private _clickAttack = 0;
    private _clickAttackRandomInt: number;
    /**点击伤害 */
    public get clickAttack(): number {
        return this._clickAttack + this._clickAttackRandomInt;
    }
    private set clickAttack(value: number) {
        this._clickAttackRandomInt = RandomUtils.getRandomInt(0, value);
        this._clickAttack = value - this._clickAttackRandomInt;
    }

    /**主公战斗最大技能数 */
    public readonly SummonerBattleSkillMaxNum = 4;

    /**主公战斗位置与技能code映射表 */
    private _battleSkillMap = new Dictionary<number, number>();
    public get battleSkillMap(): Dictionary<number, number> {
        return this._battleSkillMap;
    }

    /**主公战斗位置与id映射表 */
    public get destinySlot(): Dictionary<number, number> {
        return this._info?.destinySlot ?? new Dictionary<number, number>();
    }


    public curAvatarHash = ""

    public constructor() {
        super();
    }

    private _clear(): void {
        this._info = undefined;
        this._battleSkillMap.clear();

        SummonerUtils.clearCache();
    }

    onLoad(): void {
    }


    public onEnterGame(): void {
        NoticeMgr.Ins.setChildType(NoticeType.HeroMenu, [
            NoticeType.Summoner_Upgrade_And_Upsection,
            NoticeType.Summoner_Right_Top,
        ]);
        NoticeMgr.Ins.setChildType(NoticeType.Summoner_Right_Top, [
            NoticeType.Summoner_Destiny_Active,
        ]);
        NoticeMgr.Ins.registerCB(NoticeType.Summoner_Upgrade_And_Upsection, this.checkCanUpLevelOrUpSection, this);
        NoticeMgr.Ins.registerCB(NoticeType.Summoner_Destiny_Active, this.checkDestinyActive, this);

        BagModule.Ins.addListener(BagModuleEventType.Update, this._onItemUpdate, this);
        WalletModule.Ins.addListener(EPropertyType_Property_Enum.EPropertyTypeGold, this._onItemUpdate, this);
        HeroModule.Ins.addListener(EHeroEventType.HeroListUpdate, this._onHeroListUpdate, this);

        SummonerUtils.summonerMaxLevel;


        if (!UnlockMgr.Ins.checkPass(MODULE_Common_Enum.SummonerDestiny, false).allow) {
            HangUpModule.Ins.addListener(HangUpModuleEventType.ChallengeInfoUpdate, this._getDestinyData, this);
        }

        NoticeMgr.Ins.setChildType(NoticeType.PLAYER_AVATAR, NoticeType.PLAYER_AVATAR_SUMMONERSKIN)
        NoticeMgr.Ins.registerCB(NoticeType.PLAYER_AVATAR_SUMMONERSKIN, this._isAvatarSummonerNotice, this)
    }

    public onExitGame(): void {
        BagModule.Ins.removeListener(BagModuleEventType.Update, this._onItemUpdate, this);
        WalletModule.Ins.removeListener(EPropertyType_Property_Enum.EPropertyTypeGold, this._onItemUpdate, this);
        HeroModule.Ins.removeListener(EHeroEventType.HeroListUpdate, this._onHeroListUpdate, this);

        HangUpModule.Ins.removeListener(HangUpModuleEventType.ChallengeInfoUpdate, this._getDestinyData, this);

        NoticeMgr.Ins.removeCB(NoticeType.PLAYER_AVATAR_SUMMONERSKIN)
        this._clear();
    }

    onUpdateData(): void {
    }

    private _getDestinyData(): void {
        if (UnlockMgr.Ins.checkPass(MODULE_Common_Enum.SummonerDestiny, false).allow) {
            HangUpModule.Ins.removeListener(HangUpModuleEventType.ChallengeInfoUpdate, this._getDestinyData, this);
            SummonerProxy.Ins.GetSummonerInfoRequest([]);
        }
    }

    private _onItemUpdate(): void {
        NoticeMgr.Ins.updateNotice(NoticeType.Summoner_Upgrade_And_Upsection);
        NoticeMgr.Ins.updateNotice(NoticeType.Summoner_Destiny_Active);
    }

    private _onHeroListUpdate(): void {
        NoticeMgr.Ins.updateNotice(NoticeType.Summoner_Upgrade_And_Upsection);
    }

    public updateSummonerInfo(info: Summoner_GameDef_S2C): void {
        this._info = info;
        this.clickAttack = info.clickAttack;
        this.dispatchEvent(SummonerModuleEventType.SummonerInfoUpdate);
        this._updateSummonerBattleSkill();
        this.dispatchEvent(SummonerModuleEventType.SummonerBattleSkillUpdate);
        NoticeMgr.Ins.updateNotice(NoticeType.Summoner_Destiny_Active);
        NoticeMgr.Ins.updateNotice(NoticeType.Summoner_Upgrade_And_Upsection);
    }

    //宠物穿戴
    public updateOneInfo(info: Summoner_GameDef_S2C){
        this._info = info;
    }
    private _updateSummonerBattleSkill(): void {
        this._battleSkillMap.clear();
        this._info?.destinySlot?.foreach((pos, id) => {
            this._battleSkillMap.add(pos, SummonerUtils.getDestinySkillCode(id));
        })
        // 客户端主动把低等级技能替换成高等级技能
        this._checkUpdataBattleSkill();
    }

    private _checkUpdataBattleSkill(): void {
        if (this._info?.destinySlot?.length) {
            let map: { [subType: number]: { level: number, id: number } } = {};
            let curPassId = this.info?.destinyLevel ?? 0;
            SummonerDestinyLO.store.foreach((id, cfg) => {
                if (curPassId >= id && cfg.desSkill) {
                    let skillId: number = JSON.parse(cfg.desSkill)[0];
                    let skillCfg = SkillBaseLO.get(skillId);
                    if (skillCfg?.subType) {
                        let subType = skillCfg.subType;
                        if (!map[subType]) {
                            map[subType] = { level: skillCfg.level, id: id };
                        } else {
                            if (skillCfg.level > map[subType].level) {
                                map[subType].level = skillCfg.level;
                                map[subType].id = id;
                            }
                        }
                    }
                }
            })
            let baseInfo = this.destinySlot.clone();
            let change = false;
            this._info.destinySlot.foreach((pos, id) => {
                let curSkillCode = SummonerUtils.getDestinySkillCode(id);
                let curSkillCfg = SkillBaseLO.get(curSkillCode);
                if (map[curSkillCfg.subType].level > curSkillCfg.level) {
                    change = true;
                    baseInfo.overlay(pos, map[curSkillCfg.subType].id);
                }
            })
            change && SummonerProxy.Ins.ChangeDestinyFormationRequest({ formation: baseInfo }, [{ source: SummonerProxyCallEnum.UpdateDestinySkill }]);
        }
    }

    /**获取对应技能在战斗中的位置 */
    public getSkillBattlePos(skillCode: number): number {
        let battleSkillMap = this.battleSkillMap;
        for (let i = 0; i < battleSkillMap.length; ++i) {
            if (skillCode == battleSkillMap.getValueByIndex(i)) {
                return battleSkillMap.getKeyByIndex(i);
            }
        }
        return 0;
    }

    public checkCanUpLevelOrUpSection(): boolean {
        let summonerInfo = this.info;
        if (summonerInfo) {
            let section = summonerInfo.sectionLevel ?? 0;
            if (SummonerUtils.isUpSectionLevel()) {
                let costs = SummonerUtils.getSummonerUpSectionCost(section);
                return EntityDataLoader.Ins.checkEnough(costs, false);
            } else {
                let level = summonerInfo.level ?? 0;
                let maxLevel = SummonerUtils.getSectionMaxLevel(section);
                let trueMaxLevel = SummonerUtils.getTrueMaxLevel(maxLevel).maxLevel;
                if (level < trueMaxLevel) {
                    let costs = SummonerUtils.getSummonerLevelCfgCost(level + 1)
                    return EntityDataLoader.Ins.checkEnough(costs, false);
                }
            }
        }
        return false;
    }

    /**判断是否可激活天命节点 */
    public checkDestinyActive(): boolean {
        if (!UnlockMgr.Ins.checkPass(MODULE_Common_Enum.SummonerDestiny, false).allow) return;

        if (this.info) {
            if (!SummonerUtils.isDestinyMax()) {
                let curId = this.info.destinyLevel ?? 0;
                let targetCfg = SummonerDestinyLO.get(curId + 1);
                let costs: number[][] = JSON.parse(targetCfg.costs);
                return EntityDataLoader.Ins.checkEnough(costs);
            }
        }
        return false;
    }





    private _isAvatarSummonerNotice() {
        let arr = []
        let summonerSkin = SummonerDermaLO.store;
        let defaultStr = '';
        summonerSkin.foreach((key, value, index) => {
            let isGet = SummonerSkinModule.Ins.checkSkinHasGet(value.code);
            if (isGet) {
                arr.push({
                    code: value.code
                })
            }
            if (value.startDerma == 1) defaultStr = `_${value.code}`;
        })

        arr.sort((a, b) => {
            return a.code - b.code
        })
        let str = ""
        arr.forEach(e => {
            str += `_${e.code}`
        })

        this.curAvatarHash = str
        let oldHash = UserCacheMgr.Ins.getBaseTypeData("PlayerAvatarSummonerHash") ?? defaultStr
        return this.curAvatarHash != oldHash
    }


}