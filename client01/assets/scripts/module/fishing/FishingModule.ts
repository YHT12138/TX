/*
 * @Author: jinkyle.li
 * @Date: 2022-10-26 22:12:36
 * @Last Modified by: jinkyle.li
 * @Last Modified time: 2022-12-24 16:00:42
 */

import { ConstLO } from "../../config/ConstLO";
import { ErrorCodeLO } from "../../config/ErrorCodeLO";
import { FishEquipLO } from "../../config/FishEquipLO";
import { FishEquipUpgradeLO } from "../../config/FishEquipUpgradeLO";
import { FishHandbookLO } from "../../config/FishHandbookLO";
import { FishingExpLO } from "../../config/FishingExpLO";
import { FishingGroundLO } from "../../config/FishingGroundLO";
import { FishLO } from "../../config/FishLO";
import { ItemLO } from "../../config/ItemLO";
import { FISH_TYPE_NAME } from "../../core/constant/ClientEnum";
import { TimerManager } from "../../core/manager/TimerManager";
import { UIMgr } from "../../core/manager/UIMgr";
import { PopMgr } from "../../core/popMessage/PopMgr";
import { UserCacheMgr } from "../../core/userCache/UserCacheMgr";
import { MsgUtils } from "../../core/utils/MsgUtils";
import { UnlockMgr } from "../../core/utils/UnlockMgr";
import { Dictionary } from "../../extension/basecore/Dictionary";
import { List } from "../../extension/basecore/List";
import { MVCRegister } from "../../extension/basecore/MVCRegister";
import { RefClass } from "../../extension/basecore/RefDecorator";
import { BaseModule } from "../../extension/module/BaseModule";
import { PoolMgr } from "../../extension/pool/PoolMgr";
import { TimeMgr } from "../../extension/time/TimeMgr";
import { UILayerType } from "../../extension/view/types/UILayerType";
import { EActivityType_Activity_Enum } from "../../proxy/proto/ActivityProto";
import { MODULE_Common_Enum } from "../../proxy/proto/CommonProto";
import { EFishEquipType_Fishing_Enum, EFishingResult_Fishing_Enum, EFishType_Fishing_Enum, FishEquipInfo_Fishing_S2C, FishHistoryInfo_Fishing_S2C, FishingDailyTaskCommit_Fishing_C2S, FishingR_Fishing_S2C, FishingSystemInfo_Fishing_S2C, GetFishListR_Fishing_S2C, SellFish_Fishing_C2S } from "../../proxy/proto/FishingProto";
import { Fish_GameDef_S2C, SClientReward_GameDef_S2C } from "../../proxy/proto/GameDefProto";
import { EPropType_Prop_Enum } from "../../proxy/proto/PropProto";
import { TaskSubType_Task_Enum, TaskType_Task_Enum } from "../../proxy/proto/TaskProto";
import { FishingProxy } from "../../proxy/proxy/FishingProxy";
import { BagModule } from "../bag/BagModule";
import { EntityDataParser } from "../common/entites/EntityDataParser";
import { HangUpModule } from "../hangup/HangUpModule";
import { HangUpModuleEventType } from "../hangup/HangUpModuleEventType";
import { NoticeMgr } from "../notice/NoticeMgr";
import { NoticeType } from "../notice/NoticeType";
import { TaskModule } from "../task/TaskModule";
import { TaskModuleEventType } from "../task/types/TaskModuleEventType";
import { TaskAchievePopInfoVo } from "../task/Vos/TaskAchievePopInfoVo";
import { FishingHostSwitchType } from "./FishingEnum";

import { FishingEventType } from "./FishingEventType";
import { FishingStatusType } from "./FishingStatusType";
import { FishingUtils } from "./FishingUtils";
import { FishDetailView } from "./view/FishDetailView";
import { FishingMainView } from "./view/FishingMainView";


@RefClass
@MVCRegister
export class FishingModule extends BaseModule<FishingEventType> {
    private static _instance: FishingModule;

    private _fishingInfo: FishingSystemInfo_Fishing_S2C;
    private _fishList: List<Fish_GameDef_S2C> = new List();
    private _fishingHistoryInfo: List<FishHistoryInfo_Fishing_S2C> = new List();
    private _fishingHistoryInfoMap: Dictionary<number, FishHistoryInfo_Fishing_S2C> = new Dictionary();
    private _fishEquipInfoList: List<FishEquipInfo_Fishing_S2C> = new List();
    private _fishEquipUpgradeMap: Dictionary<number, Dictionary<number, FishEquipUpgradeLO>> = new Dictionary();
    private _fishHandBookMap: Dictionary<number, List<FishHandbookLO>> = new Dictionary();
    public fishCodeMapChapter: Dictionary<number, Dictionary<number, List<number>>> = new Dictionary<number, Dictionary<number, List<number>>>();

    public goundEnterCache: List<number>;
    private _hostFishing: boolean = false

    private _updateLater: number = 0
    public hostToast: boolean = false
    private _pauseHostFishing: boolean = false;
    private _pauseHostFishingTimeOut: number  = 0;

    private _newBait: boolean = false;

    public debugInfoMsg: List<any> = new List();
    private _countDownHandler: number = 0
    private _CONFIG_FishingMaxPower: number = 0;
    private _CONFIG_FishingNormalBait: number = 0;
    private _CONFIG_FishingRecoveryCD: number = 0;

    private constructor() {
        super();
    }

    public static get Ins(): FishingModule {
        if (!FishingModule._instance) {
            FishingModule._instance = new FishingModule();
        }
        return FishingModule._instance;
    }

    public get fishEquipUpgradeMap() {
        return this._fishEquipUpgradeMap
    }

    public get fishList() {
        return this._fishList;
    }

    public get fishHandBookMap() {
        return this._fishHandBookMap
    }

    public get fishingHistoryInfoMap() {
        return this._fishingHistoryInfoMap
    }

    public get fishingInfo() {
        return this._fishingInfo
    }

    public get currentfish() {
        return this._fishingInfo.fish
    }

    public set pauseHostFishing(value) {
        if (value) {
            // PopMgr.Ins.addMidMsg('已暂停面具制作托管')
            this._pauseHostFishingTimeOut = 20;
            this._pauseHostFishing = value
            FishingModule.Ins.hostToast = true
            // FishingModule.Ins.dispatchEvent(FishingEventType.FishingHostChange)
        } else {
            this._pauseHostFishing = value
            this._pauseHostFishingTimeOut = 0;
            if (this.hostFishing && !this.waitingFishing) {
                this.startFishing();
            }
        }
    }

    public get pauseHostFishing() {
        return this._pauseHostFishing
    }

    public set hostFishing(value) {
        if (this._hostFishing && !value) {
            PopMgr.Ins.addMidMsg(i18n('已停止面具坊托管'))
        }
        if (this._hostFishing != value) {
            this._hostFishing = value
            FishingModule.Ins.dispatchEvent(FishingEventType.FishingHostChange)
            NoticeMgr.Ins.updateNotice(NoticeType.FishingHasFish)
        }
    }

    public get hostFishing() {
        return this._hostFishing
    }

