/*
 * @Descripttion: 招募达标
 * @version:
 * @Author: yf
 * @Date: 2021-11-22 13:57:56
 * @LastEditors: yf
 * @LastEditTime: 2023-01-10 15:24:02
 */
import { ActivityElementLO } from "../../../config/ActivityElementLO";
import { REWARD_STATUS } from "../../../core/constant/ClientEnum";
import { UIMgr } from "../../../core/manager/UIMgr";
import { PopMgr } from "../../../core/popMessage/PopMgr";
import { RefClass } from "../../../extension/basecore/RefDecorator";
import { UILayerType } from "../../../extension/view/types/UILayerType";
import { EntityDataLoader } from "../../common/entites/EntityDataLoader";
import { CommonRankAndRewardPanel } from "../../rank/view/CommonRankAndRewardPanel";
import { ActivityModule } from "../ActivityModule";
import { ActivityDataItem } from "../base/ActivityDataItem";
import { ActCommonListView } from "./ActCommonListView";

/**
 *
 * 招募达标
 */

@RefClass
export class ActView10 extends ActCommonListView {

    public getDataList() {
        if (!this.code) return []
        let info = this.info
        let data = this.data
        if (!info || !data) return []

        let dataList = []
        let targeted = data.tasks ?? []
        let targetLength = Object.keys(targeted).length
        if (targetLength == 0) {
            targeted = []
        }
        let config = info.config[1]


        let allRoundCount = info.config[0]
        let curRound = 0
        let finishRound = 0
        // //let min = 0
        // let max = 9999999
        let oneRoundItemCount = config.length / allRoundCount


        let findInfoByCode: {} = {}
        for (let j = 0; j < targeted.length; j++) {
            let temp = targeted[j]
            findInfoByCode[temp.code] = temp
        }
        let findCur = false;
        if (targetLength != 0) {
            for (let i = 0; i < allRoundCount; i++) {
                if (findCur) break
                for (let j = 0; j < oneRoundItemCount; j++) {
                    let index = j + i * oneRoundItemCount
                    let configInfo = config[index]
                    let dataToIndex = findInfoByCode[configInfo[0]] ? findInfoByCode[configInfo[0]] : null
                    // for (let j = 0; j < targeted.length; j++) {
                    //     let temp = targeted[j]
                    //     if (temp && temp.code == configInfo[0]) {
                    //         dataToIndex = temp
                    //         break
                    //     }
                    // }
                    //只要有一个未领取(代表停止在当前层)
                    if (dataToIndex && !dataToIndex.targeted) {
                        findCur = true
                        curRound = i
                        break
                    }
                    if (dataToIndex == null) {
                        //服务端可能会不给数据 按0算 也就没完成了
                        findCur = true
                        curRound = i
                        break
                    }
                }
                //到达这里代表这一轮全部领取完毕
                if (!findCur) finishRound++
            }
        }


        curRound = finishRound

        //要减去每一档位的最大值
        let hasUsedNum = 0;
        if (finishRound > 0) {
            let finishRoundLastNum = oneRoundItemCount + (finishRound - 1) * oneRoundItemCount
            let lastConfig = config[finishRoundLastNum - 1];
            hasUsedNum = lastConfig[1][0]
        }

        if (finishRound >= allRoundCount) {
            //代表全部完成，减少一格，不然没数据了
            curRound--
        }

        let leftBorder = curRound * oneRoundItemCount;
        let rightBorder = (curRound + 1) * oneRoundItemCount

        //15   20
        for (let i = leftBorder; i < rightBorder; i++) {
            let item = config[i];
            let status = REWARD_STATUS.UNAVAILABLE
            let id = item[0]
            let target = item[1][0]
            let rewards = item[2]
            let title = item[4]
            let itemData = findInfoByCode[id] ? findInfoByCode[id] : null
            // targeted.forEach((value) => {
            //     if (itemData) return
            //     if (value.code == id) itemData = value
            // })
            let curNum = itemData ? itemData.key : 0
            if (curNum >= target) {
                curNum = target;

                if (itemData) {
                    status = itemData.targeted ? REWARD_STATUS.RECEIVED : REWARD_STATUS.AVAILABLE
                }
            }

            let key = curNum - hasUsedNum
            let max = target - hasUsedNum
            if (status == REWARD_STATUS.RECEIVED) {
                key = null;
                max = null
            }




            let data: ActivityDataItem = {
                activityCode: this.code,
                id: id,
                title: title ? title : i18n("未配置标题"),
                key: key,
                max: max,
                status: status,
                rewards: rewards,
                btnFunc: this.onBtnTap
            }
            dataList.push(data)

        }





        //显示道具或者轮次
        // this._gp_exp.opacity = 255
        this._sp_cost_icon.node.scale = 0.6
        this._sp_cost_icon0.node.scale = 0.6
        if (allRoundCount && allRoundCount > 1) {
            let showAllRoundCount = allRoundCount
            let mid = info.config[3] ?? undefined
            if (mid) {
                showAllRoundCount = Math.floor(finishRound / mid + 1) * mid
                showAllRoundCount = Math.min(showAllRoundCount, allRoundCount)
            }
            this.updateRounds(finishRound, showAllRoundCount, 185.785, -61.412)
        }
        else {


            //竞技达标  风物志达标
            if (info.config[2] && info.config[2].length > 0) {
                let cost = info.config[2]
                if (cost.length == 1) {

                    let type1 = cost[0][0];
                    let code1 = cost[0][1]
                    let loade1 = EntityDataLoader.Ins.getDataLoader({ type: type1, code: code1 })
                    this.updateItemOneShow(loade1)

                }
                else if (cost.length == 2) {
                    this._lb_extTip.string = ``
                    let type1 = cost[0][0];
                    let code1 = cost[0][1]
                    let type2 = cost[1][0];
                    let code2 = cost[1][1]

                    let loade1 = EntityDataLoader.Ins.getDataLoader({ type: type1, code: code1 })
                    let loade2 = EntityDataLoader.Ins.getDataLoader({ type: type2, code: code2 })

                    this.updateItemsShow(loade1, loade2)


                }
            }
        }

        dataList.sort((a, b) => {
            if (a.status != b.status)
                return a.status - b.status
            return a.id - b.id
        })

        let eleCfg = ActivityElementLO.get(this.code);
        if (eleCfg) {
            let converCode = JSON.parse(eleCfg.element);
            if (converCode && converCode == 1) {
                this._btn_rank_person.node.active = true;
                this._rankFun = this._openRankView.bind(this)

                this._btn_rank_rew.node.active = true
                this._rewFun = this._openRewView.bind(this)

            }
        }


        return dataList


    }
    private _openRewView() {
        // PopMgr.Ins.show('打开排行榜')
        UIMgr.Ins.open(CommonRankAndRewardPanel, UILayerType.View, { configName: "RankingTypeActivity10_Rew" });

    }

    private _openRankView() {
        // PopMgr.Ins.show('打开排行榜')
        UIMgr.Ins.open(CommonRankAndRewardPanel, UILayerType.View, { configName: "RankingTypeActivity10" });

    }


    onBtnTap(data: ActivityDataItem) {
        switch (data.status) {
            case REWARD_STATUS.AVAILABLE:
                // ActivityProxy.Ins.GetCommonRewardRequest(, []);

                ActivityModule.Ins.getCommonReward({
                    code: data.activityCode,
                    jsonArgs: JSON.stringify({ code: data.id })
                })
                break
            case REWARD_STATUS.RECEIVED:
                PopMgr.Ins.show(i18n`已领取`)
                break
            case REWARD_STATUS.UNAVAILABLE:
                PopMgr.Ins.show(i18n`未满足条件`)
                break
        }
    }

}

