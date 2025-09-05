/*
 * @Author: yg
 * @Date: 2022/08/02
 * @Description: 仆从模块
 */

import { ConstLO } from "../../config/ConstLO";
import { TimerManager } from "../../core/manager/TimerManager";
import { UIMgr } from "../../core/manager/UIMgr";
import { UserCacheMgr } from "../../core/userCache/UserCacheMgr";
import { UnlockMgr } from "../../core/utils/UnlockMgr";
import { Dictionary } from "../../extension/basecore/Dictionary";
import { List } from "../../extension/basecore/List";
import { MVCRegister } from "../../extension/basecore/MVCRegister";
import { RefClass } from "../../extension/basecore/RefDecorator";
import { SortType } from "../../extension/basecore/SortType";
import { BaseModule } from "../../extension/module/BaseModule";
import { TimeMgr } from "../../extension/time/TimeMgr";
import { RandomUtils } from "../../extension/utils/RandomUtils";
import { UILayerType } from "../../extension/view/types/UILayerType";
import { EBattleResult_Battle_Enum, EBattleType_Battle_Enum } from "../../proxy/proto/BattleProto";
import { EEntityType_Common_Enum, MODULE_Common_Enum } from "../../proxy/proto/CommonProto";
import { BroadcastRecord_FriendPet_S2C, LikeCountInfo_FriendPet_S2C, PetInfo_FriendPet_S2C, PetMailInfo_FriendPet_S2C, SelectPetInfo_FriendPet_S2C, TimesInfo_FriendPet_S2C, WorkEndP_FriendPet_S2C, WorkInfo_FriendPet_S2C, WorkNewRecordP_FriendPet_S2C } from "../../proxy/proto/FriendPetProto";
import { FriendPetIdentity_Friend_Enum, FriendPetMailStatus_Friend_Enum, FriendPetWorkEndReason_Friend_Enum } from "../../proxy/proto/FriendProto";
import { FriendPetProxy } from "../../proxy/proxy/FriendPetProxy";
import { BattleMgr } from "../battle/BattleMgr";
import { BattleModule } from "../battle/BattleModule";
import { BattleModuleEventType } from "../battle/types/BattleModuleEventType";
import { BattleModuleConfig } from "../battle/vos/BattleModuleConfig";
import { BattleVo } from "../battle/vos/BattleVo";
import { IEntityData } from "../common/entites/base/IEntityData";
import { FriendModule } from "../friend/FriendModule";
import { HangUpModule } from "../hangup/HangUpModule";
import { HangUpModuleEventType } from "../hangup/HangUpModuleEventType";
import { NoticeMgr } from "../notice/NoticeMgr";
import { NoticeType } from "../notice/NoticeType";
import { FriendPetModuleEventType } from "./types/FriendPetModuleEventType";
import { FriendPetUtil } from "./utils/FriendPetUtil";
import { FriendPetArrestSuccPanel, IFriendPetArrestSuccPanelData } from "./views/FriendPetArrestSuccPanel";

@RefClass
@MVCRegister
export class FriendPetModule extends BaseModule<FriendPetModuleEventType> {
    private static _instance: FriendPetModule;
    public static get Ins(): FriendPetModule {
        if (!FriendPetModule._instance) {
            FriendPetModule._instance = new FriendPetModule();
        }
        return FriendPetModule._instance;
    }

