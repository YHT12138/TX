/*
 * @Descripttion:
 * @version:
 * @Author: yf
 * @Date: 2021-09-15 16:45:32
 * @LastEditors: yf
 * @LastEditTime: 2023-09-27 11:47:44
 */

import { ActivityElementLO } from "../../config/ActivityElementLO";
import { ActivityImgLO } from "../../config/ActivityImgLO";
import { ConstLO } from "../../config/ConstLO";
import { UnlockLO } from "../../config/UnlockLO";
import { ACTIVITY_ENTRANCE, ACTIVITY_ENTRANCE_MODULE, ON_SHOW_DATA_TYPE, PerformType, REWARD_STATUS } from "../../core/constant/ClientEnum";
import { GameMgr } from "../../core/manager/GameMgr";
import { TimerManager } from "../../core/manager/TimerManager";
import { UIMgr } from "../../core/manager/UIMgr";
import { PopMgr } from "../../core/popMessage/PopMgr";
import { UserCacheMgr } from "../../core/userCache/UserCacheMgr";
import { ResPathUtils } from "../../core/utils/ResPathUtils";
import { SDKMgr } from "../../core/utils/SDKMgr";
import { UnlockMgr, UnlockMgrLockType } from "../../core/utils/UnlockMgr";
import { Dictionary } from "../../extension/basecore/Dictionary";
import { List } from "../../extension/basecore/List";
import { MVCRegister } from "../../extension/basecore/MVCRegister";
import { RefClass } from "../../extension/basecore/RefDecorator";
import { BaseModule } from "../../extension/module/BaseModule";
import { PoolMgr } from "../../extension/pool/PoolMgr";
import { ClassUtils } from "../../extension/utils/ClassUtils";
import { UIEventType } from "../../extension/view/types/UIEventType";
import { ExclusiveGroup, UILayerType } from "../../extension/view/types/UILayerType";
import { Activity_Activity_S2C, DoCommonOperation_Activity_C2S, EActivityType_Activity_Enum, GetCommonActivityInfo_Activity_C2S, GetCommonReward_Activity_C2S, SActivityImg_Activity_S2C } from "../../proxy/proto/ActivityProto";
import { EBattleType_Battle_Enum } from "../../proxy/proto/BattleProto";
import { MODULE_Common_Enum } from "../../proxy/proto/CommonProto";
import { TaskSubType_Task_Enum } from "../../proxy/proto/TaskProto";
import { ActivityProxy } from "../../proxy/proxy/ActivityProxy";
import { BagModule } from "../bag/BagModule";
import { BagModuleEventType } from "../bag/types/BagModuleEventType";
import { BattleModule } from "../battle/BattleModule";
import { BattleModuleConfig } from "../battle/vos/BattleModuleConfig";
import { CommonModule } from "../common/CommonModule";
import { CommonRulerHelperView } from "../common/CommonRulerHelperView";
import { CommonModuleEventType } from "../common/types/CommonModuleEventType";
import { MutuallyExclusiveViewOrder } from "../common/types/MutuallyExclusiveViewOrder";
import { OnRewardGetOrderType } from "../common/types/OnRewardGetOrderType";
import { OrderCommendType } from "../common/types/OrderCommendType";
import { HangUpModule } from "../hangup/HangUpModule";
import { HangUpModuleEventType } from "../hangup/HangUpModuleEventType";
import { HANDUP_BTN_GROUP_CONFIG } from "../hangup/HangUpToolsBtnConfig";
import { HeroModule } from "../hero/HeroModule";
import { EHeroEventType } from "../hero/types/EHeroEventType";
import { BTN_ID, BUTTON_TYPE, MainBtnConfig } from "../main/MainBtnConfig";
import { NoticeMgr } from "../notice/NoticeMgr";
import { NoticeType } from "../notice/NoticeType";
import { PlayerModule } from "../player/PlayerModule";
import { PlayerModuleEventType } from "../player/types/PlayerModuleEventType";
import { RankShowRewardDataInfo } from "../rank/components/RankShowRewardDataComponent";
import { TaskModule } from "../task/TaskModule";
import { TaskAchievePopInfoVo, TaskPopType } from "../task/Vos/TaskAchievePopInfoVo";
import { ActEntranceView } from "./ActEntranceView";
import { ActivityConfig } from "./ActivityConfig";
import { ActivityInfo } from "./base/ActivityInfo";
import { Act342ConfigType, Act342DataType, ActTaskType } from "./types/ActivityClientEnum";
import { ActivityModuleEventType } from "./types/ActivityModuleEventType";
import { ActView352JumpView } from "./view/352/ActView352JumpView";
import { ActView12 } from "./view/ActView12";
import { ActView123RewardView } from "./view/ActView123RewardView";
import { ActView16 } from "./view/ActView16";
import { ActView26RewardView } from "./view/ActView26RewardView";
import { ActView32 } from "./view/Actview32";
import { ActView334 } from "./view/ActView334";
import { ActView33RewardView } from "./view/ActView33RewardView";
import { ActView345 } from "./view/ActView345";
import { ActView36_1 } from "./view/ActView36_1";
import { ActView381 } from "./view/ActView381";
import { ActView405JumpView } from "./view/ActView405JumpView";
import { ActView5Jump } from "./view/ActView5Jump";


@MVCRegister
@RefClass
export class ActivityModule extends BaseModule<ActivityModuleEventType> {

    private static m_Ins: ActivityModule;
    public static get Ins(): ActivityModule {
        if (!this.m_Ins) {
            this.m_Ins = new ActivityModule();
        }
        return this.m_Ins;
    }

    private _allActInfos = new Dictionary<number, ActivityInfo>()
    private _allActDatas = new Dictionary<number, any>()

    public onNewDayGettingData = false


    private timer: NodeJS.Timer = null
    private waitToGetData: number[] = []
    private havntGetData: number[] = []
    private triggerUuidsHero = []
    private triggerUuidsPlayerLevel = []

    /**解锁时需要弹出的活动 */
    private _unlockShowActivity = [EActivityType_Activity_Enum.Newfirstrecharge];
    /**解锁时已弹出的活动 */
    private _unlockShowedActivity = new List<number>();
    private readonly UnlockShowedActivityCacheStr = 'ActivityUnlockShowed';

    /**列表活动入口解锁信息 */
    private _actEntranceUnlockInfo = new Dictionary<number, boolean>();
    /**活动解锁信息 */
    private _actUnlockInfo = new Dictionary<number, boolean>();

