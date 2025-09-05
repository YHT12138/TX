/*
 * @Author: yg
 * @Date: 2022/08/18
 * @Description: 武器模块
 */

import { MagicalExtremeLO } from "../../config/MagicalExtremeLO";
import { MagicalLO } from "../../config/MagicalLO";
import { UIMgr } from "../../core/manager/UIMgr";
import { PopMgr } from "../../core/popMessage/PopMgr";
import { UserCacheMgr } from "../../core/userCache/UserCacheMgr";
import { UnlockMgr } from "../../core/utils/UnlockMgr";
import { Dictionary } from "../../extension/basecore/Dictionary";
import { List } from "../../extension/basecore/List";
import { MVCRegister } from "../../extension/basecore/MVCRegister";
import { RefClass } from "../../extension/basecore/RefDecorator";
import { BaseModule } from "../../extension/module/BaseModule";
import { UILayerType } from "../../extension/view/types/UILayerType";
import { EColorType_Common_Enum, EEntityType_Common_Enum, MODULE_Common_Enum } from "../../proxy/proto/CommonProto";
import { Magical_GameDef_S2C } from "../../proxy/proto/GameDefProto";
import { MagicalHistoryInfo_Magical_S2C, MagicalPointList_Magical_S2C, MagicalType_Magical_Enum } from "../../proxy/proto/MagicalProto";
import { MagicalProxy } from "../../proxy/proxy/MagicalProxy";
import { BagModule } from "../bag/BagModule";
import { EntityDataLoader } from "../common/entites/EntityDataLoader";
import { IEntityData } from "../common/entites/base/IEntityData";
import { GuildModule } from "../guild/GuildModule";
import { GuildModuleEventType } from "../guild/types/GuildModuleEventType";
import { HandBookOriginalData } from "../hand_book/selector/IHandBoolSelector";
import { HeroModule } from "../hero/HeroModule";
import { NoticeMgr } from "../notice/NoticeMgr";
import { NoticeType } from "../notice/NoticeType";
import { MagicAwakeAttrItemData } from "./items/MagicAwakeAttrItem";
import { MagicalModuleEventType, magicAwakeType } from "./types/MagicalModuleEventType";
import { MagicalUtil } from "./utils/MagicalUtil";
import { MagicAwakeSuccess1View, MagicAwakeSuccess1ViewData } from "./views/MagicAwakeSuccess1View";
import { MagicAwakeSuccess2View } from "./views/MagicAwakeSuccess2View";

const TransformKey = 'transformMagicalUuid';

@RefClass
@MVCRegister
export class MagicalModule extends BaseModule<MagicalModuleEventType> {
    private static _instance: MagicalModule;
    public static get Ins(): MagicalModule {
        if (!MagicalModule._instance) {
            MagicalModule._instance = new MagicalModule();
        }
        return MagicalModule._instance;
    }

    private _uuid2MagicalMap = new Dictionary<string, Magical_GameDef_S2C>();
    /**武器映射表 */
    public get uuid2MagicalMap() {
        return this._uuid2MagicalMap;
    }

    private _heroUuid2MagicalUuidMap = new Dictionary<string, string>();
    /**英雄穿戴武器映射表 */
    public get heroUuid2MagicalUuidMap() {
        return this._heroUuid2MagicalUuidMap;
    }

    private _magicalItem2UuidMap = new Dictionary<MagicalType_Magical_Enum, { [uuid: string]: number }>();
    /**通用升级、升星武器道具映射表 */
    public get magicalItem2UuidMap() {
        return this._magicalItem2UuidMap;
    }

    /**是否已请求过模块数据 */
    private _requiredModuleData: boolean;

    // 避免重复发送事件
    private _uuid2MagicalMapDirty = false;
    private _heroUuid2MagicalUuidMapDirty = false;
    private _magicalItem2UuidMapDirty = false;

    /**能当做升级经验的武器最高品质 */
    public readonly MaxExpMagicalColoe = EColorType_Common_Enum.EColorTypeOrange;

    /**可升星武器的最低品质 */
    public readonly MinUpStarMagicalColoe = EColorType_Common_Enum.EColorTypeRed;

    /**可刻印武器的最低品质 */
    public readonly MinEngraveMagicalColoe = EColorType_Common_Enum.EColorTypeRed;


