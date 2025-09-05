import { Dictionary } from "../../extension/basecore/Dictionary";
import { List } from "../../extension/basecore/List";
import { MVCRegister } from "../../extension/basecore/MVCRegister";
import { BaseModule } from "../../extension/module/BaseModule";
import { HeroArtifact_GameDef_S2C } from "../../proxy/proto/GameDefProto";
import { HeroArtifactProxy } from "../../proxy/proxy/HeroArtifactProxy";
import { HeroArtifactEventType } from "./types/HeroArtifactEventType";
import { NoticeMgr } from "../notice/NoticeMgr";
import { NoticeType } from "../notice/NoticeType";
import { HeroModule } from "../hero/HeroModule";
import { PlayerModule } from "../player/PlayerModule";
import { EEntityType_Common_Enum, MODULE_Common_Enum } from "../../proxy/proto/CommonProto";
import { ArtifactHistoryInfo_HeroArtifact_S2C, HeroArtifactCommonInfo_HeroArtifact_S2C, HeroArtifactLockSlot_HeroArtifact_S2C } from "../../proxy/proto/HeroArtifactProto";
import { HeroArtifactLO } from "../../config/HeroArtifactLO";
import { EntityDataLoader } from "../common/entites/EntityDataLoader";
import { UnlockMgr } from "../../core/utils/UnlockMgr";
import { HangUpModule } from "../hangup/HangUpModule";
import { HangUpModuleEventType } from "../hangup/HangUpModuleEventType";
import { HandBookOriginalData } from "../hand_book/selector/IHandBoolSelector";
import { HeroArtifactSectionLO } from "../../config/HeroArtifactSectionLO";
import { UserCacheMgr } from "../../core/userCache/UserCacheMgr";
import { BagModule } from "../bag/BagModule";
import { GuildModule } from "../guild/GuildModule";
import { ToyTransformUtil } from "../toyTransform/utils/ToyTransformUtil";
import { GuildModuleEventType } from "../guild/types/GuildModuleEventType";
import { ConstLO } from "../../config/ConstLO";
import { HeroArtifactBaptizeLO } from "../../config/HeroArtifactBaptizeLO";

const TransformKey = 'transformToyUuid';
const MaxSlotNums: number = 5

@MVCRegister
export class HeroArtifactModule extends BaseModule<HeroArtifactEventType> {

    private static _ins: HeroArtifactModule;
    public static get Ins(): HeroArtifactModule {
        if (!this._ins) {
            this._ins = new HeroArtifactModule();
        }
        return this._ins;
    }

    /**uuid和卡械映射 */
    private _infos: Dictionary<string, HeroArtifact_GameDef_S2C> = new Dictionary();
    /**code和历史获得卡械信息映射 */
    private _history: Dictionary<number, ArtifactHistoryInfo_HeroArtifact_S2C> = new Dictionary();

    /**卡械图鉴原始数据 */
    private _heroArtifactBookConfig: HandBookOriginalData[] = []
    get heroArtifactBookConfig() {
        return this._heroArtifactBookConfig
    }
    /**图鉴积分领取数据 */
    private _commonInfo: HeroArtifactCommonInfo_HeroArtifact_S2C = null
    get commonInfo() {
        return this._commonInfo
    }
    set commonInfo(data: HeroArtifactCommonInfo_HeroArtifact_S2C) {
        this._commonInfo = data
    }

    /**当前改造风物志 */
    private _curTransformToyUuid: string;

    public _slotExchange: List<HeroArtifactLockSlot_HeroArtifact_S2C> = null;
    public _repeatExchange: List<HeroArtifactLockSlot_HeroArtifact_S2C> = null;
    public findtoyuuid: string;

    public get curTransformToyUuid(): string {
        return this._curTransformToyUuid;
    }
    public set curTransformToyUuid(value: string) {
        if (value != this._curTransformToyUuid) {
            this._curTransformToyUuid = value;
            UserCacheMgr.Ins.saveBaseTypeData(TransformKey, this._curTransformToyUuid);
            NoticeMgr.Ins.updateNotice(NoticeType.ToyTransform);
        }
    }

