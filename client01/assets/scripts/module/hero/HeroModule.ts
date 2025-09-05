import { AvatarLO } from "../../config/AvatarLO";
import { ConstLO } from "../../config/ConstLO";
import { HeroAwakeLO } from "../../config/HeroAwakeLO";
import { HeroHandbookLO } from "../../config/HeroHandbookLO";
import { HeroLO } from "../../config/HeroLO";
import { HeroStarHandbookLO } from "../../config/HeroStarHandbookLO";
import { JumpMgr } from "../../core/manager/JumpMgr";
import { UserCacheMgr } from "../../core/userCache/UserCacheMgr";
import { SDKMgr } from "../../core/utils/SDKMgr";
import { ChuangBoGuideCommentsType, SDKMgrEvents } from "../../core/utils/SDKMgrEvents";
import { AudioMgr } from "../../extension/audio/AudioMgr";
import { Dictionary } from "../../extension/basecore/Dictionary";
import { List } from "../../extension/basecore/List";
import { MVCRegister } from "../../extension/basecore/MVCRegister";
import { RefClass } from "../../extension/basecore/RefDecorator";
import { BaseModule } from "../../extension/module/BaseModule";
import { RandomUtils } from "../../extension/utils/RandomUtils";
import { EEntityType_Common_Enum, MODULE_Common_Enum, UnlockType_Common_Enum } from "../../proxy/proto/CommonProto";
import { Hero_GameDef_S2C } from "../../proxy/proto/GameDefProto";
import { GetHeroCommonInfoR_Hero_S2C, GetHeroInfoR_Hero_S2C, GetHeroLastestInfoR_Hero_S2C, GetHeroLastestInfo_Hero_C2S, HeroCommonInfo_Hero_S2C, HeroHistoryInfo_Hero_S2C, HeroTransformHistoryInfo_Hero_S2C } from "../../proxy/proto/HeroProto";
import { EPropertyType_Property_Enum } from "../../proxy/proto/PropertyProto";
import { HeroProxy } from "../../proxy/proxy/HeroProxy";
import { BagModule } from "../bag/BagModule";
import { BagModuleEventType } from "../bag/types/BagModuleEventType";
import { BattleMgr } from "../battle/BattleMgr";
import { CommonModule } from "../common/CommonModule";
import { EntityDataLoader } from "../common/entites/EntityDataLoader";
import { HeroDataLoader } from "../common/entites/loader/HeroDataLoader";
import { ItemDataLoader } from "../common/entites/loader/ItemDataLoader";
import { OrderCommendType } from "../common/types/OrderCommendType";
import { HandBookOriginalData } from "../hand_book/selector/IHandBoolSelector";
import { HeroTransformUtil } from "../heroTransform/utils/HeroTransformUtil";
import { HeroDermaModule } from "../hero_derma/HeroDermaModule";
import { NoticeMgr } from "../notice/NoticeMgr";
import { NoticeOrder } from "../notice/NoticeOrder";
import { NoticeType } from "../notice/NoticeType";
import { PlayerModule } from "../player/PlayerModule";
import { StoryMgrEventType } from "../story/behavior_extends/types/StoryMgrEventType";
import { StoryMgr } from "../story/StoryMgr";
import { SummonerUpLevelLimitHeroNum } from "../summoner/SummonerModule";
import { WalletModule } from "../wallet/WalletModule";
import { EHeroEventType } from "./types/EHeroEventType";
import { HeroUtils } from "./utils/HeroUtils";
import { RuneModule } from "../rune/RuneModule";
import { RuneModuleEventType } from "../rune/types/RuneModuleEventType";
import { UnlockMgr, UnlockMgrLockType } from "../../core/utils/UnlockMgr";
import { HeroAltarModule } from "../heroAltar/HeroAltarModule";
import { VoidDungeonInfo_VoidDungeon_S2C } from "../../proxy/proto/VoidDungeonProto";
import { EBattleType_Battle_Enum } from "../../proxy/proto/BattleProto";
import { BattleModule } from "../battle/BattleModule";
import { BattleModuleConfig } from "../battle/vos/BattleModuleConfig";
import { HeroTransformModule } from "../heroTransform/HeroTransformModule";
import { HeroFosterLO } from "../../config/HeroFosterLO";
import { IEntityDataLoader } from "../common/entites/loader/IEntityDataLoader";
import { HeroArtifactModule } from "../hero_artifact/HeroArtifactModule";
import { HorseModule } from "../horse/HorseModule";
import { EActivityType_Activity_Enum } from "../../proxy/proto/ActivityProto";
import { ActivityModule } from "../activity/ActivityModule";
import { CommonTipsDialog, ICommonTipsDialogData } from "../common/view/CommonTipsDialog";
import { BTN_COLOR } from "../../core/constant/ClientEnum";
import { UIMgr } from "../../core/manager/UIMgr";
import { UILayerType } from "../../extension/view/types/UILayerType";
import { MagicalModule } from "../magical/MagicalModule";

@RefClass
@MVCRegister
export class HeroModule extends BaseModule<EHeroEventType> {

    /**最大可上阵英雄数量 */
    public readonly MaxFormationHeroNum = 5;
    /**最大阵位数量 */
    public readonly MaxFormationNum = 5;

    private _uuid2HeroMap: Dictionary<string, Hero_GameDef_S2C> = new Dictionary();
    private _pos2UuidMap: { [key: number]: string } = {};
    private _uuid2PosMap: { [uuid: string]: number } = {};
    private _subtype2UuidMap: { [key: number]: string } = {};
    private _commonInfo: HeroCommonInfo_Hero_S2C;
    private _activeSubType: Dictionary<number, boolean> = new Dictionary<number, boolean>();
    private _code2HistoryHeroMap: Dictionary<number, HeroHistoryInfo_Hero_S2C> = new Dictionary();

    /**英雄subtype对应历史信息 */
    private _subTypeForHistory: Dictionary<number, Dictionary<number, HeroHistoryInfo_Hero_S2C>> = new Dictionary();
    private _historyTransformList: Dictionary<number, number> = new Dictionary();

    /**已经领取的列表变为字典存储，优化遍历 */
    private _codeForHasReceive: Dictionary<number, number> = new Dictionary();


    /**英雄是否在升阶界面中展示过 */
    private _upSectionViewShowed: { [subtype: number]: boolean } = {};
    /**英雄是否在获得英雄界面中展示过 */
    private _getHeroViewShowed: { [subtype: number]: boolean } = {};

    /**图鉴的初始数据，不会变的 */
    private _HeroBookConfig: HandBookOriginalData[] = []
    /**一次性找到全部有红点的职业 */
    private _HeroBookRaceRedPoint = []
    get HeroBookRaceRedPoint() {
        return this._HeroBookRaceRedPoint
    }


    // 是否在下次更新英雄历史数据时先去清除数据
    public isClearHeroHistory: boolean = false;

    /**所有的英雄职业 */
    private _allRaceArr = []

    /**英雄品质和对应升星万能碎片code映射表 */
    private _heroColor2UpStarItemCodeMap: { [color: number]: number };
    public get heroColor2UpStarItemCodeMap() {
        if (!this._heroColor2UpStarItemCodeMap) {
            this._heroColor2UpStarItemCodeMap = {};
            (JSON.parse(ConstLO.get('UniversalHeroChip').constValue) as number[][])?.forEach((info) => {
                this._heroColor2UpStarItemCodeMap[info[0]] = info[1];
            });
        }
        return this._heroColor2UpStarItemCodeMap;
    }