    /**图鉴的初始数据，不会变的 */
    private _MagicHandBookConfig: HandBookOriginalData[] = []

    /**当前改造风物志 */
    private _curTransformMagicalUuid: string;
    public get curTransformMagicalUuid(): string {
        return this._curTransformMagicalUuid;
    }
    public set curTransformMagicalUuid(value: string) {
        if (value != this._curTransformMagicalUuid) {
            this._curTransformMagicalUuid = value;
            UserCacheMgr.Ins.saveBaseTypeData(TransformKey, this._curTransformMagicalUuid);
            NoticeMgr.Ins.updateNotice(NoticeType.MagicalTransform);
            NoticeMgr.Ins.updateNotice(NoticeType.IsOneMagicalCanTransform);
        }
    }

    //觉醒的配置
    private _magicAwakeInfo: { [key: number]: { [key: number]: MagicalExtremeLO } } = {};

    /**角标 */
    private _magicaAwakeLevelIcon: { [key: number]: string } = {};
    public getMagicaAwakeLevelIcon(level: number): string {
        return this._magicaAwakeLevelIcon[level]
    }

    public constructor() {
        super();
    }

    private _clear(): void {
        this._requiredModuleData = false;
        this._uuid2MagicalMap.clear();
        this._heroUuid2MagicalUuidMap.clear();
        this._magicalItem2UuidMap.clear();
        MagicalUtil.clearCache();
        this._curTransformMagicalUuid = '';
        this._magicAwakeInfo = {};
        this._magicaAwakeLevelIcon = {}
    }

    private _getModuleData(): void {
        // if (!this._requiredModuleData && UnlockMgr.Ins.checkPass(MODULE_Common_Enum.Magical, false).allow) {
        //     MagicalProxy.Ins.GetMagicalInfoRequest([]);
        //     this._requiredModuleData = true;
        // }
        MagicalProxy.Ins.GetMagicalInfoRequest([]);
    }

    public onEnterGame(): void {
        this._getModuleData();
        // HangUpModule.Ins.addListener(HangUpModuleEventType.ChallengeInfoUpdate, this._getModuleData, this);
        let store = MagicalLO.store;
        this._MagicHandBookConfig = []
        store.foreach((key, value, index) => {
            if (value.type == 2) {
                let data: HandBookOriginalData = {
                    code: value.code,
                    type: EEntityType_Common_Enum.EEntityTypeMagical,
                    color: value.color
                }
                this._MagicHandBookConfig.push(data)
            }
        })

        NoticeMgr.Ins.registerCB(NoticeType.handBookMagic, this.checkMagicHasUnReceive, this);
        NoticeMgr.Ins.setChildType(NoticeType.handBookEntryRedpoint, NoticeType.handBookMagic)

        NoticeMgr.Ins.registerCB(NoticeType.MagicalTransform, this._checkMagicalTransformRed, this);
        NoticeMgr.Ins.registerCB(NoticeType.IsOneMagicalCanTransform, this._checkHaveMagicalCanTransform, this);
        NoticeMgr.Ins.setChildType(NoticeType.EnergyTransform, [NoticeType.MagicalTransform]);
        // NoticeMgr.Ins.setChildType(NoticeType.EnergyTransform, [NoticeType.MagicalTransform, NoticeType.IsOneMagicalCanTransform]);
        // NoticeMgr.Ins.setChildType(NoticeType.MagicalTransformMainViewArrow, [NoticeType.IsOneMagicalCanTransform]);
        // NoticeMgr.Ins.setChildType(NoticeType.MagicalTransformSelectViewTab, [NoticeType.IsOneMagicalCanTransform]);

        this.curTransformMagicalUuid = (UserCacheMgr.Ins.getBaseTypeData(TransformKey) ?? '') as string;

        GuildModule.Ins.addListener(GuildModuleEventType.GuildPlayerGuildUpdate, this._onGuildPlayerGuildUpdate, this);

        MagicalUtil.getTransformCost().forEach((cost) => {
            if (cost[0] == EEntityType_Common_Enum.EEntityTypeItem) {
                BagModule.Ins.addItemListen(cost[1], this._updateRedPoint, this);
            }
        })

        MagicalExtremeLO.store.forEach((value) => {
            if (!this._magicaAwakeLevelIcon[value.id]) {
                this._magicaAwakeLevelIcon[value.id] = value.icon;
            }

            if (!this._magicAwakeInfo[value.code]) this._magicAwakeInfo[value.code] = {};
            if (!this._magicAwakeInfo[value.code][value.id]) this._magicAwakeInfo[value.code][value.id] = value;
        })



    }