    /**是否已请求过模块数据 */
    private _requiredModuleData: boolean;

    get artifactList() {
        return this._infos.getValues();
    }

    /**是否需要展示风物志洗练解锁红点 */
    private _needShowToyBaptizeUnlockRed: number = 1;
    public set needShowToyBaptizeUnlockRed(value: number) {
        this._needShowToyBaptizeUnlockRed = value;
        UserCacheMgr.Ins.saveBaseTypeData("ToyBaptizeUnlockRed", this._needShowToyBaptizeUnlockRed);
        this.dispatchEvent(HeroArtifactEventType.ShowToyBaptizeUnlockRedUpdate);
        this._updateToyBapatizeUnlockRed();
    }
    public get needShowToyBaptizeUnlockRed(): number {
        return this._needShowToyBaptizeUnlockRed;
    }


    onLoad(): void {
    }


    public onEnterGame() {
        this._infos.clear();
        this._history.clear();
        this._requiredModuleData = false
        this._getModuleData();

        this.loadCacheData();

        this._heroArtifactBookConfig = [];
        let allArtifactCfgs = HeroArtifactLO.store.getValues();
        allArtifactCfgs.forEach((toy) => {
            if (toy.sectionLevel == 1 && toy.starPoint != 0) {
                let data: HandBookOriginalData = {
                    type: EEntityType_Common_Enum.EEntityTypeHeroArtifact,
                    code: toy.code,
                    color: toy.color,
                    subType: toy.subType
                }
                this._heroArtifactBookConfig.push(data)
            }
        });

        NoticeMgr.Ins.registerCB(NoticeType.handBookArtifact, this.filterArtifactRedpoint, this);
        HangUpModule.Ins.addListener(HangUpModuleEventType.ChallengeInfoUpdate, this._onHangUpInfoUpdate, this)


        // 风物志改造入口红点
        NoticeMgr.Ins.setChildType(NoticeType.GuildMain, [NoticeType.GuildTransformEntrance]);
        NoticeMgr.Ins.setChildType(NoticeType.GuildTransformEntrance, [NoticeType.EnergyTransform]);
        NoticeMgr.Ins.setChildType(NoticeType.EnergyTransform, [NoticeType.ToyTransform]);
        NoticeMgr.Ins.setChildType(NoticeType.EnergyTransform, [NoticeType.ToyTransform]);

        NoticeMgr.Ins.registerCB(NoticeType.ToyTransform, this._checkToyTransformRenPoint, this, MODULE_Common_Enum.HeroArtifactUpSection);
        let costs = ToyTransformUtil.getTransformCost();
        for (let i = 0; i < costs.length; i++) {
            let code = costs[i][1];
            BagModule.Ins.addItemListen(code, this._onTransformCostUpdate, this);
        }
        GuildModule.Ins.addListener(GuildModuleEventType.GuildPlayerGuildUpdate, this._onGuildPlayerGuildUpdate, this);
        this.addListener(HeroArtifactEventType.ArtifactListUpdate, this._onToyInfoUpdate, this);


        NoticeMgr.Ins.setChildType(NoticeType.bagEntryRedpoint, [NoticeType.bagToyRedpoint])
        NoticeMgr.Ins.registerCB(NoticeType.bagToyRedpoint, this.checkBagRedPoint, this)

        this.curTransformToyUuid = (UserCacheMgr.Ins.getBaseTypeData(TransformKey) ?? '') as string;
        this._signToyBatizeUpRed();
    }

