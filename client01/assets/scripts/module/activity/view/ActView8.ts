/*
 * @Author: yg
 * @Date: 2022/06/14
 * @Description: 每日签到
 */

import { ScrollerListComponent } from "../../../component/ui/list/ScrollerListComponent";
import { BTN_COLOR, REWARD_STATUS } from "../../../core/constant/ClientEnum";
import { UIMgr } from "../../../core/manager/UIMgr";
import { PopMgr } from "../../../core/popMessage/PopMgr";
import { RefClass } from "../../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../../extension/components/GameBtn/BtnEventType";
import { GameSprite } from "../../../extension/game/GameSprite";
import { UILayerType } from "../../../extension/view/types/UILayerType";
import { CommonRulerHelperView, CommonRulerHelperViewVo } from "../../common/CommonRulerHelperView";
import { CommonButtonComponent } from "../../common/component/CommonButtonComponent";
import { EntityDataLoader } from "../../common/entites/EntityDataLoader";
import { EntityActionType } from "../../common/entites/types/EntityActionType";
import { ActEntranceBgColor } from "../ActEntranceView";
import { ActivityModule } from "../ActivityModule";
import { ActivityBaseView } from "../base/ActivityBaseView";
import { ActView8Component, IActView8ComponentData } from "../component/ActView8Component";
import { Act8ConfigType, Act8DataType } from "../types/ActivityClientEnum";
import { ActivityModuleEventType } from "../types/ActivityModuleEventType";

@RefClass
export class ActView8 extends ActivityBaseView {
    private _bannerImg: GameSprite;
    private _signTips: cc.Label;
    private _helpBtn: CommonButtonComponent;
    private _signList: ScrollerListComponent<IActView8ComponentData>;
    private _signBtn: CommonButtonComponent;

    private get targeted(): number[] {
        let targeted = ((this.data as Act8DataType).targeted || []) as number[];
        if (Object.keys(targeted).length === 0) {
            targeted = [];
        }
        return targeted;
    }

    public constructor() {
        super();
        this.skinName = "activity/prefabs/views/ActView8";
    }

    public init(root: cc.Node): void {
        super.init(root);
        this._bannerImg = this.ResBase.getComponent("bannerImg", GameSprite);
        this._signTips = this.ResBase.getComponent("signTips", cc.Label);
        this._helpBtn = this.ResBase.getComponent("helpBtn", CommonButtonComponent);
        this._signList = this.ResBase.getComponent("signList", ScrollerListComponent);
        this._signList.setItemComponent(ActView8Component);
        this._signBtn = this.ResBase.getComponent("signBtn", CommonButtonComponent);
    }

    public addEvents(): void {
        super.addEvents();
        this._helpBtn.addListener(BtnEventType.OnTouchTap, this._onClickHelpBtn, this);
        this._signBtn.addListener(BtnEventType.OnTouchTap, this._onClickSignBtn, this);
        ActivityModule.Ins.addListener(ActivityModuleEventType.ON_OPE_CB, this.commonOperationHandle, this);
        ActivityModule.Ins.addListener(ActivityModuleEventType.DATA_UPDATE, this.onDataUpdate, this);

        this._signList.addItemTouchEvent(this._onItemClick, this);

        ActivityModule.Ins.dispatchEvent(ActivityModuleEventType.CHANGE_ENTR_BG_COLOR, ActEntranceBgColor.DeepBrown);
    }

    public removeEvents(): void {
        super.removeEvents();
        this._helpBtn.removeListener(BtnEventType.OnTouchTap, this._onClickHelpBtn, this);
        this._signBtn.removeListener(BtnEventType.OnTouchTap, this._onClickSignBtn, this);
        ActivityModule.Ins.removeListener(ActivityModuleEventType.ON_OPE_CB, this.commonOperationHandle, this);
        ActivityModule.Ins.removeListener(ActivityModuleEventType.DATA_UPDATE, this.onDataUpdate, this);

        this._signList.removeItemTouchEvent(this._onItemClick, this);
    }