    private static _instance: HeroModule;
    public static get Ins(): HeroModule {
        if (!this._instance) {
            this._instance = new HeroModule();
        }
        return this._instance;
    }

    /**要在背包显示的英雄碎片道具id与英雄subType映射 */
    private _heroChip2subTypeMap: { [chipItemCode: number]: number };
    public get heroChip2subTypeMap() {
        if (!this._heroChip2subTypeMap) {
            this._heroChip2subTypeMap = {};
            HeroHandbookLO.store.foreach((subType, cfg) => {
                let heroCfg = HeroLO.get(cfg.code);
                let chip: number[][] = JSON.parse(heroCfg.chipRewards);
                if (chip?.length) {
                    this._heroChip2subTypeMap[chip[0][1]] = subType;
                }
            })
        }
        return this._heroChip2subTypeMap;
    }

    /**英雄类型和uuid映射 */
    public get subtype2UuidMap() {
        return this._subtype2UuidMap;
    }

    public voidBindMap: { [key: string]: string } = {}


    public voidDungeonInfo: {
        info: VoidDungeonInfo_VoidDungeon_S2C;
        heroes: List<Hero_GameDef_S2C>;
    } = {
            info: undefined,
            heroes: undefined,
        }


    private constructor() {
        super();
    }

    private _getHeroInfoRequestDone: boolean = false;
    public get getHeroInfoRequestDone(): boolean {
        return this._getHeroInfoRequestDone;
    }
    private _getHeroCommonInfoRequestDone: boolean = false;

    public curAvatarHash = ""


    private _clear(): void {
        this.isClearHeroHistory = false;
        this._getHeroInfoRequestDone = false;
        this._getHeroCommonInfoRequestDone = false;
        this._uuid2HeroMap.clear();
        this._pos2UuidMap = {};
        this._uuid2PosMap = {};
        this._subtype2UuidMap = {};
        this._code2HistoryHeroMap.clear();
        this._activeSubType.clear();
        this._allRaceArr = []
        this._HeroBookConfig = []
        this._subTypeForHistory.clear()
        this._historyTransformList.clear()
        this._codeForHasReceive.clear()

        this.voidBindMap = {}
    }

    onLoad(): void {
        UnlockMgr.Ins.registerGetKeyFunc(UnlockMgrLockType.HeroCount, this.getHeroCount, this)
    }

    getHeroCount() {
        return this.heroList?.length || 0
    }

    onEnterGame(): void {
        // 进游戏不能清理数据，因为英雄数据超过100条时剩余数据会推送下来，这时候enterGame可能还没有执行导致推送的数据没有记录到
        // this._clear();
        //一开始调用了
        // HeroProxy.Ins.GetHeroInfoRequest([]);
        // HeroProxy.Ins.GetHeroCommonInfoRequest([]);
        this.getHeroCfg();

        NoticeMgr.Ins.setChildType(NoticeType.HeroMenu, [
            NoticeType.Hero_Upgrade_And_Upsection_Formation,
            NoticeType.Hero_Formation_Right_Top,
            NoticeType.Hero_Put_On,
            NoticeType.Hero_Bag_Entrance,
            NoticeType.handBookEntryRedpoint,
            // NoticeType.bagEntryRedpoint
        ]);

        NoticeMgr.Ins.setChildType(NoticeType.Hero_Bag_Entrance, [
            NoticeType.Hero_Upstar,
            NoticeType.Hero_Chip_Compound,
            NoticeType.HeroTransformTalent,
        ]);
        NoticeMgr.Ins.registerCB(NoticeType.Hero_Upgrade_And_Upsection_Formation, this.checkUpLevelOrUpSection, this);
        NoticeMgr.Ins.registerCB(NoticeType.Hero_Formation_Right_Top, this._checkFormationHeroRightTopRed, this);
        NoticeMgr.Ins.registerCB(NoticeType.Hero_Upstar, this.checkUpStar, this);
        NoticeMgr.Ins.registerCB(NoticeType.Hero_Put_On, this.checkPutOnHero, this);
        NoticeMgr.Ins.registerCB(NoticeType.Hero_Chip_Compound, this.checkHeroChipCompound, this);

        BagModule.Ins.addListener(BagModuleEventType.Update, this._onItemUpdate, this);
        WalletModule.Ins.addListener(EPropertyType_Property_Enum.EPropertyTypeGold, this._onItemUpdate, this);

        RuneModule.Ins.addListener(RuneModuleEventType.RuneListUpdate, this._checkRuneCombineRed, this);
        RuneModule.Ins.addListener(RuneModuleEventType.RuneCombineSkipUpdate, this._checkRuneCombineRed, this);

        JumpMgr.Ins.addModuleJumpConfig(MODULE_Common_Enum.Hero, this.openHeroMainView);

        StoryMgr.Ins.addListener(StoryMgrEventType.StoryEnd, this.onStoryEnd, this);

        // NoticeMgr.Ins.setChildType(NoticeType.handBookEntryRedpoint, [NoticeType.handBookRewardRedPoint, NoticeType.handBookItemRedpoint])
        // NoticeMgr.Ins.registerCB(NoticeType.handBookItemRedpoint, this.handBookItemRedpoint, this)
        // NoticeMgr.Ins.registerCB(NoticeType.handBookRewardRedPoint, this.handBookRewardRedPoint, this);

        NoticeMgr.Ins.setChildType(NoticeType.handBookEntryRedpoint, [NoticeType.handBookHero, NoticeType.handBookArtifact, NoticeType.handBookRewardRedpoint])
        // NoticeMgr.Ins.setNoticeShowType(NoticeType.handBookEntryRedpoint, { showNum: false, onlyCountOne: true })
        NoticeMgr.Ins.registerCB(NoticeType.handBookHero, this.handBookItemRedpoint, this);
        NoticeMgr.Ins.registerCB(NoticeType.handBookRewardRedpoint, this.handBookRewardRedPoint, this);



        this._HeroBookConfig = [];
        this._allRaceArr = []
        for (let i = 0, len = HeroHandbookLO.store.length; i < len; i++) {
            let heroHandBookLo: HeroHandbookLO = HeroHandbookLO.store.getValues().get(i);
            let heroLo: HeroLO = HeroLO.get(heroHandBookLo.code);
            if (!heroLo) continue;
            let data: HandBookOriginalData = {
                type: EEntityType_Common_Enum.EEntityTypeHero,
                code: heroHandBookLo.code,
                race: heroLo.race,
                color: heroLo.color,
                initStar: heroLo.initStar,
                tier: heroLo.tier,
                subType: heroLo.subType,
                profession: heroLo.profession
            }
            this._HeroBookConfig.push(data)
            if (!this._allRaceArr.includes(heroLo.profession)) {
                this._allRaceArr.push(heroLo.profession)
            }
        }

        HeroUtils.heroMaxLevel;

        NoticeMgr.Ins.setChildType(NoticeType.PLAYER_AVATAR, NoticeType.PLAYER_AVATAR_HERO)
        NoticeMgr.Ins.registerCB(NoticeType.PLAYER_AVATAR_HERO, this._isAvatarHeroNotice, this)


        BattleMgr.Ins.addListener(EBattleType_Battle_Enum.EBattleTypeVoidDungeon, this._startVoidDungeonBattle, this);
        //战斗相关
        {
            let newBattleConfig = new BattleModuleConfig();
            newBattleConfig.isModal = true;
            newBattleConfig.jumpFun = undefined
            newBattleConfig.name = '战 斗';
            BattleModule.Ins.setConfig(EBattleType_Battle_Enum.EBattleTypeVoidDungeon, newBattleConfig);
        }

    };

