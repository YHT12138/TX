import { ToyMakerEntryLO } from "../../config/ToyMakerEntryLO";
import { ToyMakerGradeLO } from "../../config/ToyMakerGradeLO";
import { JumpMgr } from "../../core/manager/JumpMgr";
import { TimerManager } from "../../core/manager/TimerManager";
import { UIMgr } from "../../core/manager/UIMgr";
import { UnlockMgr } from "../../core/utils/UnlockMgr";
import { List } from "../../extension/basecore/List";
import { MVCRegister } from "../../extension/basecore/MVCRegister";
import { RefClass } from "../../extension/basecore/RefDecorator";
import { BaseModule } from "../../extension/module/BaseModule";
import { UILayerType } from "../../extension/view/types/UILayerType";
import { MODULE_Common_Enum } from "../../proxy/proto/CommonProto";
import { SToyMaker_ToyMaker_S2C } from "../../proxy/proto/ToyMakerProto";
import { ToyMakerProxy } from "../../proxy/proxy/ToyMakerProxy";
import { BagModule } from "../bag/BagModule";
import { ItemChangeListener } from "../bag/ItemListener";
import { HangUpModule } from "../hangup/HangUpModule";
import { HangUpModuleEventType } from "../hangup/HangUpModuleEventType";
import { NoticeMgr } from "../notice/NoticeMgr";
import { NoticeType } from "../notice/NoticeType";
import { ToyMakerView } from "./ToyMakerView";
import { ToyMakerEventType } from "./types/ToyMakerEventType";




@RefClass
@MVCRegister
export class ToyMakerModule extends BaseModule<ToyMakerEventType> {

    private static m_Ins: ToyMakerModule;
    public static get Ins(): ToyMakerModule {
        if (!this.m_Ins) {
            this.m_Ins = new ToyMakerModule();
        }
        return this.m_Ins;
    }
    /**是否已请求过模块数据 */
    private _requiredModuleData: boolean;

    private _toyMakerL1 = new List<SToyMaker_ToyMaker_S2C>();

    private _toyMakerL2 = new List<SToyMaker_ToyMaker_S2C>();

    onLoad(): void {
    }


    onEnterGame(): void {


        this.challageInfo()
        JumpMgr.Ins.addModuleJumpConfig(MODULE_Common_Enum.ToyMaker, this.jumpToHighGashaView);

        NoticeMgr.Ins.setChildType(NoticeType.GashaponAndTormaker, NoticeType.LivingRoomMenu);
        NoticeMgr.Ins.setChildType(NoticeType.LivingRoomMenu, [NoticeType.toyMakerCommonRedpoint, NoticeType.toyMakerSeniorRedpoint, NoticeType.toyMakerGradeRewardRedpoint, NoticeType.toyMakerGradeRewardRedpoint_new])
        NoticeMgr.Ins.registerCB(NoticeType.toyMakerCommonRedpoint, this.toyMakerCommonRedpoint, this)
        NoticeMgr.Ins.registerCB(NoticeType.toyMakerSeniorRedpoint, this.toyMakerSeniorRedpoint, this)
        NoticeMgr.Ins.registerCB(NoticeType.toyMakerGradeRewardRedpoint, this.toyMakerGradeRewardRedpoint, this)
        NoticeMgr.Ins.registerCB(NoticeType.toyMakerGradeRewardRedpoint_new, this.toyMakerGradeRewardRedpoint_new, this)


        HangUpModule.Ins.addListener(HangUpModuleEventType.ChallengeInfoUpdate, this.challageInfo, this)

        // 监听道具变化
        ToyMakerEntryLO.store.foreach((code: number, cfg: ToyMakerEntryLO) => {
            BagModule.Ins.addItemListen(cfg.itemCosts.entites.get(0).code, this._updateRed, this);
        })

        this.decorateTimer()
    }

    private jumpToHighGashaView() {
        UIMgr.Ins.open(ToyMakerView, UILayerType.View)
    }


    private timer: NodeJS.Timer = undefined
    stopTimer() {
        if (this.timer) {
            clearInterval(this.timer);
            this.timer = undefined
        }
    }

    private decorateTimer() {
        this.stopTimer()
        let commonInfo = this.getCommonInfo();
        if (!commonInfo) return
        let isfree = commonInfo.cTimes > 0
        if (isfree) return
        let ti = JSON.parse(ToyMakerEntryLO.store.getValue(1).timesCosts)[1]

        this.timer = setInterval(() => {
            let leftTime = commonInfo.reTimesStartDt + ti - TimerManager.Ins.getServerTime()
            if (leftTime <= 0) {
                this.requestCommonInfo()
                this.stopTimer()
            }
        }, 1000)
    }


    onExitGame(): void {
        this.stopTimer()
        HangUpModule.Ins.removeListener(HangUpModuleEventType.ChallengeInfoUpdate, this.challageInfo, this)

        // 监听道具变化
        ToyMakerEntryLO.store.foreach((code: number, cfg: ToyMakerEntryLO) => {
            BagModule.Ins.removeItemListen(cfg.itemCosts.entites.get(0).code, this._updateRed, this);
        })
        this._requiredModuleData = false
        this._toyMakerL1.clear()
        this._toyMakerL2.clear()
    }

    onUpdateData(): void {
        // this._requiredModuleData = false
        // this.challageInfo()
    }