    private _master: PetInfo_FriendPet_S2C;
    /**主人信息 */
    public get master() {
        return this._master;
    }
    private _petInfos = new List<PetInfo_FriendPet_S2C>();
    /**宠物列表信息 */
    public get petInfos() {
        return this._petInfos;
    }
    private _timesInfo: TimesInfo_FriendPet_S2C;
    /**次数信息 */
    public get timesInfo() {
        return this._timesInfo;
    }
    private _selectPetList: List<SelectPetInfo_FriendPet_S2C>;
    /**可抓捕列表 */
    public get selectPetList(): List<SelectPetInfo_FriendPet_S2C> {
        if (!this._selectPetList) {
            this._selectPetList = new List<SelectPetInfo_FriendPet_S2C>();
        }
        return this._selectPetList;
    }
    private _selectPetListPullTime: number;
    /**可抓捕列表上次拉取时间 */
    public get selectPetListPullTime(): number {
        return this._selectPetListPullTime || 0;
    }
    private _endWorkList: List<WorkInfo_FriendPet_S2C>;
    /**已结束工作列表 */
    public get endWorkList(): List<WorkInfo_FriendPet_S2C> {
        if (!this._endWorkList) {
            this._endWorkList = new List<WorkInfo_FriendPet_S2C>();
        }
        return this._endWorkList;
    }
    private _mailDic = new Dictionary<string, PetMailInfo_FriendPet_S2C>();
    /**邮件信息 */
    public get mailDic() {
        return this._mailDic;
    }

    private _broadcastRecordList: List<BroadcastRecord_FriendPet_S2C>;
    /**当前广播记录列表 */
    public get broadcastRecordList(): List<BroadcastRecord_FriendPet_S2C> {
        if (!this._broadcastRecordList) {
            this._broadcastRecordList = new List<BroadcastRecord_FriendPet_S2C>();
        }
        return this._broadcastRecordList;
    }

    private _likeCountInfo: LikeCountInfo_FriendPet_S2C;
    /**当前点赞信息 */
    public get likeCountInfo(): LikeCountInfo_FriendPet_S2C | undefined {
        return this._likeCountInfo;
    }

    private _curCachePetInfo: PetInfo_FriendPet_S2C;
    /**本次战斗抓捕仆从信息 */
    public get curCachePetInfo() {
        return this._curCachePetInfo;
    }

    /**当前身份 */
    public get identity(): FriendPetIdentity_Friend_Enum {
        return FriendPetUtil.getIdentity(this.master?.baseInfo, this.petInfos.length);
    }

    private _petUnlockList: number[];
    /**仆从位置解锁条件 */
    public get petUnlockList(): number[] {
        if (!this._petUnlockList) {
            this._petUnlockList = JSON.parse(ConstLO.get("FriendMaxPetNum")?.constValue);
        }
        return this._petUnlockList;
    }
    /**仆从当前解锁位置数 */
    public get unlockPetSlotNum(): number {
        let curHangupId = HangUpModule.Ins.challengeInfo?.sectionId ?? 0;
        let num = 0;
        this.petUnlockList.forEach((hangupId) => {
            if (curHangupId > hangupId) num++;
        })
        return num;
    }

    /**当前可互动次数 */
    public get curInteractTimes(): number {
        return this.timesInfo?.interactTimes ?? 0;
    }
    /**当前可求救次数 */
    public get curAskHelpTimes(): number {
        return this.timesInfo?.askHelpTimes ?? 0;
    }
    /**当前可抓捕次数 */
    public get curArrestTimes(): number {
        return this.timesInfo?.catchTimes ?? 0;
    }
    /**当前可反叛次数 */
    public get curRebelTimes(): number {
        return this.timesInfo?.rebelTimes ?? 0;
    }
    /**最大互动次数 */
    public get maxInteractTimes(): number {
        return +ConstLO.get('FriendPetInteractTimes')?.constValue ?? 0;
    }
    /**最大求救次数 */
    public get maxAskHelpTimes(): number {
        return +ConstLO.get('FriendPetAskHelpTimes')?.constValue ?? 0;
    }
    /**最大抓捕次数 */
    public get maxArrestTimes(): number {
        return +ConstLO.get('FriendPetCatchTimes')?.constValue ?? 0;
    }
    /**最大反叛次数 */
    public get maxRebelTimes(): number {
        return +ConstLO.get('FriendPetRebelTimes')?.constValue ?? 0;
    }
    /**最大获取点赞奖励次数 */
    public get maxLikeRewardTimes(): number {
        return +ConstLO.get('FriendPetLikeRewardCount')?.constValue ?? 0;
    }

