import { ListView } from "../../../../component/ui/list/ListView";
import { ScrollerListComponent } from "../../../../component/ui/list/ScrollerListComponent";
import { REWARD_STATUS } from "../../../../core/constant/ClientEnum";
import { PopMgr } from "../../../../core/popMessage/PopMgr";
import { RefClass } from "../../../../extension/basecore/RefDecorator"
import { GameSprite } from "../../../../extension/game/GameSprite";
import { CommonRewardsDetailComp } from "../../../common/component/CommonRewardsDetailComp";
import { CommonProgressRewardsComp } from "../../../common/component/CommonProgressRewardsComp";

import { ActivityModule } from "../../ActivityModule"
import { ActivityBaseView } from "../../base/ActivityBaseView"
import { ActivityDataItem } from "../../base/ActivityDataItem";
import { ActivityModuleEventType } from "../../types/ActivityModuleEventType"
import { RewardScrItemComp, rewardScrItemCompData } from "../teamAct/RewardScrItemComp";
import { ActView373Item } from "./ActView373Item";
import { EntityDataLoader } from "../../../common/entites/EntityDataLoader";
import { IEntityData } from "../../../common/entites/base/IEntityData";
import { EntityDataParser } from "../../../common/entites/EntityDataParser";
import { DoCommonOperationR_Activity_S2C, GetCommonRewardR_Activity_S2C } from "../../../../proxy/proto/ActivityProto";

/**
 * 个人达标
 */
@RefClass
export class ActView373 extends ActivityBaseView {

    private _img_viewBg: GameSprite;

    private _sl_root: ScrollerListComponent<ActivityDataItem>;
    private _rewardsList: ListView;

    private _myGrade: cc.Label;

    private _scrollView: CommonProgressRewardsComp;
    private useNum: any = 1
    private _commonRewardsDetailComp: CommonRewardsDetailComp;



    private hGrade: number

    constructor() {
        super()
        this.skinName = "activity/prefabs/views/373/ActView373"
    }