    public onExitGame(): void {
        // 退出游戏清除旧账号数据
        this._clear();
        this._MagicHandBookConfig = []
        this.handbookList?.clear();
        this._magicalHistory.clear()

        // HangUpModule.Ins.removeListener(HangUpModuleEventType.ChallengeInfoUpdate, this._getModuleData, this);

        NoticeMgr.Ins.removeCB(NoticeType.handBookMagic);
        NoticeMgr.Ins.removeCB(NoticeType.MagicalTransform);
        NoticeMgr.Ins.removeCB(NoticeType.IsOneMagicalCanTransform);

        GuildModule.Ins.removeListener(GuildModuleEventType.GuildPlayerGuildUpdate, this._onGuildPlayerGuildUpdate, this);

        MagicalUtil.getTransformCost().forEach((cost) => {
            if (cost[0] == EEntityType_Common_Enum.EEntityTypeItem) {
                BagModule.Ins.removeItemListen(cost[1], this._updateRedPoint, this);
            }
        })
    }

    public onLoad(): void {

    }

    public onUpdateData(): void {
        // this._getModuleData();
    }

    private _updateRedPoint() {
        NoticeMgr.Ins.updateNotice(NoticeType.MagicalTransform);
        NoticeMgr.Ins.updateNotice(NoticeType.IsOneMagicalCanTransform);
    }

    /** 当工会信息变动 */
    private _onGuildPlayerGuildUpdate(): void {
        NoticeMgr.Ins.updateNotice(NoticeType.MagicalTransform);
        NoticeMgr.Ins.updateNotice(NoticeType.IsOneMagicalCanTransform);
    }

    /**拿武器原始数据 */
    getMagicHandBookData() {
        return this._MagicHandBookConfig
    }

    private _checkDispatch(): void {
        if (this._uuid2MagicalMapDirty) {
            this._uuid2MagicalMapDirty = false;
            this.dispatchEvent(MagicalModuleEventType.MagicalListUpdate);
            NoticeMgr.Ins.updateNotice(NoticeType.MagicalTransform);
            NoticeMgr.Ins.updateNotice(NoticeType.IsOneMagicalCanTransform);
        }
        if (this._heroUuid2MagicalUuidMapDirty) {
            this._heroUuid2MagicalUuidMapDirty = false;
            this.dispatchEvent(MagicalModuleEventType.HeroMagicalListUpdate);
        }
        if (this._magicalItem2UuidMapDirty) {
            this._magicalItem2UuidMapDirty = false;
            this.dispatchEvent(MagicalModuleEventType.MagicalItemListUpdate);
        }
    }

    private _addOrUpdateMagicalItem(type: MagicalType_Magical_Enum, magical: Magical_GameDef_S2C): void {
        if (!this._magicalItem2UuidMap.getValue(type)) this._magicalItem2UuidMap.add(type, {});
        this._magicalItem2UuidMap.getValue(type)[magical.uuid] = magical.num;
        this._magicalItem2UuidMapDirty = true;
    }

    private _removeMagicalItem(type: MagicalType_Magical_Enum, uuid: string): void {
        let itemMap = this._magicalItem2UuidMap.getValue(type);
        if (itemMap && itemMap[uuid]) {
            this._magicalItem2UuidMapDirty = true;
            delete itemMap[uuid];
        }
    }

