
import { ListView } from "../../component/ui/list/ListView";
import { PopMgr } from "../../core/popMessage/PopMgr";
import { BasePanel } from "../../core/view/compoment/BasePanel";
import { RefClass } from "../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../extension/components/GameBtn/BtnEventType";
import { EndlessTowerProxy } from "../../proxy/proxy/EndlessTowerProxy";
import { CommonButtonComponent } from "../common/component/CommonButtonComponent";
import { IEntityData } from "../common/entites/base/IEntityData";
import { EndlessTowerModule } from "./EndlessTowerModule";






@RefClass
export class EndlessTowerDayRewView extends BasePanel {

    private _rewardList: ListView;

    private _btn_confirm: CommonButtonComponent;

    public constructor() {
        super();
        this.skinName = 'endlessTower/prefab/endlessTowerDayRewView';
    }

    public init(root: cc.Node): void {
        super.init(root);
        this._rewardList = this.ResBase.getComponent("rewardList", ListView);
        this._btn_confirm = this.ResBase.getComponent("btn_confirm", CommonButtonComponent);


    }

    public updateView(args: any): void {
        let info = EndlessTowerModule.Ins.challengeInfo?.dailyReward;
        let dataList: IEntityData[] = [];
        if (info) {
            let level = info.level;
            if (info.reward || level == 0) {
                //已经领取的，展示明天可以领取的
                level = EndlessTowerModule.Ins.challengeInfo?.level;
                this._btn_confirm.string = i18n('明日可领取');
            }
            else {
                //展示目前的
                this._btn_confirm.string = i18n('领 取');
            }
            let rew = EndlessTowerModule.Ins.getDayRewByLevel(level);
            if (rew && rew.length > 0) {
                rew.forEach((value) => {
                    let c: IEntityData = {
                        type: value[0],
                        code: value[1],
                        num: value[2],
                    }
                    dataList.push(c);
                })
            }
        }
        this._rewardList.dataProvider = dataList;

    }

    private _click() {
        let info = EndlessTowerModule.Ins.challengeInfo?.dailyReward
        if (!info) {
            return
        }
        if (this._rewardList.dataProvider.length > 0) {
            if (info.level == 0) {
                PopMgr.Ins.show(i18n('明日可领取'));
            }
            else if (info.reward) {
                PopMgr.Ins.show(i18n('今日已领取,请每日再来'));
            }
            else {
                EndlessTowerProxy.Ins.EndlessTowerDailyRewardRequest();
                this.close();
            }
        }
        else {
            PopMgr.Ins.show(i18n('暂无可领取奖励'));
        }
    }
    protected addEvents(): void {
        this._btn_confirm.addListener(BtnEventType.OnTouchEnd, this._click, this);
    }
    protected removeEvents(): void {
        this._btn_confirm.removeListener(BtnEventType.OnTouchEnd, this._click, this);

    }



}