    //不需要拉数据的活动
    private exclusiveGetDataCodes = [EActivityType_Activity_Enum.Redeem];

    //监听道具变化
    // private _itemListenMap = new Dictionary<number, number[]>()

    /** 活动code = 338选中护身符的uuid */
    public actOriginRuneUuid: string = undefined;
    public actTargetRuneCode: number = undefined;
    public actTargetDrawingCode: number = 0;
    public actSelectAttr: number = 0;

    /**团购礼包红点数据 */
    public act342ConfirmRedCodes: number[] = [];

    // 记录活动数据刷新次数
    public actDataUpdateTime: Dictionary<number, number> = new Dictionary<number, number>();
    // 需要弹出提示的任务type
    private ActivityTipsTaskSubType: number[] = [];

    private constructor() {
        super();
    }


    public openViewByCode(code: EActivityType_Activity_Enum, params?: any) {
        if (!this.isOpen(code)) {
            console.log(`活动${code}未开启`);
            return;
        }
        if (!params) params = {};
        params.activityCode = code;
        let entrance = this.getActEntranceByCode(code);
        if (entrance !== -1) {
            UIMgr.Ins.open(ActEntranceView, UILayerType.View, {
                entrance: entrance,
                code: code,
                viewParams: params,
            });
        } else {
            let config = ActivityConfig.Ins.getConfig(code);
            if (config && config.view) {
                UIMgr.Ins.open(config.view, UILayerType.View, params);
            }
        }
    }

    public isOpen(code: EActivityType_Activity_Enum): boolean {

        //审核服配置 活动
        if (SDKMgr.Ins.getPerformConfig(PerformType.isShenhe, false)) {
            return false
        }

        //不是所有的活动都有数据
        if (!SDKMgr.Ins.isModuleBlock(MODULE_Common_Enum.Activity)) {
            let info = this._allActInfos.getValue(code)
            if (info) {
                if (this._actUnlockInfo.contains(code) && !this._actUnlockInfo.getValue(code)) {
                    // 活动未解锁
                    return false;
                }

                let serverTime = TimerManager.Ins.getServerTime()
                if (info.endDt < serverTime)
                    return false

                let config = ActivityConfig.Ins.getConfig(code);
                if (config?.moduleInfo?.isOpen) {
                    return config.moduleInfo.isOpen(code);
                } else {
                    return true;
                }
            } else {
                return false;
            }
        } else {
            return false;
        }
    }


    public getInfo(code: EActivityType_Activity_Enum) {
        return this._allActInfos.getValue(code)
    }
    public setInfo(code: EActivityType_Activity_Enum, s2c: Activity_Activity_S2C) {
        if (SDKMgr.Ins.isModuleBlock(MODULE_Common_Enum.Activity)) {
            return
        }
        //屏蔽所有的话直接用上面那个就行
        let whiteList: number[] = SDKMgr.Ins.getPerformConfig(PerformType.ActivityWhiteList, [])
        if (whiteList.length > 0 && whiteList.indexOf(code) < 0) {
            return
        }

        if (!s2c) return
        let info = this._allActInfos.getValue(code)
        if (!info) {
            info = new ActivityInfo()
            this._allActInfos.setValue(code, info)
            this._addUnlockAct(code);
        }
        info.update(s2c)

        this.dispatchEvent(ActivityModuleEventType.INFO_UPDATE, code)
        this.registerActNotice(code)
        this.waitToGetData.push(code)
        this.havntGetData.push(code)
        if (!this.timer) {
            this.timer = setInterval(this.getNextCodeData.bind(this), 0.05)
        }
    }
    public setInfos(infos: List<Activity_Activity_S2C>, batchGetData = true) {
        if (SDKMgr.Ins.isModuleBlock(MODULE_Common_Enum.Activity)) {
            return
        }


        if (!infos) return
        //直接使用waitToGetData的话 P和R一起到会拉2次数据
        let needGetCodes = []
        infos.forEach(s2c => {
            let info = this._allActInfos.getValue(s2c.code)

            //屏蔽所有的话直接用上面那个就行
            let whiteList: number[] = SDKMgr.Ins.getPerformConfig(PerformType.ActivityWhiteList, [])
            if (whiteList.length > 0 && whiteList.indexOf(s2c.code) < 0) {
                return
            }

            if (!info) {
                info = new ActivityInfo()
                this._allActInfos.setValue(s2c.code, info)
                this._addUnlockAct(s2c.code);
            }
            info.update(s2c)
            if (info.typeCode && info.typeCode != info.code) {
                ActivityConfig.Ins.addTypeCode(s2c.code, s2c.typeCode)
            }
            this.registerActNotice(s2c.code)
            this.waitToGetData.push(s2c.code)
            needGetCodes.push(s2c.code)
            this.havntGetData.push(s2c.code)
        })
        this.dispatchEvent(ActivityModuleEventType.INFOS_UPDATE)

        if (batchGetData && needGetCodes.length > 0) {
            let codes = new List<number>()
            codes.addArray(needGetCodes)
            ActivityProxy.Ins.GetCommonActivityInfoListRequest({
                codes: codes
            }, [])
        } else {
            if (!this.timer) {
                this.timer = setInterval(this.getNextCodeData.bind(this), 0.05)
            }
        }

    }

    onGetCommonActivityInfoListResponse(infos: { code: number, info: string, err: number }[]) {
        infos.forEach(e => {
            if (!e.err) {
                let index = this.waitToGetData.indexOf(e.code)
                if (index >= 0) {
                    this.waitToGetData.splice(index, 1)
                }
                let data = JSON.parse(e.info)
                this.setData(e.code, data)
            }
        })

        if (!this.timer) {
            this.timer = setInterval(this.getNextCodeData.bind(this), 0.05)
        }
    }

    private registerActNotice(code: number) {
        let config = ActivityConfig.Ins.getConfig(code);
        NoticeType.makeActivityType(code);
        let entrance = this.getActEntranceByCode(code);
        if (entrance !== -1) {
            NoticeMgr.Ins.setChildType(NoticeType.makeActivityEntranceType(entrance), NoticeType.ALL_ACTIVITY[code]);
        }
        if (config?.moduleInfo?.noticeFunc) {
            NoticeMgr.Ins.registerCB(NoticeType.ALL_ACTIVITY[code], (code: number) => {
                if (entrance !== -1) {
                    if (this._actEntranceUnlockInfo.contains(entrance) && !this._actEntranceUnlockInfo.getValue(entrance)) {
                        // 入口未解锁
                        return false;
                    }
                }
                if (this._actUnlockInfo.contains(code) && !this._actUnlockInfo.getValue(code)) {
                    // 活动未解锁
                    return false;
                }
                return config.moduleInfo.noticeFunc(code);
            }, this);
        }
        if (config?.setNoticeTree) {
            config.setNoticeTree(code);
        }
    }