    /**
    * 关卡挑战解锁模块
    */
    challageInfo() {

        if (!this._requiredModuleData && UnlockMgr.Ins.checkPass(MODULE_Common_Enum.ToyMaker, false).allow) {
            this._requiredModuleData = true
            ToyMakerEntryLO.store.foreach((key, value) => {
                let entryCode = value.code;
                ToyMakerProxy.Ins.GetToyMakerInfoRequest({ entryCode: entryCode }, [])
            })
        }

    }


    /**请求普通抓取数据，用于倒计时结束 */
    requestCommonInfo() {
        let entryCode = 1;
        ToyMakerProxy.Ins.GetToyMakerInfoRequest({ entryCode: entryCode }, [])
    }



    updateToyMakerL(list: List<SToyMaker_ToyMaker_S2C>, args: any) {


        let type = list[0].code
        if (type == 1) {
            this._toyMakerL1 = list
            if (this._toyMakerL1[0].cTimes > 0) {
                this.dispatchEvent(ToyMakerEventType.timedEnd)
            }
            this.decorateTimer()
        }
        else if (type == 2) {
            this._toyMakerL2 = list
        }

        this.updateRedPoint()
    }

    /**风物志红点 */
    updateRedPoint() {

        [NoticeType.toyMakerCommonRedpoint, NoticeType.toyMakerSeniorRedpoint, NoticeType.toyMakerGradeRewardRedpoint, NoticeType.toyMakerGradeRewardRedpoint_new].forEach((value) => {

            NoticeMgr.Ins.updateNotice(value)
        })
    }

    getCommonInfo(): SToyMaker_ToyMaker_S2C {
        return this._toyMakerL1[0]
    }
    getSpecialInfo(): SToyMaker_ToyMaker_S2C {
        return this._toyMakerL2[0]
    }



    toyMakerCallBack(toyInfo: SToyMaker_ToyMaker_S2C, event: ToyMakerEventType, args?) {

        //更新数据
        if (toyInfo.code == 1) {
            //普通
            this._toyMakerL1.clear();
            this._toyMakerL1.push(toyInfo);
            this.decorateTimer()

        }
        else if (toyInfo.code == 2) {
            this._toyMakerL2.clear();
            this._toyMakerL2.push(toyInfo);
        }

        this.dispatchEvent(event, args);
        //NoticeMgr.Ins.updateNotice(NoticeType.LivingRoomMenu)
    }

    //普通红点
    toyMakerCommonRedpoint() {
        if (this._toyMakerL1.length <= 0) return
        if (this.getCommonInfo()?.cTimes > 0) return true
        // let config = ToyMakerEntryLO.get(1);
        // if (config.itemCosts.checkEnough()) return true
        return false
    }

    //高级红点
    toyMakerSeniorRedpoint() {
        // if (this._toyMakerL2.length <= 0) return
        // let config = ToyMakerEntryLO.get(2);
        // if (config.itemCosts.checkEnough()) return true
        return false
    }


    //积分奖励
    toyMakerGradeRewardRedpoint() {
        return false
        let toyMakerInfo = this.getCommonInfo()
        if (!toyMakerInfo) {
            return false
        }

        let dataGrade = toyMakerInfo.grade;
        let rewardList = toyMakerInfo.gradeTargeted ? toyMakerInfo.gradeTargeted : new List<number>();
        //加上之前消耗掉的才是总积分
        rewardList.forEach((value, index) => {
            let config = ToyMakerGradeLO.get(value);
            dataGrade += config.grade
        })

        //找到自己要去领取的那个档位

        let levelConfig: ToyMakerGradeLO = null
        //找到自己要领取的档位
        ToyMakerGradeLO.store.foreach((key, value, index) => {
            if (levelConfig) return
            if (value.entryCode == 1) {
                let configGrade = value.code
                if (rewardList.contains(configGrade)) return
                levelConfig = value

            }

        })
        ///没有可以领取的了
        if (!levelConfig) return false

        //判断总积分和要领取的档位要求
        return dataGrade >= levelConfig.grade
    }


    toyMakerGradeRewardRedpoint_new() {
        return false
        let toyMakerInfo = this.getSpecialInfo()
        if (!toyMakerInfo) {
            return false
        }
        let dataGrade = toyMakerInfo.grade;
        let rewardList = toyMakerInfo.gradeTargeted ? toyMakerInfo.gradeTargeted : new List<number>();
        //加上之前消耗掉的才是总积分
        rewardList.forEach((value, index) => {
            let config = ToyMakerGradeLO.get(value);
            dataGrade += config.grade
        })

        //找到自己要去领取的那个档位

        let levelConfig: ToyMakerGradeLO = null
        //找到自己要领取的档位
        ToyMakerGradeLO.store.foreach((key, value, index) => {
            if (levelConfig) return
            if (value.entryCode == 2) {
                let configGrade = value.code
                if (rewardList.contains(configGrade)) return
                levelConfig = value

            }

        })
        ///没有可以领取的了
        if (!levelConfig) return false

        //判断总积分和要领取的档位要求
        return dataGrade >= levelConfig.grade
    }


    // 更新红点
    _updateRed(target: ItemChangeListener, args: [number]) {
        NoticeMgr.Ins.updateNotice(NoticeType.toyMakerCommonRedpoint)
        NoticeMgr.Ins.updateNotice(NoticeType.toyMakerSeniorRedpoint)
    }

}