    onExitGame() {
        this._infos.clear();
        this._history.clear();
        this._subTypeForHistory.clear()
        this._requiredModuleData = false;
        HangUpModule.Ins.removeListener(HangUpModuleEventType.ChallengeInfoUpdate, this._onHangUpInfoUpdate, this)
        NoticeMgr.Ins.removeCB(NoticeType.bagToyRedpoint)


        NoticeMgr.Ins.removeCB(NoticeType.ToyTransform);
        let costs = ToyTransformUtil.getTransformCost();
        for (let i = 0; i < costs.length; i++) {
            let code = costs[i][1];
            BagModule.Ins.removeItemListen(code, this._onTransformCostUpdate, this);
        }
        GuildModule.Ins.removeListener(GuildModuleEventType.GuildPlayerGuildUpdate, this._onGuildPlayerGuildUpdate, this);
        this.removeListener(HeroArtifactEventType.ArtifactListUpdate, this._onToyInfoUpdate, this);
        this._removeToyBatizeUpRed();
    }

    onUpdateData(): void {
        // this._requiredModuleData = false;
        // this._getModuleData()

    }

    private _updateToyBapatizeUnlockRed(): void {
        NoticeMgr.Ins.updateNotice(NoticeType.Equip_Main);
        NoticeMgr.Ins.updateNotice(NoticeType.bagToyRedpoint);
    }

    private _onHangUpInfoUpdate(): void {
        this._getModuleData();

        this._updateToyBapatizeUnlockRed();
    }

    private _getModuleData(): void {
        //&& UnlockMgr.Ins.checkPass(MODULE_Common_Enum.HeroArtifact, false).allow
        if (!this._requiredModuleData) {
            HeroArtifactProxy.Ins.GetHeroArtifactInfoRequest([]);
            this._requiredModuleData = true;
        }
    }

    /**获取对应卡械 */
    public getArtifact(uuid: string, playerId?: number): HeroArtifact_GameDef_S2C | undefined {
        if (!playerId || playerId == PlayerModule.Ins.playerInfo.playerId)
            return this._infos.getValue(uuid);
        else {
            let list: List<HeroArtifact_GameDef_S2C> = PlayerModule.Ins.getPlayerDetailByModule(playerId, MODULE_Common_Enum.HeroArtifact)
            if (list) {
                let index = list.getIndexByFunc(e => {
                    return e.uuid == uuid
                })
                if (index >= 0)
                    return list.get(index)
            }
        }
        return null
    }

    public updateArtifactByList(list: List<HeroArtifact_GameDef_S2C>, event?: HeroArtifactEventType) {
        if (list && list.length > 0) {
            list.forEach(e => {
                this.updateArtifact(e, false);
            })
            this.dispatchEvent(HeroArtifactEventType.ArtifactListUpdate);
            event && this.dispatchEvent(event)
            NoticeMgr.Ins.updateNotice(NoticeType.bagToyRedpoint);
        }
    }

    //穿戴、升星
    heroArtifactPutOnAndDownCallBack(list: List<HeroArtifact_GameDef_S2C>, event?: HeroArtifactEventType, args?: any,) {
        if (list && list.length > 0) {
            list.forEach(e => {
                this.updateArtifact(e, false);
            })
            event && this.dispatchEvent(event, args);
            this.dispatchEvent(HeroArtifactEventType.ArtifactListUpdate);
            NoticeMgr.Ins.updateNotice(NoticeType.bagToyRedpoint);

        }
    }

    public updateArtifact(info: HeroArtifact_GameDef_S2C, dispatchEvent = true) {
        if (info && info.uuid) {
            if (info.num > 0) {
                this._infos.setValue(info.uuid, info);
            } else {
                this._infos.remove(info.uuid);
            }
            dispatchEvent && this.dispatchEvent(HeroArtifactEventType.ArtifactListUpdate);
        }
    }