    /**互动冷却时长 */
    public get interaceCd(): number {
        return +ConstLO.get('FriendPetInteractInterval')?.constValue ?? 0;
    }
    /**求救冷却时长 */
    public get askHelpCd(): number {
        return +ConstLO.get('FriendPetAskHelpInterval')?.constValue ?? 0;
    }
    /**仆从工作时长 */
    public get workTime(): number {
        return +ConstLO.get('FriendPetWorkTime')?.constValue ?? 0;
    }

    private _workRadios: number[];
    /**仆从工作报酬千分比 */
    public get petWorkRadio(): number {
        if (!this._workRadios) {
            this._workRadios = JSON.parse(ConstLO.get('FriendPetWorkMasterPetGet')?.constValue);
        }
        return (this._workRadios[1] ?? 0) / 1000;
    }
    /**主人工作报酬千分比 */
    public get masterWorkRadio(): number {
        if (!this._workRadios) {
            this._workRadios = JSON.parse(ConstLO.get('FriendPetWorkMasterPetGet')?.constValue);
        }
        return (this._workRadios[0] ?? 0) / 1000;
    }

    /**工作报酬千分比 */
    public get workRewardRadio(): number {
        return (+ConstLO.get('FriendPetWorkRewardMultip').constValue ?? 0) / 1000;
    }

    private _workReward: number[];
    /**工作奖励 */
    public get workReward(): number[] {
        if (!this._workReward) {
            // this._workReward = JSON.parse(ConstLO.get('FriendPetWorkReward')?.constValue)[0];
            this._workReward = [1, 2, 1];
        }
        return this._workReward;
    }

    private _blockRewardShow = false;
    /**停止弹出奖励 */
    public get blockRewardShow(): boolean {
        return this._blockRewardShow;
    }

    /**抓捕体力图标配置 */
    public get powerItem(): IEntityData {
        return { type: EEntityType_Common_Enum.EEntityTypeItem, code: 30000120 };
    }

    /**抓捕消耗体力数 */
    public get arrestPowerCost(): number {
        return JSON.parse(ConstLO.get(`FriendRobPlayerPower`).constValue);
    }

    /**是否已请求过模块数据 */
    private _requiredModuleData: boolean;

    private _petEffectArray: string[] = ['qingjing_06/qj_06', 'qingjing_06/qj_06', 'qingjing_06/qj_06'];
    /**仆从特效映射表 */
    private _petEffectMap: { [key: string]: { index: number, updateTime: number } } = {};

    /**仆从特效刷新计时器 */
    private _timeUpdateTimer: number;
    /**仆从特效刷新间隔 */
    private readonly PetEffectUpdateInterval = 60 * 60;

    /**仆从被强夺信息缓存，用于强夺红点 */
    private _petGrabInfo: Dictionary<string, boolean>;


    public mainViewOpen = false

    public constructor() {
        super();
    }

