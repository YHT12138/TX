/*
 * @Author: yg
 * @Date: 2023/04/21
 * @Description: 
 */

import { BaseItem } from "../../../../component/ui/item/BaseItem";
import { REWARD_STATUS } from "../../../../core/constant/ClientEnum";
import { UIMgr } from "../../../../core/manager/UIMgr";
import { PopMgr } from "../../../../core/popMessage/PopMgr";
import { MathUtils } from "../../../../core/utils/MathUtils";
import { List } from "../../../../extension/basecore/List";
import { RefClass } from "../../../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../../../extension/components/GameBtn/BtnEventType";
import { GameLabel } from "../../../../extension/game/GameLabel";
import { UILayerType } from "../../../../extension/view/types/UILayerType";
import { DoCommonOperationR_Activity_S2C } from "../../../../proxy/proto/ActivityProto";
import { ActivityProxy } from "../../../../proxy/proxy/ActivityProxy";
import { BagItemUseData } from "../../../bag/BagItemUseView";
import { BagNonselectableItemUsePanel } from "../../../bag/BagNonselectableItemUsePanel";
import { CommonButtonComponent } from "../../../common/component/CommonButtonComponent";
import { CommonProgressRewardsComp } from "../../../common/component/CommonProgressRewardsComp";
import { CommonRewardsDetailComp } from "../../../common/component/CommonRewardsDetailComp";
import { ResourceBarComponent } from "../../../common/component/ResourceBarComponent";
import { EntityDataLoader } from "../../../common/entites/EntityDataLoader";
import { EntityDataParser } from "../../../common/entites/EntityDataParser";
import { ItemDataLoader } from "../../../common/entites/loader/ItemDataLoader";
import { ActivityModule } from "../../ActivityModule";
import { ActivityBaseView } from "../../base/ActivityBaseView";
import { Act375ConfigType, Act375DataType } from "../../types/ActivityClientEnum";
import { ActivityModuleEventType } from "../../types/ActivityModuleEventType";
import { IActView375ItemData } from "./ActView375Item";

const enum OperateType {
    /**捐献 */
    Donate = 1,
    /**领奖励 */
    GetReward = 2,
}

@RefClass
export class ActView375 extends ActivityBaseView {
    private _curNum: GameLabel;
    private _bigReward: BaseItem;
    private _bigRewardGet: cc.Node;
    private _donateBtn: CommonButtonComponent;
    private _commonRewardsDetailComp: CommonRewardsDetailComp;
    private _scrollView: CommonProgressRewardsComp;
    private _curNumTips: GameLabel;
    private _resourceBar: ResourceBarComponent;

    public constructor() {
        super();
        this.skinName = "activity/prefabs/views/375/ActView375";
    }

    public init(root: cc.Node): void {
        super.init(root);
        this._curNum = this.ResBase.getComponent("curNum", GameLabel);
        this._bigReward = this.ResBase.getComponent("bigReward", BaseItem);
        this._bigRewardGet = this.ResBase.getNode("bigRewardGet");
        this._donateBtn = this.ResBase.getComponent("donateBtn", CommonButtonComponent);
        this._commonRewardsDetailComp = this.ResBase.getComponent("commonRewardsDetailComp", CommonRewardsDetailComp);
        this._scrollView = this.ResBase.getComponent("scrollView", CommonProgressRewardsComp);
        this._curNumTips = this.ResBase.getComponent("curNumTips", GameLabel);
        this._resourceBar = this.ResBase.getComponent("resourceBar", ResourceBarComponent);
    }

    protected addEvents(): void {
        super.addEvents();
        this._donateBtn.addListener(BtnEventType.OnTouchTap, this._onDonateBtnClick, this);

        ActivityModule.Ins.addListener(ActivityModuleEventType.ON_OPE_CB, this._opCallBack, this);
        ActivityModule.Ins.addListener(ActivityModuleEventType.DATA_UPDATE, this._onDataUpdate, this);
    }

    protected removeEvents(): void {
        super.removeEvents();
        this._donateBtn.removeListener(BtnEventType.OnTouchTap, this._onDonateBtnClick, this);

        ActivityModule.Ins.removeListener(ActivityModuleEventType.ON_OPE_CB, this._opCallBack, this);
        ActivityModule.Ins.removeListener(ActivityModuleEventType.DATA_UPDATE, this._onDataUpdate, this);
    }

    public updateView(arg?: any): void {
        super.updateView(arg);

        // 每次打开界面拉取数据
        ActivityProxy.Ins.GetCommonActivityInfoListRequest({ codes: new List<number>(this.code) });

        this._updateCurNum();
        this._updateBigReward();
        this._updateRewardsList();
        this._updateResourceBar();
        this._scrollToCurScore();

        this._commonRewardsDetailComp.hideRewards();
    }

    private _updateCurNum(): void {
        let data: Act375DataType = this.data;
        this._curNum.string = `${data?.score ?? 0}个`;

        // let config: Act375ConfigType = this.info?.config;
        // if (!config) return;
        // let costItem = config[0][0];
        // let loader = EntityDataLoader.Ins.getDataLoader({ type: costItem[0], code: costItem[1], num: costItem[2] });
        // this._curNumTips.string = `当前${loader.name}数量：`;
    }

