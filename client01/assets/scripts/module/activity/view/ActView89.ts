/*
 * @Descripttion: 道具兑换礼包活动
 * @version: 
 * @Author: yf
 * @Date: 2021-11-22 13:57:56
 * @LastEditors: yf
 * @LastEditTime: 2022-06-17 15:35:50
 */
import { REWARD_STATUS } from "../../../core/constant/ClientEnum";
import { TimerManager } from "../../../core/manager/TimerManager";
import { PopMgr } from "../../../core/popMessage/PopMgr";
import { RefClass } from "../../../extension/basecore/RefDecorator";
import { EntityDataLoader } from "../../common/entites/EntityDataLoader";
import { ActivityDataItem } from "../base/ActivityDataItem";
import { ActCommonListView } from "./ActCommonListView";
import { ResourceBarComponent } from "../../common/component/ResourceBarComponent";
import { UIMgr } from "../../../core/manager/UIMgr";
import { ItemBuyView } from "../../common/entites/detail/ItemBuyView";
import { UILayerType } from "../../../extension/view/types/UILayerType";
import { ActivityModule } from "../ActivityModule";


@RefClass
export class ActView89 extends ActCommonListView {
    private _resourceBar: ResourceBarComponent;

    public constructor() {
        super()
        this.skinName = `activity/prefabs/views/ActView89`
    }

    public init(root: cc.Node) {
        super.init(root)
        this._resourceBar = this.ResBase.getComponent("resourceBar", ResourceBarComponent);
    }
    public getDataList() {
        let info = this.info
        let data = this.data
        if (!info || !data) return

        let targeted = data.targeted;
        let content = info.config

        let curCycle = TimerManager.Ins.caculateRound(info.startDt, content[0] * 86400)
        let config
        for (let index in content[1]) {
            let item = content[1][index]
            if (item[0] == curCycle) {
                config = item[1]
                break
            }
        }
        if (!config) return []

        let dataList = []
        let updateRes = false
        for (let i = 0; i < config.length; i++) {
            let item = config[i];
            let id = item[0]
            let rewards = item[1]
            let costs = item[2]
            let buyTimes = item[3]
            let discount = item[4]

            let status = REWARD_STATUS.UNAVAILABLE
            let hasBuy = 0
            for (let index in targeted) {
                let item = targeted[index]
                if (item.code == id) {
                    hasBuy = item.times
                    break;
                }
            }
            if (!updateRes) {
                updateRes = true
                this._resourceBar.setData({ data: costs })
            }
            if (hasBuy >= buyTimes) {
                status = REWARD_STATUS.RECEIVED
            } else if (EntityDataLoader.Ins.checkEnough(costs, false)) {
                status = REWARD_STATUS.AVAILABLE
            }

            let itemconfig = EntityDataLoader.Ins.getDataLoaderByTypeCode(rewards[0][0], rewards[0][1])

            let info: ActivityDataItem = {
                activityCode: this.code,
                id: id,
                title: i18n`兑换${itemconfig && itemconfig.name}`,
                key: hasBuy,
                max: buyTimes,
                rewards: rewards,
                ext: { costs: costs, buyFunc: this.getReward },
                status: status,
                discount: discount,
                btnFunc: this.onBtnTap
            }
            dataList.push(info)
        }

        dataList.sort((a, b) => {
            if (a.status != b.status)
                return a.status - b.status
            return a.id - b.id
        })


        return dataList
    }
    onBtnTap(data: ActivityDataItem) {
        switch (data.status) {
            case REWARD_STATUS.AVAILABLE:
                let costs = data.ext.costs
                let minNum = 9999
                for (let index in costs) {
                    let item = costs[index]
                    let info = EntityDataLoader.Ins.getDataLoaderByTypeCode(costs[0][0], costs[0][1])
                    let minNum_tem = Math.floor(info.hasNum / item[2])
                    if (minNum > minNum_tem) {
                        minNum = minNum_tem
                    }
                }
                let rewards = data.rewards
                let enoughBuy = minNum
                UIMgr.Ins.open(ItemBuyView, UILayerType.View, {
                    rewards: rewards,
                    costs: costs,
                    canMaxBuyCount: data.max - data.key < enoughBuy ? data.max - data.key : enoughBuy,
                    hasBuyCount: data.key,
                    btnLabel: i18n("兑换"),
                    costTip: i18n("兑换消耗"),
                    limitTip: i18n`剩余兑换次数${data.max - data.key}`,
                    ext: { id: data.id, activityCode: data.activityCode },
                    buyFunc: data.ext.buyFunc
                })

                break
            case REWARD_STATUS.UNAVAILABLE:
                PopMgr.Ins.show(i18n("道具不足"));
                break
            case REWARD_STATUS.RECEIVED:
                PopMgr.Ins.show(i18n("已换取"));
                break
        }
    }


    getReward(data: any) {
        ActivityModule.Ins.doCommonOperation({
            code: data.ext.activityCode,
            jsonArgs: JSON.stringify({ id: data.ext.id, num: data.num })
        });
    }

}