    private getNextCodeData() {
        if (this.waitToGetData.length > 0) {
            let code = this.waitToGetData.pop();
            if (this.exclusiveGetDataCodes.indexOf(code) >= 0) {
                this.getNextCodeData()
                return
            }
            let c2s = new GetCommonActivityInfo_Activity_C2S();
            c2s.code = code;
            ActivityProxy.Ins.GetCommonActivityInfoRequest(c2s, [c2s])
        } else {
            if (this.timer)
                clearInterval(this.timer)
            this.timer = null
        }
    }

    public getData(code: EActivityType_Activity_Enum) {
        return this._allActDatas.getValue(code)
    }
    public setData(code: EActivityType_Activity_Enum, data: any) {
        if (!data) return

        if (SDKMgr.Ins.isModuleBlock(MODULE_Common_Enum.Activity)) {
            return
        }

        //屏蔽所有的话直接用上面那个就行
        let whiteList: number[] = SDKMgr.Ins.getPerformConfig(PerformType.ActivityWhiteList, [])
        if (whiteList.length > 0 && whiteList.indexOf(code) < 0) {
            return
        }

        let config = ActivityConfig.Ins.getConfig(code)
        let oldData = this._allActDatas.getValue(code)
        if (config?.moduleInfo?.onDataUpdate) {
            data = config.moduleInfo?.onDataUpdate(code, oldData, data)
        }
        this._allActDatas.setValue(code, data)

        NoticeMgr.Ins.updateNotice(NoticeType.ALL_ACTIVITY[code], code)

        if (config?.moduleInfo?.afterDataUpdate) {
            data = config.moduleInfo?.afterDataUpdate(code, data)
        }

        this.dispatchEvent(ActivityModuleEventType.DATA_UPDATE, code, oldData)

        let index = this.havntGetData.indexOf(code)
        if (index >= 0) {
            this.havntGetData.splice(index, 1)
            if (this.havntGetData.length <= 0) {
                this.onNewDayGettingData = false;
                HangUpModule.Ins.dispatchEvent(HangUpModuleEventType.updateActBtn);
            }
            else if (this.havntGetData.length == 10) {
                //不等到全部活动数据到达,大部分活动数据到达后就先更新一次，防止数据丢失的时候不更新界面
                HangUpModule.Ins.dispatchEvent(HangUpModuleEventType.updateActBtn);
            }
            else if (this.havntGetData.length == 20) {
                HangUpModule.Ins.dispatchEvent(HangUpModuleEventType.updateActBtn);
            }
        }
    }


    public getActivityImgByEntrance(entrance: number): (ActivityImgLO | SActivityImg_Activity_S2C)[] {
        let ret = [];
        this._allActInfos.foreach((code) => {
            let actEntrance = this.getActEntranceByCode(code);
            if (actEntrance !== -1 && actEntrance === entrance) {
                if (this.isOpen(code)) {
                    let vo = ActivityConfig.Ins.getActivityImg(code);
                    ret.push(vo);
                }
            }
        })
        return ret;
    }


    public getActivityImgByEntrance_open(entrance: number): boolean {
        for (let i = 0; i < this._allActInfos.length; i++) {
            let code = this._allActInfos.getKeyByIndex(i);
            let actEntrance = this.getActEntranceByCode(code);
            if (actEntrance !== -1 && actEntrance === entrance) {
                if (this.isOpen(code)) return true
            }
        }
        return false
    }


    public getEntranceEndDt(entrance: number) {
        let arr = this.getActivityImgByEntrance(entrance)
        let minEndDt = Number.MAX_VALUE
        arr.forEach(e => {
            let endDt = this.getActivityEndDt(e.id)
            if (endDt > 0) {
                minEndDt = Math.min(minEndDt, endDt)
            }
        })
        return minEndDt
    }

    public getActivityEndDt(code: EActivityType_Activity_Enum) {
        let info = this._allActInfos.getValue(code)
        if (info) {
            let config = ActivityConfig.Ins.getConfig(code)
            if (config && config.moduleInfo && config.moduleInfo.getEndDt) {
                return config.moduleInfo.getEndDt(code)
            }
            return info.endDt
        }
        return 0
    }

    public getCycleActivityEndDt(code: EActivityType_Activity_Enum) {
        let info = this._allActInfos[code]
        let data = this._allActDatas[code]
        if (info && data) {
            let startDt = info.startDt
            let curCycle = data.curCycle || 1
            let content = JSON.parse(info.content)
            let cycleDayCount = content[0]
            return startDt + curCycle * cycleDayCount * 24 * 3600
        } else {
            return 0
        }
    }

    public updateActivityImgVo(list: List<SActivityImg_Activity_S2C>) {
        if (!list) return
        list.forEach(e => {
            ActivityConfig.Ins.addActivityImg(e.id, e)
        })
    }

    onLoad(): void {
        UnlockMgr.Ins.registerGetKeyFunc(UnlockMgrLockType.Activity, this.isOpen, this)
    }