    public addOrUpdateMagical(magical: Magical_GameDef_S2C, dispatchEvent = true): void {
        if (!magical) return;
        this._uuid2MagicalMapDirty = true;

        let oldMagical = this._uuid2MagicalMap.getValue(magical.uuid);
        this._uuid2MagicalMap.setValue(magical.uuid, magical);
        if (oldMagical?.heroUuid != magical.heroUuid) {
            if (oldMagical?.heroUuid) {
                this._heroUuid2MagicalUuidMapDirty = true;
                this._heroUuid2MagicalUuidMap.remove(oldMagical.heroUuid);
            }
        }
        if (magical.heroUuid) {
            this._heroUuid2MagicalUuidMapDirty = true;
            let heroOldMagicalUuid = this._heroUuid2MagicalUuidMap.getValue(magical.heroUuid);
            if (heroOldMagicalUuid && heroOldMagicalUuid != magical.uuid) {
                this._uuid2MagicalMap.getValue(heroOldMagicalUuid).heroUuid = undefined;
            }
            this._heroUuid2MagicalUuidMap.add(magical.heroUuid, magical.uuid);
        }
        let cfg = MagicalLO.get(magical.code);
        if (cfg.type != MagicalType_Magical_Enum.Normal) {
            this._magicalItem2UuidMapDirty = true;
            this._addOrUpdateMagicalItem(cfg.type, magical);
        }
        if (dispatchEvent) this._checkDispatch();
    }

    public updateMagicalByList(magicalList: List<Magical_GameDef_S2C>, isFull = false): void {
        if (isFull) {
            this._uuid2MagicalMap.clear();
            this._heroUuid2MagicalUuidMap.clear();
            this._magicalItem2UuidMap.clear();
        }
        magicalList?.forEach((magical) => {
            this.addOrUpdateMagical(magical, false);
        })
        this._checkDispatch();
        //   NoticeMgr.Ins.updateNotice(NoticeType.handBookMagic)

    }

    public removeMagical(uuid: string, dispatchEvent = true): void {
        if (this._uuid2MagicalMap.getValue(uuid)) {
            this._uuid2MagicalMapDirty = true;
            let delMagicalInfo = this._uuid2MagicalMap.remove(uuid);
            let delMagicalHeroUuid = delMagicalInfo.heroUuid;
            if (delMagicalHeroUuid && this._heroUuid2MagicalUuidMap.getValue(delMagicalHeroUuid)) {
                this._heroUuid2MagicalUuidMapDirty = true;
                this._heroUuid2MagicalUuidMap.remove(delMagicalHeroUuid);
            }
            let cfg = MagicalLO.get(delMagicalInfo.code);
            if (cfg.type != MagicalType_Magical_Enum.Normal) {
                this._magicalItem2UuidMapDirty = true;
                this._removeMagicalItem(cfg.type, uuid);
            }
            if (dispatchEvent) this._checkDispatch();
        }
    }

    public handleClientRewardAndCost(magical: Magical_GameDef_S2C): void {
        if (magical && magical.uuid) {
            let oldMagicalInfo = this.getMagical(magical.uuid);
            if (oldMagicalInfo) {
                oldMagicalInfo.num += magical.num;
                if (oldMagicalInfo.num <= 0) {
                    this.removeMagical(magical.uuid);
                } else {
                    this.addOrUpdateMagical(oldMagicalInfo);
                }
            } else {
                this.addOrUpdateMagical(magical);
            }
            //  NoticeMgr.Ins.updateNotice(NoticeType.handBookMagic)

        }
    }

    /**获取武器数据 */
    public getMagical(uuid: string): Magical_GameDef_S2C | undefined {
        return this.uuid2MagicalMap.getValue(uuid);
    }

    /**获取武器道具数据 */
    public getMagicalItem(type: MagicalType_Magical_Enum): Magical_GameDef_S2C[] {
        let result: Magical_GameDef_S2C[] = [];
        let itemMpa = this._magicalItem2UuidMap[type];
        if (itemMpa) {
            for (let uuid in itemMpa) {
                result.push(this.getMagical(uuid));
            }
        }
        return result;
    }

    /**获取英雄已穿戴武器数据 */
    public getHeroMagical(heroUuid: string): Magical_GameDef_S2C | undefined {
        let magicalUuid = this.heroUuid2MagicalUuidMap.getValue(heroUuid);
        if (magicalUuid) {
            return this.getMagical(magicalUuid);
        }
        return undefined;
    }

    /**是否有武器可穿戴 */
    public isHaveNoHeroMagical(): boolean {
        if (!UnlockMgr.Ins.checkPass(MODULE_Common_Enum.Magical, false).allow) return false;

        let itemNum = 0;
        this.magicalItem2UuidMap.foreach((type, map) => {
            itemNum += Object.keys(map).length;
        })
        return (this.heroUuid2MagicalUuidMap.length + itemNum) < this.uuid2MagicalMap.length;
    }