    public init(root: cc.Node): void {
        super.init(root)
        this._sl_root = this.ResBase.getComponent("sl_root", ScrollerListComponent);
        this._sl_root.setItemComponent(ActView373Item)
        this._img_viewBg = this.ResBase.getComponent("img_viewBg", GameSprite);
        this._rewardsList = this.ResBase.getComponent("rewardsList", ListView);
        this._rewardsList.setItemComponent(RewardScrItemComp)
        this._scrollView = this.ResBase.getComponent("scrollView", CommonProgressRewardsComp);

        this._commonRewardsDetailComp = this.ResBase.getComponent("commonRewardsDetailComp", CommonRewardsDetailComp);


        this._myGrade = this.ResBase.getComponent("myGrade", cc.Label);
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



    public commonOperationHandle(source: any, args: any[]) {
        if (!args[0] || !args[0][0]) {
            //console.error("需要在调起协议的时候额外在args传入客户端参数")
            return
        }
        let code = args[0][0].code
        if (!code || code != this.code) return
        let s2c: DoCommonOperationR_Activity_S2C | GetCommonRewardR_Activity_S2C = args[1]
        EntityDataParser.Ins.handleClientRewardAndCost(s2c.clientReward, (<any>s2c).clientCost, true);


        if (args[0][0].falg) {
            let item = this.info.config[3][0]
            let iData: IEntityData = {
                type: item[0],
                code: item[1],
                num: this.useNum
            }
            let loader = EntityDataLoader.Ins.getDataLoader(iData)

            PopMgr.Ins.addRewardMsg(loader)
        }
    }





    public onDataUpdate(source: any, args: any[]) {
        let code = args[0]
        if (code == this.code) {
            this.updateView()
        }
    }





    //顶部达标领取
    private rewardClick(data: rewardScrItemCompData, pos: cc.Vec3) {

        if (data.status == REWARD_STATUS.AVAILABLE) {
            ActivityModule.Ins.doCommonOperation({
                code: this.code,
                jsonArgs: JSON.stringify({ code: data.id, id: 1 })
            })
        }
        else {

            this._commonRewardsDetailComp.showRewards(data.itemData, pos, cc.v2(0, 100))
        }


    }


    updateView(params?: any) {
        this._commonRewardsDetailComp.node.active = false
        super.updateView(params)
        this.decorateTitleImg(this._img_viewBg)
        let arr: ActivityDataItem[] = this.getDataList()
        this._sl_root.replaceAll(arr)
        let a: rewardScrItemCompData[] = []
        let needNum: number[] = []

        let scoreRewardFlag = this.data.scoreRewardFlag ?? 0
        this.hGrade = this.data.score ?? 0

        let scroNum = this.hGrade

        let len = this.info.config[1].length;
        let cur_index = 0;
        this.info.config[1].forEach((value) => {
            let target = value[1]
            let state = REWARD_STATUS.UNAVAILABLE
            let id = value[0]
            if (target <= this.hGrade) {
                //判断是否领取过
                if (scoreRewardFlag & Math.pow(2, id)) {
                    state = REWARD_STATUS.RECEIVED
                }
                else {
                    state = REWARD_STATUS.AVAILABLE
                    if (target < scroNum) {
                        scroNum = target
                    }

                }
            }

            let itemUseList: IEntityData[] = []
            value[2].forEach((ax) => {
                let axInfo: IEntityData = {
                    type: ax[0],
                    code: ax[1],
                    num: ax[2]
                }
                itemUseList.push(axInfo)
            })

            let isLastItem = false;
            if(cur_index + 1 == len)
                isLastItem = true;
            
            let data: rewardScrItemCompData = {
                itemData: itemUseList,
                num: target,
                onClick: this.rewardClick.bind(this),
                id: id,
                status: state,
                itemTouchClose: true,
                closeImg: value[3][0],
                openImg: value[3][1],
                isLastItem: isLastItem
            }
            a.push(data)
            needNum.push(target)

            cur_index++;
        })


        this._myGrade.string = String(this.hGrade)





        this._scrollView.setListData(a);
        this._scrollView.setSections(needNum);

        this._scrollView.setProgress(this.hGrade);
        this._scrollView.scrollToProgress(scroNum, -50);





    }



    public getDataList() {
        if (!this.code) return [];
        let info = this.info;
        let data = this.data;
        if (!info || !data) return [];


        let dataList: ActivityDataItem[] = [];  // 返回数据

        let targeted = data.tasks || [];              // 任务数据列表

        let isTaskAdd: {} = {};                 // 同类任务是否已加入显示

        let taskVisitedCount: {} = {};          // 遍历过的同类任务个数

        let taskCount: {} = {};                 // 同类任务个数
        for (let i = 0; i < info.config[0].length; i++) {
            let item = info.config[0][i];
            let type = item[1];
            taskCount[type] = taskVisitedCount[type] = 0;
        }
        for (let i = 0; i < info.config[0].length; i++) {
            let item = info.config[0][i];
            let type = item[1];
            taskCount[type] += 1;
        }

        let findInfoByCode: {} = {};            // 任务 code 找数据
        for (let j = 0; j < targeted.length; j++) {
            let temp = targeted[j];
            findInfoByCode[temp.code] = temp;
        }


        // 处理逻辑：同类任务只显示当前进度
        for (let i = 0; i < info.config[0].length; i++) {
            let item = info.config[0][i];   // 当前任务配置
            let code = item[0];             // 任务 code
            let target = item[2][0];        // 任务目标
            let rewards = item[4];          // 任务奖励
            let type = item[1];             // 任务种类
            let title = item[3];            // 任务说明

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
                taskVisitedCount[type] == taskCount[type]) {
                let data: ActivityDataItem = {
                    activityCode: this.code,
                    id: code,
                    title: title ? title : i18n("未配置标题"),
                    key: key,
                    max: max,
                    status: status,
                    rewards: rewards,
                    btnFunc: this.onBtnTap.bind(this)
                }
                dataList.push(data);

                isTaskAdd[type] = true;       // 标记已经加入显示
            }
        }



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
                //@ts-ignore
                this.useNum = data.rewards
                ActivityModule.Ins.doCommonOperation({
                    code: data.activityCode,
                    jsonArgs: JSON.stringify({ code: data.id, id: 2 })
                }, { falg: 1 })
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