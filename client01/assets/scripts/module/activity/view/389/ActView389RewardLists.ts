/*
 * @Author: ym
 * @Date: 2024/08/02
 * @Description: 阵容推荐活动
 */

import { ScrollerListComponent } from "../../../../component/ui/list/ScrollerListComponent";
import { REWARD_STATUS } from "../../../../core/constant/ClientEnum";
import { UIMgr } from "../../../../core/manager/UIMgr";
import { RefClass } from "../../../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../../../extension/components/GameBtn/BtnEventType";
import { GameSprite } from "../../../../extension/game/GameSprite";
import { UILayerType } from "../../../../extension/view/types/UILayerType";
import { EActivityType_Activity_Enum } from "../../../../proxy/proto/ActivityProto";
import { CommonButtonComponent } from "../../../common/component/CommonButtonComponent";
import { GashaponMainView } from "../../../gasha/GashaponMainView";
import { ActivityModule } from "../../ActivityModule";
import { ActivityBasePanel } from "../../base/ActivityBasePanel";
import { ActivityModuleEventType } from "../../types/ActivityModuleEventType";
import { ActView389StateType } from "./ActView389";
import { ActView389List } from "./ActView389List";

const BG_NORMAL_PATH: string = 'activity/ui/389/bg/bg_rewardlist_normal'
const BG_ADVANCED_PATH: string = 'activity/ui/389/bg/bg_rewardlist_advanced'

export interface IActView389ItemData {
    code: EActivityType_Activity_Enum;
    taskID: number;
    taskType: number;
    heroID: number;
    rewardType: number;
    rewardID: number;
    rewardNum: number;
    rewardStatu: REWARD_STATUS;
    activityData: any;
}

export interface IActView389ListData {
    code: EActivityType_Activity_Enum;
    listID: number;
    taskIDs: number[];
    taskList: IActView389ItemData[];
    topRewardID: number;
    topRewardType: number;
    topRewardNum: number;
    topRewardStatu: REWARD_STATUS;
    activityData: any;
}

export const listIDPrefix = 10000;

@RefClass
export class ActView389RewardLists extends ActivityBasePanel {
    private _curState: ActView389StateType;
    private _bannerImg: GameSprite;

    private _closeBtn: CommonButtonComponent;
    private _getBtn: CommonButtonComponent;

    private _content: ScrollerListComponent<IActView389ListData>;

    public constructor () {
        super();
        this.skinName = "activity/prefabs/views/389/ActView389RewardLists";
    }

    public init(root: cc.Node): void {
        super.init(root);
        this._bannerImg = this.ResBase.getComponent("bannerImg", GameSprite);
        this._closeBtn = this.ResBase.getComponent("closeBtn", CommonButtonComponent);
        this._getBtn = this.ResBase.getComponent("getBtn", CommonButtonComponent);
        this._content = this.ResBase.getComponent("content", ScrollerListComponent);
        this._content.setItemComponent(ActView389List);
    }

    public addEvents(): void {
        super.addEvents();
        this._closeBtn.addListener(BtnEventType.OnTouchTap, this.close, this);
        this._getBtn.addListener(BtnEventType.OnTouchTap, this._onGetBtnTap, this);
        ActivityModule.Ins.addListener(ActivityModuleEventType.DATA_UPDATE, this.onDataUpdate, this);
        ActivityModule.Ins.addListener(ActivityModuleEventType.ON_OPE_CB, this.commonOperationHandle, this);
    }

    public removeEvents(): void {
        super.removeEvents();
        this._closeBtn.removeListener(BtnEventType.OnTouchTap, this.close, this);
        this._getBtn.removeListener(BtnEventType.OnTouchTap, this._onGetBtnTap, this);
        ActivityModule.Ins.removeListener(ActivityModuleEventType.ON_OPE_CB, this.commonOperationHandle, this);
        ActivityModule.Ins.removeListener(ActivityModuleEventType.DATA_UPDATE, this.onDataUpdate, this);
    }

    public updateView(arg?: any): void {
        super.updateView(arg);
        if (arg && arg.code) {
            this.code = arg.code as EActivityType_Activity_Enum;
        }
        if (arg && arg.curState) {
            this._curState = arg.curState as ActView389StateType;
            this._bannerImg.source = this._curState == ActView389StateType.Normal ? BG_NORMAL_PATH : BG_ADVANCED_PATH;
        }

        this._content.replaceAll(this.getDataList());
    }

    public getDataList(): IActView389ListData[] {
        if (!this.code)
            return [];
        if (!this.info || !this.data)
            return [];

        let dataList: IActView389ListData[] = [];

        // 后端数据结构转换
        this.info.config[1].forEach(data => {
            let dataType = data[0] as ActView389StateType;
            if (dataType == this._curState) {
                dataList.push({
                    code: this.code,
                    listID: data[1],
                    taskIDs: data[2],
                    taskList: [],
                    topRewardType: data[3][0][0],
                    topRewardID: data[3][0][1],
                    topRewardNum: data[3][0][2],
                    topRewardStatu: REWARD_STATUS.UNAVAILABLE,
                    activityData: this.data,
                });
            }
        });
        dataList.forEach(data => {
            data.taskIDs.forEach(taskID => {
                let taskData = this.info.config[0].find(task => task[0] == taskID);
                data.taskList.push({
                    code: this.code,
                    taskID: taskID,
                    taskType: 0,// 弃用
                    heroID: taskData[1],
                    rewardType: taskData[2][0][0],
                    rewardID: taskData[2][0][1],
                    rewardNum: taskData[2][0][2],
                    rewardStatu: REWARD_STATUS.UNAVAILABLE,
                    activityData: this.data,
                });
            })
        });

        return dataList;
    }

    private _onGetBtnTap() {
        UIMgr.Ins.open(GashaponMainView, UILayerType.View);
        this.close();
    }
}