    onEnterGame() {
        ActivityConfig.Ins.clearAllConfigInfo()
        this._allActInfos.clear()
        this._allActDatas.clear()
        ActivityProxy.Ins.GetActivityListRequest([])
        this._initActEntranceUnlockInfo();
        this._initActUnlockInfo();

        PlayerModule.Ins.addListener(PlayerModuleEventType.LevelUp, this.onLevelUp, this)
        CommonModule.Ins.addListener(CommonModuleEventType.UnlockTypeUpdate, this._onUnlockTypeUpdate, this);
        HangUpModule.Ins.addListener(HangUpModuleEventType.ChallengeInfoUpdate, this.onHangUpInfoUpdate, this)

        //监听道具
        BagModule.Ins.addListener(BagModuleEventType.Update, this.bagItemUpdate, this);

        /**
         * 战斗相关
         * 战斗枚举 -- EBattleTypeExtremeBattle = 7
         */
        let newBattleConfigWithBattle7 = new BattleModuleConfig();
        newBattleConfigWithBattle7.jumpFun = this._onBattleEndReturn7.bind(this);
        newBattleConfigWithBattle7.name = i18n("惊魂挑战");
        newBattleConfigWithBattle7.isModal = true;
        BattleModule.Ins.setConfig(EBattleType_Battle_Enum.EBattleTypeExtremeBattle, newBattleConfigWithBattle7);

        this.addClientTypeCode()

        this.addListener(ActivityModuleEventType.SHOW_TRIGGER_GIFT, this.showTriggerGifts, this)

        CommonModule.Ins.addOrderCommend(OrderCommendType.OnRewardGet, {
            order: OnRewardGetOrderType.TriggerGifts,
            judgeFunc: this.needShowTriggerGifts,
            judgeFuncThisObj: this,
            commendFunc: this.showTriggerGifts,
            commendFuncThisObj: this
        })

        let cache = UserCacheMgr.Ins.getData(this.UnlockShowedActivityCacheStr) as List<number>;
        if (cache) {
            this._unlockShowedActivity = cache;
        } else {
            this._unlockShowedActivity = new List<number>();
        }
        
        UIMgr.Ins.addMutuallyExclusive(ExclusiveGroup.Group1, [ActView345, ActView12, ActView334,
            ActView16, ActView5Jump, ActView123RewardView, ActView26RewardView,
            ActView33RewardView, ActView32, ActView352JumpView, ActView381, ActView405JumpView], MutuallyExclusiveViewOrder.ActView);

        //入口总红点
        NoticeMgr.Ins.setChildType(NoticeType.Limit_Activities, NoticeType.makeActivityEntranceType(ACTIVITY_ENTRANCE.CYCLE))
        NoticeMgr.Ins.setChildType(NoticeType.Limit_Activities, NoticeType.makeActivityEntranceType(ACTIVITY_ENTRANCE.HEFU))

        NoticeMgr.Ins.setChildType(NoticeType.Entrance_Arrow, [
            NoticeType.Limit_Activities,
            NoticeType.makeActivityEntranceType(ACTIVITY_ENTRANCE.FIX),
            NoticeType.makeActivityType(EActivityType_Activity_Enum.SevenLoginDay),
        ]);

        if (SDKMgr.Ins.getPerformConfig(PerformType.is4399xyx, false)) {
            NoticeMgr.Ins.setChildType(NoticeType.COMMUNITY_GameClub4399, [NoticeType.COMMUNITY_WELFARE_SIGN, NoticeType.COMMUNITY_WELFARE_TASK])


        } else {
            if (SDKMgr.Ins.getPerformConfig(PerformType.CommunityWelfareSignAndTask, false)) {
                NoticeMgr.Ins.setChildType(NoticeType.COMMUNITY_WELFARE_ENTRANCE, NoticeType.COMMUNITY_WELFARE_TASK)

            }

            if (SDKMgr.Ins.getPerformConfig(PerformType.CommunityWelfareSign, false)) {
                NoticeMgr.Ins.setChildType(NoticeType.COMMUNITY_WELFARE_ENTRANCE, NoticeType.COMMUNITY_WELFARE_SIGN)

            }
        }
        NoticeMgr.Ins.registerCB(NoticeType.COMMUNITY_WELFARE_SIGN, this._gameClubNoticeSign, this)
        NoticeMgr.Ins.registerCB(NoticeType.COMMUNITY_WELFARE_TASK, this._gameClubNoticeTask, this)

        cc.game.on(cc.game.EVENT_SHOW, this._onShow, this);

        UIMgr.Ins.addListener(UIEventType.Close, this._onViewClose, this);

        let ActivityTipsTaskSubTypeCfg = ConstLO.get("ActivityTipsTaskSubType").constValue;
        this.ActivityTipsTaskSubType = ActivityTipsTaskSubTypeCfg ? JSON.parse(ActivityTipsTaskSubTypeCfg) : [];


        HeroModule.Ins.addListener(EHeroEventType.GetVoidDugeonInfoRResponse, this._onGetVoidDugeonInfoRResponse, this)

        this._addHangUpViewBTn();
    }

    onExitGame(): void {
        ActivityConfig.Ins.clearAllConfigInfo()

        if (this.timer)
            clearInterval(this.timer)
        this.timer = null
        PlayerModule.Ins.removeListener(PlayerModuleEventType.LevelUp, this.onLevelUp, this)
        CommonModule.Ins.removeListener(CommonModuleEventType.UnlockTypeUpdate, this._onUnlockTypeUpdate, this);
        HangUpModule.Ins.removeListener(HangUpModuleEventType.ChallengeInfoUpdate, this.onHangUpInfoUpdate, this)
        this.removeListener(ActivityModuleEventType.SHOW_TRIGGER_GIFT, this.showTriggerGifts, this)
        BagModule.Ins.removeListener(BagModuleEventType.Update, this.bagItemUpdate, this);


        BattleModule.Ins.removeConfig(EBattleType_Battle_Enum.EBattleTypeExtremeBattle);

        CommonModule.Ins.removeOrderCommend(OrderCommendType.OnRewardGet, {
            order: OnRewardGetOrderType.TriggerGifts,
            judgeFunc: this.needShowTriggerGifts,
            judgeFuncThisObj: this,
            commendFunc: this.showTriggerGifts,
            commendFuncThisObj: this
        })

        UIMgr.Ins.removeMutuallyExclusive(ExclusiveGroup.Group1, [ActView345, ActView12, ActView334]);

        this._allActInfos.clear()
        this._allActDatas.clear()

        cc.game.off(cc.game.EVENT_SHOW, this._onShow, this);

        UIMgr.Ins.removeListener(UIEventType.Close, this._onViewClose, this);

        this.ActivityTipsTaskSubType = [];

        HeroModule.Ins.removeListener(EHeroEventType.GetVoidDugeonInfoRResponse, this._onGetVoidDugeonInfoRResponse, this)

    }

    onUpdateData(isPassDay: boolean): void {
        this._onPassDay(isPassDay)
    }