    /**获取对应武器数量 */
    public getMagicalNum(code: number): number {
        let num = 0;
        this.uuid2MagicalMap.foreach((uuid, magical) => {
            if (magical.code == code) num += magical.num;
        })
        return num;
    }

    /**获取通用武器升星、升级道具数量 */
    public getMagicalUpItemNum(type: MagicalType_Magical_Enum): number {
        let num = 0;
        if (type != MagicalType_Magical_Enum.Normal) {
            let map = this.magicalItem2UuidMap.getValue(type);
            if (map) {
                for (let uuid in map) {
                    num += map[uuid];
                }
            }
        }
        return num;
    }

    /**判断武器是否可升级 */
    public isMagicalCanUpLevel(uuid: string): boolean {
        let curMagical = this.getMagical(uuid);
        if (curMagical) {
            if (!MagicalUtil.isMagicalMaxLevel(curMagical)) {
                let curMagicalColor = MagicalLO.get(curMagical.code).color;
                let upLevelCfg = MagicalUtil.getMagicalUpLevelCfg(curMagical.code, curMagical.level + 1);
                let needExp = upLevelCfg.exp - curMagical.exp;
                let curExp = 0;
                for (let i = 0; i < this.uuid2MagicalMap.length; ++i) {
                    let magical = this.uuid2MagicalMap.getValueByIndex(i);
                    if (magical.uuid != uuid) {
                        let cfg = MagicalLO.get(magical.code);
                        if (cfg.type != MagicalType_Magical_Enum.Star) {
                            let locked = !magical.isInit || cfg.color > curMagicalColor || cfg.color > this.MaxExpMagicalColoe || !!magical.heroUuid;
                            if (!locked) {
                                curExp += cfg.decomposeExp * magical.num;
                                if (curExp >= needExp) return true;
                            }
                        }
                    }
                }
            }
        }
        return false;
    }

    /**判断武器是否可升星 */
    public isMagicalCanUpStar(uuid: string): boolean {
        let curMagical = this.getMagical(uuid);
        if (curMagical) {
            let cfg = MagicalLO.get(curMagical.code);
            if (cfg.color >= this.MinUpStarMagicalColoe) {
                for (let i = 0; i < curMagical.entry.length; ++i) {
                    let pos = curMagical.entry.getKeyByIndex(i);
                    let info = curMagical.entry.getValueByIndex(i);
                    if (MagicalUtil.isMagicalEnoughUpStar(curMagical, info, pos)) return true;
                }
            }
        }
        return false;
    }

    /**判断对应英雄武器是否有红点 */
    public isHeroMagicalHaveRed(uuid: string): boolean {
        let magical = MagicalModule.Ins.getHeroMagical(uuid);
        if (magical) {
            if (this.isMagicalCanUpLevel(magical.uuid)
                || this.isMagicalCanUpStar(magical.uuid)
                || this.isMagicCanAwake(magical)) {
                return true
            };
        } else {
            return this.isHaveNoHeroMagical();
        }
        return false;
    }

    /**检测武器改造红点 */
    private _checkMagicalTransformRed(): boolean {
        if (!UnlockMgr.Ins.checkPass(MODULE_Common_Enum.MagicalReform, false).allow) return false;

        if (GuildModule.Ins.isJoinGuild()) {
            let uuid = MagicalModule.Ins.curTransformMagicalUuid;
            let magicalInfo = MagicalModule.Ins.getMagical(uuid);
            if (magicalInfo) {
                return this._checkOneMagicalRed(magicalInfo);
            }
        }
        return false;
    }

    /**检测是否有武器可以改造 */
    private _checkHaveMagicalCanTransform(): boolean {
        if (!UnlockMgr.Ins.checkPass(MODULE_Common_Enum.MagicalReform, false).allow) return false;

        if (GuildModule.Ins.isJoinGuild()) {
            let uuid = MagicalModule.Ins.curTransformMagicalUuid;
            let magicalInfo = MagicalModule.Ins.getMagical(uuid);
            if (!magicalInfo) {
                for (let i = 0; i < this.uuid2MagicalMap.length; ++i) {
                    let magical = this.uuid2MagicalMap.getValueByIndex(i);
                    if (MagicalUtil.isMagicalCanTransform(magical)) {
                        if (this._checkOneMagicalRed(magical)) return true;
                    }
                }
            }
        }
        return false;
    }