    public fishingHandBookLookFish: Dictionary<number, Dictionary<number, List<number>>> = new Dictionary<number, Dictionary<number, List<number>>>();
    private _isInitLookFish: boolean = false;

    public getFishEquipInfoByType(type): FishEquipInfo_Fishing_S2C {
        let equipInfo = undefined;
        FishingModule.Ins.fishEquipInfoList?.some((equip) => {
            let equipCfg = FishEquipLO.get(equip.code);
            if (equipCfg.type == type) {
                equipInfo = equip;
                return true
            }
        });
        return equipInfo;
    }

    public getAllFishAttr(): Dictionary<number, number> {
        let fishAttr = new Dictionary<number, number>;
        this.fishList?.forEach((fish: Fish_GameDef_S2C) => {
            fish.attr?.foreach((type, value) => {
                let oriValue = fishAttr.getValue(type) || 0
                fishAttr.setValue(type, oriValue + value)
            })
        });
        return fishAttr
    }

    public get fishEquipInfoList() {
        return this._fishEquipInfoList
    }

    onLoad(): void {

    }

    private _initFishingInfo() {
        if (UnlockMgr.Ins.checkPass(MODULE_Common_Enum.Fishing, false).allow) {
            FishingProxy.Ins.GetFishingSystemInfoRequest()
            FishingProxy.Ins.GetFishingHistoryInfoRequest()
            FishingProxy.Ins.GetFishListRequest();
            HangUpModule.Ins.removeListener(HangUpModuleEventType.ChallengeInfoUpdate, this._initFishingInfo, this)
        }
    }

    /**
     *
     *【系统统一调用】进入游戏
     */
    onEnterGame(): void {

        this._CONFIG_FishingMaxPower = Number(ConstLO.get('FishingMaxPower').constValue)
        this._CONFIG_FishingNormalBait = Number(ConstLO.get('FishingNormalBait').constValue)
        this._CONFIG_FishingRecoveryCD = Number(ConstLO.get('FishingRecoveryCD').constValue)
        if (this._fishEquipUpgradeMap.length == 0) {
            FishEquipUpgradeLO.store.forEach((info: FishEquipUpgradeLO) => {
                if (!this._fishEquipUpgradeMap.getValue(info.code)) {
                    this._fishEquipUpgradeMap.setValue(info.code, new Dictionary())
                }
                let dict = this._fishEquipUpgradeMap.getValue(info.code)
                dict.setValue(info.level, info);
            });

            FishHandbookLO.store.foreach((id: number, info: FishHandbookLO) => {
                if (!this._fishHandBookMap.getValue(info.chapterId)) {
                    this._fishHandBookMap.setValue(info.chapterId, new List())
                }
                let dict = this._fishHandBookMap.getValue(info.chapterId)
                dict.push(info);
            });
        }
        if (UnlockMgr.Ins.checkPass(MODULE_Common_Enum.Fishing, false).allow) {
            this._initFishingInfo()
        } else {
            HangUpModule.Ins.addListener(HangUpModuleEventType.ChallengeInfoUpdate,  this._initFishingInfo, this)
        }
        this.goundEnterCache = UserCacheMgr.Ins.getData('FishingNewGround') as List<number>
        if (!this.goundEnterCache) {
            this.goundEnterCache = new List<number>();
        }
        NoticeType.makeActivityType(EActivityType_Activity_Enum.FishingCard)
        TaskModule.Ins.addListener(TaskModuleEventType.FishingEquipTaskInfoUpdate, this.updateTaskNotice, this)
        TaskModule.Ins.addListener(TaskModuleEventType.FishingLevelTaskInfoUpdate, this.updateTaskNoticeForLevelUP, this)
        NoticeMgr.Ins.registerCB(NoticeType.FishingRodTask, this._checkTaskIsDone.bind(this, EFishEquipType_Fishing_Enum.Rod), this)
        NoticeMgr.Ins.registerCB(NoticeType.FishingLineTask, this._checkTaskIsDone.bind(this, EFishEquipType_Fishing_Enum.Line), this)
        NoticeMgr.Ins.registerCB(NoticeType.FishingHookTask, this._checkTaskIsDone.bind(this, EFishEquipType_Fishing_Enum.Hook), this)
        NoticeMgr.Ins.registerCB(NoticeType.FishingFloatTask, this._checkTaskIsDone.bind(this, EFishEquipType_Fishing_Enum.Float), this)
        NoticeMgr.Ins.registerCB(NoticeType.FishingDailyTask, this._checkDailyTaskIsDone, this)
        NoticeMgr.Ins.registerCB(NoticeType.FishingPowerFull, this._checkPowerFull, this)
        NoticeMgr.Ins.registerCB(NoticeType.FishingHasFish, this._checkHasFish, this)
        NoticeMgr.Ins.registerCB(NoticeType.FishingBoxProgressUpgrade2, this._checkBoxUpgradeEnabe, this)
        NoticeMgr.Ins.setChildType(NoticeType.FishingBoxProgressUpgrade1, NoticeType.FishingBoxProgressUpgrade2)
        NoticeMgr.Ins.setChildType(NoticeType.Fishing_Entrance, [
            NoticeType.FishingHandBookEntrance,
            // NoticeType.FishingHandBookEntranceNew,
            NoticeType.FishingBoxProgressUpgrade1,
            NoticeType.FishingNewGround,
            NoticeType.FishingRodTask,
            NoticeType.FishingLineTask,
            NoticeType.FishingHookTask,
            NoticeType.FishingFloatTask,
            NoticeType.FishingDailyTask,
            NoticeType.FishingLevelUpgrade,
            NoticeType.FishingNewBait,
            NoticeType.FishingPowerFull,
            NoticeType.FishingHasFish,
            NoticeType.ALL_ACTIVITY[EActivityType_Activity_Enum.FishingCard],
        ])
        NoticeMgr.Ins.registerCB(NoticeType.FishingNewGround, this._checkNewGroundUnlock, this)
        NoticeMgr.Ins.registerCB(NoticeType.FishingLevelUpgrade, this._checkFishingLevelTaskDone, this)
        NoticeMgr.Ins.registerCB(NoticeType.FishingHandBookEntrance, this._checkHandBookNotice, this)
        // NoticeMgr.Ins.registerCB(NoticeType.FishingHandBookEntranceNew, this._checkNewHandBookNotice, this)
        NoticeMgr.Ins.registerCB(NoticeType.FishingNewBoxFish, this._checkNewBoxFish, this);
        NoticeMgr.Ins.registerCB(NoticeType.FishingNewBait, this._checkNewBait, this);

        // 预处理鱼code对应的池塘code
        FishHandbookLO.store.foreach((handBookCode: number, cfg: FishHandbookLO) => {
            cfg.fishCfg.forEach((fishCode: number) => {
                if (this.fishCodeMapChapter.contains(fishCode)) {
                    if (this.fishCodeMapChapter.getValue(fishCode).contains(cfg.chapterId)) {
                        this.fishCodeMapChapter.getValue(fishCode).getValue(cfg.chapterId).add(handBookCode);
                    } else {
                        this.fishCodeMapChapter.getValue(fishCode).add(cfg.chapterId, new List<number>().add(handBookCode));
                    }
                } else {
                    this.fishCodeMapChapter.add(fishCode, new Dictionary<number, List<number>>().add(cfg.chapterId, new List<number>().add(handBookCode)));
                }
            });
        });

        //监听所有鱼饵道具
        let items = ItemLO.store;
        for (let i = 0; i < items.length; i++) {
            let t = items.getValueByIndex(i)
            if (t.type == EPropType_Prop_Enum.EPropTypeFishBait) {
                BagModule.Ins.addItemListen(t.id, this.baitItemChanged, this);
            }
        }
        this._countDownHandler = TimeMgr.Ins.callInterval(1, this._updateTime.bind(this), this);
    }