    onExitGame(): void {
        this._clear();

        BagModule.Ins.removeListener(BagModuleEventType.Update, this._onItemUpdate, this);
        WalletModule.Ins.removeListener(EPropertyType_Property_Enum.EPropertyTypeGold, this._onItemUpdate, this);

        RuneModule.Ins.removeListener(RuneModuleEventType.RuneListUpdate, this._checkRuneCombineRed, this);
        RuneModule.Ins.removeListener(RuneModuleEventType.RuneCombineSkipUpdate, this._checkRuneCombineRed, this);

        JumpMgr.Ins.remoModuleJumpConfig(MODULE_Common_Enum.Hero, this.openHeroMainView);

        StoryMgr.Ins.removeListener(StoryMgrEventType.StoryEnd, this.onStoryEnd, this);

        NoticeMgr.Ins.removeCB(NoticeType.handBookHero)
        NoticeMgr.Ins.removeCB(NoticeType.handBookRewardRedpoint);
        NoticeMgr.Ins.removeCB(NoticeType.PLAYER_AVATAR_HERO)

        BattleMgr.Ins.removeListener(EBattleType_Battle_Enum.EBattleTypeVoidDungeon, this._startVoidDungeonBattle, this);
        BattleModule.Ins.removeConfig(EBattleType_Battle_Enum.EBattleTypeVoidDungeon);


        HeroUtils.clearCache();
    }

    private _startVoidDungeonBattle() {
        BattleMgr.Ins.startBattle(EBattleType_Battle_Enum.EBattleTypeVoidDungeon);
    }

    onUpdateData(): void {
    }

    /**获取在阵上的英雄信息 */
    public getOnPosHerosInfo(): Hero_GameDef_S2C[] {
        let result: Hero_GameDef_S2C[] = [];
        for (let i = 1; i <= this.MaxFormationHeroNum; ++i) {
            let uuid = this._pos2UuidMap[i];
            if (uuid) result.push(this.getHero(uuid));
        }
        return result;
    }

    /**上阵英雄数量 */
    public get onPosCount(): number {
        return Object.keys(this._uuid2PosMap).length;
    }

    public get uuidListOnPos(): string[] {
        let list = [];
        list.length = this.MaxFormationHeroNum;
        let keys = Object.keys(this._pos2UuidMap);
        for (let i = 0; i < keys.length; i++) {
            list[(Number(keys[i]) - 1)] = this._pos2UuidMap[keys[i]];
        }
        return list;
    }

    public getUuid2BattlePosMap(): { [uuid: string]: number } {
        let ret: { [uuid: string]: number } = {};
        let keys = Object.keys(this._uuid2PosMap);
        for (let uuid of keys) {
            let hero = this.getHero(uuid);
            ret[uuid] = hero.pos;
        }
        return ret;
    }

    /**获取第一个没有英雄的阵位 */
    public get firstEmptyPos(): number {
        let pos = 0;
        if (this.onPosCount < this.MaxFormationHeroNum) {
            let list = this.uuidListOnPos;
            for (let i = 0; i < list.length; i++) {
                if (list[i] == undefined) {
                    pos = i + 1;
                    break;
                }
            }
        }
        return pos;
    }

    /**所有英雄列表 */
    public get heroList(): List<Hero_GameDef_S2C> {
        return this._uuid2HeroMap.getValues();
    }

    public getLockType(uuid = ""): { locked: boolean, tip: string } {
        let hero = this._uuid2HeroMap.getValue(uuid);
        if (hero) {
            if (hero.pos) {
                return {
                    locked: true,
                    tip: i18n("该队士已上阵")
                }
            }
        } else {
            return {
                locked: true,
                tip: i18n("该队士不存在")
            }
        }
        return {
            locked: false,
            tip: ""
        }
    }

    /**判断是否获得过对应英雄 */
    public containsHeroInHistroy(code: number): boolean {
        return this._code2HistoryHeroMap.getValue(code) == undefined ? false : true;
    }

    /**添加或更新对应英雄数据 */
    public addHero(hero: Hero_GameDef_S2C, dispatchEvent = true): void {
        if (!hero) return;
        console.trace("addHero-****---")
        if (this._uuid2HeroMap.getValue(hero.uuid) != undefined) {
            let old = this._uuid2HeroMap.getValue(hero.uuid)
            if (old.boundHeroUuid != hero.boundHeroUuid) {
                if (old.boundHeroUuid) {
                    delete this.voidBindMap[old.uuid]
                    delete this.voidBindMap[old.boundHeroUuid]
                }
                if (hero.boundHeroUuid) {
                    this.voidBindMap[hero.uuid] = hero.boundHeroUuid
                    this.voidBindMap[hero.boundHeroUuid] = hero.uuid
                }
            }
            this._updateHero(hero);
        } else {
            this._uuid2HeroMap.add(hero.uuid, hero);

            if (hero.boundHeroUuid) {
                this.voidBindMap[hero.uuid] = hero.boundHeroUuid
                this.voidBindMap[hero.boundHeroUuid] = hero.uuid
            }

            //新英雄
            UnlockMgr.Ins.clearCacheByType([UnlockType_Common_Enum.HeroCountAndHangUpSection]);
            UnlockMgr.Ins.clearCacheByType([UnlockType_Common_Enum.HeroLevel]);

            UnlockMgr.Ins.onRelateDataUpdate(UnlockMgrLockType.HeroCount)

            if (hero.pos) {
                this._pos2UuidMap[hero.pos] = hero.uuid;
                this._uuid2PosMap[hero.uuid] = hero.pos;
                this._onFormationHeroUpdate();
            }
            let heroCfg = HeroLO.get(hero.code);
            // 因为现阶段英雄只能获得，所以在新获得的时候记录下即可
            this._subtype2UuidMap[heroCfg.subType] = hero.uuid;

            this.dispatchEvent(EHeroEventType.HeroNumUpdate);
        }
        if (dispatchEvent) {
            this.dispatchEvent(EHeroEventType.HeroListUpdate);
            NoticeMgr.Ins.updateNotice(NoticeType.handBookHero)
        }


        this._onHeroListUpdate();
    }

    /**添加或更新列表里所有英雄 */
    public addHeroList(heroList: List<Hero_GameDef_S2C>): void {
        let len = heroList?.length ?? 0;
        for (let i = 0; i < len; i++) {
            this.addHero(heroList.get(i), false);
        }
        if (len > 0) {
            UnlockMgr.Ins.clearCacheByType([UnlockType_Common_Enum.HeroCountAndHangUpSection]);
            UnlockMgr.Ins.clearCacheByType([UnlockType_Common_Enum.HeroLevel]);
            UnlockMgr.Ins.onRelateDataUpdate(UnlockMgrLockType.HeroCount)
        }

        len > 0 && this.dispatchEvent(EHeroEventType.HeroListUpdate);
    }