    updateRewrdAndCostItem(info, dispatchEvent = true) {
        if (info && info.uuid) {

            let find = false
            let list = this._infos.getValues();
            for (let i = 0; i < list.length; i++) {
                let value = list[i];
                if (value.uuid == info.uuid) {
                    find = true
                    let num = value.num
                    let addNum = info.num
                    value.num = num + addNum
                    break
                }
            }
            if (!find) this._infos.setValue(info.uuid, info)
            if (this._infos[info.uuid].num <= 0) {
                this._infos.remove(info.uuid)
            }
            dispatchEvent && this.dispatchEvent(HeroArtifactEventType.ArtifactListUpdate);
            NoticeMgr.Ins.updateNotice(NoticeType.bagToyRedpoint);
            NoticeMgr.Ins.updateNotice(NoticeType.handBookArtifact)
        }

    }


    /**英雄subtype对应历史信息 */
    private _subTypeForHistory: Dictionary<number, Dictionary<number, ArtifactHistoryInfo_HeroArtifact_S2C>> = new Dictionary();


    public updateHistoryByList(list: List<ArtifactHistoryInfo_HeroArtifact_S2C>) {
        if (list && list.length > 0) {
            list.forEach(e => {
                this._history.setValue(e.code, e);
                let toyConfig = HeroArtifactLO.get(e.code)
                let subType = toyConfig.subType
                //subtype对应历史信息
                let haveList = this._subTypeForHistory.getValue(subType) ?? new Dictionary<number, ArtifactHistoryInfo_HeroArtifact_S2C>();
                haveList.setValue(e.code, e)
                this._subTypeForHistory.setValue(subType, haveList)
            })
            this.dispatchEvent(HeroArtifactEventType.ArtifactHistoryListUpdate);
        }
    }

    /**
     * 
     * @param code 
     * @returns 风物志卸下后uuid可能会改变，所以我们要拿到相同code并且未被穿戴的风物志数据
     */
    getUnWearArtifactByCode(code: number): HeroArtifact_GameDef_S2C {
        let a = this._infos.getValues();
        for (let i = 0; i < a.length; i++) {
            let value = a[i];
            if (code == value.code && value.heroUuid == '') {
                return value
            }
        }
        return null

    }


    /**
     * 
     * @param preInfo 
     * @param code 
     * @param toyInHeroUuid 
     * @returns 找到风物志升星后的数据
     */
    getToyUpStarReallyInfo(preInfo: HeroArtifact_GameDef_S2C, code?: number, toyInHeroUuid?: string): HeroArtifact_GameDef_S2C {
        let preConfig = null
        if (preInfo) {
            preConfig = HeroArtifactLO.get(preInfo.code)
        }
        else if (code) {
            preConfig = HeroArtifactLO.get(code)
        }
        //这个是升星后的code
        let nextCode = preConfig.nextCode
        let heroUuid = null
        if (preInfo) {
            heroUuid = preInfo.heroUuid
        }
        else if (toyInHeroUuid) {
            heroUuid = toyInHeroUuid
        }
        // let heroUUid = preInfo.heroUuid

        let find = null
        this._infos.foreach((key, value) => {
            if (find) return
            if (value.code == nextCode && value.heroUuid == heroUuid) find = value
        })
        return find

    }


    /**获取对应英雄的已穿戴卡械 */
    public getHeroArtifact(heroUuid: string): HeroArtifact_GameDef_S2C | undefined {
        let list = this.artifactList;
        for (let i = 0; i < list.length; i++) {
            let artifact = list.get(i);
            if (artifact.heroUuid == heroUuid) {
                return artifact;
            }
        }
        return undefined;
    }

    /**拿数量 */
    public getArtifactNumByCode(code: number): number {
        let num = 0;
        this._infos.foreach((uuid, artifact) => {
            if (artifact.code == code) num += artifact.num;
        })
        return num;
    }


    /**拿到可以使用的风物志数量，去掉已经穿戴的就是可以使用的了 */
    getToyCanUseNum(code: number): number {
        let num = 0;
        this._infos.foreach((uuid, artifact) => {
            if (artifact.code == code && !artifact.heroUuid && this.isArtifactBaptizeEmpty(artifact)) {
                num += artifact.num;
            }
        })
        return num;
    }