    /**
     * * 【系统统一调用】退出游戏
     */
    onExitGame(): void {
        this._clearResultInfo();
        this.fishingHandBookLookFish.clear();
        this._isInitLookFish = false;
        this.fishCodeMapChapter.clear();
        this._pauseHostFishing = false;
        this._hostFishing = false;
        this._pauseHostFishingTimeOut = 0;
        let items = ItemLO.store;
        for (let i = 0; i < items.length; i++) {
            let t = items.getValueByIndex(i)
            if (t.type == EPropType_Prop_Enum.EPropTypeFishBait) {
                BagModule.Ins.removeItemListen(t.id, this.baitItemChanged, this);
            }
        }

        this._fishingInfo = undefined;
        this._fishList.clear();
        this._fishingHistoryInfo.clear();
        this._fishingHistoryInfoMap.clear();
        this._fishEquipInfoList.clear();
        this._fishEquipUpgradeMap.clear();
        this._fishHandBookMap.clear();
        this.fishCodeMapChapter.clear();
        this._updateLater = 0
        this.hostToast = false
        this._newBait  = false;
        this.debugInfoMsg.clear();

        HangUpModule.Ins.removeListener(HangUpModuleEventType.ChallengeInfoUpdate,  this._initFishingInfo, this)

        TaskModule.Ins.removeListener(TaskModuleEventType.FishingEquipTaskInfoUpdate, this.updateTaskNotice, this)
        TaskModule.Ins.removeListener(TaskModuleEventType.FishingLevelTaskInfoUpdate, this.updateTaskNoticeForLevelUP, this)

        NoticeMgr.Ins.removeCB(NoticeType.FishingRodTask)
        NoticeMgr.Ins.removeCB(NoticeType.FishingLineTask)
        NoticeMgr.Ins.removeCB(NoticeType.FishingHookTask)
        NoticeMgr.Ins.removeCB(NoticeType.FishingFloatTask)
        NoticeMgr.Ins.removeCB(NoticeType.FishingDailyTask)
        NoticeMgr.Ins.removeCB(NoticeType.FishingBoxProgressUpgrade2)
        NoticeMgr.Ins.removeCB(NoticeType.FishingNewGround)
        NoticeMgr.Ins.removeCB(NoticeType.FishingLevelUpgrade)
        NoticeMgr.Ins.removeCB(NoticeType.FishingHandBookEntrance)
        NoticeMgr.Ins.removeCB(NoticeType.FishingNewBait);
        NoticeMgr.Ins.removeCB(NoticeType.FishingPowerFull)
        NoticeMgr.Ins.removeCB(NoticeType.FishingHasFish)
        NoticeMgr.Ins.removeCB(NoticeType.FishingNewBoxFish)

        if (this._countDownHandler > 0) {
            TimeMgr.Ins.remove(this._countDownHandler)
            this._countDownHandler = 0
        }
    }

    /**
     * 【系统统一调用】跨点/重连引起数据刷新
     */
    onUpdateData(): void {
        this._clearResultInfo();
        this._initFishingInfo();
    }

    public updatePowerInfo(power: number, dt: number){
        if(this._fishingInfo){
            this._fishingInfo.power = power || 0;
            this._fishingInfo.recoverDt = dt || 0;
            this._updateTime();
            FishingModule.Ins.dispatchEvent(FishingEventType.FishingPowerInfoUpdate)
        }
    }


    private _updateTime() {
        if (!FishingModule.Ins.fishingInfo) { return }
        let passTime = TimerManager.Ins.getServerTime() - FishingModule.Ins.fishingInfo.recoverDt
        let letftTime = this._CONFIG_FishingRecoveryCD - passTime
        if (letftTime <= 0) {
            if (this.fishingInfo.power < this._CONFIG_FishingMaxPower) {
                this.fishingInfo.power++;
                this.fishingInfo.recoverDt = TimerManager.Ins.getServerTime()
                // console.log("恢复", this.fishingInfo.power);
                // FishingProxy.Ins.GetPowerInfoRequest();
            }
        }

        if(this._pauseHostFishingTimeOut > 0){
            this._pauseHostFishingTimeOut -- ;
            if(this._pauseHostFishingTimeOut <= 0){
                this.pauseHostFishing = false;
            }
        }
    }

    public updateTaskNotice() {
        NoticeMgr.Ins.updateNotice(NoticeType.FishingRodTask)
        NoticeMgr.Ins.updateNotice(NoticeType.FishingLineTask)
        NoticeMgr.Ins.updateNotice(NoticeType.FishingHookTask)
        NoticeMgr.Ins.updateNotice(NoticeType.FishingFloatTask)
    }

    private updateTaskNoticeForLevelUP() {
        NoticeMgr.Ins.updateNotice(NoticeType.FishingLevelUpgrade)
    }

    public checkHandBookCanActive(chapterId) {
        let handbookList = FishingModule.Ins.fishHandBookMap.getValue(chapterId);
        return handbookList.some((info, index) => {
            if (this.fishingInfo&&this.fishingInfo.handbookRecord.indexOf(info.code) == -1) {
                let notUnlock = info.fishCfg.some(code => {
                    return !this._fishingHistoryInfoMap[code]
                })
                if (!notUnlock) {
                    return true
                }
            }
        })
    }

    private _checkNewBait() {
        return this._newBait;
    }

    private _checkHasFish() {
        return  !this._hostFishing && this._fishingInfo && this._fishingInfo.fish != undefined;
    }

    private _checkPowerFull() {
        if (this.fishingInfo && this.fishingInfo.power >= this._CONFIG_FishingMaxPower) {
            return true
        } else {
            return false;
        }
    }


    private baitItemChanged(target: any, args: any[]) {
        let code = args[0];
        let num = args[1];
        let isNew = args[2];
        if (num > 0 && isNew) {
            this.setNoticeNewBait(true);
        }
        if (this.fishingInfo && this.fishingInfo.bait == code) {
            this.dispatchEvent(FishingEventType.FishBaitUpdate, code);
        }
        // console.log("测试xxs",args)
    }

    public setNoticeNewBait(value: boolean) {
        this._newBait = value;
        NoticeMgr.Ins.updateNotice(NoticeType.FishingNewBait);
    }

    private _checkHandBookNotice() {
        return this.fishHandBookMap.getKeys().some(chapterId => {
            if (this.checkHandBookCanActive(chapterId)) {
                return true
            }
        })
    }

