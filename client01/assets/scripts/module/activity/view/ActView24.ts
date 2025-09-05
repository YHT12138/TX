import { Stats } from "original-fs";
import { REWARD_STATUS } from "../../../core/constant/ClientEnum";
import { PopMgr } from "../../../core/popMessage/PopMgr";
import { ResPathUtils } from "../../../core/utils/ResPathUtils";
import { RefClass } from "../../../extension/basecore/RefDecorator";
import { EActivityType_Activity_Enum } from "../../../proxy/proto/ActivityProto";
import { ActivityProxy } from "../../../proxy/proxy/ActivityProxy";
import { EntityDataLoader } from "../../common/entites/EntityDataLoader";
import { STalkBtNodeParser } from "../../story/behavior_extends/parsers/action/STalkBtNodeParser";
import { ActivityConfig } from "../ActivityConfig";
import { ActivityModule } from "../ActivityModule";
import { ActivityDataItem } from "../base/ActivityDataItem";
import { ActCommonListView } from "./ActCommonListView";

/**
 * 悬赏任务，
 * 和 10 类似，
 * 没有轮次，同类任务只显示当前
 */
@RefClass
export class ActView24 extends ActCommonListView {

    public getDataList() {
        if (!this.code) return [];
        let info = this.info;
        let data = this.data;
        if (!info || !data) return [];


        let dataList: ActivityDataItem[] = [];  // 返回数据

        let targeted = data.tasks;              // 任务数据列表

        let isTaskAdd: {} = {};                 // 同类任务是否已加入显示

        let taskVisitedCount: {} = {};          // 遍历过的同类任务个数

        let taskCount: {} = {};                 // 同类任务个数
        for (let i = 0; i < info.config[1].length; i++) {
            let item = info.config[1][i];
            let type = item[3];
            taskCount[type] = taskVisitedCount[type] = 0;
        }
        for (let i = 0; i < info.config[1].length; i++) {
            let item = info.config[1][i];
            let type = item[3];
            taskCount[type] += 1;
        }

        let findInfoByCode: {} = {};            // 任务 code 找数据
        for (let j = 0; j < targeted.length; j++) {
            let temp = targeted[j];
            findInfoByCode[temp.code] = temp;
        }


        // 处理逻辑：同类任务只显示当前进度
        for (let i = 0; i < info.config[1].length; i++) {
            let item = info.config[1][i];   // 当前任务配置
            let code = item[0];             // 任务 code
            let target = item[1][0];        // 任务目标
            let rewards = item[2];          // 任务奖励
            let type = item[3];             // 任务种类
            let title = item[4];            // 任务说明

            taskVisitedCount[type] += 1;


            // 如果此类任务加入显示就跳过
            if (isTaskAdd[type] == true) continue;

            let itemData = findInfoByCode[code] ? findInfoByCode[code] : null
            let curNum = itemData ? itemData.key : 0

            let status = REWARD_STATUS.UNAVAILABLE
            if (curNum >= target && itemData) {
                status = itemData.targeted ? REWARD_STATUS.RECEIVED : REWARD_STATUS.AVAILABLE
            }

            let key = curNum
            let max = target


            // 如果是同类型任务中 未完成 或 未领取 或最后一个任务
            if (status == REWARD_STATUS.UNAVAILABLE ||
                status == REWARD_STATUS.AVAILABLE || 
                taskVisitedCount[type] == taskCount[type])
            {
                let data: ActivityDataItem = {
                    activityCode: this.code,
                    id: code,
                    title: title ? title : i18n("未配置标题"),
                    key: key,
                    max: max,
                    status: status,
                    rewards: rewards,
                    btnFunc: this.onBtnTap
                }
                dataList.push(data);
    
                isTaskAdd[type] = true;       // 标记已经加入显示
            }
        }

        // 显示物品数量
        // let cost = info.config[2]
        // let type1 = cost[0][0];
        // let code1 = cost[0][1];
        // let type2 = cost[1][0];
        // let code2 = cost[1][1];
        // let loade1 = EntityDataLoader.Ins.getDataLoader({ type: type1, code: code1 });
        // let loade2 = EntityDataLoader.Ins.getDataLoader({ type: type2, code: code2 });
        // this.updateItemsShow(loade1, loade2);

        // 列表排序
        dataList.sort((a, b) => {
            if (a.status != b.status)
                return a.status - b.status;
            return a.id - b.id;
        });

        return dataList;
    }

    onBtnTap(data: ActivityDataItem) {
        switch (data.status) {
            case REWARD_STATUS.AVAILABLE:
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