    public onEnterGame(): void {
        this._getModuleData();

        this._clearTimer();
        this._timeUpdateTimer = TimeMgr.Ins.callInterval(5, this._timeUpdate.bind(this));

        NoticeMgr.Ins.setChildType(NoticeType.FriendPet, [
            NoticeType.FriendPetArrest,
            // NoticeType.FriendPetInteract,
            // NoticeType.FriendPetGrab,
            // NoticeType.FriendPetWorkReward,
            // NoticeType.FriendPetWorkTimeMax,
            // NoticeType.FriendPetBroadcastReward,
            NoticeType.FriendPetNewMail,
        ]);
        NoticeMgr.Ins.registerCB(NoticeType.FriendPetArrest, this.isCanArrest, this, MODULE_Common_Enum.FriendPet);
        // NoticeMgr.Ins.registerCB(NoticeType.FriendPetInteract, this._checkInteractRed, this, MODULE_Common_Enum.FriendPet);
        // NoticeMgr.Ins.registerCB(NoticeType.FriendPetGrab, this._checkPetGrabRed, this, MODULE_Common_Enum.FriendPet);
        // NoticeMgr.Ins.registerCB(NoticeType.FriendPetWorkReward, this._checkWorkRewardRed, this, MODULE_Common_Enum.FriendPet);
        // NoticeMgr.Ins.registerCB(NoticeType.FriendPetWorkTimeMax, this.checkPetWorkTimeMaxRed, this, MODULE_Common_Enum.FriendPet);
        // NoticeMgr.Ins.registerCB(NoticeType.FriendPetBroadcastReward, this._checkBroadcastRewardRed, this, MODULE_Common_Enum.FriendPet);
        NoticeMgr.Ins.registerCB(NoticeType.FriendPetNewMail, this.isHaveNewMail, this, MODULE_Common_Enum.FriendPet);

        let newBattleConfig = new BattleModuleConfig();
        newBattleConfig.isModal = true;
        newBattleConfig.name = i18n("仆从");
        BattleModule.Ins.setConfig(EBattleType_Battle_Enum.EBattleTypeFriend, newBattleConfig);
        BattleMgr.Ins.addListener(EBattleType_Battle_Enum.EBattleTypeFriend, this._startBattle, this);

        BattleModule.Ins.addListener(BattleModuleEventType.BattleViewClose, this._onCloseBattleResultView, this);

        HangUpModule.Ins.addListener(HangUpModuleEventType.ChallengeInfoUpdate, this._getModuleData, this);

        this.loadCacheData();

        this.addListener(FriendPetModuleEventType.PetMailListUpdate, this._onMailListUpdate, this);
    }

    public onExitGame(): void {
        this._clear();
        this._clearTimer();
        NoticeMgr.Ins.removeCB(NoticeType.FriendPetArrest);
        // NoticeMgr.Ins.removeCB(NoticeType.FriendPetInteract);
        // NoticeMgr.Ins.removeCB(NoticeType.FriendPetGrab);
        // NoticeMgr.Ins.removeCB(NoticeType.FriendPetWorkReward);
        // NoticeMgr.Ins.removeCB(NoticeType.FriendPetWorkTimeMax);
        // NoticeMgr.Ins.removeCB(NoticeType.FriendPetBroadcastReward);
        NoticeMgr.Ins.removeCB(NoticeType.FriendPetNewMail);

        BattleModule.Ins.removeConfig(EBattleType_Battle_Enum.EBattleTypeFriend);
        BattleMgr.Ins.removeListener(EBattleType_Battle_Enum.EBattleTypeFriend, this._startBattle, this);

        BattleModule.Ins.removeListener(BattleModuleEventType.BattleViewClose, this._onCloseBattleResultView, this);

        HangUpModule.Ins.removeListener(HangUpModuleEventType.ChallengeInfoUpdate, this._getModuleData, this);

        this.removeListener(FriendPetModuleEventType.PetMailListUpdate, this._onMailListUpdate, this);
    }

    public onLoad(): void {

    }

    public onUpdateData(): void {
        this._requiredModuleData = false;
        this._getModuleData();
    }

    private _onMailListUpdate(): void {
        NoticeMgr.Ins.updateNotice(NoticeType.FriendPetNewMail);
    }

    public loadCacheData(): void {
        let cacheData = UserCacheMgr.Ins.getData<Dictionary<string, boolean>>("FriendPetGrabInfoCache");
        if (cacheData == undefined) {
            cacheData = new Dictionary<string, boolean>();
        }
        this._updatePetGrabInfo(cacheData);
    }

    public saveCacheData() {
        if (this._petGrabInfo) {
            UserCacheMgr.Ins.saveData("FriendPetGrabInfoCache", this._petGrabInfo);
        }
    }