    /**
     * 通过鱼code检测该鱼是否未查看过
     * @param code
     * @returns
     */
    public checkIsNewFishAndNotLookByCode(chapterCode: number, handBookCode: number, code: number): boolean {
        return this._fishingHistoryInfoMap.contains(code) && !this.isFishLookOver(chapterCode, handBookCode, code);
    }

    /**
     * 通过鱼塘code检测该鱼塘是否有未查看过的鱼
     * @param chapterCode
     * @returns
     */
    public checkIsNewFishAndNotLookByChapterCode(chapterCode: number): boolean {
        let handbookList = FishingModule.Ins.fishHandBookMap.getValue(chapterCode);
        return handbookList.some((fishHandbookCfg: FishHandbookLO) => {
            return fishHandbookCfg.fishCfg.some((code: number) => {
                if (this.isChapterUnlock(fishHandbookCfg.chapterId) && this.checkIsNewFishAndNotLookByCode(chapterCode, fishHandbookCfg.code, code)) {
                    return true;
                }
            });
        })
    }

    /**
     * 新的图集入口红点检测
     */
    private _checkNewHandBookNotice(): boolean {
        for (let index_1 = 0, len_1 = this._fishingHistoryInfo.length; index_1 < len_1; index_1++) {
            let fishHistoryInfo = this._fishingHistoryInfo.get(index_1);
            let chapterCodeDic = this.fishCodeMapChapter.getValue(fishHistoryInfo.code);

            for (let index_2 = 0, len_2 = chapterCodeDic?.length || 0; index_2 < len_2; index_2++) {
                let chapterCode = chapterCodeDic.getKeyByIndex(index_2);
                let handBookCodeList = chapterCodeDic.getValueByIndex(index_2);

                for (let index_3 = 0, len_3 = handBookCodeList.length; index_3 < len_3; index_3++) {
                    let handBookCode = handBookCodeList.get(index_3);
                    // 是否新的鱼
                    if (this.isChapterUnlock(chapterCode) && this.checkIsNewFishAndNotLookByCode(chapterCode, handBookCode, fishHistoryInfo.code)) {
                        return true;
                    }
                }
            }
        }

        let fishGroupCfgList = FishingGroundLO.store.getValues();
        for (let i = 0, len = fishGroupCfgList.length; i < len; i++) {
            let fishGroupCfg = fishGroupCfgList.get(i);
            // 是否有进度奖励
            if (this.isHandBookChapterRewardAchieve(fishGroupCfg.id)) {
                return true;
            }
        }
        return false;
    }

    /*
    * 钓鱼状态
    */
    private _fishingRes: FishingR_Fishing_S2C = undefined;
    private _fishingSchel = undefined;
    private _fishingTimeOutCheck = undefined;
    private _waitingFishingDt: number = 0;
    public get waitingFishing(): boolean {
        return this._waitingFishingDt >= TimerManager.Ins.getServerTime() || (this._fishingRes != undefined);
    }

    private _waitTime: number = 0;
    private _pullTime: number = 0;

    public get waitTimeDt(): number {
        return this._waitingFishingDt - this._pullTime;
    }

    public get fishingRes(): FishingR_Fishing_S2C {
        return this._fishingRes;
    }

    private doDelayFishing() {
        if (!this._fishingRes) {
            return;
        }
        this.updateFishingInfo(this._fishingRes.fishingInfo);
        this.dispatchEvent(FishingEventType.FishingStatueUpdate, FishingStatusType.Result);
        if (this._fishingSchel > 0) {
            TimeMgr.Ins.remove(this._fishingSchel);
            this._fishingSchel = 0;
        }
        this._fishingSchel = TimeMgr.Ins.callLater(1, this._doResult.bind(this))
    }

    private _doResult() {
        if (!this._fishingRes) {
            return;
        }
        if (this._fishingSchel > 0) {
            TimeMgr.Ins.remove(this._fishingSchel);
            this._fishingSchel = 0;
        }
        switch (this._fishingRes.result) {
            case EFishingResult_Fishing_Enum.Success:
                if (this.hostFishing) {
                    if (!this.autoHandleCurrentFishing()) {
                        this.openCurrenFishDetailView()
                    }
                } else {
                    this.openCurrenFishDetailView()
                }
                break;
            case EFishingResult_Fishing_Enum.Break:
                this.autoHandleCurrentFishing()
                break;
            case EFishingResult_Fishing_Enum.Escape:
                this.autoHandleCurrentFishing()
                break;
            default:{
                this.autoHandleCurrentFishing()
                break;
            }
        }

        this._clearResultInfo()
    }



    public calFishingWaitTime(s2c) {
        let totalTime = s2c.costTime
        let waitTime = totalTime * 3 / 4 //默认时长
        let pullTime = waitTime * 1 / 4
        if (s2c.result == EFishingResult_Fishing_Enum.Success) {
            let fishCfg = FishLO.get(s2c.fishingInfo.fish.code)
            // 拉扯时间初定公式
            // 拉扯时长 = 总时长 * 鱼的品质/10
            // 断线时长占比 = 总时长 * 1/4
            // 逃跑时长占比 = 总时长 * 1/4
            waitTime = totalTime * (1 - fishCfg.color / 10)
            pullTime = totalTime * fishCfg.color / 10
        }
        return { waitTime: waitTime, pullTime: pullTime }
    }

    private _clearResultInfo() {
        this._fishingRes = undefined;
        if (this._fishingSchel > 0) {
            TimeMgr.Ins.remove(this._fishingSchel);
            this._fishingSchel = 0;
        }
        this._waitingFishingDt = 0
        this._pullTime = 0;
        this._pauseHostFishing = false;
        this._waitTime = 0;
        this.dispatchEvent(FishingEventType.FishingStatueUpdate, FishingStatusType.Normal);
    }

    private _checkFishingLevelTaskDone() {
        if (!this.fishingInfo) {
            return false
        }
        let isAllTaskDone = false
        let isLevelTarget = false
        let taskList = []
        let expCfgList = FishingExpLO.store.getValues()
        for (let index = this.fishingInfo.fishingLevel - 1; index < expCfgList.length; index++) {
            const element = expCfgList[index];
            if (element.level == this.fishingInfo.fishingLevel && (!this.fishingInfo.fishingLevelUpRecord || this.fishingInfo.fishingLevelUpRecord.indexOf(element.level) < 0)) {
                taskList = JSON.parse(element.taskList)
                if (element.level == this.fishingInfo.fishingLevel) {
                    isLevelTarget = true
                }
                break
            }
        }

        let taskInfo = TaskModule.Ins.taskAllInfo.getValue(TaskType_Task_Enum.FisherBreakthrough);
        if(taskList.length > 0 && taskInfo && taskInfo.length > 0){
            isAllTaskDone = true
            taskList.forEach(taskCode => {
                let taskVo = taskInfo.getValue(taskCode);
                if (taskVo && !taskVo.isDone) {
                    isAllTaskDone = false
                }
            });
        }
        return isAllTaskDone && isLevelTarget
    }

    public checkFishingBreakthrough(){
        return this._checkFishingLevelTaskDone();
    }