    private _checkOneMagicalRed(magicalInfo: Magical_GameDef_S2C): boolean {
        if (!magicalInfo) return false;

        let curLevel = magicalInfo.reformLevel ?? 0;
        let curSecLevel = magicalInfo.reformSection ?? 0;
        let curStarLevel = magicalInfo.reformStar ?? 0;
        let configUpStar = MagicalUtil.getMagicalTransformStarCfg(magicalInfo.code, curStarLevel + 1);
        let configSection = MagicalUtil.getMagicalTransformSectionCfg(magicalInfo.code, curSecLevel);     // 读取本阶的配置
        let configUpSection = MagicalUtil.getMagicalTransformSectionCfg(magicalInfo.code, curSecLevel + 1);     // 读取升阶到下一段的配置

        // 先看是否满星，再看是否可小突破，再看是否可大突破，最后看升级
        if (!configUpStar) {
            // 所有突破完成
            return false;
        } else if (configUpSection?.level == magicalInfo.reformLevel) {
            // 小突破
            return MagicalUtil.isMagicalCanUpTransformSection(magicalInfo);
        } else if (curLevel > 0 && configUpStar.section == curSecLevel && configSection.level == curLevel) {
            // 大突破
            return MagicalUtil.isMagicalCanUpTransformStar(magicalInfo);
        } else {
            return MagicalUtil.isMagicalCanUpTransformLevel(magicalInfo);
        }
    }

    /** 是否有一个可以改造的武器 */
    public checkHaveMagicalCanTransform(): boolean {
        for (let i = 0; i < this.uuid2MagicalMap.length; i++) {
            let magical = this.uuid2MagicalMap.getValueByIndex(i);
            if (MagicalUtil.isMagicalCanTransform(magical)) return true;
        }
        return false;
    }

    /** 目前是否已经开启武器改造 */
    public checkIsOpenTransform(): boolean {
        return UnlockMgr.Ins.checkPass(MODULE_Common_Enum.MagicalReform, false).allow;
    }


    //////////////////////////////////////////////////////图鉴部分//////////////////////////////////////////////////////////

    /**是否拥有这个武器 */
    checkHasMagicByCode(code: number) {
        return this._magicalHistory.getValue(code)
    }

    // 图鉴激活列表 
    private handbookList: Dictionary<number, MagicalPointList_Magical_S2C>;
    getHandBookList() {
        return this.handbookList
    }


    /**更新列表(用于进入游戏) */
    updateHandBookList(HandBookList: Dictionary<number, MagicalPointList_Magical_S2C>) {
        this.handbookList = HandBookList ?? new Dictionary<number, MagicalPointList_Magical_S2C>()
        NoticeMgr.Ins.updateNotice(NoticeType.handBookMagic)
    }

    /**历史列表 */
    private _magicalHistory = new Dictionary<number, MagicalHistoryInfo_Magical_S2C>()

    /**更新历史列表 */
    updateHisToryList(historyList: List<MagicalHistoryInfo_Magical_S2C>) {
        historyList?.forEach((value) => {
            let code = value.code
            if (this._magicalHistory.getValue(code)) {
                let curInfo = this._magicalHistory.getValue(code)
                if (value.num > curInfo.num) {
                    this._magicalHistory.setValue(code, value)
                }
            }
            else {
                this._magicalHistory.setValue(code, value)
            }
        })

        NoticeMgr.Ins.updateNotice(NoticeType.handBookMagic)
    }


    /**检查是不是第一次领取积分 返回true代表不是(已经获得的武器才能用函数) */
    checkMagicIsFirstReceive(MagicCode: number) {
        let dic = this.handbookList
        let arr = dic.getValue(MagicCode);
        return arr
    }