    /**获取这个code已经已经穿戴的数量 */
    getWearToyNumByCode(code: number) {
        let num = 0;
        this._infos.foreach((uuid, artifact) => {
            if (artifact.code == code && (artifact.heroUuid || !this.isArtifactBaptizeEmpty(artifact))) {
                num += artifact.num;
            }
        })
        return num;
    }

    /** 判断风物志是否可以改造（满星，红色金色） */
    public isArtifactCanTransform(artifact: HeroArtifact_GameDef_S2C): boolean {
        let configList = HeroArtifactSectionLO.store;
        for (let i = 0; i < configList.length; i++) {
            let value = configList[i];
            if (value.code == artifact?.code) {
                return true;
            }
        }
        return false;
    }


    /**判断玩家自己的风物志是否可洗练 */
    public isArtifactCanBaptize(uuid: string): boolean {
        let artifact = this.getArtifact(uuid);
        if (artifact) {
            let limit: number[] = JSON.parse(ConstLO.get('HeroArtifactBaptizeLimit').constValue);
            if (!limit?.length) return false;

            let color = limit[0];
            let star = limit[1];
            let cfg = HeroArtifactLO.get(artifact.code);
            return cfg.color >= color && cfg.sectionLevel >= star;
        }
        return false;
    }

    /**判断风物志是否未洗练 */
    public isArtifactBaptizeEmpty(artifact: HeroArtifact_GameDef_S2C): boolean {
        return !artifact.baptizeAttr?.length;
    }

    public isHeroHaveToyBaptizeUnlockEquipRed(uuid: string): boolean {
        if (!UnlockMgr.Ins.checkPass(MODULE_Common_Enum.HeroArtifactBaptize, false).allow) return false;

        // 阵上英雄有穿戴可以洗练风物志才给红点
        if (this._needShowToyBaptizeUnlockRed <= 0) return false;
        let hero = HeroModule.Ins.getHero(uuid);
        if (!hero?.pos) return false;
        let toy = this.getHeroArtifact(uuid);
        if (!toy) return false;
        if (!this.isToyHaveBaptizeUnlockEquipRed(toy.uuid)) return false;
        return true;
    }

    public isToyHaveBaptizeUnlockEquipRed(uuid: string): boolean {
        if (!UnlockMgr.Ins.checkPass(MODULE_Common_Enum.HeroArtifactBaptize, false).allow) return false;

        if (this._needShowToyBaptizeUnlockRed <= 0) return false;
        if (!this.isArtifactCanBaptize(uuid)) return false;
        return true;
    }

    public loadCacheData(): void {
        let cacheData = UserCacheMgr.Ins.getBaseTypeData("ToyBaptizeUnlockRed") as number;
        if (cacheData == undefined) {
            cacheData = 1;
        }
        this.needShowToyBaptizeUnlockRed = cacheData;
    }

    /** 目前是否已经开启风物志改造 */
    public checkIsOpenTransform(): boolean {
        return UnlockMgr.Ins.checkPass(MODULE_Common_Enum.HeroArtifactUpSection, false).allow;
    }

    /********************************* 以下为卡械红点相关函数 ******************************/
    /**判断卡械是否可升星 */
    public isArtifactCanUpStar(artifact: HeroArtifact_GameDef_S2C): boolean {
        if (!artifact) return false;
        let config = HeroArtifactLO.get(artifact.code)
        if (config.nextCode == 0) return false
        let cost = JSON.parse(config.costs);
        if (this.checkEnough(cost, artifact.code, artifact.heroUuid)) {
            return true
        }
        return false
    }