    /**更新已有英雄的信息 */
    private _updateHero(hero: Hero_GameDef_S2C): void {
        this._uuid2HeroMap.setValue(hero.uuid, hero);
        if (hero.pos) {
            this._pos2UuidMap[hero.pos] = hero.uuid;
            let oldPos = this._uuid2PosMap[hero.uuid];
            this._uuid2PosMap[hero.uuid] = hero.pos;
            if (oldPos && oldPos != hero.pos && this._pos2UuidMap[oldPos] == hero.uuid) {
                delete this._pos2UuidMap[oldPos];
            }
            this._onFormationHeroUpdate();
        } else {
            let pos = this._uuid2PosMap[hero.uuid];
            if (this._pos2UuidMap[pos] == hero.uuid) {
                delete this._pos2UuidMap[pos];
            }
            if (pos) {
                delete this._uuid2PosMap[hero.uuid];
                this._onFormationHeroUpdate();
            }
        }

        for (let subType in this._subtype2UuidMap) {
            if (this._subtype2UuidMap[subType] == hero.uuid) {
                delete this._subtype2UuidMap[subType]
            }
        }


        let heroCfg = HeroLO.get(hero.code);
        // 因为现阶段英雄只能获得，所以在新获得的时候记录下即可
        this._subtype2UuidMap[heroCfg.subType] = hero.uuid;
    }

    /**移除英雄 */
    public removeHero(uuid: string): void {
        if (this._uuid2HeroMap.getValue(uuid) != undefined) {
            this._uuid2HeroMap.remove(uuid);
            if (this._uuid2PosMap[uuid]) {
                let pos = this._uuid2PosMap[uuid];
                delete this._uuid2PosMap[uuid];
                if (this._pos2UuidMap[pos] == uuid) {
                    delete this._pos2UuidMap[pos];
                }
            }

            this.dispatchEvent(EHeroEventType.HeroNumUpdate);
        }
        this.dispatchEvent(EHeroEventType.HeroListUpdate);
        this._onHeroListUpdate();
    }

    /**获取对应英雄信息 */
    public getHero(uuid: string): Hero_GameDef_S2C | undefined {
        return this._uuid2HeroMap.getValue(uuid);
    }

    public hasHeroBySubType(subType: number): boolean {
        if (this._uuid2HeroMap == null)
            return false;

        for (let i = 0; i < this._uuid2HeroMap.length; i++) {
            let s2c = this._uuid2HeroMap.getValueByIndex(i);
            let lo = HeroLO.get(s2c.code);
            if (lo != null && lo.subType == subType) {
                return true;
            }
        }

        return false;
    }


    public onGetHeroInfoRequestR(s2c: GetHeroInfoR_Hero_S2C) {
        this._getHeroInfoRequestDone = true;
        this.addHeroList(s2c.heroList);
        if (this._getHeroInfoRequestDone && this._getHeroCommonInfoRequestDone) {
            this.dispatchEvent(EHeroEventType.HeroModuleInfoAllGet);
        }
    }

    public onGetHeroCommonInfoR(s2c: GetHeroCommonInfoR_Hero_S2C, args?) {
        this._getHeroCommonInfoRequestDone = true;
        this.updateHistoryHeroInfo(s2c.historyList, s2c.historyTransformList);
        this.updateCommonInfo(s2c.commonInfo, args);

        if (this._getHeroInfoRequestDone && this._getHeroCommonInfoRequestDone) {
            this.dispatchEvent(EHeroEventType.HeroModuleInfoAllGet);
        }
    }

    public updateHistoryHeroInfo(historyList: List<HeroHistoryInfo_Hero_S2C>, historyTransformList: List<HeroTransformHistoryInfo_Hero_S2C>) {
        if (historyList) {
            if (this.isClearHeroHistory) {
                this._code2HistoryHeroMap.clear();
                this._subTypeForHistory.clear();
            }


            for (let i = 0; i < historyList.length; i++) {
                let hero = historyList.get(i);
                if (this._code2HistoryHeroMap.getValue(hero.code) != undefined) {
                    this._code2HistoryHeroMap.setValue(hero.code, hero);
                } else {
                    this._code2HistoryHeroMap.add(hero.code, hero);
                }
                let subType = HeroLO.get(hero.code).subType;
                if (this._activeSubType.getValue(subType) != undefined) {
                    this._activeSubType.setValue(subType, true);
                } else {
                    this._activeSubType.add(subType, true);
                }

                //subtype对应历史信息
                let haveList = this._subTypeForHistory.getValue(subType) ?? new Dictionary<number, HeroHistoryInfo_Hero_S2C>();
                haveList.setValue(hero.code, hero)
                this._subTypeForHistory.setValue(subType, haveList)

            }
        }
        if (historyTransformList) {
            if (this.isClearHeroHistory) {
                this._historyTransformList.clear();
            }

            historyTransformList.forEach(value => {
                let subType = value.subType
                let level = value.transformLevel
                this._historyTransformList.setValue(subType, level)
            })
        }





        this.dispatchEvent(EHeroEventType.UpdateHeroHistory);

        NoticeMgr.Ins.orderDone(NoticeOrder.HeroHistoryData)

        NoticeMgr.Ins.updateNotice(NoticeType.handBookHero)
        NoticeMgr.Ins.updateNotice(NoticeType.handBookRewardRedpoint)
        NoticeMgr.Ins.updateNotice(NoticeType.PLAYER_AVATAR_HERO)
        this.isClearHeroHistory = false;

    }

    get activeSubType(): Dictionary<number, boolean> {
        return this._activeSubType;
    }

    public get historyHeroInfo() {
        return this._code2HistoryHeroMap;
    }

    /**获取最新英雄信息 */
    public getLastestHeroInfo(uuids?: string[], cb?: (s2c: GetHeroLastestInfoR_Hero_S2C) => any): void {
        let c2s = new GetHeroLastestInfo_Hero_C2S();
        if (uuids && uuids.length) {
            c2s.uuids = new List<string>();
            uuids.forEach((uuid) => { c2s.uuids.add(uuid) });
        } else {
            c2s.uuids = this._uuid2HeroMap.getKeys(true);
        }
        HeroProxy.Ins.GetHeroLastestInfoRequest(c2s, [cb]);
    }

    /**判断所给英雄是否在主阵容上阵 */
    public isHeroOnFormation(uuid: string): boolean {
        return !!this._uuid2PosMap[uuid];
    }

    /**打开英雄界面 */
    public openHeroMainView(): void {
        CommonModule.Ins.switchMainState(MODULE_Common_Enum.Hero);
    }

    /**添加在升阶界面中展示过的英雄 */
    public addUpSectionViewShowedHero(subtype: number): void {
        this._upSectionViewShowed[subtype] = true;
    }

    /**添加在获得英雄界面中展示过的英雄 */
    public addGetHeroViewShowedHero(subtype: number): void {
        this._getHeroViewShowed[subtype] = true;
    }

    /**获取英雄是否在升阶界面中展示过 */
    public isHeroShowInUpSectionView(subtype: number): boolean {
        return !!this._upSectionViewShowed[subtype];
    }

    /**获取英雄是否在获得英雄界面中展示过 */
    public isHeroShowInGetHeroView(subtype: number): boolean {
        return !!this._getHeroViewShowed[subtype];
    }

    /**获取背包中等级前x英雄的最低等级 */
    public getTopHeroMinLevel(top = SummonerUpLevelLimitHeroNum): number {
        let levels: number[] = [];
        this._uuid2HeroMap.foreach((uuid, hero) => {
            levels.push(hero.level);
        })
        levels.sort((a, b) => b - a);
        return levels[top - 1] ?? 0;
    }

    /********************************* 以下为英雄红点相关函数 ******************************/

