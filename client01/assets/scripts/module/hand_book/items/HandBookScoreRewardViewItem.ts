/*
 * @Author: yg
 * @Date: 2022/05/30
 * @Description: 图鉴积分奖励界面item
 */

import { BaseComponent } from "../../../extension/components/BaseComponent";
import { BaseItem } from "../../../component/ui/item/BaseItem";
import { IListItem, ListView } from "../../../component/ui/list/ListView";
import { HeroStarHandbookLO } from "../../../config/HeroStarHandbookLO";
import { UIUtils } from "../../../core/utils/UIUtils";
import { GameSprite } from "../../../extension/game/GameSprite";
import { IEntityData } from "../../common/entites/base/IEntityData";
import { HeroModule } from "../../hero/HeroModule";

const { ccclass, property } = cc._decorator;

export interface IHandBookScoreRewardViewItemData {
    preMaxScore: number;
    cfg: HeroStarHandbookLO;
    isFirst?: boolean;
    isEnd?: boolean;
}

@ccclass
export class HandBookScoreRewardViewItem extends BaseComponent implements IListItem {
    @property(cc.Node)
    public rewardGroup: cc.Node = undefined;
    @property(cc.Label)
    public rewardTips: cc.Label = undefined;
    @property(ListView)
    public rewardList: ListView = undefined;
    @property(cc.ProgressBar)
    public scoreBar: cc.ProgressBar = undefined;
    @property(GameSprite)
    public scoreBarTopImg: GameSprite = undefined;
    @property(cc.Label)
    public targetScore: cc.Label = undefined;


    public index: number;
    private _data: IHandBookScoreRewardViewItemData;

    public get data(): IHandBookScoreRewardViewItemData {
        return this._data;
    }

    public set data(data: IHandBookScoreRewardViewItemData) {
        this.setData(data);
    }

    public setData(data: IHandBookScoreRewardViewItemData): void {
        if (!data) return;
        this._data = data;

        let cfg = data.cfg;
        let isGet = HeroModule.Ins.isStarTargetRewardGet(cfg.id);
        // UIUtils.setBlack(this.rewardGroup, !isGet);
        if (isGet){
            this.rewardGroup.getComponent(GameSprite).source = "handBook/ui/score/tj_img_wupindi.png";
            this.rewardTips.node.y = 70;
        }else{
            this.rewardGroup.getComponent(GameSprite).source = "handBook/ui/score/not_tj_img_wupindi.png";
            this.rewardTips.node.y = 73;
        }
        this.rewardTips.string = i18n`${isGet ? i18n('已') : i18n('未')}获得奖励`;
        this.rewardTips.node.color = cc.color().fromHEX(isGet ? '#e8d089' : '#7d7e81');
        this._updateRewardList(JSON.parse(cfg.reward));
        this._updatePb();
    }

    private _updateRewardList(rewards: number[][]): void {
        let listData: IEntityData[] = [];
        rewards.forEach((reward) => {
            listData.push({ type: reward[0], code: reward[1], num: reward[2] });
        });
        this.rewardList.setItemComponent(BaseItem);
        this.rewardList.dataProvider = listData;
        let isGet = HeroModule.Ins.isStarTargetRewardGet(this.data.cfg.id);
        this.scheduleOnce(() => {
            this.rewardList.node.children.forEach((node) => {
                UIUtils.setBlack(node, !isGet);
            });
        }, 0);
    }

    private _updatePb(): void {
        let targetScore = this.data.cfg.id;
        this.targetScore.string = targetScore.toString();
        this.scoreBarTopImg.node.active = !!this.data.isEnd;
        let pbHeight = this.data.isFirst ? 250 : 335;
        this.scoreBar.node.height = pbHeight;
        this.scoreBar.totalLength = pbHeight - 9;
        this.scoreBar.barSprite.node.y = -pbHeight + 3;
        let curGetScore = HeroModule.Ins.getCommonInfo()?.starExp ?? 0;
        let preMaxScore = this.data.preMaxScore;
        this.scoreBar.progress = Math.max(0, curGetScore - preMaxScore) / (targetScore - preMaxScore);
    }
}