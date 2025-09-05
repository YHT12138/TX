/*
 * @Author: yg
 * @Date: 2022/06/22
 * @Description: 七日签到
 */

import { ListView } from "../../../component/ui/list/ListView";
import { BTN_COLOR, REWARD_STATUS } from "../../../core/constant/ClientEnum";
import { UIMgr } from "../../../core/manager/UIMgr";
import { PopMgr } from "../../../core/popMessage/PopMgr";
import { RefClass } from "../../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../../extension/components/GameBtn/BtnEventType";
import { ClassUtils } from "../../../extension/utils/ClassUtils";
import { UIEventType } from "../../../extension/view/types/UIEventType";
import { CommonButtonComponent } from "../../common/component/CommonButtonComponent";
import { CommonRewardView } from "../../common/entites/view/CommonRewardView";
import { HeroDynamicModel } from "../../hero/HeroDynamicModel";
import { ActivityModule } from "../ActivityModule";
import { ActivityBasePanel } from "../base/ActivityBasePanel";
import { ActView12Component, IActView12ComponentData } from "../component/ActView12Component";
import { Act10ConfigType, Act10DataType } from "../types/ActivityClientEnum";
import { ActivityModuleEventType } from "../types/ActivityModuleEventType";

@RefClass
export class ActView12 extends ActivityBasePanel {
    private _heroDynamicModel: HeroDynamicModel;
    private _rewardList: ListView;
    private _getBtn: CommonButtonComponent;
    private _closeBtn: CommonButtonComponent;

    private _isClickGetBtn: boolean;

    private get tasks() {
        let tasks = (this.data as Act10DataType)?.tasks || [];
        if (Object.keys(tasks).length === 0) {
            tasks = [];
        }
        return tasks;
    }

    public constructor() {
        super();
        this.skinName = "activity/prefabs/views/ActView12";
    }

    public init(root: cc.Node): void {
        super.init(root);
        this._heroDynamicModel = this.ResBase.getComponent("heroDynamicModel", HeroDynamicModel);
        this._rewardList = this.ResBase.getComponent("rewardList", ListView);
        this._rewardList.setItemComponent(ActView12Component);
        this._getBtn = this.ResBase.getComponent("getBtn", CommonButtonComponent);
        this._closeBtn = this.ResBase.getComponent("closeBtn", CommonButtonComponent);

        this._heroDynamicModel.code = 41000303;
    }

    public addEvents(): void {
        super.addEvents();
        this._closeBtn.addListener(BtnEventType.OnTouchTap, this.close, this);
        this._getBtn.addListener(BtnEventType.OnTouchTap, this._onClickBuyBtn, this);
        ActivityModule.Ins.addListener(ActivityModuleEventType.ON_OPE_CB, this.commonOperationHandle, this);
        ActivityModule.Ins.addListener(ActivityModuleEventType.DATA_UPDATE, this.onDataUpdate, this);

        UIMgr.Ins.addListener(UIEventType.Open, this._onViewOpen, this);
    }

    public removeEvents(): void {
        super.removeEvents();
        this._closeBtn.removeListener(BtnEventType.OnTouchTap, this.close, this);
        this._getBtn.removeListener(BtnEventType.OnTouchTap, this._onClickBuyBtn, this);
        ActivityModule.Ins.removeListener(ActivityModuleEventType.ON_OPE_CB, this.commonOperationHandle, this);
        ActivityModule.Ins.removeListener(ActivityModuleEventType.DATA_UPDATE, this.onDataUpdate, this);

        UIMgr.Ins.removeListener(UIEventType.Open, this._onViewOpen, this);
    }

    public updateView(arg?: any): void {
        super.updateView(arg);
        this._updateList();
        this._updateBtnState();
    }

    private _updateList(): void {
        let tasks = this.tasks;
        let cfgs = (this.info.config as Act10ConfigType)[1];
        let dataList: IActView12ComponentData[] = [];
        for (let cfg of cfgs) {
            let id = cfg[0];
            let day = cfg[1][0];
            let rewards = cfg[2];
            let status = REWARD_STATUS.UNAVAILABLE;
            if (tasks.findIndex((task) => task.code == id && task.targeted) !== -1) {
                status = REWARD_STATUS.RECEIVED;
            } else if (tasks.findIndex((task) => task.code == id && task.key >= day) !== -1) {
                status = REWARD_STATUS.AVAILABLE;
            }

            dataList.push({
                isBig: day == 7,
                day: day,
                itemData: { type: rewards[0][0], code: rewards[0][1], num: rewards[0][2] },
                status: status
            });
        }

        dataList.sort((a, b) => a.day - b.day);
        this._rewardList.dataProvider = dataList;
    }

    private _updateBtnState(): void {
        this._getBtn.color = this._getCanGetDays().length > 0 ? BTN_COLOR.YELLOW : BTN_COLOR.GRAY;
    }

    private _getCanGetDays(): number[] {
        let tasks = this.tasks;
        let cfgs = (this.info.config as Act10ConfigType)[1];
        let ret: number[] = [];
        for (let cfg of cfgs) {
            let id = cfg[0];
            let day = cfg[1][0];
            if (tasks.findIndex((task) => task.code == id && !task.targeted && task.key >= day) !== -1) ret.push(id);
        }
        return ret;
    }

    private _onClickBuyBtn(): void {
        let canGetDays = this._getCanGetDays();
        if (canGetDays.length === 0) {
            PopMgr.Ins.show(i18n('没有可领取奖励'));
        } else {
            this._isClickGetBtn = true;
            ActivityModule.Ins.getCommonReward({
                code: this.code,
                // 传0代表全部领取
                jsonArgs: JSON.stringify({ code: 0 })
            })
        }
    }

    private _onViewOpen(target: UIMgr, args: any[]): void {
        // 领取获得奖励后关闭界面
        let name: string = args[0];
        if (this._isClickGetBtn && name === ClassUtils.getClassName(CommonRewardView)) {
            this.close();
        }
    }

    protected onClose(): void {
        super.onClose();
        this._isClickGetBtn = false;
    }
}