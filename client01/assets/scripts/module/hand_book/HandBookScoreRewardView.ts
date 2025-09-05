/*
 * @Author: yg
 * @Date: 2022/05/30
 * @Description: 图鉴积分奖励界面
 */

import { ScrollerListComponent } from "../../component/ui/list/ScrollerListComponent";
import { HeroStarHandbookLO } from "../../config/HeroStarHandbookLO";
import { BaseView } from "../../core/view/compoment/BaseView";
import { RefClass } from "../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../extension/components/GameBtn/BtnEventType";
import { MathUtil } from "../GameHall/miniGame/miniGameSaveGoat/utils/MathUtil";
import { CommonButtonComponent } from "../common/component/CommonButtonComponent";
import { HeroModule } from "../hero/HeroModule";
import { HandBookScoreRewardViewItem, IHandBookScoreRewardViewItemData } from "./items/HandBookScoreRewardViewItem";

export interface IHandBookScoreRewardViewData {
    
}

@RefClass
export class HandBookScoreRewardView extends BaseView {
    private _scoreList: ScrollerListComponent<IHandBookScoreRewardViewItemData>;
    private _myScoreGroup: cc.Node;
    private _myScoreTxt: cc.Label;
    private _ConfirmBtn: CommonButtonComponent;
    private _closeBtn: CommonButtonComponent;

    public constructor() {
        super();
        this.skinName = 'handBook/prefabs/view/handBookScoreRewardView'
        this.isOpaque = true;
    }

    public init(root: cc.Node): void {
        super.init(root);
        this._scoreList = this.ResBase.getComponent("scoreList", ScrollerListComponent);
        this._scoreList.setItemComponent(HandBookScoreRewardViewItem);
        this._myScoreGroup = this.ResBase.getNode("myScoreGroup");
        this._myScoreTxt = this.ResBase.getComponent("myScoreTxt", cc.Label);
        this._ConfirmBtn = this.ResBase.getComponent("ConfirmBtn", CommonButtonComponent);
        this._closeBtn = this.ResBase.getComponent("closeBtn", CommonButtonComponent);
    }

    protected addEvents(): void {
        super.addEvents();
        this._ConfirmBtn.addListener(BtnEventType.OnTouchTap, this.close, this);
        this._closeBtn.addListener(BtnEventType.OnTouchTap, this.close, this);
    }

    protected removeEvents(): void {
        super.removeEvents();
        this._ConfirmBtn.removeListener(BtnEventType.OnTouchTap, this.close, this);
    }

    public updateView(arg?: IHandBookScoreRewardViewData): void {
        super.updateView(arg);
        this._updataList();
        this._updataMyScore();
    }

    private _updataList(): void {
        let allCfgs = HeroStarHandbookLO.store;
        let len = allCfgs.length;
        let listData: IHandBookScoreRewardViewItemData[] = [];
        for (let i = len - 1; i >= 0;  --i) {
            let cfg = allCfgs.getValueByIndex(i);
            listData.push({ 
                preMaxScore: 0,
                cfg: cfg,
                isFirst: i == 0,
                isEnd: i == len - 1
            });
            if (i < len - 1) {
                listData[len - i - 2].preMaxScore = cfg.id;
            }
        }
        this._scoreList.dataProvider = listData;
    }
    
    private _updataMyScore(): void {
        let curGetScore = HeroModule.Ins.getCommonInfo()?.starExp ?? 0;
        this._myScoreTxt.string = curGetScore.toString();
        let allCfgs = HeroStarHandbookLO.store;
        let targetIndex = 0;
        let preMaxScore = 0;
        let targetScort = 0;
        for (let i = 0; i < allCfgs.length; ++i) {
            let cfg = allCfgs.getValueByIndex(i);
            if (cfg.id > curGetScore || i == (allCfgs.length - 1)) {
                targetIndex = i;
                targetScort = cfg.id;
                break;
            }
            preMaxScore = cfg.id;
        }
        let startY = 45;
        let firstPbHeight = 250;
        let otherPbHeight = 333;
        let baseY = Math.max(targetIndex - 1, 0) * otherPbHeight;
        if (targetIndex > 0) {
            baseY += firstPbHeight;
        }
        let targetPbHeight = targetIndex > 0 ? otherPbHeight : firstPbHeight;
        let targetPbAddY = MathUtil.clamp((curGetScore - preMaxScore) / (targetScort - preMaxScore), 0, 1) * targetPbHeight;
        this._myScoreGroup.y = startY + baseY + targetPbAddY;
        this._scoreList.scheduleOnce(() => {
            let totalHeight = this._scoreList.content.height;
            let scrollHeight = this._scoreList.scrollerView.node.height;
            let targetOffsetY = totalHeight - this._myScoreGroup.y - scrollHeight / 2;
            this._scoreList.scrollerView.scrollToOffset(cc.v2(0, targetOffsetY), 1);
        }, 0.2);
    }
}