    //动态添加活动节点 
    // 策划配置const  ActivityEntrance+btnID(mainbtnconifg文件里面的btnid)
    //[ 图标，名字，是否常驻（1常驻，0不常驻），倒计时是否显示（1显示，0强制不显示）]
    private _addHangUpViewBTn() {
        //先这样
        let needAddCodes: number[] = [
            ACTIVITY_ENTRANCE.COMMON,
            ACTIVITY_ENTRANCE.COMMON2,
            ACTIVITY_ENTRANCE.COMMON3,
            ACTIVITY_ENTRANCE.COMMON4,
            ACTIVITY_ENTRANCE.COMMON5,
            ACTIVITY_ENTRANCE.COMMON6,
            ACTIVITY_ENTRANCE.COMMON7,
            ACTIVITY_ENTRANCE.COMMON8,
            ACTIVITY_ENTRANCE.COMMON9,
            ACTIVITY_ENTRANCE.COMMON10,
            ACTIVITY_ENTRANCE.COMMON11,
            ACTIVITY_ENTRANCE.COMMON12,
            ACTIVITY_ENTRANCE.COMMON13,
            ACTIVITY_ENTRANCE.COMMON14,
            ACTIVITY_ENTRANCE.COMMON15,
            ACTIVITY_ENTRANCE.COMMON16,
            ACTIVITY_ENTRANCE.COMMON17,

        ]
        needAddCodes.forEach((value) => {
            let btnId = BTN_ID.DynamicActivity + value;
            if (MainBtnConfig.BTN_CONFIG[btnId]) {
                return
            }
            MainBtnConfig.BTN_CONFIG[btnId] = {
                name: "DynamicActivity" + value,
                label: "活动",
                icon: '',
                buttonType: BUTTON_TYPE.ICON_WITH_TIME,
                noticeType: NoticeType.makeActivityEntranceType(value),
                isOpenFunc: (): boolean => {
                    let module = ACTIVITY_ENTRANCE_MODULE[value]
                    if (module && !UnlockMgr.Ins.checkPass(module, false).allow) return false;
                    return this.getActivityImgByEntrance_open(value);
                },
                clickFunc: (): void => {
                    UIMgr.Ins.open(ActEntranceView, UILayerType.View, { entrance: value });
                },
                timerFunc: (): number => {
                    let HolidayEntrance = JSON.parse(ConstLO.get(`ActivityEntrance${btnId}`)?.constValue || "")
                    if (HolidayEntrance && HolidayEntrance[3] == 0) {
                        return -1;
                    }
                    let endDt = ActivityModule.Ins.getEntranceEndDt(value)
                    let serverTime = TimerManager.Ins.getServerTime();
                    return endDt - serverTime;
                },
                iconFunc() {
                    let HolidayEntrance = JSON.parse(ConstLO.get(`ActivityEntrance${btnId}`)?.constValue || "")
                    if (HolidayEntrance) {
                        return ResPathUtils.getShuzhiPath(HolidayEntrance[0] || "")
                    } else {
                        return "hangup/ui/common_icon_geqd"
                    }
                },
                labelFunc() {
                    let HolidayEntrance = JSON.parse(ConstLO.get(`ActivityEntrance${btnId}`)?.constValue || "")
                    if (HolidayEntrance) {
                        return i18n(HolidayEntrance[1]) || i18n("节日庆典")
                    } else {
                        return i18n("节日庆典")
                    }
                },
            }
            HANDUP_BTN_GROUP_CONFIG["RIGHT_NEW"].push(btnId)
        })


    }




    private _initActEntranceUnlockInfo(): void {
        this._actEntranceUnlockInfo.clear();
        for (const entrance in ACTIVITY_ENTRANCE_MODULE) {
            let moduleId = ACTIVITY_ENTRANCE_MODULE[entrance];
            let unlock = UnlockMgr.Ins.checkPass(moduleId, false).allow;
            this._actEntranceUnlockInfo.add(+entrance, unlock);
        }
    }

    private _initActUnlockInfo(): void {
        this._actUnlockInfo.clear();
    }

    private _addUnlockAct(code: EActivityType_Activity_Enum): void {
        if (!this._actUnlockInfo.contains(code)) {
            let moduleId = this.getActivityModuleId(code);
            if (UnlockLO.get(moduleId)) {
                let unlock = UnlockMgr.Ins.checkPass(moduleId, false).allow;
                this._actUnlockInfo.add(code, unlock);
            }
        }
    }

    private _onUnlockTypeUpdate(): void {
        this._updateActEntranceUnlockInfo();
        this._updateActUnlockInfo();
        this._showUnlockActivity();
    }

    private _updateActEntranceUnlockInfo(): void {
        for (let i = 0; i < this._actEntranceUnlockInfo.length; ++i) {
            let entrance = this._actEntranceUnlockInfo.getKeyByIndex(i);
            let unlockOld = this._actEntranceUnlockInfo.getValueByIndex(i);
            if (!unlockOld) {
                let moduleId = ACTIVITY_ENTRANCE_MODULE[entrance];
                let unlockNow = UnlockMgr.Ins.checkPass(moduleId, false).allow;
                if (unlockNow) {
                    this._actEntranceUnlockInfo.setValue(entrance, unlockNow);
                    // 新解锁，刷新入口内所有活动红点
                    this._allActInfos.foreach((code, info) => {
                        let actEntrance = this.getActEntranceByCode(code);
                        if (actEntrance !== -1 && actEntrance === entrance) {
                            NoticeMgr.Ins.updateNotice(NoticeType.ALL_ACTIVITY[code], code);
                        }
                    });
                }
            }
        }
    }

    private _updateActUnlockInfo(): void {
        for (let i = 0; i < this._actUnlockInfo.length; ++i) {
            let code = this._actUnlockInfo.getKeyByIndex(i);
            let unlockOld = this._actUnlockInfo.getValueByIndex(i);
            if (!unlockOld) {
                let moduleId = this.getActivityModuleId(code);
                let unlockNow = UnlockMgr.Ins.checkPass(moduleId, false).allow;
                if (unlockNow) {
                    this._actUnlockInfo.setValue(code, unlockNow);
                    // 新解锁，刷新活动红点
                    NoticeMgr.Ins.updateNotice(NoticeType.ALL_ACTIVITY[code], code);
                }
            }
        }
    }

    addClientTypeCode() {
        //这些活动对于客户端是完全一致的 但对于服务端不是
        // ActivityConfig.Ins.addTypeCode(EActivityType_Activity_Enum.FlashCapsuleRace, EActivityType_Activity_Enum.FlashCapsuleHigh)
    }

    onHangUpInfoUpdate() {
        NoticeMgr.Ins.updateNotice(NoticeType.ALL_ACTIVITY[EActivityType_Activity_Enum.HangUpSystemWarOrder], EActivityType_Activity_Enum.HangUpSystemWarOrder)
    }

    onLevelUp() {
        NoticeMgr.Ins.updateNotice(NoticeType.ALL_ACTIVITY[EActivityType_Activity_Enum.LevelReward], EActivityType_Activity_Enum.LevelReward)
    }

    getTaskCurProgress(taskType: number, config: any, keyList: any) {
        switch (taskType) {
            default:
                for (let index in keyList) {
                    let item = keyList[index]
                    if (item.taskType == taskType) {
                        return item.key
                    }
                }
                break
        }
    }