    /**获取对应鱼的信息 */
    public getFish(uuid: string): Fish_GameDef_S2C | undefined {
        for (let i = 0; i < this.fishList.length; i++) {
            let f = this.fishList[i];
            if (f.uuid == uuid) {
                return f;
            }
        }
        return undefined;
    }

    public getNumByCode(code: number): number {
        let ret = 0;
        for (let i = 0; i < this.fishList.length; i++) {
            let f = this.fishList[i];
            if (f.code == code) {
                ret++;
            }
        }
        return ret;
    }

    private _checkNewGroundUnlock() {
        if (!this.fishingInfo) {
            return false
        }
        let dataList = FishingGroundLO.store.getValues()
        for (let i = 0; i < dataList.length; i++) {
            if (dataList[i].unlockLevel > 0 && dataList[i].unlockLevel <= this.fishingInfo.fishingLevel && this.goundEnterCache.indexOf(dataList[i].id) < 0) {
                return true;
            }
        }
        return false
    }

    private _checkBoxUpgradeEnabe() {
        // let progressList = this._fishBoxProgressMap.getValue(this.fishingInfo.level)
        // let costs = progressList.get(this.fishingInfo.progress).costs as any
        // costs = JSON.parse(costs);
        // return EntityDataLoader.Ins.checkEnough(costs) && this.fishingInfo.upLevelDt <= 0 && this.fishingInfo.progress != (progressList.length - 1)
        return false;
    }

    private _checkDailyTaskIsDone() {
        let dataList = TaskModule.Ins.getFishingDailyTask().getValues()
        for (let index = 0; index < dataList.length; index++) {
            const taskVo = dataList[index];
            if (taskVo && taskVo.isDone && !taskVo.isTarget) {
                return true
            }
        }
        return false
    }

    private _checkTaskIsDone(type: EFishEquipType_Fishing_Enum) {
        let fishEquipInfo = this.getFishEquipInfoByType(type)
        if (fishEquipInfo) {
            let levelCfg = this.fishEquipUpgradeMap.getValue(fishEquipInfo.code)
            let currentEquipCfg = levelCfg.getValue(fishEquipInfo.levelId);
            if (currentEquipCfg.unlockTask && currentEquipCfg.unlockTask > 0) {
                let taskHub = TaskModule.Ins.taskAllInfo.getValue(TaskType_Task_Enum.FishingGearBreakthrough)
                let taskVO = taskHub.getValue(currentEquipCfg.unlockTask)
                return taskVO && taskVO.isDone && !taskVO.isTarget
            }
            return false
        }
        return false
    }

    public updateFishingExpAndLevel(exp: number, level: number) {
        this.fishingInfo.fishingExp = exp
        this.dispatchEvent(FishingEventType.FishingExpInfoUpdate)
        if (this.fishingInfo.fishingLevel != level) {
            this.fishingInfo.fishingLevel = level
            NoticeMgr.Ins.updateNotice(NoticeType.FishingNewGround)
            NoticeMgr.Ins.updateNotice(NoticeType.FishingLevelUpgrade)
            // NoticeMgr.Ins.updateNotice(NoticeType.FishingHandBookEntranceNew)
            this.dispatchEvent(FishingEventType.FishingLevelInfoUpdate)

            //解锁判断
            let dataList = FishingGroundLO.store.getValues()
            for (let i = 0; i < dataList.length; i++) {
                if (dataList[i].unlockLevel == level && this.goundEnterCache.indexOf(dataList[i].id) < 0) {
                    this.hostFishing = false;
                    break;
                }
            }
        }
    }

    public updateFishingResult(s2c: FishingR_Fishing_S2C) {

        if (this._fishingTimeOutCheck) {
            TimeMgr.Ins.remove(this._fishingTimeOutCheck)
            this._fishingTimeOutCheck = 0;
        }

        if (s2c.err) {
            let errorData = ErrorCodeLO.get(s2c.err);
            if (errorData) {
                if (errorData.showServerMsg > 0) {
                    PopMgr.Ins.show(errorData.errorStr || "")
                }
            }
            if(s2c.err == 10004){
                //当前有鱼
                if(this._fishingRes){
                    this._doResult();
                }else{
                    FishingProxy.Ins.GetFishingSystemInfoRequest();
                }
            }
            return
        }

        if(!s2c.fishingInfo){
            return
        }

        if (s2c.newHistoryInfo) {
            // 拿到新的鱼打一下Log
            // let serverTime = TimerManager.Ins.getServerTime();
            // SDKMgr.Ins.customReportError(`fishing get new fishing ${serverTime}`, JSON.stringify({
            //     fishCode: s2c?.newHistoryInfo?.code || undefined,
            //     fishNum: s2c?.newHistoryInfo?.num || -1,
            //     fishmaxSize: s2c?.newHistoryInfo?.maxSize || -1,
            //     dt: serverTime,
            // }))
            this.updateFishingHistoryInfo(s2c.newHistoryInfo)
        }

        let timeHub = this.calFishingWaitTime(s2c)
        this._pullTime = timeHub.pullTime
        this._waitTime = timeHub.waitTime
        // 钓鱼总时长
        let allTiime = this._waitTime + this._pullTime
        //提前刷新体力
        this.updatePowerInfo(s2c.fishingInfo.power, s2c.fishingInfo.recoverDt);
        this._waitingFishingDt = TimerManager.Ins.getServerTime() + allTiime;
        this._fishingRes = s2c;
        this._fishingSchel = TimeMgr.Ins.callLater(allTiime, this.doDelayFishing.bind(this))
        this.dispatchEvent(FishingEventType.FishingStatueUpdate, FishingStatusType.Start);
    }

    public updateFishingInfo(info: FishingSystemInfo_Fishing_S2C) {
        if (info) {
            if (this._fishingInfo) {
                if (this._fishingInfo.level < info.level) {
                    // 在线升级成功
                    this._fishingInfo = info;
                    this.dispatchEvent(FishingEventType.FishingBoxLevelUpdate)
                    NoticeMgr.Ins.updateNotice(NoticeType.FishingBoxProgressUpgrade1)
                    NoticeMgr.Ins.updateNotice(NoticeType.FishingBoxProgressUpgrade2)
                    let vo = PoolMgr.Ins.impl(TaskAchievePopInfoVo);
                    vo.descStr = `置物坊升级完成`
                    TaskModule.Ins.showPop(vo)
                }

                // if (this._fishingInfo.upLevelDt != info.upLevelDt) {
                //     this._fishingInfo = info;
                //     this.dispatchEvent(FishingEventType.FishingBoxLevelWaiting)
                // }

                // if (this._fishingInfo.progress < info.progress) {
                //     // 在线升级成功
                //     this._fishingInfo = info;
                //     this.dispatchEvent(FishingEventType.FishingBoxProgressUpdate)
                //     NoticeMgr.Ins.updateNotice(NoticeType.FishingBoxProgressUpgrade1)
                //     NoticeMgr.Ins.updateNotice(NoticeType.FishingBoxProgressUpgrade2)
                // }
                if (this._fishingInfo.bait != info.bait) {
                    // 鱼饵更换
                    this._fishingInfo = info;
                    this.dispatchEvent(FishingEventType.FishingBaitUpdate)
                }
            }
            this._fishingInfo = info;
            this.dispatchEvent(FishingEventType.FishingInfoUpdate)
            NoticeMgr.Ins.updateNotice(NoticeType.FishingNewGround)
            NoticeMgr.Ins.updateNotice(NoticeType.FishingLevelUpgrade)
            NoticeMgr.Ins.updateNotice(NoticeType.FishingHasFish)
            NoticeMgr.Ins.updateNotice(NoticeType.FishingPowerFull)
            NoticeMgr.Ins.updateNotice(NoticeType.FishingHandBookEntrance)

        }

        // if (info.upLevelDt > 0 && this._updateLater == 0) {
        //     let updateDt = info.upLevelDt - TimerManager.Ins.getServerTime() + 3
        //     if (updateDt > 0) {
        //         this._updateLater = TimeMgr.Ins.callLater(updateDt, () => {
        //             FishingProxy.Ins.GetFishingSystemInfoRequest()
        //             this._updateLater = 0
        //         }, this)
        //     }
        // }

        //TODO 看要不要一直调用
        // NoticeMgr.Ins.updateNotice(NoticeType.FishingBoxProgressUpgrade2)
    }