    public checkEnough(costs: Array<Array<number>>, curCode: number, heroUuid: string) {
        let enough = true;
        for (let i = 0; i < costs.length; i++) {
            // let type = costs[i][0];
            let code = costs[i][1];
            let requireNum = costs[i][2];
            //let getter: HeroArtifactDataLoader = EntityDataLoader.Ins.getDataLoaderByTypeCode(type, code) as HeroArtifactDataLoader
            let canUseNum = this.getToyCanUseNum(code);
            let currentNum = canUseNum
            //存在的话已经被过滤掉了，不需要再减
            if (curCode == code && !heroUuid) {
                currentNum--
            }
            if (currentNum < requireNum) {
                enough = false;
            }
        }
        return enough;
    }

    /** 当风物志信息变更 */
    private _onToyInfoUpdate() {
        NoticeMgr.Ins.updateNotice(NoticeType.ToyTransform);

        this._updateToyBapatizeUnlockRed();
    }

    /** 当工会信息变动 */
    private _onGuildPlayerGuildUpdate() {
        NoticeMgr.Ins.updateNotice(NoticeType.ToyTransform);
    }

    /**
     * 当风物志改造的材料变动
     */
    private _onTransformCostUpdate() {
        NoticeMgr.Ins.updateNotice(NoticeType.ToyTransform);
    }

    /**
     * 蝶屋改造界面入口（实验室）
     */
    private _checkToyTransformRenPoint() {
        if (GuildModule.Ins.isJoinGuild()) {
            let uuid = HeroArtifactModule.Ins.curTransformToyUuid;
            let toyInfo = HeroArtifactModule.Ins.getArtifact(uuid);
            if (!toyInfo) return false;

            let configUpSection = ToyTransformUtil._getUpSectionConfig(toyInfo, true);     // 读取升阶到下一段的配置
            if (configUpSection == undefined) {   // 已满破
                return false;
            }
            else if (configUpSection.level == toyInfo.level) {   // 达到突破的等级
                return ToyTransformUtil.checkHaveBreakCostToy(toyInfo);
            }
            else {
                return ToyTransformUtil.checkHaveTransformCosts(toyInfo);
            }
        }
        return false;
    }

    //-----------卡械图鉴----------//


    //获取图鉴中的数量
    getToyNumInToyHandBook(): number {
        let num = 0
        this.heroArtifactBookConfig.forEach((value, index) => {
            if (this.checkOneToyHasGetBySubType(value.subType)) num++
        })
        return num
    }


    updateCommonInfo(data: HeroArtifactCommonInfo_HeroArtifact_S2C) {
        this.commonInfo = data
        NoticeMgr.Ins.updateNotice(NoticeType.handBookArtifact)
    }

    /**
     * 
     * @param data 
     * 卡械图鉴积分领取回调
     */

    heroArtifactStarPointCallback(data: HeroArtifactCommonInfo_HeroArtifact_S2C, args?) {
        HeroModule.Ins.setCommonInfoStarExP(data.starExp);
        //只需要更新那一只我们要的，还有分类器红点，还有入口红点,还有上半部分
        this.commonInfo = data
        NoticeMgr.Ins.updateNotice(NoticeType.handBookRewardRedpoint)
        NoticeMgr.Ins.updateNotice(NoticeType.handBookArtifact)
        this.dispatchEvent(HeroArtifactEventType.ArtifactStarPoint, args)
    }




    /**
     * 
     * @param name 
     * @returns 判断一个风物志有没有获得过,通过subType
     */
    checkOneToyHasGetBySubType(subType: number): boolean {
        let a = this._history.getValues();
        for (let i = 0; i < a.length; i++) {
            let value = a[i];
            let config = HeroArtifactLO.get(value.code);
            if (config.subType == subType) {
                return true
            }
        }
        return false
    }


    checkOneToyHasGetByLoader(loader) {
        return false

        let subType = loader.config.subType;
        let a = this._infos.getValues();
        for (let i = 0; i < a.length; i++) {
            let value = a[i];
            let config = HeroArtifactLO.get(value.code);
            if (config.subType == subType) {
                return true
            }
        }
        return false

    }