    private _onHeroListUpdate(): void {
        NoticeMgr.Ins.updateNotice(NoticeType.Hero_Put_On);
        NoticeMgr.Ins.updateNotice(NoticeType.Hero_Upgrade_And_Upsection_Formation);
        NoticeMgr.Ins.updateNotice(NoticeType.Hero_Formation_Right_Top);
        NoticeMgr.Ins.updateNotice(NoticeType.Hero_Upstar);
        NoticeMgr.Ins.updateNotice(NoticeType.Hero_Chip_Compound);


    }

    private _onFormationHeroUpdate(): void {
        this.dispatchEvent(EHeroEventType.OnFormationHeroInfoUpdate);
    }

    private _onItemUpdate(): void {
        NoticeMgr.Ins.updateNotice(NoticeType.Hero_Upgrade_And_Upsection_Formation);
        NoticeMgr.Ins.updateNotice(NoticeType.Hero_Formation_Right_Top);
        NoticeMgr.Ins.updateNotice(NoticeType.Hero_Upstar);
        NoticeMgr.Ins.updateNotice(NoticeType.Hero_Chip_Compound);
    }

    private _checkRuneCombineRed(): void {
        NoticeMgr.Ins.updateNotice(NoticeType.Hero_Formation_Right_Top);
    }

    /**判断是否可上阵英雄 */
    public checkPutOnHero(): boolean {
        let onPosCount = this.onPosCount;
        let heroList = this.heroList;
        if (onPosCount < this.MaxFormationHeroNum && heroList.length > onPosCount) {
            // 同英雄只能上阵一个
            let subTypeMap: { [key: number]: boolean } = {};
            for (let uuid in this._uuid2PosMap) {
                let hero = this.getHero(uuid);
                let heroLO = HeroLO.get(hero.code);
                subTypeMap[heroLO.subType] = true;
            }

            for (let i = 0; i < heroList.length; i++) {
                let hero = heroList.get(i);
                if (!hero.pos) {
                    let heroLO = HeroLO.get(hero.code);
                    if (!subTypeMap[heroLO.subType]) {
                        return true;
                    }
                }
            }
        }
        return false;
    }

    /**
     * 判断上阵英雄是否可升级、进阶,
     * 风物志能不能精炼，
     * 宠物有没有红点（入口红点）
     * 皮肤能不能升级 */
    public checkUpLevelOrUpSection() {
        //return false
        let find = false
        let num = 0
        let onFormationHeros = this.uuidListOnPos;
        for (let uuid of onFormationHeros) {
            if (!uuid) continue;
            let hero = this.getHero(uuid);
            if (this.isHeroCanUpLevelOrUpSection(hero)
                || HeroArtifactModule.Ins.checkHeroCanBatizeUpLevel(hero.uuid)
                || HorseModule.Ins.checkHeroEquipHorseHaveRed(uuid)
                || HeroDermaModule.Ins.isHeroHaveSkinCanUoLevel(hero.code)
                || MagicalModule.Ins.isHeroWearMagiclCanAwake(uuid)) {
                find = true;
                num++
            }
        }

        return find ? num : false;
    }

    /**判断阵上英雄右上角红点 */
    private _checkFormationHeroRightTopRed(): number {
        let num = 0;
        let runeCombineRed = RuneModule.Ins.checkRuneCombineRed();
        for (let uuid in this._uuid2PosMap) {
            let hero = this.getHero(uuid);
            if (runeCombineRed || this.isHeroCanUpStar(hero) || HeroDermaModule.Ins.isHeroCanActiveSkin(hero.code) || HeroTransformModule.Ins.isHeroCanChooseTalent(hero.uuid)) num++;
        }
        return num;
    }

    /**判断英雄是否可升星 */
    public checkUpStar(): boolean {
        for (let i = 0; i < this._uuid2HeroMap.length; ++i) {
            let hero = this._uuid2HeroMap.getValueByIndex(i);
            if (this.isHeroCanUpStar(hero)) {
                return true;
            }
        }
        return false;
    }

    /**判断英雄碎片是否合成 */
    public checkHeroChipCompound(): boolean {
        let allItems = BagModule.Ins.allItems;
        for (let i = 0; i < allItems.length; ++i) {
            let loader = allItems.get(i);
            let subType = HeroModule.Ins.heroChip2subTypeMap[loader.code];
            if (subType && !HeroModule.Ins.subtype2UuidMap[subType]) {
                if (this.isHeroChipCanCompound(loader)) {
                    return true;
                }
            }
        }
        return false;
    }

    /**英雄是否可升级、进阶 */
    public isHeroCanUpLevelOrUpSection(hero?: Hero_GameDef_S2C): boolean {
        if (!hero) return false;
        let isAltarHero = HeroAltarModule.Ins.isAltarHero(hero.uuid);
        if (isAltarHero) return false;

        if (HeroUtils.isUpSectionLevel(hero)) {
            if (HeroUtils.checkCanUpSectionWithMaster(hero)) {
                let costs = HeroUtils.getHeroUpSectionCost(hero.sectionLevel);
                return EntityDataLoader.Ins.checkEnough(costs, false);
            }
        } else {
            let maxLevel = HeroUtils.getHeroMaxLevelWithMaster(hero);
            if (hero.level < maxLevel) {
                // let costInfo = HeroUtils.getCanUpLevelAndCostInfo(hero.level, maxLevel);
                maxLevel = Math.min(maxLevel - hero.level, 50);
                let cost = HeroUtils.getUpLevelCosts(hero.level, maxLevel);
                return EntityDataLoader.Ins.checkEnough(cost, false);
            }
        }
        return false;
    }

    /**英雄是否可升星 */
    public isHeroCanUpStar(hero?: Hero_GameDef_S2C): boolean {
        if (!hero) return false;
        let config = HeroLO.get(hero.code)
        if (config.isVoidHero) return false
        //判断英雄是否存在觉醒机制，存在就去判断，不存在直接判断升星
        if (this._isHeroHaveAwake(hero)) {
            let starLevel = hero.starLevel;
            let skillUnlock: [number] = JSON.parse(ConstLO.get('HeroAwakenStars').constValue);
            let awakeLevel = hero.awakeLevel ? hero.awakeLevel : -1;
            for (let i = 0; i < skillUnlock.length; i++) {
                if (starLevel >= skillUnlock[i] && (i + 1) > awakeLevel) {
                    return this.isHeroCanAwake(hero)
                }
            }
        }

        let code = hero.code;
        if (!HeroUtils.isHeroMaxStar(code)) {
            // 等级
            if (PlayerModule.Ins.playerInfo.level < HeroUtils.getHeroUpStarNeedPlayerLevel(code)) return false;
            // 道具消耗
            if (!EntityDataLoader.Ins.checkEnough(HeroUtils.getHeroUpStarCost(code), false)) return false;
            // 全部条件都满足
            return true;
        }
        return false;
    }

    //英雄是否存在觉醒机制
    private _isHeroHaveAwake(hero: Hero_GameDef_S2C): boolean {
        if (!hero) return;
        let curLevel_Awake = hero.awakeLevel ? hero.awakeLevel + 1 : 1
        let curConfig: HeroLO = HeroLO.get(hero.code)
        let store = HeroAwakeLO.store
        for (let i = 0; i < store.length; i++) {
            let info = store[i]
            if (info.subType == curConfig.subType && info.awakeLevel == curLevel_Awake) {
                return true;
            }
        }
        return false
    }


