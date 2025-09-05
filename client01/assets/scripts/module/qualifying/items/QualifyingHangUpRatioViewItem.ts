/*
 * @Author: yg
 * @Date: 2022/12/06
 * @Description: 排位赛挂机效率界面item
 */

import { IListItem, ListView } from "../../../component/ui/list/ListView";
import { BaseComponent } from "../../../extension/components/BaseComponent";
import { GameSprite } from "../../../extension/game/GameSprite";
import { IEntityData } from "../../common/entites/base/IEntityData";
import { QualifyingUtils } from "../utils/QualifyingUtils";
import { QualifyingStageItem } from "./QualifyingStageItem";

const { ccclass, property } = cc._decorator;

export interface IQualifyingHangUpRatioViewItemData {
    bgSource: string;
    level: number;
    rewards: IEntityData[];
}

@ccclass
export class QualifyingHangUpRatioViewItem extends BaseComponent implements IListItem {
    @property(GameSprite)
    public itemBg: GameSprite = undefined;
    @property(cc.Node)
    public stageNode: cc.Node = undefined;
    @property(ListView)
    public rewardList: ListView = undefined;
    @property(cc.Label)
    public stageName: cc.Label = undefined;

    private _stageItem: QualifyingStageItem;
    private get stageItem() {
        if (!this._stageItem) {
            this._stageItem = this.stageNode.getComponent(QualifyingStageItem);
            this._stageItem.showStageNameBg = false;
            this._stageItem.stageNameFontSize = 60;
            this._stageItem.isShowStar = false;
            this.stageItem.showStageName = false;
        }
        return this._stageItem;
    }

    public index: number;
    private _data: IQualifyingHangUpRatioViewItemData;

    public get data(): IQualifyingHangUpRatioViewItemData {
        return this._data;
    }

    public set data(data: IQualifyingHangUpRatioViewItemData) {
        this.setData(data);
    }

    public setData(data: IQualifyingHangUpRatioViewItemData): void {
        if (!data) return;
        this._data = data;

        this.itemBg.source = data.bgSource;
        this.stageItem.level = data.level;
        this.rewardList.dataProvider = data.rewards;
        let cfg = QualifyingUtils.getLevelCfg(data.level);
        this.stageName.string = cfg.strName;
    }
}