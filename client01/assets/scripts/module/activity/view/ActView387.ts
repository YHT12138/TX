/*
 * @Author: tutu
 * @Date: 2024/06/11
 * @Description: 千抽活动
 */

import { ScrollerListComponent } from "../../../component/ui/list/ScrollerListComponent";
import { BTN_COLOR, REWARD_STATUS } from "../../../core/constant/ClientEnum";
import { UIMgr } from "../../../core/manager/UIMgr";
import { PopMgr } from "../../../core/popMessage/PopMgr";
import { RefClass } from "../../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../../extension/components/GameBtn/BtnEventType";
import { GameLabel } from "../../../extension/game/GameLabel";
import { GameRichText } from "../../../extension/game/GameRichText";
import { GameSprite } from "../../../extension/game/GameSprite";
import { UILayerType } from "../../../extension/view/types/UILayerType";
import { CommonRulerHelperView, CommonRulerHelperViewVo } from "../../common/CommonRulerHelperView";
import { CommonButtonComponent } from "../../common/component/CommonButtonComponent";
import { EntityDataLoader } from "../../common/entites/EntityDataLoader";
import { EntityActionType } from "../../common/entites/types/EntityActionType";
import { NoticeMgr } from "../../notice/NoticeMgr";
import { ActEntranceBgColor } from "../ActEntranceView";
import { ActivityModule } from "../ActivityModule";
import { ActivityBaseView } from "../base/ActivityBaseView";
import { ActView387Component, IActView387ComponentData } from "../component/ActView387Component";
import { Act387ConfigType, Act387DataType } from "../types/ActivityClientEnum";
import { ActivityModuleEventType } from "../types/ActivityModuleEventType";

@RefClass
export class ActView387 extends ActivityBaseView {
    private _bannerImg: GameSprite;
    private _signTips: GameRichText;
    private _helpBtn: CommonButtonComponent;
    private _signList: ScrollerListComponent<IActView387ComponentData>;
    private _signBtn: CommonButtonComponent;
    private _signBtnNode: cc.Node;
    private _signBtnLabel: GameLabel;

    public constructor() {
        super();
        this.skinName = "activity/prefabs/views/ActView387";
    }