    /**是否可觉醒 */
    public isHeroCanAwake(hero?: Hero_GameDef_S2C): boolean {
        let starLevel = hero.starLevel;
        let skillUnlock: [number] = JSON.parse(ConstLO.get('HeroAwakenStars').constValue);
        let awakeLevel = hero.awakeLevel ? hero.awakeLevel : -1
        let isArrivedAwake = false
        for (let i = 0; i < skillUnlock.length; i++) {
            if (starLevel >= skillUnlock[i] && (i + 1) > awakeLevel) {
                isArrivedAwake = true
                break
            }
        }

        if (!isArrivedAwake) {
            return false
        }

        let curLevel_Awake = hero.awakeLevel ? hero.awakeLevel + 1 : 1
        let curConfig: HeroLO = HeroLO.get(hero.code)
        let nextConfig: HeroAwakeLO = null
        let store = HeroAwakeLO.store
        for (let i = 0; i < store.length; i++) {
            let info = store[i]
            if (info.subType == curConfig.subType && info.awakeLevel == curLevel_Awake) {
                nextConfig = info
                break
            }
        }

        if (!nextConfig) {
            return false
        }

        let cost = JSON.parse(nextConfig.cost);

        return EntityDataLoader.Ins.checkEnough(cost)

    }





    /**英雄碎片是否可合成 */
    public isHeroChipCanCompound(codeOrLoader: number | ItemDataLoader): boolean {
        let loader: ItemDataLoader;
        if (codeOrLoader instanceof ItemDataLoader) {
            loader = codeOrLoader;
        } else {
            loader = EntityDataLoader.Ins.getDataLoaderByTypeCode(EEntityType_Common_Enum.EEntityTypeItem, codeOrLoader) as ItemDataLoader;
        }
        return loader.hasNum >= loader.effectData.compoundNum;
    }

    private onStoryEnd() {
        //在战斗里不要
        if (!BattleMgr.Ins.isInBattle(undefined))
            CommonModule.Ins.callOrderCommend(OrderCommendType.OnRewardGet, 0, undefined, false)

    }

    //------------图鉴-----------//尚未支持buff效果


    /**
     *
     * @param data 图鉴积分领取回调
     */
    public updateCommonInfo(data: HeroCommonInfo_Hero_S2C, args?: any) {
        this._commonInfo = data
        this.updateHasReceiveDic()
        this.checkAllHeroRace();
        //发事件更新红点
        NoticeMgr.Ins.updateNotice(NoticeType.handBookHero)
        NoticeMgr.Ins.updateNotice(NoticeType.handBookRewardRedpoint)
        this.dispatchEvent(EHeroEventType.HeroStarHandBookReward)
        this.dispatchEvent(EHeroEventType.HeroStarHandBookPoint, args)
    }

    /**更新已经领取的字典 */
    updateHasReceiveDic() {
        this._codeForHasReceive.clear();
        this._commonInfo.starReceivedList.forEach((value) => {
            this._codeForHasReceive.setValue(value, value)
        })
    }

    /**
     * @description: 播放英雄语音
     * @param {number} code 英雄code
     * @param {number} index 指定的音效索引， 不指定则随机播放
     */
    public playHeroVoice(code: number, index: number = -1) {
        let avatarLo = this.getAvatorFromCode(code);
        if (avatarLo == null)
            return;

        if (avatarLo.talks == null || avatarLo.talks.length <= 0)
            return;

        if (index < 0) {
            index = RandomUtils.getRandomInt(0, avatarLo.talks.length - 1);
        }

        if (index >= avatarLo.talks.length)
            return;

        let voice = avatarLo.talks[index];
        AudioMgr.Ins.playVoice(voice);
    }

    /**
     * @description: 根据英雄code获取名字
     * @param {number} code
     */
    public getHeroNameFromCode(code: number): string {
        let avatarLo = this.getAvatorFromCode(code);
        if (avatarLo == null)
            return;

        return avatarLo.name;
    }

    /**
     * @description: 根据英雄code获取名字
     * @param {number} lo
     */
    public getHeroNameFromLo(lo: HeroLO): string {
        let avatarLo = AvatarLO.get(lo.avatarCode);
        if (avatarLo == null)
            return;

        return avatarLo.name;
    }

    /**
     * @description: 根据英雄code获取Avator
     * @param {number} code
     */
    public getAvatorFromCode(code: number): AvatarLO {
        let heroLo = HeroLO.get(code);
        if (heroLo == null)
            return;

        return AvatarLO.get(heroLo.avatarCode);
    }

    /**
     * @returns 返回图鉴信息
     */
    getCommonInfo() {
        return this._commonInfo
    }

    /**
     *
     * @param data
     * @describe 用于卡械图鉴积分，数据要统一，这里也要更新
     */
    setCommonInfoStarExP(data: number) {
        this._commonInfo.starExp = data
        this.dispatchEvent(EHeroEventType.HeroStarHandBookReward)

    }

    /**
     *
     * @param num 用于皮肤和武器积分，数据统一，并且是增量
     */
    addCommonInfoStarExp(num: number) {
        this._commonInfo.starExp += num
        this.dispatchEvent(EHeroEventType.HeroStarHandBookReward)
    }



    /**
     * 图鉴奖励领取回调,
     */
    heroStarHandBookReward() {
        //要先更新这个东西
        HeroProxy.Ins.GetHeroCommonInfoRequest([EHeroEventType.HeroStarHandBookReward])
    }


    /**
     * 检查某个英雄有没有红点（1.拥有并且在领取列表里面没有）用于图鉴item，和图鉴item )
     * 调用这个函数的前提就是英雄已经获得，所以我们直接判断列表
     */

    checkHeroHasPoint(code: number) {
        if (this._commonInfo.starReceivedList) {
            return !this._codeForHasReceive.contains(code)
        }
        else {
            return true
        }
    }

    /**
     *
     * @param name
     * @returns 通过subType拿到对应英雄，
     */
    getHeroBySubType(subType: number) {

        let heroUuid = this._subtype2UuidMap[subType]
        if (heroUuid) {
            return this.getHero(heroUuid)
        }
        return null
    }

    /**
     *
     * @returns 拿到图鉴初始数据
     */
    getHandBookAllConfig() {
        return this._HeroBookConfig
    }

    /**
     *
     * @param code
     * @returns 检查一个英雄是不是第一次领取积分(这个英雄肯定获得了，所以才会出现在这里)
     */
    checkOneHeroIsFirstGetPoint(code: number) {
        let subType = HeroLO.get(code).subType
        if (this._commonInfo.starReceivedList) {
            let list = this._commonInfo.starReceivedList;
            for (let i = 0; i < list.length; i++) {
                let info = list[i]
                let config = HeroLO.get(info);
                if (config.subType == subType) {
                    return false
                }
            }
        }

        return true

    }


    /**
     * 一次检查所有职业属性,检查自己的所拥有的的全部英雄，去找有没有领取过，找到将race存起来，然后去更新分类器的红点
     */

    checkAllHeroRace() {
        this._HeroBookRaceRedPoint = []
        //属性积分
        if (this._commonInfo.starReceivedList) {
            let hasReceiveDic = this._codeForHasReceive
            let historyList = this._code2HistoryHeroMap.getValues();
            for (let i = 0; i < historyList.length; i++) {
                let value = historyList[i];
                if (!hasReceiveDic.contains(value.code)) {
                    let config = HeroLO.get(value.code)
                    if (config.profession != 0) {
                        if (!this._HeroBookRaceRedPoint.includes(config.profession)) {
                            this._HeroBookRaceRedPoint.push(config.profession)
                            if (this._HeroBookRaceRedPoint.length >= this._allRaceArr.length) {
                                return
                            }
                        }
                    }
                }
            }
        }

    }