    private bagItemUpdate() {
        NoticeMgr.Ins.updateNotice(NoticeType.ALL_ACTIVITY[EActivityType_Activity_Enum.MoonCakeEating], EActivityType_Activity_Enum.MoonCakeEating)
    }

    public addTriggerGiftsPlayerlevel(uuids: string[]) {
        uuids.forEach(e => {
            this.triggerUuidsPlayerLevel.push(e)
        })
    }
    public addTriggerGiftsHero(uuids: string[]) {
        uuids.forEach(e => {
            this.triggerUuidsHero.push(e)
        })
    }

    private needShowTriggerGifts() {
        return this.triggerUuidsHero.length > 0 || this.triggerUuidsPlayerLevel.length > 0
    }

    private showTriggerGifts() {
        if (this.triggerUuidsHero.length > 0) {
            this.openViewByCode(EActivityType_Activity_Enum.TriggerGifts, { uuid: this.triggerUuidsHero[0] })
            this.triggerUuidsHero = []
            this.triggerUuidsPlayerLevel = []
        } else if (this.triggerUuidsPlayerLevel.length > 0) {
            this.openViewByCode(EActivityType_Activity_Enum.TriggerGifts, { uuid: this.triggerUuidsPlayerLevel[0] })
            this.triggerUuidsPlayerLevel = []
        }
    }

    /**获取活动对应模块id */
    public getActivityModuleId(code: EActivityType_Activity_Enum): number {
        return code + 100000;
    }

    /**活动获取奖励接口 */
    public getCommonReward(c2s: GetCommonReward_Activity_C2S, arg?: object): void {
        if (!arg) arg = {};
        // @ts-ignore
        if (!arg.code) arg.code = c2s.code;
        // @ts-ignore
        if (!arg.jsonArgs) arg.jsonArgs = c2s.jsonArgs;
        ActivityProxy.Ins.GetCommonRewardRequest(c2s, [arg]);
    }

    /**活动通用操作接口 */
    public doCommonOperation(c2s: DoCommonOperation_Activity_C2S, arg?: object): void {
        if (!arg) arg = {};
        // @ts-ignore
        if (!arg.code) arg.code = c2s.code;
        // @ts-ignore
        if (!arg.jsonArgs) arg.jsonArgs = c2s.jsonArgs;
        ActivityProxy.Ins.DoCommonOperationRequest(c2s, [arg]);
    }

    /**展示需要解锁弹出的活动 */
    private _showUnlockActivity(): void {
        for (let code of this._unlockShowActivity) {
            if (this._unlockShowedActivity.indexOf(code) === -1 && this.isOpen(code)) {
                // isOpen已经判断过解锁信息了，这里直接弹出即可
                this._unlockShowedActivity.push(code);
                UserCacheMgr.Ins.saveData(this.UnlockShowedActivityCacheStr, this._unlockShowedActivity);
                // 若多个活动同时解锁，需保证界面互斥，否则会打开多个
                this.openViewByCode(code);
            }
        }
    }

    /**获取活动所在入口，没有则返回-1 */
    public getActEntranceByCode(code: EActivityType_Activity_Enum): number {
        let vo = ActivityConfig.Ins.getActivityImg(code);
        if (vo && vo.inList && vo.entrance) {
            return vo.entrance;
        }
        return -1;
    }

    public isViewHasOpen(code: EActivityType_Activity_Enum) {
        let entrance = this.getActEntranceByCode(code)
        let config = ActivityConfig.Ins.getConfig(code);
        if (entrance > 0) {
            let view = UIMgr.Ins.getView(ActEntranceView) as ActEntranceView
            if (view) {
                return view.isOpen(config.view)
            }
        } else {
            return UIMgr.Ins.isOpen(config.view)
        }
    }


    private _onPassDay(isPassDay: boolean) {

        if (isPassDay) {
            this._allActInfos.foreach((code, info) => {
                let config = ActivityConfig.Ins.getConfig(code)
                if (config && config.moduleInfo?.onPassDay) {
                    config.moduleInfo.onPassDay(code)
                }
            })
            let needCloseCode = []
            this._allActInfos.foreach((code, info) => {
                if (!this.isOpen(code)) {
                    needCloseCode.push(code)
                }
            })
            this._allActInfos.clear()
            this._allActDatas.clear()
            needCloseCode.forEach(code => {
                let entrance = this.getActEntranceByCode(code);
                if (entrance !== -1) {
                    if (UIMgr.Ins.isOpen(ActEntranceView))
                        UIMgr.Ins.close(ActEntranceView);
                } else {
                    let config = ActivityConfig.Ins.getConfig(code);
                    if (config && config.view) {
                        if (UIMgr.Ins.isOpen(config.view))
                            UIMgr.Ins.close(config.view);
                    }
                }
            })
            this.onNewDayGettingData = true
            ActivityProxy.Ins.GetActivityListRequest([])
        } else {
            //TODO 后续整改
            let codes = new List<number>()
            this._allActInfos.foreach((code, info) => {
                if (this.isOpen(code)) {
                    codes.push(code)
                }
            })
            ActivityProxy.Ins.GetCommonActivityInfoListRequest({
                codes: codes
            }, [])
        }


    }



    public updateGameClubData(params: number[][]) {
        let info = this.getInfo(EActivityType_Activity_Enum.GameCommunityTask)
        let data = this.getData(EActivityType_Activity_Enum.GameCommunityTask)
        if (!info || !data) return

        let tasks: {
            taskSubType: number,
            targeted: boolean,
            code: number,
            dt: boolean,
            key: number,
        }[] = data.tasks || []
        let finalParams = []
        params.forEach(e => {
            let taskSubType = e[0]
            let key = e[1]
            let task = tasks.length && tasks.find(t => {
                return t.taskSubType == taskSubType
            })
            if (taskSubType == TaskSubType_Task_Enum.ActivityGameCommunitySignIn) {
                if (!task || !task.dt) {
                    let likeKeys = params.filter(e => {
                        return e[0] == TaskSubType_Task_Enum.ActivityGameCommunityLike
                    })[0]
                    let likeKey = likeKeys && likeKeys[1] || 0
                    if (likeKey >= 2 || !SDKMgr.Ins.getPerformConfig(PerformType.is4399xyx, false)) {
                        let curKey = task && task.key || 0
                        finalParams.push([taskSubType, curKey + 1])
                    }
                }
            } else {
                if (!task || task.key != key)
                    finalParams.push([taskSubType, key])
            }
        })
        if (finalParams.length > 0)
            ActivityModule.Ins.doCommonOperation({
                code: EActivityType_Activity_Enum.GameCommunityTask,
                jsonArgs: JSON.stringify({
                    progressList: finalParams,
                })
            })
    }

