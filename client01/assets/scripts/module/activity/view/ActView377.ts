import { BaseItem } from "../../../component/ui/item/BaseItem";
import { ActivityElementLO } from "../../../config/ActivityElementLO";
import { REWARD_STATUS } from "../../../core/constant/ClientEnum";
import { UIMgr } from "../../../core/manager/UIMgr";
import { PopMgr } from "../../../core/popMessage/PopMgr";
import { MathUtils } from "../../../core/utils/MathUtils";
import { List } from "../../../extension/basecore/List";
import { RefClass } from "../../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../../extension/components/GameBtn/BtnEventType";
import { GameLabel } from "../../../extension/game/GameLabel";
import { UILayerType } from "../../../extension/view/types/UILayerType";
import { DoCommonOperationR_Activity_S2C, EActivityType_Activity_Enum, GetCommonRewardR_Activity_S2C } from "../../../proxy/proto/ActivityProto";
import { ActivityProxy } from "../../../proxy/proxy/ActivityProxy";
import { BagItemUseData } from "../../bag/BagItemUseView";
import { BagNonselectableItemUsePanel } from "../../bag/BagNonselectableItemUsePanel";
import { CommonButtonComponent } from "../../common/component/CommonButtonComponent";
import { CommonProgressRewardsComp } from "../../common/component/CommonProgressRewardsComp";
import { CommonRewardsDetailComp } from "../../common/component/CommonRewardsDetailComp";
import { ResourceBarComponent } from "../../common/component/ResourceBarComponent";
import { EntityDataLoader } from "../../common/entites/EntityDataLoader";
import { EntityDataParser } from "../../common/entites/EntityDataParser";
import { ItemDataLoader } from "../../common/entites/loader/ItemDataLoader";
import { ActivityModule } from "../ActivityModule";
import { ActivityBaseView } from "../base/ActivityBaseView";
import { ActivityModuleEventType } from "../types/ActivityModuleEventType";
import { IActView375ItemData } from "./375/ActView375Item";


@RefClass
export class ActView377 extends ActivityBaseView {
    private _curNum: GameLabel;
    private _curNumTips: GameLabel;

    private _commonRewardsDetailComp: CommonRewardsDetailComp;
    private _scrollView: CommonProgressRewardsComp;


    private dataCode: EActivityType_Activity_Enum = 376

    public constructor() {
        super();
        this.skinName = "activity/prefabs/views/375/ActView377";
    }

    public init(root: cc.Node): void {
        super.init(root);
        this._curNum = this.ResBase.getComponent("curNum", GameLabel);
        this._commonRewardsDetailComp = this.ResBase.getComponent("commonRewardsDetailComp", CommonRewardsDetailComp);
        this._scrollView = this.ResBase.getComponent("scrollView", CommonProgressRewardsComp);
        this._curNumTips = this.ResBase.getComponent("curNumTips", GameLabel);

    }

    protected addEvents(): void {
        super.addEvents();

        ActivityModule.Ins.addListener(ActivityModuleEventType.ON_OPE_CB, this.commonOperationHandle377, this);
        ActivityModule.Ins.addListener(ActivityModuleEventType.DATA_UPDATE, this._onDataUpdate, this);
    }

    protected removeEvents(): void {
        super.removeEvents();
        ActivityModule.Ins.removeListener(ActivityModuleEventType.ON_OPE_CB, this.commonOperationHandle377, this);
        ActivityModule.Ins.removeListener(ActivityModuleEventType.DATA_UPDATE, this._onDataUpdate, this);
    }


    private commonOperationHandle377(source: any, args: any[]) {
        if (!args[0] || !args[0][0]) {
            console.error("需要在调起协议的时候额外在args传入客户端参数")
            return
        }
        let code = args[0][0].code
        if (!code || code != this.dataCode) return;
        let s2c: DoCommonOperationR_Activity_S2C | GetCommonRewardR_Activity_S2C = args[1]
        // let data = JSON.parse(s2c.info)
        // ActivityModule.Ins.setData(code, data)
        EntityDataParser.Ins.handleClientRewardAndCost(s2c.clientReward, (<any>s2c).clientCost, true);
    }


    public updateView(arg?: any): void {
        super.updateView(arg);
        let a = ActivityElementLO.get(this.code)
        if (!a || !a.element) return
        this.dataCode = JSON.parse(a.element)
        // 每次打开界面拉取数据
        ActivityProxy.Ins.GetCommonActivityInfoListRequest({ codes: new List<number>(this.dataCode) });

        this._updateCurNum();
        this._updateRewardsList();
        this._scrollToCurScore();
        this._curNumTips.string = '全服罐子积分：'
        this._commonRewardsDetailComp.hideRewards();
    }

    get data() {
        return ActivityModule.Ins.getData(this.dataCode)
    }



    private _updateCurNum(): void {

        let data = this.data;
        this._curNum.string = `${data?.centerScore ?? 0}`;


    }



    private _updateRewardsList(): void {
        let config = this.info?.config;
        if (!config) return;

        let listData: IActView375ItemData[] = [];
        let sections: number[] = [];
        let rewards = config[0].concat();
        rewards.sort((a, b) => a[1] - b[1]);
        let data = this.data;
        let curNum = data?.centerScore ?? 0;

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


    private _scrollToCurScore(): void {
        let config = this.info?.config;
        if (!config) return;

        let data = this.data;
        let curNum = data?.centerScore ?? 0;
        let targetProgress = curNum;
        let rewards = config[0].concat();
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
        let data = this.data;
        let flage = data?.centerRwd ?? 0;
        if (flage & Math.pow(2, code - 1)) {
            return true
        }
        else {
            return false
        }
    }

    private _onRewardItemClick(code: number, worldPos: cc.Vec3): void {
        let config = this.info?.config;
        if (!config) return;

        let data = this.data;
        let score = data?.centerScore ?? 0;
        let rewards = config[0];
        for (let i = 0; i < rewards.length; ++i) {
            let info = rewards[i];
            if (info[0] == code) {
                if (this._checkGet(code) || info[1] > score) {
                    this._commonRewardsDetailComp.showRewards(info[2], worldPos, cc.v2(0, 130));
                } else {
                    ActivityModule.Ins.getCommonReward({
                        code: this.dataCode,
                        jsonArgs: JSON.stringify({ center: true, code: code })
                    });
                }
                break;
            }
        }
    }



    private _onDataUpdate(source: any, args: any[]): void {
        let code: number = args && args[0];
        if (!code || code != this.dataCode) return;

        this._updateCurNum();
        this._updateRewardsList();
    }


}