    /**
     * 找英雄可以领取的code
     */

    checkOneHeroCanReceivePointCode(code: number) {
        let curConfig = HeroLO.get(code)
        let cursubType = curConfig.subType

        //所有领取过的英雄code
        let starReceivedList = this._codeForHasReceive

        let findCode = 0;
        let findMinStarLevel = 10000;

        let subTypeHisDic = this._subTypeForHistory.getValue(cursubType);
        if (!subTypeHisDic) {
            return null
        }
        subTypeHisDic.foreach((key, value, index) => {
            if (!starReceivedList.contains(value.code)) {
                let findConfig = HeroLO.get(value.code);
                if (findConfig.isVoidHero) {
                    //虚空只算一次
                    if (findConfig.initStar != 0)
                        return
                }
                if (findConfig.initStar < findMinStarLevel) {
                    findMinStarLevel = findConfig.initStar;
                    findCode = value.code
                }
            }
        })

        return findCode
    }

    /**图鉴对应积分奖励是否已领取 */
    public isStarTargetRewardGet(id: number): boolean {
        let starTargeted = this._commonInfo?.starTargeted;
        if (starTargeted) {
            for (let i = 0; i < starTargeted.length; ++i) {
                if (starTargeted.get(i) == id) return true;
            }
        }
        return false;
    }

    public getHeroMaxTransformLevelBySubtype(subType: number) {
        return this._historyTransformList.getValue(subType) || 0
    }

    public getHeroTransformMaxGotLevel(subType: number) {
        let receiveList = this._commonInfo.transformReceivedMap?.getValue(subType)?.transformList
        if (receiveList) {
            let max = 0
            receiveList.forEach(value => {
                max = Math.max(value, max)
            })
            return max
        }
        return 0
    }

    public checkHandBookTransformReward(subType: number) {
        let maxTransformLevel = this.getHeroMaxTransformLevelBySubtype(subType)
        let starReceivedList = this._commonInfo?.starReceivedList;
        let maxCode = HeroUtils.getHeroCodeByStar(subType, HeroUtils.heroMaxStar)
        //领过最高星级的了
        if (maxTransformLevel > 0 && starReceivedList && starReceivedList.indexOf(maxCode) >= 0) {
            let receiveList = this._commonInfo.transformReceivedMap?.getValue(subType)?.transformList
            let keyLevel = HeroTransformUtil.keyLevel
            let len = keyLevel.length
            for (let i = 0; i < len; i++) {
                let level = keyLevel[i]
                if (maxTransformLevel >= level && (!receiveList || receiveList.indexOf(level) < 0)) {
                    return level
                }
            }
        }
        return 0
    }

    //--------------图鉴红点区域--------------//




    /**
    * 图鉴积分红点(1.积分，2.升星)
    */
    handBookItemRedpoint() {
        if (!this._commonInfo) return
        //积分
        let starReceivedList = this._codeForHasReceive
        let a = this._code2HistoryHeroMap.getValues()
        for (let i = 0; i < a.length; i++) {
            let value = a[i];
            //拥有但是没有领取
            let noReceived = !starReceivedList.contains(value.code);
            if (noReceived) {
                return true
            }
        }

        let keys = this._historyTransformList.getKeys()
        let len = keys.length
        for (let i = 0; i < len; i++) {
            let subType = keys[i]
            let level = this._historyTransformList.getValue(subType)
            let code = HeroUtils.getHeroCodeByStar(subType, 0)
            let config = HeroLO.get(code)
            if (config.isVoidHero)
                //不能改造
                continue
            let receiveList = this._commonInfo.transformReceivedMap?.getValue(subType)?.transformList
            let hasGotTimes = receiveList && receiveList.length || 0
            let canGetTimes = Math.floor(level / 6)
            if (hasGotTimes < canGetTimes)
                return true
        }

        return false
    }


    /**
    * 图鉴奖励红点
    */
    handBookRewardRedPoint() {
        if (!this._commonInfo) return
        let starExp = this._commonInfo.starExp;
        let starTargeted = this._commonInfo?.starTargeted ? this._commonInfo?.starTargeted : new List<number>()
        let store = HeroStarHandbookLO.store
        let maxLevel = -100;
        let find = false
        starTargeted.forEach((value, index) => {
            if (value > maxLevel) maxLevel = value
        })

        if (maxLevel > 0) {
            //找他的下一等级
            let curInex = null
            store.foreach((key, value, index) => {
                if (curInex) return
                if (value.id == maxLevel) curInex = index
            })
            let nextConfig = store.getValueByIndex(curInex + 1)
            if (nextConfig && starExp >= nextConfig.id) find = true
        }
        else {
            //从来没有领取过
            let config = store.getValueByIndex(0);
            if (starExp >= config.id) find = true
        }
        return find
    }


    private _isAvatarHeroNotice() {
        let arr = []
        let config = HeroLO.store
        let heroList = HeroModule.Ins.historyHeroInfo;
        let handbookConfig = HeroHandbookLO.store
        // [[解锁品级，解锁星级]]
        let unlockConfig: number[][] = JSON.parse(ConstLO.get("HeroAvatarUnlock").constValue)
        let unlockMap = {}
        unlockConfig.forEach(e => {
            unlockMap[e[0]] = e[1]
        })
        handbookConfig.foreach((key, value) => {
            let subType = value.subType
            let c = config.find((e) => {
                return e.subType == subType && unlockMap[e.color] && e.initStar == unlockMap[e.color]
            })
            if (c) {
                let isGet = !!heroList.getValue(c.code)
                if (isGet) {
                    arr.push({
                        code: key,
                    })
                }
            }
        })

        arr.sort((a, b) => {
            return a.code - b.code
        })
        let str = ""
        arr.forEach(e => {
            str += `_${e.code}`
        })

        this.curAvatarHash = str
        let oldHash = UserCacheMgr.Ins.getBaseTypeData("PlayerAvatarHeroHash") ?? ''
        return this.curAvatarHash != oldHash
    }

