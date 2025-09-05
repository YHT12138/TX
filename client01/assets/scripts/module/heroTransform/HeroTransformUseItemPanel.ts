/*
 * @Author: yg
 * @Date: 2023/03/29
 * @Description: 英雄改造加速道具使用窗口
 */

import { BaseItem } from "../../component/ui/item/BaseItem";
import { MultOptGroup } from "../../component/ui/item/MultOptGroup";
import { ConstLO } from "../../config/ConstLO";
import { TimerManager } from "../../core/manager/TimerManager";
import { BasePanel } from "../../core/view/compoment/BasePanel";
import { RefClass } from "../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../extension/components/GameBtn/BtnEventType";
import { TransformHeroProxy } from "../../proxy/proxy/TransformHeroProxy";
import { CommonButtonComponent } from "../common/component/CommonButtonComponent";
import { EntityDataLoader } from "../common/entites/EntityDataLoader";
import { HeroTransformModule } from "./HeroTransformModule";


@RefClass
export class HeroTransformUseItemPanel extends BasePanel {
    private _tipsLb: cc.RichText;
    private _costItem: BaseItem;
    private _optGroup: MultOptGroup;
    private _useBtn: CommonButtonComponent;

    public constructor() {
        super();
        this.skinName = "heroTransform/prefabs/heroTransformUseItemPanel";
    }

    public init(root: cc.Node): void {
        super.init(root);
        this._tipsLb = this.ResBase.getComponent("tipsLb", cc.RichText);
        this._costItem = this.ResBase.getComponent("costItem", BaseItem);
        this._optGroup = this.ResBase.getComponent("optGroup", MultOptGroup);
        this._useBtn = this.ResBase.getComponent("useBtn", CommonButtonComponent);
    }

    protected addEvents(): void {
        super.addEvents();
        this._useBtn.addListener(BtnEventType.OnTouchTap, this._onClickUseBtn, this);
    }

    protected removeEvents(): void {
        super.removeEvents();
        this._useBtn.removeListener(BtnEventType.OnTouchTap, this._onClickUseBtn, this);
    }

    public updateView(arg?: any): void {
        super.updateView(arg);

        let costItem: number[][] = JSON.parse(ConstLO.get('TransformHeroReduceTimeItem').constValue);
        let loader = EntityDataLoader.Ins.getDataLoaderByTypeCode(costItem[0][0], costItem[0][1]);
        this._tipsLb.string = loader.desc;
        this._costItem.data = { type: loader.type, code: loader.code, num: loader.hasNum };
        this._costItem.isShowNameLabel = true;

        let addTime = +ConstLO.get('TransformHeroReduceTime').constValue;
        let leftTime = this._getLeftTime();
        let maxNum = Math.ceil(leftTime / addTime);
        this._optGroup.min = 1;
        this._optGroup.max = Math.min(maxNum, loader.hasNum);
        this._optGroup.num = 1;
    }

    private _getLeftTime(): number {
        let transformInfo = HeroTransformModule.Ins.getTransformInfo();
        let nowProgress = HeroTransformModule.Ins.getCurTransformHeroCurProgress();            // 目前的进度
        let totalProgress = HeroTransformModule.Ins.getCurTransformHeroTotalProgress();     // 总共的进度
        let increment = JSON.parse(ConstLO.get(`TransformHeroIncrement`).constValue);
        let addPreSec = increment[0] / increment[1];                                               // 每秒增加的进度
        let leftTime = (totalProgress - nowProgress) / addPreSec;                                  // 剩余的时间
        let serverTime = TimerManager.Ins.getServerTime();
        let fixTime = Math.max(serverTime - transformInfo.transformUpdateDt, 0);
        leftTime = Math.max(0, leftTime - fixTime);
        return leftTime;
    }

    private _onClickUseBtn(): void {
        let num = this._optGroup.num;
        if (num) {
            TransformHeroProxy.Ins.ReduceTransformingTimeByItemRequest({ num: num }, []);
        }
        this.close();
    }
}