    /**
     *  找卡械可领取的code
     */
    checkOneArtifactCanReceivePointCode(code: number) {
        if (!this._commonInfo) return
        let config = HeroArtifactLO.get(code);
        let cursubType = config.subType
        let starReceivedList = this._commonInfo.starReceivedList ? this._commonInfo.starReceivedList : new List<number>()
        // let historyCode = this._history;
        let findCode = null;
        let findMinStarLevel = 10000;

        let historySubtypeList = this._subTypeForHistory.getValue(cursubType)
        historySubtypeList.foreach((key, value, index) => {
            //第一不包含，说明未领取
            if (!starReceivedList.contains(value.code)) {
                let findConfig: HeroArtifactLO = HeroArtifactLO.get(value.code);
                //说明找到了曾经的同一个,记录最小的星级和code
                if (findConfig.sectionLevel < findMinStarLevel) {
                    findMinStarLevel = findConfig.sectionLevel;
                    findCode = value.code
                }
            }
        })

        return findCode
    }


    /**
     * 
     * @param name 
     * @returns 找到自己领取过的同一件风物志的最高星级，需要显示在图鉴中
     */
    findOneToyHasRewardMaxStarBysubType(subType: number) {
        let findCode = null;
        let findMaxStarLevel = -1000;
        this._commonInfo.starReceivedList.forEach((value, index) => {
            let config = HeroArtifactLO.get(value);
            if (config.subType == subType) {
                if (config.sectionLevel > findMaxStarLevel) {
                    findMaxStarLevel = config.sectionLevel;
                    findCode = value
                }
            }
        })

        return findCode
    }

    /**
    * 检查某个卡械有没有红点（1.拥有并且在领取列表里面没有）用于图鉴item，和图鉴item )
    */
    checkArtifactHasPoint(code: number) {

        if (this._commonInfo.starReceivedList) {
            return !this._commonInfo.starReceivedList.contains(code)

        }
        else {
            return true
        }

    }


    /**
   * 
   * @param  
   * @returns 检查一个卡械是不是第一次领取积分()
   */
    checkOneArtifactIsFirstGetPoint(subType: number) {
        if (!this._commonInfo) return
        let starReceivedList = this._commonInfo.starReceivedList ? this._commonInfo.starReceivedList : new List<number>()
        for (let i = 0; i < starReceivedList.length; i++) {
            let info = starReceivedList[i]
            let config = HeroArtifactLO.get(info);
            if (config.subType == subType) {
                return false
            }
        }
        return true



    }


    //--------------卡械图鉴红点区域--------------//


    /**
     * 卡械分类器红点(1.卡械有积分可以领取)
     * 这个函数也要用在图鉴的入口处，heromodule那边来调用
     */
    filterArtifactRedpoint() {
        if (!this.commonInfo) return

        //1.积分
        let starReceivedList = this._commonInfo.starReceivedList ? this._commonInfo.starReceivedList : new List()
        let a = this._history.getValues()
        for (let i = 0; i < a.length; i++) {
            let info = a[i];
            let config = HeroArtifactLO.get(info.code)
            if (config.starPoint == 0) {
                continue
            }

            if (!starReceivedList.contains(info.code)) {
                return true
            }
        }

        return false

    }



    /***
     * 背包有一个可以升星
     */
    checkBagRedPoint() {
        let list = this.artifactList
        for (let i = 0; i < list.length; i++) {
            let info = list[i]
            if (this.isArtifactCanUpStar(info)) {
                return true
            }
        }
        return false
    }


    /** 获得风物志开启的洗练孔位 */
    public GetToyUnlockCount(code: number) {
        let cfg = HeroArtifactLO.get(code);
        let limit: number[][] = JSON.parse(ConstLO.get('HeroArtifactBaptizeUnlockCount')?.constValue) || [];
        let _baptizeUnlockLimit: { [slotId: number]: number } = {};
        limit?.forEach((value) => {
            _baptizeUnlockLimit[value[0]] = value[1];
        })
        let cont = 0;
        for (let i = 1; i <= MaxSlotNums; ++i) {
            if (cfg.sectionLevel >= _baptizeUnlockLimit[i]) {
                cont++;
            } else {
                break;
            }
        }
        return cont;
    }



