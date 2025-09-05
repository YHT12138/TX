/*
 * @Descripttion:
 * @version:
 * @Author: yf
 * @Date: 2023-10-11 15:51:29
 * @LastEditors: yf
 * @LastEditTime: 2023-10-13 18:29:32
 */

import { BTN_COLOR, REWARD_STATUS } from "../../../core/constant/ClientEnum";
import { PopMgr } from "../../../core/popMessage/PopMgr";
import { LanguageUtils } from "../../../core/utils/LanguageUtils";
import { RefClass } from "../../../extension/basecore/RefDecorator";
import { EntityDataLoader } from "../../common/entites/EntityDataLoader";
import { RechargeMgr } from "../../recharge/RechargeMgr";
import { RechargeModule } from "../../recharge/RechargeMoudle";
import { ActivityModule } from "../ActivityModule";
import { ActivityDataItem } from "../base/ActivityDataItem";
import { ActCommonListView } from "./ActCommonListView";


@RefClass
export class ActView369 extends ActCommonListView {
    public getDataList(): ActivityDataItem[] {
        let info = this.info
        let data = this.data as {
            giftMap: { time: number, num: number, id: number }[]
        }
        if (!info || !data) return []

        let config = info.config as {
            "t_gift_list": {
                "costs": number[][], //--购买消耗
                "id": number,  //-- 礼包id
                "rewards": number[][],// --礼包物品
                "reset": number,//--重置规则
                "limit": number,//--最大购买次数
                "product_id": number,//--商品id
                "name": string
            }[]
        }

        let arr = []
        let giftMap = data.giftMap
        if (!giftMap || !giftMap.length) giftMap = []
        for (let index in config.t_gift_list) {
            let item = config.t_gift_list[index]

            let btnLabel = ""

            let status = REWARD_STATUS.CANBUY
            let hasBuyCount = 0
            giftMap.forEach(e => {
                if (e.id == item.id)
                    hasBuyCount = e.num
            })
            if (hasBuyCount >= item.limit) {
                status = REWARD_STATUS.HASBUY
            }
            let costIcon = ''
            let costNum = null
            let btnColor = BTN_COLOR.YELLOW
            if (item.product_id) {
                let goodInfo = RechargeModule.Ins.getGoodInfo(item.product_id)
                if (goodInfo) {
                    btnLabel = `${LanguageUtils.getInstance().getPriceTextByLan(goodInfo.price)}`
                } else {
                    btnLabel = `找不到商品`
                }
                btnColor = status == REWARD_STATUS.CANBUY ? BTN_COLOR.YELLOW : BTN_COLOR.GRAY
            } else if (item.costs && item.costs.length > 0) {
                let itemCostLoader = EntityDataLoader.Ins.getDataLoaderByTypeCode(item.costs[0][0], item.costs[0][1])
                costIcon = itemCostLoader.icon
                costNum = item.costs[0][2]
                btnLabel = ''
                btnColor = status == REWARD_STATUS.CANBUY ? BTN_COLOR.YELLOW : BTN_COLOR.GRAY
            } else {
                btnLabel = status == REWARD_STATUS.CANBUY ? "领取" : "已领取"
                btnColor = status == REWARD_STATUS.CANBUY ? BTN_COLOR.BLUE : BTN_COLOR.GRAY
            }


            let itemData: ActivityDataItem = {
                activityCode: this.code,
                id: item.id,
                btnLabel: btnLabel,
                btnColor: btnColor,
                title: item.name,  //左上角的描述
                status: status,
                rewards: item.rewards,
                key: hasBuyCount,  //右上角进度当前值
                max: item.limit,  //右上角进度最大值
                costIcon: costIcon,
                costNum: costNum,
                ext: {
                    cost: item.costs,
                    product_id: item.product_id
                },
                btnFunc: this._onBtnBuyTap
            }
            arr.push(itemData)
        }

        arr.sort((a, b) => {
            if (a.status != b.status) {
                return a.status - b.status
            }
            return a.id - b.id
        })

        if (this._descUseLb) {
            this._descUseLb.string = i18n('礼包每日零点刷新重置');
            this._descUseLb.node.setPosition(160, -400);
            this._descUseLb.fontSize = 28;
        }

        return arr
    }

    private _onBtnBuyTap(data: ActivityDataItem) {
        switch (data.status) {
            case REWARD_STATUS.CANBUY: {
                let cost = data.ext.cost
                let product_id = data.ext.product_id
                if (product_id) {
                    let goodInfo = RechargeModule.Ins.getGoodInfo(product_id)
                    if (goodInfo) {
                        let ext = {
                            activityType: data.activityCode,
                            code: data.id,
                            productName: goodInfo.productName,
                            reward: data.rewards,
                        }
                        RechargeMgr.Ins.purchase(goodInfo, 2, data.id.toString(), JSON.stringify(ext), ext);
                    } else {
                        PopMgr.Ins.show("找不到商品")
                    }
                } else {
                    if (cost && cost.length > 0) {
                        if (EntityDataLoader.Ins.checkEnough(cost)) {
                            ActivityModule.Ins.doCommonOperation({
                                code: data.activityCode,
                                jsonArgs: JSON.stringify({ id: data.id })
                            });
                        } else {
                            PopMgr.Ins.show(i18n("很遗憾，您的勾玉不足，兑换失败"));
                        }
                    } else {
                        ActivityModule.Ins.doCommonOperation({
                            code: data.activityCode,
                            jsonArgs: JSON.stringify({ id: data.id })
                        });
                    }
                }
                break
            }
            case REWARD_STATUS.HASBUY: {
                PopMgr.Ins.show(`已购买`)
                break
            }
        }
    }
}