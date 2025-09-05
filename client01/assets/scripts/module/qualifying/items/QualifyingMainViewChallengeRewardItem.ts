/*
 * @Author: yg
 * @Date: 2022/11/22
 * @Description: 排位赛主界面奖励item
 */

import { IListItem } from "../../../component/ui/list/ListView";
import { QualifyingBattleTimesLO } from "../../../config/QualifyingBattleTimesLO";
import { Mathf } from "../../../extension/basecore/Mathf";
import { BaseComponent } from "../../../extension/components/BaseComponent";
import { GameSprite } from "../../../extension/game/GameSprite";
import { QualifyingModule } from "../QualifyingModule";

const { ccclass, property } = cc._decorator;

export interface IQualifyingMainViewChallengeRewardItemData {
    cfg: QualifyingBattleTimesLO;
    index: number;
    onClickItem: (cfg: QualifyingBattleTimesLO, index: number) => any;
}

@ccclass
export class QualifyingMainViewChallengeRewardItem extends BaseComponent implements IListItem {
    @property(GameSprite)
    public rewardImg: GameSprite = undefined;


    public index: number;
    private _data: IQualifyingMainViewChallengeRewardItemData;

    public get data(): IQualifyingMainViewChallengeRewardItemData {
        return this._data;
    }

    public set data(data: IQualifyingMainViewChallengeRewardItemData) {
        this.setData(data);
    }

    public setData(data: IQualifyingMainViewChallengeRewardItemData): void {
        if (!data) return;
        this._data = data;

        let cfg = this.data.cfg;
        let imgIndex = Mathf.clamp(data.index, 1, 5);
        let canReceive = false;
        if (QualifyingModule.Ins.isDailyChallengeRewardReceived(cfg.code)) {
            this.rewardImg.source = `qualifying/ui/auto/common_icon_pwsbxdk${imgIndex}`;
        } else {
            this.rewardImg.source = `qualifying/ui/auto/common_icon_pwsbx${imgIndex}`;
            let todayChallengeTime = QualifyingModule.Ins.info?.hDailyBattleTimes ?? 0;
            canReceive = todayChallengeTime >= cfg.key;
        }

        let tweenNode = this.rewardImg.node;
        cc.Tween.stopAllByTarget(tweenNode);
        tweenNode.angle = 0;
        if (canReceive) {
            cc.tween(this.rewardImg.node)
                .repeatForever(
                    cc.tween(this.rewardImg.node)
                        .repeat(3, cc.tween(this.rewardImg.node).to(0.1, { angle: -5 }).to(0.1, { angle: 5 }))
                        .delay(0.4)
                ).start();
        }
    }

    public onEnable(): void {
        this.rewardImg.node.on(cc.Node.EventType.TOUCH_END, this._onClick, this);
    }

    public onDisable(): void {
        this.rewardImg.node.off(cc.Node.EventType.TOUCH_END, this._onClick, this);
    }

    private _onClick(): void {
        this.data.onClickItem(this.data.cfg, this.data.index - 1);
    }
}