    private _startBattle(): void {
        BattleMgr.Ins.startBattle(EBattleType_Battle_Enum.EBattleTypeFriend);
    }

    private _clearTimer(): void {
        if (this._timeUpdateTimer) {
            TimeMgr.Ins.remove(this._timeUpdateTimer);
            this._timeUpdateTimer = undefined;
        }
    }

    private _clear(): void {
        this._requiredModuleData = false;
        this._master = undefined;
        this._timesInfo = undefined;
        this._petInfos.clear();
        this._petUnlockList = undefined;
        this._selectPetListPullTime = undefined;
        this._selectPetList = undefined;
        this._endWorkList = undefined;
        this._workRadios = undefined;
        this._workReward = undefined;
        this._petEffectMap = {};
        this._petGrabInfo = undefined;
        this._mailDic.clear();

        FriendPetUtil.clearCache();
    }

    private _getModuleData(): void {
        if (!this._requiredModuleData && UnlockMgr.Ins.checkPass(MODULE_Common_Enum.FriendPet, false).allow) {
            FriendPetProxy.Ins.GetFriendPetInfoRequest([]);
            // FriendPetProxy.Ins.GetBroadcastRecordsRequest([]);
            FriendPetProxy.Ins.GetPetMailListRequest([]);
            this._requiredModuleData = true;
        }
    }

    public updateMasterInfo(master: PetInfo_FriendPet_S2C): void {
        this._master = master;
        // this._checkAddEffect(master);
        this.dispatchEvent(FriendPetModuleEventType.MasterUpdate);
    }

    public updatePetInfos(petInfos: List<PetInfo_FriendPet_S2C>): void {
        if (!petInfos) {
            this._petInfos.clear();
        } else {
            this._petInfos = petInfos.SortBy(SortType.Upper, 'catchDt');
        }
        this._checkDelEffect();
        this._petInfos.forEach((info) => this._checkAddEffect(info));
        NoticeMgr.Ins.updateNotice(NoticeType.FriendPetArrest);
        this.dispatchEvent(FriendPetModuleEventType.PetListUpdate);
    }

    public updateMailByList(mailList: List<PetMailInfo_FriendPet_S2C>, isFull = false): void {
        if (isFull) {
            this._mailDic.clear();
        }
        mailList?.forEach((mail) => {
            this.addOrUpdateMail(mail, false);
        })
        mailList?.length && this.dispatchEvent(FriendPetModuleEventType.PetMailListUpdate);
    }

    public addOrUpdateMail(mail: PetMailInfo_FriendPet_S2C, dispatchEvent = true): void {
        if (!mail) return;

        this._mailDic.add(mail.uuid, mail);
        dispatchEvent && this.dispatchEvent(FriendPetModuleEventType.PetMailListUpdate);
    }

    public delMailByList(mailList: List<string>): void {
        if (!mailList?.length) return;

        let dispatchEvent = false;
        mailList.forEach((uuid) => {
            if (this._mailDic.contains(uuid)) {
                this._mailDic.remove(uuid);
                dispatchEvent = true;
            }
        })
        dispatchEvent && this.dispatchEvent(FriendPetModuleEventType.PetMailListUpdate);
    }

    public readAllMail(): void {
        this.mailDic.foreach((uuid, mail) => {
            mail.status = FriendPetMailStatus_Friend_Enum.Read;
        })
        dispatchEvent && this.dispatchEvent(FriendPetModuleEventType.PetMailListUpdate);
    }

    public updateTimesInfo(timesInfo: TimesInfo_FriendPet_S2C): void {
        this._timesInfo = timesInfo;
        this.dispatchEvent(FriendPetModuleEventType.TimesInfoUpdate);
    }

    public updateSelectPetList(petInfos: List<SelectPetInfo_FriendPet_S2C>): void {
        this._selectPetList = petInfos;
        this.dispatchEvent(FriendPetModuleEventType.SelectPetListUpdate);
    }