    private _gameClubNoticeTask() {
        let info = this.getInfo(EActivityType_Activity_Enum.GameCommunityTask)
        let data = this.getData(EActivityType_Activity_Enum.GameCommunityTask)
        if (!info || !data) return false

        let tasks: {
            taskSubType: number,
            targeted: boolean,
            code: number,
            dt: boolean,
            key: number,
        }[] = data.tasks || []

        let config = info.config

        for (let index in config[1]) {
            let item = config[1][index]
            let subType = item[3]
            if (subType != TaskSubType_Task_Enum.ActivityGameCommunitySignIn && subType != TaskSubType_Task_Enum.ActivityGameCommunitySubscribe
                && subType != TaskSubType_Task_Enum.ActivityGameCommunitySubscribe && subType != TaskSubType_Task_Enum.ActivityGameCommunityAddProcedure) {
                let code = item[0]
                let condition = item[1]

                let key = 0
                tasks.length && tasks.forEach(e => {
                    if (e.taskSubType == subType) {
                        key = e.key
                    }
                })

                let status = REWARD_STATUS.UNAVAILABLE
                if (key >= condition[0])
                    status = REWARD_STATUS.AVAILABLE
                if (tasks.length && tasks.findIndex(e => {
                    return e.taskSubType == subType && e.code == code && e.targeted
                }) >= 0) {
                    status = REWARD_STATUS.RECEIVED
                }
                //可完成就算
                if (status != REWARD_STATUS.RECEIVED) return true
            }
        }
        return false
    }


    private _gameClubNoticeSign() {
        let info = this.getInfo(EActivityType_Activity_Enum.GameCommunityTask)
        let data = this.getData(EActivityType_Activity_Enum.GameCommunityTask)
        if (!info || !data) return false

        let tasks: {
            taskSubType: number,
            targeted: boolean,
            code: number,
            dt: boolean,
            key: number,
        }[] = data.tasks || []

        let config = info.config

        for (let index in config[1]) {
            let item = config[1][index]
            let subType = item[3]
            if (subType == TaskSubType_Task_Enum.ActivityGameCommunitySignIn) {
                let code = item[0]
                let condition = item[1]

                let key = 0
                let hasSignToday = true
                tasks.length && tasks.forEach(e => {
                    if (e.taskSubType == subType) {
                        key = e.key
                        if (!e.targeted && !e.dt)
                            hasSignToday = false
                    }
                })
                if (!hasSignToday) return true

                let status = REWARD_STATUS.UNAVAILABLE
                if (key >= condition[0])
                    status = REWARD_STATUS.AVAILABLE
                if (tasks.length && tasks.findIndex(e => {
                    return e.taskSubType == subType && e.code == code && e.targeted
                }) >= 0) {
                    status = REWARD_STATUS.RECEIVED
                }

                if (status == REWARD_STATUS.AVAILABLE) return true
            }
        }
        return false

    }

    /**
     * 战斗相关
     */

    private _onBattleEndReturn7(): void {
        this.isOpen(EActivityType_Activity_Enum.ExtremeBattle)
    }

    /**
     * 获取万圣节PVE挑战奖励数据
     * code = 27 // 极限挑战
     */
    public getShowRewardList(code: number) {
        let dataList: Array<RankShowRewardDataInfo> = [];

        let data = ActivityModule.Ins.getData(code);
        let info = ActivityModule.Ins.getInfo(code);
        let curCycle = data.curCycle || 1;
        let config = info.config[1];
        config[0][1] && config[0][1].forEach(item => {
            let rewards: Array<{ code: number; type: number; num: number }> = [];
            item[3].forEach((loader) => {
                let rewardTemp: { code: number; type: number; num: number } = { code: loader[1], type: loader[0], num: loader[2] };
                rewards.push(rewardTemp);
            });
            let data: RankShowRewardDataInfo = {
                targetDesc: i18n`第${item[0]}层`,
                rewards: rewards,
                additionData: { id: item[0] },
                isReceive: false,
            };
            dataList.push(data);
        });
        dataList.sort((itemA, itemB) => {
            return itemA.additionData.id - itemB.additionData.id;
        })
        return dataList;
    }


    private _onShow() {
        setTimeout(() => {
            let _window: any = window
            if (_window && _window.onShowQuery && _window.onShowQuery[ON_SHOW_DATA_TYPE.QQGift]) {
                UIMgr.Ins.open(ActView36_1, UILayerType.View)
            }
        }, 0);
    }

    private _onViewClose(target: UIMgr, args: [string]) {
        let className = args[0];
        if (this.act342ConfirmRedCodes.length && className == ClassUtils.getClassName(ActEntranceView)) {
            this.act342ConfirmRedCodes.forEach((code) => {
                this._confirmAct342Red(code);
            })
            this.act342ConfirmRedCodes.length = 0;
        }
    }

    private _confirmAct342Red(code: number): void {
        let data: Act342DataType = this.getData(code);
        let info = this.getInfo(code);
        if (!info || !data) return;

        let config: Act342ConfigType = info.config;
        let curAllPlayerBuyNum = data.buyCount ?? 0;
        let cacheData = new List<number>();
        config[1].forEach((rmbGift) => {
            if (curAllPlayerBuyNum >= rmbGift[4]) {
                let giftCode = rmbGift[0];
                cacheData.push(giftCode);
            }
        });
        UserCacheMgr.Ins.saveData(`Act342Red_${code}`, cacheData);
        NoticeMgr.Ins.updateNotice(NoticeType.ALL_ACTIVITY[code], code);
    }


    public showHelp(code: number, worldPos: cc.Vec2) {
        let c = ActivityElementLO.get(code)
        let content = ""
        if (c) {
            content = c.help
        } else {
            let typeCode = this.getInfo(code)?.typeCode
            if (typeCode) {
                let c = ActivityElementLO.get(typeCode)
                if (c) {
                    content = c.help
                }
            }
        }
        if (content) {
            let vo = {
                content: JSON.parse(content),
                worldPos: worldPos,
            }
            UIMgr.Ins.open(CommonRulerHelperView, UILayerType.Tooltip, vo)
        } else {
            PopMgr.Ins.show(i18n("找不到对应说明配置"));
        }
    }

