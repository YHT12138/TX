/**
 * 新达标，当轮次结束弹出新的达标选择
 */

import { ActivityImgLO } from "../../../config/ActivityImgLO"
import { TimerManager } from "../../../core/manager/TimerManager"
import { UIMgr } from "../../../core/manager/UIMgr"
import { UserCacheMgr } from "../../../core/userCache/UserCacheMgr"
import { PoolMgr } from "../../../extension/pool/PoolMgr"
import { UILayerType } from "../../../extension/view/types/UILayerType"
import { EActivityType_Activity_Enum, SActivityImg_Activity_S2C } from "../../../proxy/proto/ActivityProto"
import { NoticeMgr } from "../../notice/NoticeMgr"
import { NoticeType } from "../../notice/NoticeType"
import { TaskModule } from "../../task/TaskModule"
import { TaskAchievePopInfoVo, TaskPopType } from "../../task/Vos/TaskAchievePopInfoVo"
import { ActivityConfig } from "../ActivityConfig"
import { ActivityModule } from "../ActivityModule"
import { ActivityConfigInterface } from "../base/ActivityConfigInterface"
import { RegisterActConfig } from "../RegisterActConfig"
import { ActivityModuleEventType } from "../types/ActivityModuleEventType"
import { ActView352, ActView352Data } from "../view/352/ActView352"
import { ActView352JumpView } from "../view/352/ActView352JumpView"

@RegisterActConfig(EActivityType_Activity_Enum.ConsumerReward)
export class ActConfig352 implements ActivityConfigInterface {
    code = EActivityType_Activity_Enum.ConsumerReward
    view = ActView352

    private _lastKey: number = 0;
    private _lastRound: number = 0;


    moduleInfo = {
        isOpen: (code: EActivityType_Activity_Enum) => {
            return this.isActOpen(undefined)
        },
        noticeFunc: (code: number) => {
            return this.redFunc(code, undefined)
        },

        onDataUpdate: (code: number, oldData: any, newData: any) => {
            let config = ActivityModule.Ins.getInfo(code).config;

            if (!oldData) {
                let data = newData
                //选择后，第一次登录，如果有可以领取的，也打开界面
                if (data && data.consumerRewardType) {
                    if (this.redFunc(code, data)) {
                        this.open_commond()
                    }
                }
                this._lastKey = 0;
                this._lastRound = 1;
                if (config && data?.consumerRewardType) {
                    let consumerRewardType = data.consumerRewardType;
                    let key = data.totalGrade ?? 0;
                    let taskConfig = config[0][consumerRewardType - 1][1][0];
                    let maxKey: number = taskConfig[1][0];
                    this._lastRound = Math.floor(key / maxKey) + 1;
                }
            } else {
                let config = ActivityModule.Ins.getInfo(code).config;

                if (config && newData?.consumerRewardType) {
                    let consumerRewardType = newData.consumerRewardType;
                    let maxRound = config[2][consumerRewardType - 1];
                    let key = newData.totalGrade ?? 0;
                    if (this._lastKey != key && this._lastRound <= maxRound) {
                        let taskConfig = config[0][consumerRewardType - 1][1][0];
                        let maxKey: number = taskConfig[1][0];
                        let desc: string = taskConfig[4];
                        let actCfg: ActivityImgLO | SActivityImg_Activity_S2C = ActivityConfig.Ins.getActivityImg(code);

                        let vo = PoolMgr.Ins.impl(TaskAchievePopInfoVo);
                        vo.titleStr = JSON.parse(actCfg.des_title)?.[0] ?? "---";
                        vo.descStr = desc;
                        vo.code = code;
                        vo.popType = TaskPopType.Activity;
                        vo.jumpCode = code;
                        vo.maxValue = maxKey;
                        vo.curValue = key % maxKey;

                        if (key >= maxKey * this._lastRound) {
                            vo.curValue = maxKey;
                            this._lastRound = Math.floor(key / maxKey) + 1;
                        }

                        TaskModule.Ins.showPop(vo);

                        this._lastKey = key;
                    }
                }
            }
            return newData
        },


        afterDataUpdate: (code: EActivityType_Activity_Enum, newData: any) => {
            let info = ActivityModule.Ins.getInfo(code);
            let data = ActivityModule.Ins.getData(code);
            if (!info || !data) return
            //这里代表活动开启，直接打开跳转界面
            if (data.consumerRewardType != undefined && data.consumerRewardType == 0) {
                this.open_commond()
            }
        },
    }

    /**弹出3选一界面 */
    openJumpView(args, args1) {
        //判断今天是否弹出过
        let info = ActivityModule.Ins.getInfo(this.code);
        let data = ActivityModule.Ins.getData(this.code);
        if (!info || !data) return
        //选过了直接跳过
        if (data.consumerRewardType) return
        let bindCode = info.config[0]
        if (bindCode != args1[0]) return
        if (!this.isActOpen(undefined)) return
        this.open_commond()
    }

    /**打开的实际操作 */
    open_commond() {
        if (UIMgr.Ins.isOpen(ActView352JumpView)) {
            return
        }
        let orderCode: any = UserCacheMgr.Ins.getData("Act352") || 0
        let pass = false
        if (orderCode && orderCode.time) {
            let cur = TimerManager.Ins.getServerTime();
            let saveTime = orderCode.time
            let day = Math.floor((cur - saveTime) / (60 * 60 * 24))
            if (day >= 1) {
                pass = true
            }
        }
        if (orderCode == 0 || pass) {
            UIMgr.Ins.open(ActView352JumpView, UILayerType.View, this.code)
            let cur = TimerManager.Ins.getServerTime(false);
            let date = new Date(cur * 1000)
            date.setHours(0, 0, 0)
            let save = Math.floor(date.getTime() / 1000)
            UserCacheMgr.Ins.saveData("Act352", { time: save })
        }

    }


    /**判断活动是否开启 */
    isActOpen(newData): boolean {
        let info = ActivityModule.Ins.getInfo(this.code);
        let data = newData ?? ActivityModule.Ins.getData(this.code);
        if (!info || !data) return false;
        return data.consumerRewardType != undefined
    }




    redFunc(code: number, newData) {
        if (this.isActOpen(newData)) {
            let info = ActivityModule.Ins.getInfo(code);
            let data = newData ?? ActivityModule.Ins.getData(code);
            if (!info || !data) return false;
            if (data.consumerRewardType == undefined) {
                return false;
            }

            //开启但是没有选，给红点提示
            if (data.consumerRewardType != undefined && data.consumerRewardType == 0) {
                return true
            }
            else {
                //选了，判断任务有没有可以领取的
                let targeted = data.tasks;
                let targetLength = Object.keys(targeted).length;
                if (targetLength == 0) {
                    targeted = [];
                }
                let findInfoByCode: {} = {};
                for (let j = 0; j < targeted.length; j++) {
                    let temp = targeted[j];
                    findInfoByCode[temp.code] = temp;
                }
                let config = info.config[0][data.consumerRewardType - 1][1]
                let find = false;
                for (let i = 0; i < config.length; i++) {
                    let configItem = config[i];
                    let dataItem = findInfoByCode[configItem[0]] ? findInfoByCode[configItem[0]] : null;
                    let targetNum = configItem[1][0];
                    if (dataItem && dataItem.key >= targetNum && !dataItem.targeted) {
                        find = true;
                        break;
                    }
                }
                return find;
            }
        }
        else {
            return false
        }
    }

}
