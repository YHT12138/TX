/*
 * @Descripttion: 通用活动任务界面
 * @version: 
 * @Author: yf
 * @Date: 2021-11-22 13:57:56
 * @LastEditors: yf
 * @LastEditTime: 2022-06-17 15:33:42
 */
import { ScrollerListComponent } from "../../../component/ui/list/ScrollerListComponent";
import { REWARD_STATUS } from "../../../core/constant/ClientEnum";
import { GeneralConfig } from "../../../core/constant/GeneralConfig";
import { JumpMgr } from "../../../core/manager/JumpMgr";
import { PopMgr } from "../../../core/popMessage/PopMgr";
import { RefClass } from "../../../extension/basecore/RefDecorator";
import { GameSprite } from "../../../extension/game/GameSprite";
import { ActivityProxy } from "../../../proxy/proxy/ActivityProxy";
import { ActivityConfig } from "../ActivityConfig";
import { ActivityModule } from "../ActivityModule";
import { ActivityBaseView } from "../base/ActivityBaseView";
import { ActivityDataItem } from "../base/ActivityDataItem";
import { ActivityModuleEventType } from "../types/ActivityModuleEventType";


@RefClass
export class ActCommonTaskView extends ActivityBaseView {
    private _img_viewBg: GameSprite;
    private _lb_time: cc.Label;
    private _list: ScrollerListComponent<ActivityDataItem>;
    private _lb_extTip: cc.Label;

    public constructor() {
        super()
        this.skinName = `activity/prefabs/ActListSubView`
    }

    init(root: cc.Node) {
        super.init(root)
        this._img_viewBg = this.ResBase.getComponent("img_viewBg", GameSprite);
        this._lb_time = this.ResBase.getComponent("lb_time", cc.Label);
        this._list = this.ResBase.getComponent("list", ScrollerListComponent);
        this._lb_extTip = this.ResBase.getComponent("lb_extTip", cc.Label);
    }

    public updateView(params?: any) {
        super.updateView(params)
        let arr: ActivityDataItem[] = this.getDataList()
        this._list.dataProvider = arr

        this.decorateTitleImg(this._img_viewBg)
        this.decorateTimer(this._lb_time)
    }

    public getDataList() {
        let info = this.info
        let data = this.data
        if (!info || !data) return []

        let dataList: ActivityDataItem[] = []
        let config = info.config
        let targeted = data.targeted
        if (!targeted[0]) targeted = []
        let keyList = data.keyList
        let type2progress = {}

        let ImgConfig = ActivityConfig.Ins.getActivityImg(this.code)
        let allRoundCount = ImgConfig && ImgConfig.rotation || 1
        let min = 0
        let max = 9999999
        let finishRound = 0
        let curRound = 0
        if (allRoundCount != 1) {
            let oneRoundItemCount = config.length / allRoundCount
            for (let j = 1; j <= allRoundCount; j++) {
                let index = j * oneRoundItemCount - 1
                let item = config[index]
                let key = item[1]
                let taskType = item[3]
                let taskConfig = item[4]
                let progress = type2progress[taskType] ?? ActivityModule.Ins.getTaskCurProgress(taskType, taskConfig, keyList)
                type2progress[taskType] = progress

                if (progress >= key) {
                    finishRound++
                    if (targeted.length > index) {
                        curRound++
                        min = key
                    } else {
                        max = key
                        break;
                    }
                } else {
                    max = key
                    break;
                }
            }
            if (curRound >= allRoundCount) {
                curRound = allRoundCount - 1
                min = config[config.length - oneRoundItemCount - 1] && config[config.length - oneRoundItemCount - 1][1] || 0
                max = config[config.length - 1][1]
            }
        }

        for (let index in config) {
            let item = config[index]
            let id = item[0]
            let key = item[1]
            if (allRoundCount != 1 && (key <= min || key > max)) continue
            let rewards = GeneralConfig.convertRewardList(item[2])
            let taskType = item[3]
            let taskConfig = item[4]
            let jumpCode = item[5]
            let title = item[6] || i18n("标题未配置")
            let progress = type2progress[taskType] ?? ActivityModule.Ins.getTaskCurProgress(taskType, taskConfig, keyList)
            type2progress[taskType] = progress
            let status = REWARD_STATUS.NEED_JUMP
            if (progress >= key) status = REWARD_STATUS.AVAILABLE
            if (targeted.indexOf(id) >= 0) status = REWARD_STATUS.RECEIVED

            let data: ActivityDataItem = {
                activityCode: this.code,
                id: id,
                key: progress - min,
                max: key - min,
                title: title,
                status: status,
                rewards: rewards,
                ext: { jumpCode: jumpCode },
                btnFunc: this.onBtnTap
            }
            dataList.push(data)
        }
        dataList.sort((a, b) => {
            if (a.status != b.status) {
                return a.status - b.status
            }
            return a.id - b.id
        })

        if (ImgConfig && ImgConfig.rotation != 1 && ImgConfig.rotation != 0) {
            this._lb_extTip.string = i18n`完成次数(${finishRound}/${allRoundCount})`
        }
        return dataList
    }


    addEvents() {
        super.addEvents()
        ActivityModule.Ins.addListener(ActivityModuleEventType.ON_OPE_CB, this.commonOperationHandle, this)
        ActivityModule.Ins.addListener(ActivityModuleEventType.DATA_UPDATE, this.onDataUpdate, this)
    }

    removeEvents() {
        super.removeEvents()
        ActivityModule.Ins.removeListener(ActivityModuleEventType.ON_OPE_CB, this.commonOperationHandle, this)
        ActivityModule.Ins.removeListener(ActivityModuleEventType.DATA_UPDATE, this.onDataUpdate, this)
    }

    onBtnTap(data: ActivityDataItem) {
        switch (data.status) {
            case REWARD_STATUS.AVAILABLE:
                ActivityModule.Ins.getCommonReward({
                    code: data.activityCode,
                    jsonArgs: JSON.stringify({ id: data.id })
                });
                break
            case REWARD_STATUS.UNAVAILABLE:
                PopMgr.Ins.show(i18n`条件未满足`)
                break
            case REWARD_STATUS.RECEIVED:
                PopMgr.Ins.show(i18n`已领取`)
                break
            case REWARD_STATUS.NEED_JUMP:
                if (data.ext.jumpCode) {
                    JumpMgr.Ins.jumpTo(data.ext.jumpCode)
                } else {
                    PopMgr.Ins.show(i18n`未配置跳转路径`)
                }
                break
        }
    }

}