    /**
     * 创博引导好评规则：
     * 1、宠物等级升级提升至1/3/5阶数
     * 2、红色宠物星级提升至3/6/11/16/21/26/31/36/40星
     */
    public guideComments(hero: Hero_GameDef_S2C, dispatchEvent): void {
        if (!hero) return;

        let ret: boolean = false;
        if (this._uuid2HeroMap.getValue(hero.uuid) != undefined) {
            let cb_config = JSON.parse(ConstLO.get("ChuangBoGuideComments").constValue);
            for (let i = 0; i < cb_config.length; i++) {
                let item = cb_config[i];
                switch (dispatchEvent) {
                    case ChuangBoGuideCommentsType.PetSectionLevel:
                        if (item[0] == ChuangBoGuideCommentsType.PetSectionLevel) {
                            let localData1 = (UserCacheMgr.Ins.getData("CB_sectionLevelArr") as List<any>) || new List();
                            if (localData1.length == 0) {
                                localData1.clear();
                                localData1.addArray(item[1]);
                                localData1.push(-1);
                                UserCacheMgr.Ins.saveData("CB_sectionLevelArr", localData1);
                            }
                            if (localData1.indexOf(hero.sectionLevel) >= 0) {
                                localData1.remove(hero.sectionLevel);
                                UserCacheMgr.Ins.saveData("CB_sectionLevelArr", localData1);
                                ret = true;
                                break;
                            }
                        }
                        break;
                    case ChuangBoGuideCommentsType.PetStarLevelOfRedQuality:
                        if (item[0] == ChuangBoGuideCommentsType.PetStarLevelOfRedQuality) {
                            let heroLoader = EntityDataLoader.Ins.getDataLoader({ type: EEntityType_Common_Enum.EEntityTypeHero, code: hero.code, uuid: hero.uuid }) as HeroDataLoader;

                            let localData = (UserCacheMgr.Ins.getData("CB_starLevelArr") as List<any>) || new List();
                            if (localData.length == 0) {
                                localData.clear();
                                localData.addArray(item[1]);
                                localData.push(-1);
                                UserCacheMgr.Ins.saveData("CB_starLevelArr", localData);
                            }
                            if (heroLoader.config.color == 6 && localData.indexOf(hero.starLevel) >= 0) {
                                localData.remove(hero.starLevel);
                                UserCacheMgr.Ins.saveData("CB_starLevelArr", localData);
                                ret = true;
                                break;
                            }
                        }
                        break;
                }
            }
        }

        if (ret) {
            SDKMgr.Ins.dispatchEvent(SDKMgrEvents.CB_GuideComments);
        }
    }


    /*******************************************************以下是潜能系统*********************************************************** */

    public addFosterAttr: { [type: number]: number } = {};
    // public heroFosterCfg: { [heroId: number]: { [lv: number]: HeroFosterLO } } = {};
    public heroFosterCfg = {};

    /** 培养协议返回 */
    public heroFosterData(data: Hero_GameDef_S2C): void {
        this.addFosterAttr = {};

        let oldAttr = this._uuid2HeroMap.getValue(data.uuid)?.fosterAttr;
        let newAttr = data?.fosterAttr;
        newAttr?.foreach((key, value, index) => {
            let temp = oldAttr ? oldAttr[key] : 0;
            if (value - temp > 0) {
                this.addFosterAttr[key] = value - temp;
            }
            if (!oldAttr) {
                this.addFosterAttr[key] = value;
            }
        })

        this.dispatchEvent(EHeroEventType.HeroPotentialityUpdate);
    }


    /** 获取红点 */
    public getPotentialityRed(curHero: Hero_GameDef_S2C): boolean {
        let lv: number = curHero.fosterLevel || 1;
        let heroFosterCfg = this.getHeroFosterCfg(curHero.code, lv);
        let forsterAttr: number[][] = JSON.parse(heroFosterCfg.fosterAttr);
        let len: number = forsterAttr.length;
        let isLv: boolean = true;//是否是升级
        for (let i = 1; i <= len; i++) {
            let temp = curHero?.fosterAttr?.getValue(i) ? curHero?.fosterAttr?.getValue(i) : 0;
            if (temp < forsterAttr[i - 1][1]) {
                isLv = false;
                break;
            }
        }

        let upgrade: IEntityDataLoader;
        let forster: IEntityDataLoader;
        let forsterCosts: number[] = JSON.parse(heroFosterCfg.fosterCosts)[0];
        let upgradeCosts: number[] = JSON.parse(heroFosterCfg.upgradeCosts)[0];
        if (isLv) {
            if (upgradeCosts)
                upgrade = EntityDataLoader.Ins.getDataLoaderByTypeCode(upgradeCosts[0], upgradeCosts[1]);
        } else {
            forster = EntityDataLoader.Ins.getDataLoaderByTypeCode(forsterCosts[0], forsterCosts[1]);
        }

        let isOpen: boolean = curHero?.transformLevel >= Number(ConstLO.get("HeroFosterTransformLevelLimit")?.constValue);
        let isMaxStar = HeroUtils.isHeroMaxStar(curHero?.code) && isOpen;
        let isMaxLv: boolean = !this.getHeroFosterCfg(curHero.code, lv + 1) && isLv;
        let isUpgrade = upgradeCosts && upgrade?.hasNum >= upgradeCosts[2];

        return (forster?.hasNum >= forsterCosts[2] || isUpgrade) && isMaxStar && !isMaxLv;
    }


    /**  是否限制培养10次操作 */
    public getIsNotDo(curHero: Hero_GameDef_S2C): boolean {
        if (!curHero) return false;
        let lv: number = curHero.fosterLevel || 1;
        let heroFosterCfg = this.getHeroFosterCfg(curHero.code, lv);
        let forsterAttrCfg: number[][] = JSON.parse(heroFosterCfg.fosterAttr);
        let allNull: number = 0;
        let barNum: number = 0;

        curHero.fosterAttr?.foreach((key, value, index) => {
            let temp = forsterAttrCfg[index][1] - value;
            allNull += temp;
            if (temp > 0) {
                barNum += 1;
            }
        })
        let constValue = Number(ConstLO.get("HeroFosterAttrAddMax").constValue) * 10 * barNum;

        return allNull <= constValue && curHero?.fosterAttr?.length > 0;
    }


    public getHeroFosterCfg(hero: number, lv: number): HeroFosterLO {
        // let store = HeroFosterLO.store;
        // let temp;
        // store?.forEach((data: HeroFosterLO, index: number) => {
        //     if (hero == data.code && lv == data.level) {
        //         temp = data;
        //     }
        // })
        return this.heroFosterCfg[hero][lv];
    }

    public getHeroSkinBaseSpine(dermaCode: number): { source: string, aniName: string } {

        return HeroDermaModule.Ins.getSkinBaseSpine(dermaCode);
    }


    /** 处理配置 */
    public getHeroCfg(): void {
        this.heroFosterCfg = {};
        let store = HeroFosterLO.store;

        store?.forEach((data: HeroFosterLO, index: number) => {
            if (!this.heroFosterCfg[data.code]) {
                this.heroFosterCfg[data.code] = {};
            }
            if (!this.heroFosterCfg[data.code][data.level]) {
                this.heroFosterCfg[data.code][data.level] = {};
            }
            this.heroFosterCfg[data.code][data.level] = data;
        })



    }




    /**当英雄处于活动的重置状态，不允许进行培养 */
    public isHeroInResetState(uuid: string): boolean {
        let code = EActivityType_Activity_Enum.ConvertHero;
        if (ActivityModule.Ins.isOpen(code)) {
            let data = ActivityModule.Ins.getData(code);
            if (data && data?.lHeroUuid && data?.rHeroUuid) {
                if (data.lHeroUuid == uuid || uuid == data.rHeroUuid) {
                    let needTp: ICommonTipsDialogData = {
                        commonTips: '当前队士处于可回溯状态，无法进行培养；可前往置换界面进行回溯或取消可回溯状态，即可进行队士培养',
                        btnStyle: { cancel: { text: '取消', color: BTN_COLOR.PURPLE }, confirm: { text: '前往', color: BTN_COLOR.YELLOW } },
                        clickCB: (ret: { type: number }) => {
                            if (ret.type == 1) {
                                ActivityModule.Ins.openViewByCode(code);
                            }
                        }
                    }
                    UIMgr.Ins.open(CommonTipsDialog, UILayerType.View, needTp)
                    return true;
                }
            }
        }
        return false;
    }

}