import { TimerManager } from "../../../core/manager/TimerManager";
import { UIMgr } from "../../../core/manager/UIMgr";
import { UserCacheMgr } from "../../../core/userCache/UserCacheMgr";
import { UILayerType } from "../../../extension/view/types/UILayerType";
import { EActivityType_Activity_Enum } from "../../../proxy/proto/ActivityProto";
import { ActivityModule } from "../ActivityModule";
import { ActivityConfigInterface } from "../base/ActivityConfigInterface";
import { RegisterActConfig } from "../RegisterActConfig";
import { ActView405 } from "../view/ActView405";
import { ActView405JumpView } from "../view/ActView405JumpView";

@RegisterActConfig(EActivityType_Activity_Enum.ConsumerReward2)
export class ActConfig405 implements ActivityConfigInterface {
    code = EActivityType_Activity_Enum.ConsumerReward2;
    view = ActView405;

    moduleInfo = {
        isOpen: (code: EActivityType_Activity_Enum) => {
            return this.isActOpen(undefined)
        },
        noticeFunc: (code: number) => {
            return this.redFunc(code, undefined)
        },

        onDataUpdate: (code: number, oldData: any, newData: any) => {
            if (!oldData) {
                let data = newData
                //选择后，第一次登录，如果有可以领取的，也打开界面
                if (data && data.consumerRewardType) {
                    if (this.redFunc(code, data)) {
                        this.open_commond(code)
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
            if (data.consumerRewardType != undefined) {
                this.open_commond(code)
            }
        },
    }

    /**打开的实际操作 */
    open_commond(code) {
        if (UIMgr.Ins.isOpen(ActView405JumpView) || !this.isActOpen(undefined)) {
            return
        }
        let orderCode: any = UserCacheMgr.Ins.getBaseTypeData(code + '_JUMP_TOAST') || 0
        if (orderCode == 0) {
            UIMgr.Ins.open(ActView405JumpView, UILayerType.View, { code: this.code })
            UserCacheMgr.Ins.saveBaseTypeData(code + '_JUMP_TOAST', 1)
        }
    }


    /**判断活动是否开启 */
    isActOpen(newData): boolean {
        let info = ActivityModule.Ins.getInfo(this.code);
        let data = newData ?? ActivityModule.Ins.getData(this.code);
        if (!info || !data) return false;
        let openDay = TimerManager.Ins.getServerOpenDays()
        let content = JSON.parse(info.content)
        //第N天客户端解锁的条件
        if (openDay + 1 <= content[1][0][4]) {
            return false
        }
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