    private _updateBigReward(): void {
        let config: Act375ConfigType = this.info?.config;
        if (!config) return;

        let rewards = config[1].concat();
        rewards.sort((a, b) => a[1] - b[1]);
        let bigReward = rewards[rewards.length - 1];
        let showReward = bigReward[2][0];
        this._bigReward.data = { type: showReward[0], code: showReward[1], num: showReward[2] };

        this._bigRewardGet.active = this._checkGet(bigReward[0]);
    }

    private _updateRewardsList(): void {
        let config: Act375ConfigType = this.info?.config;
        if (!config) return;

        let listData: IActView375ItemData[] = [];
        let sections: number[] = [];
        let rewards = config[1].concat();
        rewards.sort((a, b) => a[1] - b[1]);
        let data: Act375DataType = this.data;
        let curNum = data.score ?? 0;

        rewards.forEach((reward) => {
            let needNum = reward[1];
            let code = reward[0];
            let state = REWARD_STATUS.UNAVAILABLE;
            if (this._checkGet(code)) {
                state = REWARD_STATUS.RECEIVED;
            } else if (curNum >= needNum) {
                state = REWARD_STATUS.AVAILABLE;
            }
            listData.push({
                code: code,
                num: needNum,
                state: state,
                onClick: this._onRewardItemClick.bind(this)
            })
            sections.push(needNum);
        })
        this._scrollView.setListData(listData);
        this._scrollView.setSections(sections);

        this._scrollView.setProgress(curNum);
    }

    private _updateResourceBar(): void {
        let config: Act375ConfigType = this.info?.config;
        if (!config) return;

        let data: [type: number, code: number, showAdd: boolean][] = [];
        config[0].forEach((cost) => {
            data.push([cost[0], cost[1], false]);
        })
        this._resourceBar.setData({data: data});
    }

    private _scrollToCurScore(): void {
        let config: Act375ConfigType = this.info?.config;
        if (!config) return;

        let data: Act375DataType = this.data;
        let curNum = data.score ?? 0;
        let targetProgress = curNum;
        let rewards = config[1].concat();
        rewards.sort((a, b) => a[1] - b[1]);
        for (let i = 0; i < rewards.length; ++i) {
            let info = rewards[i];
            let needNum = info[1];
            if (needNum <= curNum) {
                let code = info[0];
                if (!this._checkGet(code)) {
                    targetProgress = needNum;
                    break;
                }
            } else {
                break;
            }
        }
        this._scrollView.scrollToProgress(targetProgress, -50);
    }

    private _checkGet(code: number): boolean {
        let data: Act375DataType = this.data;
        let flage = data?.rewardFlag ?? 0;
        return MathUtils.checkBit(flage, code);
    }

    private _onRewardItemClick(code: number, worldPos: cc.Vec3): void {
        let config: Act375ConfigType = this.info?.config;
        if (!config) return;

        let data: Act375DataType = this.data;
        let score = data?.score ?? 0;
        let rewards = config[1];
        for (let i = 0; i < rewards.length; ++i) {
            let info = rewards[i];
            if (info[0] == code) {
                if (this._checkGet(code) || info[1] > score) {
                    this._commonRewardsDetailComp.showRewards(info[2], worldPos, cc.v2(0, 130));
                } else {
                    let id = OperateType.GetReward;
                    ActivityModule.Ins.doCommonOperation({
                        code: this.code,
                        jsonArgs: JSON.stringify({ id: id, progress: code })
                    }, { id: id });
                }
                break;
            }
        }
    }

    private _opCallBack(target: ActivityModule, args: any[]): void {
        if (!args) return;

        let callInfo: { code: number, id: OperateType } = args[0][0];
        let code = callInfo.code;
        if (!code || code != this.code) return;

        let s2c: DoCommonOperationR_Activity_S2C = args[1];
        EntityDataParser.Ins.handleClientRewardAndCost(s2c.clientReward, s2c.clientCost, true);

        if (callInfo.id == OperateType.Donate) {
            PopMgr.Ins.show('祝福成功');
        }
    }

    private _onDataUpdate(source: any, args: any[]): void {
        let code: number = args && args[0];
        if (!code || code != this.code) return;

        this._updateCurNum();
        this._updateRewardsList();
        this._updateResourceBar();
    }

    private _onDonateBtnClick(): void {
        let config: Act375ConfigType = this.info?.config;
        if (!config) return;

        let costItem = config[0][0];
        let loader = EntityDataLoader.Ins.getDataLoader({ type: costItem[0], code: costItem[1], num: costItem[2] }) as ItemDataLoader;
        if (loader.hasNum <= 0) {
            PopMgr.Ins.show(`${loader.name}不足`);
            return;
        }
        let param: BagItemUseData = {
            type: undefined,
            itemInfo: loader,
            customUseFunc: (num) => {
                if (num > 0) {
                    let id = OperateType.Donate;
                    ActivityModule.Ins.doCommonOperation({
                        code: this.code,
                        jsonArgs: JSON.stringify({ id: id, num: num })
                    }, { id: id });
                }
            }
        };
        UIMgr.Ins.open(BagNonselectableItemUsePanel, UILayerType.View, param);
    }
}