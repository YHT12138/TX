/*
 * @Descripttion: 
 * @version: 
 * @Author: yf
 * @Date: 2022-09-01 14:30:32
 * @LastEditors: yf
 * @LastEditTime: 2022-09-05 18:12:48
 */
import { REWARD_STATUS } from "../../../../core/constant/ClientEnum";
import { PopMgr } from "../../../../core/popMessage/PopMgr";
import { RefClass } from "../../../../extension/basecore/RefDecorator";
import { EntityDataLoader } from "../../../common/entites/EntityDataLoader";
import { ActivityModule } from "../../ActivityModule";
import { ActivityBasePanel } from "../../base/ActivityBasePanel"
import { ActivityDataItem } from "../../base/ActivityDataItem";
import { ActCommonListPanel } from "../ActCommonListPanel";

@RefClass
export class ActView20 extends ActCommonListPanel {
    public getDataList() {
        if (!this.code) return []
        let info = this.info
        let data = this.data
        if (!info || !data) return []

        let dataList = []
        let targeted = data.tasks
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

                    //只要有一个未领取(代表停止在当前层) 没数据等于进度0等于没领
                    if (!dataToIndex || !dataToIndex.targeted) {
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
            // this._lb_extTip.string = `已完成轮次 : ${finishRound}/${allRoundCount}`
            // this._gp_exp.setPosition(185.785, -61.412)
            // this._lb_cost_num.node.opacity = 0
            // this._lb_cost_num0.node.opacity = 0
            // this._sp_cost_icon.node.opacity = 0
            // this._sp_cost_icon0.node.opacity = 0

            this.updateRounds(finishRound, allRoundCount, 185.785, -61.412)
        }
        else {
            // this._gp_exp.setPosition(185.785, -61.412)
            // this._lb_cost_num.node.opacity = 255
            // this._lb_cost_num0.node.opacity = 255
            // this._sp_cost_icon.node.opacity = 255
            // this._sp_cost_icon0.node.opacity = 255

            //竞技达标  风物志达标
            if (info.config[2] && info.config[2].length > 0) {
                let cost = info.config[2]
                if (cost.length == 1) {
                    //要文字
                    // this._lb_cost_num0.node.opacity = 0
                    // this._sp_cost_icon0.node.opacity = 0
                    // this._lb_extTip.string = `当前拥有:`
                    let type1 = cost[0][0];
                    let code1 = cost[0][1]
                    let loade1 = EntityDataLoader.Ins.getDataLoader({ type: type1, code: code1 })
                    this.updateItemOneShow(loade1)

                    // this._lb_cost_num.string = String(loade1.hasNum)
                    // this._lb_cost_num.fontSize = 34

                    // this._sp_cost_icon.source = (loade1.icon)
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
                    // //字体大小不一样的
                    // this._lb_cost_num.string = String(loade1.hasNum)
                    // this._lb_cost_num.fontSize = 28
                    // this._sp_cost_icon.source = (loade1.icon)

                    // this._lb_cost_num0.string = String(loade2.hasNum)
                    // this._lb_cost_num0.fontSize = 28
                    // this._sp_cost_icon0.source = (loade2.icon)

                }
            }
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