    public updateFishList(info: GetFishListR_Fishing_S2C) {
        if (info) {
            this._fishList.clear();

            if (info.fishList) {
                this._fishList = info.fishList;
            }

            this.dispatchEvent(FishingEventType.FishingListUpdate)
        }
    }


    public updateFishChanged(fishList?: List<Fish_GameDef_S2C>, removeUuids?: List<string>) {
        let changed = false;
        //删除
        if (removeUuids) {
            for (let i = 0; i < removeUuids.length; i++) {
                let uid = removeUuids[i];
                for (let j = 0; j < this.fishList.length; j++) {
                    let f = this._fishList[j];
                    if (f.uuid == uid) {
                        changed = true;
                        this._fishList.removeAt(j);
                        break;
                    }
                }
            }
        }

        if (fishList && fishList.length > 0) {
            changed = true;
            for (let i = 0; i < fishList.length; i++) {
                let f = fishList[i];
                this._fishList.push(f);
            }
        }

        if(changed){
            this.dispatchEvent(FishingEventType.FishingListUpdate)
        }
    }

    public addFish(fish: Fish_GameDef_S2C, dispatchEvent = true): void {
        if (!fish) return;
        this.fishList.add(fish);
        if (dispatchEvent) {
            this.dispatchEvent(FishingEventType.FishingListUpdate)
        }
    }

    public removeFish(uuid: string, dispatchEvent = true): void {
        if (!uuid) return;

        for (let j = 0; j < this.fishList.length; j++) {
            let f = this._fishList[j];
            if (f.uuid == uuid) {
                this._fishList.removeAt(j);
                break;
            }
        }
        if (dispatchEvent) {
            this.dispatchEvent(FishingEventType.FishingListUpdate)
        }
    }


    public updateFishingHistoryList(info: List<FishHistoryInfo_Fishing_S2C>) {
        if (info) {
            this._fishingHistoryInfo = info;
            this.updateFishingHistoryMap()
            this._initFishLookOverHistory()
            // NoticeMgr.Ins.updateNotice(NoticeType.FishingHandBookEntranceNew);
            NoticeMgr.Ins.updateNotice(NoticeType.FishingHandBookEntrance)
            this.dispatchEvent(FishingEventType.FishingHistoryUpdate)
        }
    }

    public updateFishingHistoryInfo(info: FishHistoryInfo_Fishing_S2C) {
        if (info) {
            let key = -1
            this._fishingHistoryInfo.some((element: FishHistoryInfo_Fishing_S2C, index) => {
                if (element.code == info.code) {
                    key = index
                    return true
                }
            });
            if (this._fishingHistoryInfo[key]) {
                this._fishingHistoryInfo[key] = info;
            } else {
                this._fishingHistoryInfo.push(info)
            }
            this.updateFishingHistoryMap(info)
            // NoticeMgr.Ins.updateNotice(NoticeType.FishingHandBookEntranceNew);
            NoticeMgr.Ins.updateNotice(NoticeType.FishingHandBookEntrance);
            this.dispatchEvent(FishingEventType.FishingHistoryUpdate)
        }
    }

    public updateFishingHistoryMap(info?) {
        if (this._fishingHistoryInfoMap.length == 0) {
            this._fishingHistoryInfo.forEach((info) => {
                this._fishingHistoryInfoMap.setValue(info.code, info)
            });
        }
        if (info) {
            this._fishingHistoryInfoMap.setValue(info.code, info)
        }
    }

    /**
     * 初始化查看鱼的历史记录
     * @param info
     */
    private _initFishLookOverHistory() {
        if (this._isInitLookFish) {
            return;
        }

        this._isInitLookFish = true;

        let fishingHistoryInfoMaxIndex = this._fishingHistoryInfo.length - 1;
        this._fishingHistoryInfo.forEach((fishHistoryInfo: FishHistoryInfo_Fishing_S2C, index_1: number) => {
            let chapterCodeList = this.fishCodeMapChapter.getValue(fishHistoryInfo.code);
            if (chapterCodeList) {
                let chapterCodeListMaxIndex = chapterCodeList.length - 1;
                chapterCodeList.foreach((chapterCode: number, handBookCodeList: List<number>, index_2: number) => {
                    let handBookCodeListMaxIndex = handBookCodeList.length - 1;
                    handBookCodeList.forEach((handBookCode: number, index_3: number) => {
                        if (this.isChapterUnlock(chapterCode) && !this.isFishLookOver(chapterCode, handBookCode, fishHistoryInfo.code)) {
                            let isNotice = index_1 == fishingHistoryInfoMaxIndex && index_2 == chapterCodeListMaxIndex && index_3 == handBookCodeListMaxIndex;
                            this.lookOverFish(chapterCode, handBookCode, fishHistoryInfo.code, isNotice);
                        }
                    })
                })
            }

        })
    }

    /**
     * 查看该鱼
     * @param code
     */
    public lookOverFish(chapterCode: number, handBookCode: number, code: number, isNotice: boolean = true) {
        if (this.fishingHandBookLookFish.contains(chapterCode)) {
            if (this.fishingHandBookLookFish.getValue(chapterCode).contains(handBookCode)) {
                this.fishingHandBookLookFish.getValue(chapterCode).getValue(handBookCode).add(code);
            } else {
                this.fishingHandBookLookFish.getValue(chapterCode).add(handBookCode, new List<number>().add(code));
            }
        } else {
            this.fishingHandBookLookFish.add(chapterCode, new Dictionary<number, List<number>>().add(handBookCode, new List<number>().add(code)));
        }

        if (isNotice) {
            // NoticeMgr.Ins.updateNotice(NoticeType.FishingHandBookEntranceNew);
            NoticeMgr.Ins.updateNotice(NoticeType.FishingHandBookEntrance);
            this.dispatchEvent(FishingEventType.FishLookOverFishUpdate);
        }
    }