    /**
     * 弹出任务进度提示
     * @param code
     * @param codeArrBeforeDataUpdate
     * @returns
     */
    public showTaskPop(code: number, codeArrBeforeDataUpdate: List<number>, keyTmp: Dictionary<number, Dictionary<number, number>>) {
        if (ActivityModule.Ins.actDataUpdateTime.getValue(code) <= 1 || !UnlockMgr.Ins.checkPass(MODULE_Common_Enum.Activity, false).allow) {
            return;
        }

        let data: { tasks: ActTaskType[] } = ActivityModule.Ins.getData(code);
        let info: ActivityInfo = ActivityModule.Ins.getInfo(code);
        if (!data || !info) {
            return
        }

        let content: [number, any[], number[]] = info.config;

        // 进度有变化的任务
        let keyChangeTypeList = new List<number>();
        // 预处理任务数据
        let actTaskDic = new Dictionary<number, ActTaskType>();

        if (data.tasks?.length > 0) {
            data.tasks.forEach((taskTmp: ActTaskType) => {
                actTaskDic.add(taskTmp.code, taskTmp);

                // 记录进度有变化的任务类型
                let keyDic = keyTmp.getValue(taskTmp.taskSubType);
                if (keyDic) {
                    let originKey = keyDic.getValue(taskTmp.code);
                    if (originKey >= 0 && originKey != taskTmp.key && !keyChangeTypeList.contains(taskTmp.taskSubType) && this.ActivityTipsTaskSubType.indexOf(taskTmp.taskSubType) != -1) {
                        keyChangeTypeList.add(taskTmp.taskSubType);
                    }
                }
            });
        }

        if (keyChangeTypeList.length == 0) {
            // 没有进度变化
            return;
        }


        // TODO 月度达标，一个标志里面有多种type的任务，临时这样处理
        let taskTypeNumRecord = new List<number>();
        content[1].forEach((cfgInfo: any[]) => {
            let taskSubType = cfgInfo[3];
            if (!taskTypeNumRecord.contains(taskSubType)) {
                taskTypeNumRecord.add(taskSubType);
            }
        });


        let perRoundMax = 0;

        if (taskTypeNumRecord.length == 1) {
            // 每轮多少个
            let allRoundCount = info.config[0];
            // 每轮最大值
            perRoundMax = info.config[1][info.config[1].length / allRoundCount - 1][1][0];
        } else {

        }

        // 是否需要显示完成状态
        let isShowAchieve = false;
        for (let i = 0, len = content[1].length; i < len; i++) {
            let contentTmp: [number, number[], number[][], number, string] = content[1][i];
            let actCode = contentTmp[0];
            let act10TaskTypeTmp = actTaskDic.getValue(actCode);

            if (act10TaskTypeTmp && codeArrBeforeDataUpdate.indexOf(actCode) == -1 && keyChangeTypeList.contains(act10TaskTypeTmp.taskSubType)) {
                let actCfg: ActivityImgLO | SActivityImg_Activity_S2C = ActivityConfig.Ins.getActivityImg(code);

                let vo = PoolMgr.Ins.impl(TaskAchievePopInfoVo);
                vo.titleStr = JSON.parse(actCfg.des_title)?.[0] ?? "---";
                vo.descStr = contentTmp[4];
                vo.code = code;
                vo.popType = TaskPopType.Activity;
                vo.jumpCode = code;
                vo.maxValue = contentTmp[1][0];
                vo.curValue = act10TaskTypeTmp.key;

                if (taskTypeNumRecord.length > 1) {
                    perRoundMax = vo.maxValue;
                }

                if (vo.curValue > vo.maxValue) {
                    // 完成了，先插入完成的提示
                    vo.curValue = vo.maxValue = contentTmp[1][0] % perRoundMax == 0 ? perRoundMax : contentTmp[1][0] % perRoundMax;
                    TaskModule.Ins.showPop(vo);
                    isShowAchieve = true;
                } else {
                    if (isShowAchieve) {
                        vo.delayTime = 1000;
                    }
                    vo.maxValue = contentTmp[1][0] % perRoundMax == 0 ? perRoundMax : contentTmp[1][0] % perRoundMax;
                    vo.curValue = act10TaskTypeTmp.key % perRoundMax == 0 ? perRoundMax : act10TaskTypeTmp.key % perRoundMax;
                    TaskModule.Ins.showPop(vo);

                    keyChangeTypeList.remove(act10TaskTypeTmp.taskSubType);
                }

                if (keyChangeTypeList.length == 0) {
                    break;
                }
            }
        }


    }


    private _onGetVoidDugeonInfoRResponse() {
        NoticeMgr.Ins.updateNotice(NoticeType.ALL_ACTIVITY[EActivityType_Activity_Enum.VoidDungeon], EActivityType_Activity_Enum.VoidDungeon)
    }

    // public addItemListen(itemCodes: number[], activityCode: number) {
    //     itemCodes.forEach(code => {
    //         let value = this._itemListenMap.getValue(code)
    //         if (!value) {
    //             value = []
    //             this._itemListenMap.setValue(code, value)
    //         }
    //         if (value.indexOf(activityCode) < 0) {
    //             value.push(activityCode)
    //         }
    //     })
    // }


    // removeItemListen(itemCodes: number[], activityCode: number) {
    //     itemCodes.forEach(code => {
    //         let value = this._itemListenMap.getValue(code)
    //         if (!value) {
    //             return
    //         }
    //         if (value.indexOf(activityCode) >= 0) {
    //             let index = value.indexOf(activityCode)
    //             value.splice(index, 1)
    //         }
    //     })
    // }

    // private _onItemUpdate(source: any, args: any[]) {
    //     let itemCode = args[0]
    // }


    /** 获取是否购买了月卡 */
    public get haveMonthCard(): boolean {
        let code = EActivityType_Activity_Enum.MonthCard;
        let info = ActivityModule.Ins.getInfo(code);
        let data = ActivityModule.Ins.getData(code);
        let infoContent = JSON.parse(info.content);

        let buyDt = data.buyDt;
        let time = infoContent[1];

        //当前时间
        let serverTime = TimerManager.Ins.getServerTime(false);
        //买的时间
        let date = new Date(GameMgr.Ins.changeLocalTime(buyDt) * 1000);
        date.setHours(0, 0, 0);
        let reallyTime = Math.floor(date.getTime() / 1000);
        //已经购买了几天
        let passDay = Math.floor((serverTime - reallyTime) / (24 * 60 * 60));

        return buyDt && time > passDay;

    }

}