    public toyBatizeUpDataBack(list: List<HeroArtifact_GameDef_S2C>) {

        list.forEach((value) => {
            this._infos.setValue(value.uuid, value);
        })
        this.dispatchEvent(HeroArtifactEventType.ToyBatizeUpLevel);
    }

    //为真代表可以精炼(传英雄uuid)
    public checkHeroCanBatizeUpLevel(uuid: string) {
        let info = this.getHeroArtifact(uuid);
        if (info) {
            return this.checkToyCanBatizeUpLevel(info.uuid);
        }
        return false;
    }

    //为真代表可以精炼(传入风物志uuid)
    public checkToyCanBatizeUpLevel(uuid: string): boolean {
        let toy = this._infos.getValue(uuid);
        if (toy && toy?.baptizeAttr && toy.baptizeAttr?.length > 0) {
            let mainDic = toy.baptizeAttr;
            for (let i = 0; i < mainDic.length; i++) {
                let one = mainDic.getValueByIndex(i);
                let cfg = HeroArtifactBaptizeLO.get(one.attrCode);
                if (cfg.attrQuality < 6) continue;
                let range: [weight: number, range: [number, number]][] = JSON.parse(cfg.attrRange);
                let maxAttrValue = 0;
                range.forEach((info) => {
                    if (info[1][1] > maxAttrValue) maxAttrValue = info[1][1];
                })
                let curNum = one.attrValue;
                let costUse = undefined;
                if (cfg.attrQuality == 6) {
                    // if (curNum == maxAttrValue) {
                    //     costUse = JSON.parse(cfg.specialCost);
                    // }
                    // else {

                    // }
                    costUse = JSON.parse(cfg.redCost);
                }
                else if (cfg.attrQuality == 7) {
                    if (curNum < maxAttrValue) {
                        costUse = JSON.parse(cfg.redCost);
                    }
                }
                if (costUse) {
                    if (EntityDataLoader.Ins.checkEnough(costUse)) {
                        return true;
                    }
                }
            }
        }
        return false
    }

    private _toyBatizeUpLevelCost = [];

    //注册精炼道具变化刷新红点
    private _signToyBatizeUpRed() {
        this._toyBatizeUpLevelCost = [];
        let store = HeroArtifactBaptizeLO.store;
        for (let i = 0; i < store.length; i++) {
            let one = store.getValueByIndex(i);
            if (one.attrQuality >= 6) {
                let redCost: number[][] = JSON.parse(one.redCost);
                if (redCost && redCost.length > 0) {
                    redCost.forEach((ccc) => {
                        if (!this._toyBatizeUpLevelCost.includes(ccc[1])) {
                            this._toyBatizeUpLevelCost.push(ccc[1]);
                        }
                    })
                }
                // let spCost: number[][] = JSON.parse(one.specialCost);
                // if (spCost && spCost.length > 0) {
                //     spCost.forEach((ccc) => {
                //         if (!this._toyBatizeUpLevelCost.includes(ccc[1])) {
                //             this._toyBatizeUpLevelCost.push(ccc[1]);
                //         }
                //     })
                // }
            }
        }

        this._toyBatizeUpLevelCost.forEach((value) => {
            BagModule.Ins.addItemListen(value, this._updateBaptizeRed, this);
        })

    }

    private _removeToyBatizeUpRed() {
        this._toyBatizeUpLevelCost.forEach((value) => {
            BagModule.Ins.removeItemListen(value, this._updateBaptizeRed, this);
        })
    }

    //更新入口红点
    private _updateBaptizeRed() {
        NoticeMgr.Ins.updateNotice(NoticeType.Hero_Upgrade_And_Upsection_Formation);

    }


}