    public init(root: cc.Node): void {
        super.init(root);
        this._bannerImg = this.ResBase.getComponent("bannerImg", GameSprite);
        this._signTips = this.ResBase.getComponent("signTips", GameRichText);
        this._helpBtn = this.ResBase.getComponent("helpBtn", CommonButtonComponent);
        this._signList = this.ResBase.getComponent("signList", ScrollerListComponent);
        this._signList.setItemComponent(ActView387Component);
        this._signBtn = this.ResBase.getComponent("signBtn", CommonButtonComponent);
        this._signBtnNode = this.ResBase.getNode("signBtn");
        this._signBtnLabel = this.ResBase.getNode("signBtn").getChildByName("Label").getComponent(GameLabel);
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

    private getActDayInfo(): any {
        let data = (this.data as Act387DataType);
        let result = {}
        for (const key in data.dayInfo) {
            result[data.dayInfo[key].day] = data.dayInfo[key]
        }
        return result
    }

    private getMaxSignDay(){
        let maxDay  =0;
        let dayInfo = this.getActDayInfo()
        for (const key in dayInfo) {
            maxDay = Math.max(maxDay, dayInfo[key].day)
        }
        return maxDay
    }

    private _updateList(): void {
        let data = (this.data as Act387DataType);
        let count = data.count;
        let cfgs = (this.info.config as Act387DataType)[0];

        let dayInfo = this.getActDayInfo()
        let maxDay = this.getMaxSignDay()
        let dataList: IActView387ComponentData[] = [];
        for (let i = 0; i < cfgs.length; i++) {
            let day = i + 1;
            let rewards = cfgs[i];

            let status = REWARD_STATUS.UNAVAILABLE;

            if (dayInfo[day]) {
                let info = dayInfo[day];
                if (info.canReceive == 1 || info.canRechargeReceive == 1) {
                    status = REWARD_STATUS.AVAILABLE;
                } else if (info.canReceive == 2 && count > day) {
                    status = REWARD_STATUS.RECEIVED;
                } else if (info.canReceive == 2 && info.canRechargeReceive == 0 && day == maxDay) {
                    status = REWARD_STATUS.GO_RECHARGE;
                } else if (info.canReceive == 2 && info.canRechargeReceive == 0 && day != maxDay) {
                    status = REWARD_STATUS.RECEIVED;
                } else if (info.canReceive == 2 && info.canRechargeReceive == 2) {
                    status = REWARD_STATUS.RECEIVED;
                }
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
        let data = (this.data as Act387DataType);
        let num = 0;
        let signDays = (this.info.config as Act387ConfigType)[0].length;

        let dayInfo = this.getActDayInfo()
        for (const key in dayInfo) {
            let info = dayInfo[key]
            if (info.canReceive == 2) {
                num = Math.max(num, info.day)
            }
        }


        // this._signTips.string = i18n`已领天数: ${num}/${signDays}`;
        this._signTips.string = i18n`每天领取<color=#2fd2d4>10</c>抽：<color=#0fffff>${num}/${signDays}</color>`;

        this._signBtnLabel.string = i18n("领 取")

        let info = dayInfo[data.count];
        if (info) {
            if (info.canReceive == 1) {
                this._signBtnLabel.string = i18n("领 取")
                this._signBtn.color = BTN_COLOR.YELLOW;
            }
            if (info.canReceive == 2 && info.canRechargeReceive != 2) {
                this._signBtnLabel.string = i18n("再领一次")
                this._signBtn.color = BTN_COLOR.YELLOW;
            }
            if (info.canReceive == 2 && info.canRechargeReceive == 1) {
                this._signBtnLabel.string = i18n("领 取")
                this._signBtn.color = BTN_COLOR.YELLOW;
            }

            if (info.canReceive == 2 && info.canRechargeReceive == 2) {
                this._signBtnLabel.string = i18n("已领取")
                this._signBtn.color = BTN_COLOR.GRAY;
            }
        }

        // if(data.canReceive == 1 || data.canRechargeReceive == 1){
        //     NoticeMgr.Ins.addNoticeImg(this._signBtnNode, cc.v3(80,25), 0.8);
        // }else{
        //     NoticeMgr.Ins.removeNoticeImg(this._signBtnNode);
        // }

    }

    private _scrollToCurGetDay(): void {
        let count = (this.data as Act387DataType).count;
        this._signList.scrollToIndex(count);
    }

    private _onClickHelpBtn(): void {
        let btnNode = this._helpBtn.node;
        let param: CommonRulerHelperViewVo = {
            content: (this.info.config as Act387ConfigType)[2],
            worldPos: btnNode.convertToWorldSpaceAR(cc.v2(0, 0)),
        }
        UIMgr.Ins.open(CommonRulerHelperView, UILayerType.View, param);
    }

    private _getCanSignDays(): number[] {
        let ret: number[] = [];
        let dayInfo = this.getActDayInfo()

        for (const key in dayInfo) {
            let info = dayInfo[key]
            if (info.canReceive == 1 || info.canRechargeReceive == 1) {
                ret.push(info.day)
            }
        }
        return ret;
    }


    private _onClickSignBtn(): void {
        let data = (this.data as Act387DataType);
        let dayInfo = this.getActDayInfo()
        let maxDay = this.getMaxSignDay()
        let info = dayInfo[maxDay];
        let canSignDays = this._getCanSignDays();
        if (canSignDays.length === 0) {
            if (info.canReceive == 2 && info.canRechargeReceive == 0) {
                PopMgr.Ins.show(i18n('充值任意金额即可再领一次'));
                return
            }
            PopMgr.Ins.show(i18n('已领取'));
        } else {
            this._getReward(canSignDays);
        }

    }

    private _getReward(days: number[]): void {
        ActivityModule.Ins.getCommonReward({ code: this.code, jsonArgs: JSON.stringify({ codeList: days }) });
    }

    private _onItemClick(args: any, index: number, data: IActView387ComponentData): void {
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