    /**
     * 是否查看过该鱼了
     * @param code
     * @returns
     */
    public isFishLookOver(chapterCode: number, handBookCode: number, code: number) {
        let handBookCodeDic = this.fishingHandBookLookFish.getValue(chapterCode);
        if (!handBookCodeDic) {
            return false;
        }

        let fishList = handBookCodeDic.getValue(handBookCode);
        if (!fishList) {
            return false;
        }

        if (fishList.indexOf(code) == -1) {
            return false;
        }

        return true;
    }

    /**
     * 鱼塘是否解锁
     * @param chapterCode
     * @returns
     */
    public isChapterUnlock(chapterCode: number) {
        if (chapterCode && FishingModule.Ins.fishingInfo && FishingGroundLO.get(chapterCode)?.unlockLevel <= FishingModule.Ins.fishingInfo.fishingLevel) {
            return true;
        } else {
            return false;
        }
    }

    /**
     * 获取图鉴进度
     * @param chapterCode
     * @returns
     */
    public getHandBookProgressValueByChapterCode(chapterCode: number): { curValue: number, maxValue: number } {
        let curValue = 0;
        let maxValue = 0;

        let handbookList = FishingModule.Ins.fishHandBookMap.getValue(chapterCode);
        if (!handbookList) {
            return { curValue, maxValue };
        }

        /////////////////// 旧的进度计算方式 ///////////////////
        // handbookList.forEach((info, index) => {
        //     if (FishingModule.Ins.fishingInfo.handbookRecord.indexOf(info.code) != -1) {
        //         curValue++
        //     }
        // })

        // maxValue = handbookList.length;

        ///////////////// 新的进度计算方式 ///////////////////
        handbookList.forEach((info, index) => {
            info.fishCfg.forEach(fishCode => {
                let isUnlock = FishingModule.Ins.fishingHistoryInfoMap[fishCode]?.num > 0
                if (isUnlock) {
                    curValue++;
                }
                maxValue++;
            });
        })

        return { curValue, maxValue };
    }

    /**
     * 图鉴章节进度奖励是否可以领取
     * @param chapterCode
     * @returns
     */
    public isHandBookChapterRewardAchieve(chapterCode: number) {
        if (this.isChapterUnlock(chapterCode) && FishingModule.Ins.fishingInfo?.targetList?.indexOf(chapterCode) == -1) {
            let { curValue, maxValue } = FishingModule.Ins.getHandBookProgressValueByChapterCode(chapterCode);
            if (maxValue != 0 && curValue >= maxValue) {
                return true;
            }
        }

        return false;
    }


    public updateFishingEquipsInfo(info: List<FishEquipInfo_Fishing_S2C>) {
        if (info) {
            this._fishEquipInfoList = info;
            this.dispatchEvent(FishingEventType.FishEquipInfoUpdate)
            this.updateTaskNotice()
        }
    }

    public updateFishingEquipInfo(info: FishEquipInfo_Fishing_S2C) {
        if (info) {
            let key = -1
            this._fishEquipInfoList.some((element: FishEquipInfo_Fishing_S2C, index) => {
                if (element.code == info.code) {
                    key = index
                    return true
                }
            });
            if (this._fishEquipInfoList[key]) {
                this._fishEquipInfoList[key] = info;
            }
            this.dispatchEvent(FishingEventType.FishEquipInfoUpdate)
            this.updateTaskNotice()
        }
    }

    public addFishingDebugInfo(data: any) {
        let message = ''
        let fishCfg = FishLO.get(data.fishCode);
        let costTime = data.costTime
        let color = undefined
        let extraInfo = ''
        if (data.triggerFishType) {
            extraInfo = i18n`触发${FISH_TYPE_NAME[data.triggerFishType]}${data.triggerModel ? '面具师' : '杀手'}`
        } else {
            extraInfo = i18n('没有触发任何面具师和杀手')
        }
        switch (data.fishingResult) {
            case EFishingResult_Fishing_Enum.Success:
                message = `${extraInfo},${fishCfg.name},${FISH_TYPE_NAME[fishCfg.type]},成功,耗时:${costTime},幸运值:${data.luckValue},评分${FishingUtils.getSizeDesc(data.size)}`
                color = cc.Color.GREEN
                break;
            case EFishingResult_Fishing_Enum.Break:
                message = `${extraInfo}},描绘失败,耗时:${costTime},强度:${data.strength},活力:${data.activity}`
                color = cc.Color.RED
                break;
            case EFishingResult_Fishing_Enum.Escape:
                message = `${extraInfo},${fishCfg.name},${FISH_TYPE_NAME[fishCfg.type]},失败,耗时:${costTime},失败率:${data.escapePercent * 100}%,专注:${data.focus},反应:${data.reaction},失败差值:${data.escapeValue}`
                color = cc.Color.YELLOW
                break;
            default:
                break;
        }
        this.debugInfoMsg.push({ labelString: message, labelTxtColor: color })
        this.dispatchEvent(FishingEventType.FishingDebugInfoUpdate)
    }

    public addFishPoolDebugInfo(params: any) {
        // params.forEach(data => {
        //     let fishCfg = FishLO.get(data.fishCode);
        //     let message = `${fishCfg.name},${FISH_TYPE_NAME[fishCfg.type]}\n` + `受到${(FishingAttrDescLO.get(data.plusType).name)}加成${data.plusAttr / 100}%,受到${(FishingAttrDescLO.get(data.reduceType).name)}加成${data.reduceAttr / 100}%\n` + `计算权重:${data.calWeight},总权重${data.totalWeight},命中概率${(data.calWeight / data.totalWeight * 100).toFixed(2)}%`
        //     FishingModule.Ins.debugInfoMsg.push({ labelString: message, labelTxtColor: cc.Color.WHITE })
        // })
        // FishingModule.Ins.dispatchEvent(FishingEventType.FishingDebugInfoUpdate)
    }

    public openModuleView() {
        // UIMgr.Ins.open(FishingPreView, UILayerType.View);
        if(this.fishingInfo){
            UIMgr.Ins.open(FishingMainView, UILayerType.View);
        }else{
            this._initFishingInfo();
        }
    }

    public startFishing() {

        //钓鱼检查
        if (this.fishingInfo.power <= 0) {
            MsgUtils.Ins.addMidMsg(i18n("体力不足"));
            this.hostFishing = false;
            return;
        }

        let defaultCode = this._CONFIG_FishingNormalBait
        if (this.fishingInfo.bait != defaultCode) {
            let num = BagModule.Ins.getItemNumByID(this.fishingInfo.bait)
            if (num <= 0) {
                MsgUtils.Ins.addMidMsg(i18n("当前颜料不足"));
                this.hostFishing = false;
                return;
            }
        }

        if (this._fishingSchel) {
            TimeMgr.Ins.remove(this._fishingSchel)
            this._fishingSchel = 0;
        }
        if (this._fishingTimeOutCheck) {
            TimeMgr.Ins.remove(this._fishingTimeOutCheck)
            this._fishingTimeOutCheck = 0;
        }
        this._fishingTimeOutCheck = TimeMgr.Ins.callLater(3, this.startFishing.bind(this));

        FishingProxy.Ins.FishingRequest()
        // 默认10秒，在数据回调后会根据实际回调数据重新设置
        this._waitingFishingDt = TimerManager.Ins.getServerTime() + 10
    }