    /**检查一个武器有没有可以领取的星级 */
    checkMagicHasCanReceive(code: number) {
        let findMinStarLevel = 10000;
        let showMaxLevel = -1
        let dic = this.handbookList
        let arr = dic.getValue(code);

        if (!arr) {
            //从未领取过
            findMinStarLevel = 0
            return [findMinStarLevel, showMaxLevel]
        }


        let historyInfo = this._magicalHistory.getValue(code);

        let infoStarLevel = historyInfo.num
        if (infoStarLevel > showMaxLevel) {
            showMaxLevel = infoStarLevel
        }

        let receiveList = arr.pointList
        for (let i = 0; i <= infoStarLevel; i++) {
            if (!receiveList.contains(i)) {
                if (i < findMinStarLevel) {
                    findMinStarLevel = i
                }
            }
        }


        return [findMinStarLevel, showMaxLevel]
    }

    /**检查一个武器有没有红点 */
    checkOneMagicHasRedPoint(code: number) {

        let dic = this.handbookList
        let arr = dic.getValue(code);
        if (!arr) {
            return true
        }

        let info = this._magicalHistory.getValue(code);
        let infoStarLevel = info.num
        let receiveList = arr.pointList
        for (let i = 0; i <= infoStarLevel; i++) {
            if (!receiveList.contains(i)) {
                return true
            }
        }


        return false
    }

    /**积分领取回调 */
    magicHandbookActivateCallBack(HandBookList: Dictionary<number, MagicalPointList_Magical_S2C>, num: number, args?) {
        HeroModule.Ins.addCommonInfoStarExp(num);
        this.handbookList = HandBookList ?? new Dictionary<number, MagicalPointList_Magical_S2C>()
        this.dispatchEvent(MagicalModuleEventType.MagicStarHandBookPoint, args)
        NoticeMgr.Ins.updateNotice(NoticeType.handBookMagic)
        NoticeMgr.Ins.updateNotice(NoticeType.handBookRewardRedpoint)
    }


    /**检查是否有未领取的 */
    checkMagicHasUnReceive() {

        if (!UnlockMgr.Ins.checkPass(MODULE_Common_Enum.Magical, false).allow) return false;


        let dic = this.handbookList
        if (!dic) {
            return
        }
        let list = this._magicalHistory.getValues();
        for (let i = 0; i < list.length; i++) {
            let info = list[i];
            if (MagicalLO.get(info.code).type != 2) {
                continue
            }

            let arr = dic.getValue(info.code);
            let infoStarLevel = info.num
            if (arr) {
                let receiveList = arr.pointList
                for (let i = 0; i <= infoStarLevel; i++) {
                    if (!receiveList.contains(i)) {
                        return true
                    }
                }
            }
            else {
                return true
            }

        }

        return false

    }

    /**
     * 
     * @param level1Use 武器当前的觉醒等级
     * @param magicalCode 武器的code
     * @returns 返回当前等级到下一级的提升状态(不判断0到1)
     */
    public getMagicAwakeType(level1Use: number, magicalCode: number): magicAwakeType {
        let level = level1Use;
        let nextInfo = this.getMagicAwakeInfo(magicalCode, level + 1);
        let type = undefined;
        if (nextInfo) {
            let curInfo = this.getMagicAwakeInfo(magicalCode, level);
            let nextSkills: number[] = JSON.parse(nextInfo.exSkill);
            let preSkills: number[] = JSON.parse(curInfo.exSkill);
            if (preSkills[0] != nextSkills[0]) {
                type = magicAwakeType.skillUp;
            }

            let attrUpInfo = this.getMagicaAwakeAttrUpInfo(level + 1, magicalCode);
            if (attrUpInfo.length > 0) {
                if (type) {
                    type = magicAwakeType.skillUPAndAttUp;
                }
                else {
                    type = magicAwakeType.attrUp;
                }
            };
        }
        else {
            type = magicAwakeType.max;
        }
        return type;
    }

    public getMagicAwakeInfo(code: number, level: number) {
        if (this._magicAwakeInfo[code] && this._magicAwakeInfo[code][level]) {
            return this._magicAwakeInfo[code][level]
        }
        return null;
    }