    public updateSelectPetPullTime(time: number): void {
        this._selectPetListPullTime = time;
        this.dispatchEvent(FriendPetModuleEventType.SelectPetListPullTimeUpdate);
    }

    public updateEndWorkList(workInfos: List<WorkInfo_FriendPet_S2C>): void {
        this._endWorkList = workInfos?.SortBy(SortType.Lower, 'endDt');
        this.dispatchEvent(FriendPetModuleEventType.EndWorkListUpdate);
        NoticeMgr.Ins.updateNotice(NoticeType.FriendPetWorkReward);
        this._updatePetGrabInfoByEndWorkList();
    }

    public updateCurCachePetInfo(newPetList: List<PetInfo_FriendPet_S2C>): void {
        if (newPetList?.length) {
            for (let i = 0; i < newPetList.length; ++i) {
                let pet = newPetList.get(i);
                if (this._petInfos.getIndexByFunc((oldPet) => oldPet.baseInfo.playerId == pet.baseInfo.playerId) == -1) {
                    this._curCachePetInfo = pet;
                }
            }
        }
    }

    public updateBroadcastList(info: List<BroadcastRecord_FriendPet_S2C>): void {
        this._broadcastRecordList = info;
        this.dispatchEvent(FriendPetModuleEventType.BroadcastListUpdate);
        NoticeMgr.Ins.updateNotice(NoticeType.FriendPetBroadcastReward);
    }

    public updateLikeCountInfo(info: LikeCountInfo_FriendPet_S2C): void {
        this._likeCountInfo = info;
        this.dispatchEvent(FriendPetModuleEventType.LikeCountInfoUpdate);
        NoticeMgr.Ins.updateNotice(NoticeType.FriendPetBroadcastReward);
    }

    // 全量更新
    private _updatePetGrabInfo(info: Dictionary<string, boolean>): void {
        if (info) {
            this._petGrabInfo = info;
            this.saveCacheData();
            NoticeMgr.Ins.updateNotice(NoticeType.FriendPetGrab);
        }
    }

    // 增量更新
    private _updatePetGrabInfoByEndWorkList(): void {
        if (!this._petGrabInfo) {
            this.logWarning('逻辑错误，未获取到petGrabInfo缓存信息前尝试增量更新');
            return;
        }
        this.endWorkList.forEach((workInfo) => {
            if (workInfo.reason == FriendPetWorkEndReason_Friend_Enum.Rob) {
                let key = this._getGrabKey(workInfo);
                if (!this._petGrabInfo.contains(key)) {
                    this._petGrabInfo.add(key, false);
                }
            }
        })
        this._updatePetGrabInfo(this._petGrabInfo);
    }

    public checkBlockRewardShow(masterInfo: PetInfo_FriendPet_S2C): void {
        // 反叛或者求救成功时停止界面展示奖励
        if (!masterInfo) {
            this._blockRewardShow = true;
        }
    }

    public onWorkEndPPush(s2c: WorkEndP_FriendPet_S2C): void {
        let updateMaster = false;
        let updatePet = false;
        s2c?.workInfos?.forEach((info) => {
            this.endWorkList.push(info);
            if (this.petInfos.length) {
                let index = this.petInfos.getIndexByFunc((pet) => pet.baseInfo.playerId == info.baseInfo.playerId);
                if (index != -1) {
                    this._petInfos.removeAt(index);
                    updatePet = true;
                }
            }
            if (this.master) {
                if (this.master.baseInfo.playerId == info.baseInfo.playerId) {
                    this._master = undefined;
                    updateMaster = true;
                }
            }
        })
        this.updateEndWorkList(this._endWorkList);
        updatePet && this.updatePetInfos(this._petInfos);
        updateMaster && this.updateMasterInfo(this._master);
        if (this.blockRewardShow) {
            this._blockRewardShow = false;
        }
    }