    public updateView(arg?: any): void {
        super.updateView(arg);
        this._updateList();
        this._updateTips();
        this._scrollToCurGetDay();
        this.decorateTitleImg(this._bannerImg);
    }

    private _updateList(): void {
        let count = (this.data as Act8DataType).count;
        let targeted = this.targeted;
        let cfgs = (this.info.config as Act8ConfigType)[0];

        let dataList: IActView8ComponentData[] = [];
        for (let i = 0; i < cfgs.length; i++) {
            let day = i + 1;
            let rewards = cfgs[i];
            let status = REWARD_STATUS.UNAVAILABLE;
            if (targeted.indexOf(day) !== -1) {
                status = REWARD_STATUS.RECEIVED;
            } else if (day <= count) {
                status = REWARD_STATUS.AVAILABLE;
            }

            dataList.push({
                day: day,
                rewardData: { type: rewards[0][0], code: rewards[0][1], num: rewards[0][2] },
                status: status
            });
        }

        dataList.sort((a, b) => a.day - b.day);
        this._signList.replaceAll(dataList);
    }

    private _updateTips(): void {
        let gotDayNum = this.targeted.length;
        this._signTips.string = i18n`签到天数：${gotDayNum}/${(this.info.config as Act8ConfigType)[0].length}`;
        this._signBtn.color = this._getCanSignDays().length > 0 ? BTN_COLOR.YELLOW : BTN_COLOR.GRAY;
    }

    private _scrollToCurGetDay(): void {
        let targeted = this.targeted;
        let count = (this.data as Act8DataType).count;
        let targetDay = 1;
        // 全部都领取定位到领取的最后一天，否则定位到可领取最小的那天
        if (targeted.length == count) {
            for (let day of targeted) {
                if (day > targetDay) targetDay = day;
            }
        } else {
            let canSignDays = this._getCanSignDays();
            targetDay = canSignDays[0];
            for (let i = 1; i < canSignDays.length; ++i) {
                let day = canSignDays[i];
                if (day < targetDay) {
                    targetDay = day;
                }
            }
        }
        this._signList.scrollToIndex(targetDay - 1);
    }

    private _getCanSignDays(): number[] {
        let count = (this.data as Act8DataType).count;
        let cfgs = (this.info.config as Act8ConfigType)[0];
        let targeted = this.targeted;
        let ret: number[] = [];
        for (let day = 1; day <= cfgs.length; ++day) {
            if (day > count) break;
            if (targeted.indexOf(day) === -1) ret.push(day);
        }
        return ret;
    }

    private _onClickHelpBtn(): void {
        let btnNode = this._helpBtn.node;
        let param: CommonRulerHelperViewVo = {
            content: (this.info.config as Act8ConfigType)[1],
            worldPos: btnNode.convertToWorldSpaceAR(cc.v2(0, 0)),
        }
        UIMgr.Ins.open(CommonRulerHelperView, UILayerType.View, param);
    }

    private _onClickSignBtn(): void {
        let canSignDays = this._getCanSignDays();
        if (canSignDays.length === 0) {
            PopMgr.Ins.show(i18n('已签到'));
        } else {
            this._getReward(canSignDays);
        }
    }

    private _getReward(days: number[]): void {
        ActivityModule.Ins.getCommonReward({ code: this.code, jsonArgs: JSON.stringify({ codeList: days }) });
    }

    private _onItemClick(args: any, index: number, data: IActView8ComponentData): void {
        switch (data.status) {
            case REWARD_STATUS.AVAILABLE:
            // this._getReward([data.day]);
            // break;
            case REWARD_STATUS.RECEIVED:
            case REWARD_STATUS.UNAVAILABLE:
                let itemNode = this._signList.getItemByIndex(index);
                let loader = EntityDataLoader.Ins.getDataLoader(data.rewardData);
                let worldPos = itemNode.parent.convertToWorldSpaceAR(itemNode.position);
                loader.showDetails(EntityActionType.Detial, new cc.Vec4(worldPos.x, worldPos.y, itemNode.width, itemNode.height));
                break;
        }
    }
}