    /**
     * 
     * @param level 武器当前的等级
     * @param code 武器code
     * @param needOnlyAdd 只要增量
     * @returns 获取当前等级对比上一级，属性的提升
     */
    public getMagicaAwakeAttrUpInfo(level: number, code: number, needOnlyAdd?: boolean): MagicAwakeAttrItemData[] {

        let list: MagicAwakeAttrItemData[] = [];

        let preInfo = this.getMagicAwakeInfo(code, level - 1);
        let preObj: { [key: number]: number } = {};
        if (preInfo) {
            let preAttr: number[][] = JSON.parse(preInfo.attr);
            preAttr.forEach((value) => {
                preObj[value[0]] = value[1];
            });
        }


        let nextInfo = this.getMagicAwakeInfo(code, level);
        let nextObj: { [key: number]: number } = {};
        let nextAttr: number[][] = JSON.parse(nextInfo.attr);
        nextAttr.forEach((value) => {
            nextObj[value[0]] = value[1];
        });

        let nextObjKeys = Object.keys(nextObj);
        nextObjKeys.forEach((value) => {
            let preNum = preObj[value] ?? 0;;
            let nextNum = nextObj[value];
            if (nextNum != preNum) {
                let rigNum = nextNum;
                let preStr = '';
                if (needOnlyAdd) {
                    rigNum = nextNum - preNum;
                    preStr = "+";
                }
                let needData: MagicAwakeAttrItemData = {
                    type: Number(value),
                    leftNum: preNum,
                    rightNum: rigNum,
                    rightPreStr: preStr
                }
                list.push(needData)
            }
        })



        return list;
    }


    public magicAwakeLevelBack(info: List<Magical_GameDef_S2C>) {
        this.updateMagicalByList(info);
        let magical = info.get(0);
        let viewData: MagicAwakeSuccess1ViewData = {
            magical: magical
        }
        if (magical.extremeLevel == 1) {
            UIMgr.Ins.open(MagicAwakeSuccess1View, UILayerType.View, viewData);

        }
        else if (magical.extremeLevel > 1) {
            UIMgr.Ins.open(MagicAwakeSuccess2View, UILayerType.View, viewData);
        }
        this.dispatchEvent(MagicalModuleEventType.magicalAwakeLevel);

        //不可避免的更新
        this.dispatchEvent(MagicalModuleEventType.MagicalListUpdate);


    }

    public magicSkillSelectBack(info: List<Magical_GameDef_S2C>) {
        this.updateMagicalByList(info);
        PopMgr.Ins.show('切换成功');
        this.dispatchEvent(MagicalModuleEventType.magicalAwakeSkill);

    }


    public isMagicCanAwakeByUuid(uuid: string): boolean {
        let magical = this.getMagical(uuid);
        if (magical) {
            return this.isMagicCanAwake(magical);
        }
        return false;
    }

    //英雄身上的武器能不能觉醒
    public isHeroWearMagiclCanAwake(heroUUid: string): boolean {
        let magical = MagicalModule.Ins.getHeroMagical(heroUUid);
        if (magical) {
            return this.isMagicCanAwake(magical);
        }
        return false;
    }


    /**这个武器能不能觉醒 */
    public isMagicCanAwake(magical: Magical_GameDef_S2C): boolean {
        if (!magical.extremeLevel) {
            return false;
        }

        let info = this.getMagicAwakeInfo(magical.code, magical.extremeLevel + 1);
        if (info) {
            let canCost1 = 0;
            let cost = JSON.parse(info.costs);
            let data: IEntityData = {
                type: cost[0][0],
                code: cost[0][1],
                num: cost[0][2],
            }
            let loader = EntityDataLoader.Ins.getDataLoader(data);
            if (loader.hasNum >= data.num) {
                canCost1 += 1;
            }
            let limitC: number[][] = JSON.parse(info.costs2);
            if (limitC) {
                let limitStart = limitC[0][1];
                if (this._getCanAwakeCostMagicl(magical, limitStart)) {
                    canCost1 += 1;
                }
            }
            else {
                canCost1 += 1;
            }
            return canCost1 >= 2;
        }
        return false;
    }

    /**
     * 
     * @param magical 需要觉醒的武器
     * @param limitStart 觉醒需要消耗的武器最低星级
     */
    private _getCanAwakeCostMagicl(magical: Magical_GameDef_S2C, limitStart: number): boolean {
        for (let i = 0; i < this._uuid2MagicalMap.length; i++) {
            let one = this._uuid2MagicalMap.getValueByIndex(i);
            if (!one.heroUuid
                && one.code == magical.code
                && one.uuid != magical.uuid
                && one.starLevel >= limitStart
                && !one.extremeLevel
                && one.isInit) {
                return true;
            }
        }
        return false;
    }

}