    public addInteractRecord(s2c: WorkNewRecordP_FriendPet_S2C): void {
        if (!s2c?.petRecords?.length) return;

        let update = false;
        if (this.master) {
            if (this.master.baseInfo.playerId == s2c.playerId) {
                update = true;
                this.master.petRecords.addArray(s2c.petRecords.getArray());
            }
        } else {
            for (let i = 0; i < this.petInfos.length; ++i) {
                let pet = this.petInfos.get(i);
                if (pet.baseInfo.playerId == s2c.playerId) {
                    update = true;
                    pet.petRecords.addArray(s2c.petRecords.getArray());
                    break;
                }
            }
        }
        if (update) {
            this.dispatchEvent(FriendPetModuleEventType.PetRecordListUpdate);
        }
    }

    /**判断是否点赞过 */
    public isBroadcastLiked(id: number): boolean {
        if (this.likeCountInfo) {
            return !!this.likeCountInfo.likeRecords?.some((likedId) => likedId == id);
        }
        return false;
    }

    /**获取仆从特效 */
    public getPetEffect(petInfo: PetInfo_FriendPet_S2C): string {
        let index = this._petEffectMap[this._getEffectKey(petInfo)]?.index;
        if (index != undefined) {
            return `friendPet/ui/spine/${this._petEffectArray[index]}`;
        } else {
            return '';
        }
    }

    public getPetEffectScale(petInfo: PetInfo_FriendPet_S2C): [number, number] {
        let index = this._petEffectMap[this._getEffectKey(petInfo)]?.index;
        if (index == 0) {
            return [1, 0.95];
        }
        return [1, 1];
    }

    private _checkAddEffect(petInfo: PetInfo_FriendPet_S2C): void {
        if (petInfo) {
            let key = this._getEffectKey(petInfo);
            if (this._petEffectMap[key] == undefined) {
                let serverTime = TimerManager.Ins.getServerTime();
                this._petEffectMap[key] = {
                    index: this._getRandomEffectIndex(),
                    updateTime: serverTime
                };
            }
        }
    }

    private _checkDelEffect(): void {
        if (this.petInfos.length) {
            for (let key in this._petEffectMap) {
                if (!this.petInfos.some((pet) => key == this._getEffectKey(pet))) {
                    delete this._petEffectMap[key];
                }
            }
        }
    }

    private _getEffectKey(petInfo: PetInfo_FriendPet_S2C): string {
        return petInfo.baseInfo.playerId + '_' + petInfo.catchDt;
    }

    private _getRandomEffectIndex(): number {
        return RandomUtils.getRandomInt(0, this._petEffectArray.length - 1);
    }

    private _timeUpdate(): void {
        this._updatePetEffect();
    }

    private _updatePetEffect(): void {
        if (!this.mainViewOpen)
            //就这个界面关心特效
            return

        let serverTime = TimerManager.Ins.getServerTime();
        let update = false;
        for (let key in this._petEffectMap) {
            let info = this._petEffectMap[key];
            if (serverTime - info.updateTime > this.PetEffectUpdateInterval) {
                info.index = this._getRandomEffectIndex();
                info.updateTime = serverTime;
                update = true;
            }
        }
        update && this.dispatchEvent(FriendPetModuleEventType.PetEffectUpdate);
    }

    private _onCloseBattleResultView(target: BattleModule, args: any[]): void {
        let battleVo: BattleVo = args[0];
        if (battleVo.battleType == EBattleType_Battle_Enum.EBattleTypeFriend) {
            if (battleVo.result == EBattleResult_Battle_Enum.EBattleResultWin && FriendPetModule.Ins.curCachePetInfo) {
                let param: IFriendPetArrestSuccPanelData = {
                    playerName: FriendPetModule.Ins.curCachePetInfo.baseInfo.name
                }
                UIMgr.Ins.open(FriendPetArrestSuccPanel, UILayerType.View, param);
                this._curCachePetInfo = undefined;
            }
        }
    }