    private _fishingToast(msg: string) {
        if (UIMgr.Ins.getView('FishingMainView')) {
            PopMgr.Ins.addMidMsg(msg)
        }
    }

    public autoHandleCurrentFishing() {
        if (!this.hostFishing || this._pauseHostFishing) {
            return false
        }

        if (!this._fishingInfo.fish) {
            TimeMgr.Ins.callLater(1, this.startFishing.bind(this))
            return true
        }

        let fishingHostSetting = UserCacheMgr.Ins.getData('FishingHost') as Dictionary<number, number>
        let color = fishingHostSetting.getValue(FishingHostSwitchType.ColorType) || 0
        let kind = fishingHostSetting.getValue(FishingHostSwitchType.KindType) || 0
        let newRecord = fishingHostSetting.getValue(FishingHostSwitchType.NewRecord) == 1
        let newHandBook = fishingHostSetting.getValue(FishingHostSwitchType.NewHandBook) == 1
        let autoCommit = fishingHostSetting.getValue(FishingHostSwitchType.AutoCommit) == 1
        let autoPut = fishingHostSetting.getValue(FishingHostSwitchType.AutoPut) == 1

        let fishCfg = FishLO.get(this._fishingInfo.fish.code)


        let tryPutFish = (tips: string)=> {
            if(autoPut && fishCfg.type != EFishType_Fishing_Enum.Rubbish){
                let maxNum = Number(ConstLO.get("FishingFishMaxNum").constValue);
                if(this.fishList.length >= maxNum){
                    this._fishingToast(i18n('置物坊已满'))
                    return true
                }else{
                    this.placeFish(true);
                    return true;
                }
            }else {
                if(tips != ""){
                    this._fishingToast(tips);
                }
                return false;
            }
        }

        if(fishCfg.type != EFishType_Fishing_Enum.Rubbish){

            if(color > 0 && kind > 0){
                if(fishCfg.color >= color && fishCfg.type == kind){
                    return tryPutFish(i18n('制作对应类型的面具'));
                }
            }else{
                if (color > 0 && fishCfg.color >= color) {
                    return tryPutFish(i18n('达到制作面具品质'));
                }

                if (kind > 0 && fishCfg.type == kind) {
                    return tryPutFish(i18n('制作对应类型的面具'));
                }
            }

            if (newRecord && this._fishingInfo.fish.isNewSize) {
                return tryPutFish(i18n('新的记录'));
            }
        }

        if (newHandBook && this._fishingInfo.fish.isNewHandBook) {
            return tryPutFish(i18n('发现新的图鉴面具种类'));
        }

        if (this.checkIsCanOrderCommit()) {
            if (autoCommit) {
                this._fishingToast(i18n('已提交订单'))
                this.commitFish()
            } else {
                if(tryPutFish(i18n('发现有可提交的面具'))){
                    return true;
                }else{
                    this.sellFish(true)
                }
            }
        }else{
            if(color <= 0
                && kind <= 0
                && !newRecord
                && !newHandBook)
                {
                    if(tryPutFish('')){
                        return true;
                    }else{
                        this.sellFish(true)
                    }
                }else{
                    this.sellFish(true)
                }

        }

        return true
    }

    public openCurrenFishDetailView() {
        let currentFish = FishingModule.Ins.currentfish;
        if (currentFish?.uuid) {
            if(this.hostFishing){
                this.pauseHostFishing = true
                this._pauseHostFishingTimeOut = 0; //不处理接口的超时
            }
            UIMgr.Ins.open(FishDetailView, UILayerType.View, { info: currentFish })
        }
    }


    public sellFish(collect: boolean = false) {
        let c2s = new SellFish_Fishing_C2S()
        c2s.uuid = FishingModule.Ins.currentfish.uuid;
        let basePrice = undefined;
        let fconfig =  FishLO.get(FishingModule.Ins.currentfish.code);
        basePrice = fconfig.basePrice
        if(this.hostFishing){
            this.pauseHostFishing = true;
        }
        FishingProxy.Ins.SellFishRequest(c2s, [undefined, collect, basePrice])
    }

    public placeFish(collect: boolean = false) {
        if(this.hostFishing){
            this.pauseHostFishing = true;
        }
        FishingProxy.Ins.PlaceFishRequest();
    }

    public commitFish() {
        let c2s = new FishingDailyTaskCommit_Fishing_C2S()
        c2s.uuid = FishingModule.Ins.currentfish.uuid;
        if(this.hostFishing){
            this.pauseHostFishing = true;
        }
        FishingProxy.Ins.FishingDailyTaskCommitRequest(c2s)
    }

    public checkIsCanOrderCommit() {
        let fish = FishingModule.Ins.fishingInfo.fish
        if (!fish) {
            return false
        }
        return this.checkIsCanOrderCommitByFish(fish);
    }


    public checkIsCanOrderCommitByFish(fish: Fish_GameDef_S2C) {
        if (!fish) {
            return false
        }

        let isOrder = false
        let taskkList = TaskModule.Ins.getFishingDailyTask()
        let taskList = taskkList.getValues()
        for (let index = 0; index < taskList.length; index++) {
            const taskInfo = taskList[index];
            if (!taskInfo.isDone) {
                if (taskInfo.config.subType == TaskSubType_Task_Enum.FishingTypeOrder) {
                    if (taskInfo.config.target[1] == FishLO.get(fish.code).type) {
                        isOrder = true
                        break;
                    }
                }
                if (taskInfo.config.subType == TaskSubType_Task_Enum.FishingCodeOrder) {
                    if (taskInfo.config.target[1] == fish.code) {
                        isOrder = true
                        break;
                    }
                }
            }
        }
        return isOrder
    }


    private _cacheHandleReward: SClientReward_GameDef_S2C;
    private _cacheBasePrice : any = undefined;

    public delayHandleReward(reward?: SClientReward_GameDef_S2C, configRewardNum ?: any) {
        if (this._cacheHandleReward) {
            EntityDataParser.Ins.handleClientRewardAndCost(this._cacheHandleReward, undefined, false);
            this._cacheHandleReward = undefined;
            this._cacheBasePrice = undefined;
        }
        this._cacheHandleReward = reward
        this._cacheBasePrice = configRewardNum;

        if (this._cacheHandleReward) {
            TimeMgr.Ins.callLater(6, () => {
                this.delayHandleReward(undefined);
            })
            FishingModule.Ins.dispatchEvent(FishingEventType.FishingSellResultUpdate, this._cacheHandleReward, this._cacheBasePrice);
        }
    }

    private _hasNewBoxFish: boolean = false;

    public set hasNewBoxFish(value: boolean){
        this._hasNewBoxFish = value;
        NoticeMgr.Ins.updateNotice(NoticeType.FishingNewBoxFish)
    }

    public get hasNewBoxFish(): boolean{
        return this._hasNewBoxFish;
    }

    private _checkNewBoxFish(){
        return this._hasNewBoxFish;
    }
}