    private _getGrabKey(workInfo: WorkInfo_FriendPet_S2C): string {
        return `${workInfo.baseInfo.playerId}_${workInfo.endDt}`;
    }

    /**确认所有强夺信息 */
    public confirmPetGrabInfo(): void {
        if (this._petGrabInfo) {
            for (let i = 0; i < this._petGrabInfo.length; ++i) {
                let key = this._petGrabInfo.getKeyByIndex(i);
                this._petGrabInfo.overlay(key, true);
            }
            this._updatePetGrabInfo(this._petGrabInfo);
        }
    }

    /**是否可以求助对应玩家 */
    public canAskHelp(playerId: number): boolean {
        let asked = this.timesInfo.askHelpIds || new List<number>();
        return asked.indexOf(playerId) == -1;
    }

    /**是否可以抓捕 */
    public isCanArrest(): boolean {
        if (this.petInfos.length < this.unlockPetSlotNum) {
            let curPower = FriendModule.Ins.powerInfo?.power ?? 0;
            return curPower >= this.arrestPowerCost;
        }
        return false;
    }

    /**是否可以互动 */
    private _checkInteractRed(): boolean {
        if (this.petInfos.length) {
            if (this.curInteractTimes > 0) {
                for (let i = 0; i < this.petInfos.length; ++i) {
                    if (this.isPetCanInteract(this.petInfos.get(i))) {
                        return true;
                    }
                }
            }
        }
        return false;
    }

    /**判断对应仆从是否可互动 */
    public isPetCanInteract(pet: PetInfo_FriendPet_S2C): boolean {
        // if (pet && this.curInteractTimes > 0) {
        //     let serverTime = TimerManager.Ins.getServerTime();
        //     let canInteractDt = (pet.lInteractDt ?? 0) + this.interaceCd;
        //     if (canInteractDt <= serverTime) {
        //         return true;
        //     }
        // }
        return false;
    }

    /**宠物被抢 */
    private _checkPetGrabRed(): boolean {
        if (this._petGrabInfo) {
            for (let i = 0; i < this._petGrabInfo.length; ++i) {
                if (!this._petGrabInfo.getValueByIndex(i)) {
                    return true;
                }
            }
        }
        return false;
    }

    /**是否可以获取奖励 */
    private _checkWorkRewardRed(): boolean {
        return this.endWorkList.length > 0;
    }

    /**仆从工作时长满红点 */
    public checkPetWorkTimeMaxRed(): boolean {
        // if (this.petInfos.length) {
        //     for (let i = 0; i < this.petInfos.length; ++i) {
        //         if (this.isPetWorkTimeMax(this.petInfos.get(i))) {
        //             return true;
        //         }
        //     }
        // }
        return false;
    }

    /**判断仆从工作时长是否已满 */
    public isPetWorkTimeMax(pet: PetInfo_FriendPet_S2C): boolean {
        if (pet) {
            let serverTime = TimerManager.Ins.getServerTime();
            let workTimeMaxDt = (pet.lGotRewardDt ?? 0) + this.workTime;
            if (workTimeMaxDt <= serverTime) {
                return true;
            }
        }
        return false;
    }

    /**是否可点赞 */
    private _checkBroadcastRewardRed(): boolean {
        if (this.likeCountInfo) {
            if (this.likeCountInfo.likeRewardCount > 0) {
                if (this.likeCountInfo.likeRecords.length < this.broadcastRecordList.length) {
                    return true;
                }
            }
        }
        return false;
    }

    /**是否有新邮件 */
    public isHaveNewMail(): boolean {
        for (let i = 0; i < this.mailDic.length; ++i) {
            let mail = this.mailDic.getValueByIndex(i);
            if (mail.status == FriendPetMailStatus_Friend_Enum.Unread) {
                return true;
            }
        }
        return false;
    }
}