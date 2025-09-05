/*
 * @Author: yg
 * @Date: 2022/12/07
 * @Description: 排位赛等级奖励领取界面item
 */

import { IListItem, ListView } from "../../../component/ui/list/ListView";
import { BTN_COLOR } from "../../../core/constant/ClientEnum";
import { ResPathUtils } from "../../../core/utils/ResPathUtils";
import { BaseComponent } from "../../../extension/components/BaseComponent";
import { BtnEventType } from "../../../extension/components/GameBtn/BtnEventType";
import { GameSprite } from "../../../extension/game/GameSprite";
import { CommonButtonComponent } from "../../common/component/CommonButtonComponent";
import { IEntityData } from "../../common/entites/base/IEntityData";
import { QualifyingUtils } from "../utils/QualifyingUtils";
import { QualifyingStageItem } from "./QualifyingStageItem";

const { ccclass, property } = cc._decorator;

export enum QualifyingAchieveState {
    /**可领取 */
    CanGet,
    /**不可领取 */
    CantGet,
    /**已领取 */
    Received,
}

export interface IQualifyingAchieveRewardViewItemData {
    code: number;
    level: number;
    rewards: IEntityData[];
    state: QualifyingAchieveState;
    onClickGetBtn: (code: number, level: number) => any;
}

@ccclass
export class QualifyingAchieveRewardViewItem extends BaseComponent implements IListItem {
    @property(cc.Node)
    public stageNode: cc.Node = undefined;
    @property(ListView)
    public rewardList: ListView = undefined;
    @property(CommonButtonComponent)
    public getBtn: CommonButtonComponent = undefined;
    @property(GameSprite)
    public bgImg: GameSprite = undefined;
    @property(cc.Label)
    public stageName: cc.Label = undefined;

    private _stageItem: QualifyingStageItem;
    private get stageItem() {
        if (!this._stageItem) {
            this._stageItem = this.stageNode.getComponent(QualifyingStageItem);
            this._stageItem.showStageNameBg = false;
            this._stageItem.stageNameFontSize = 60;
            this._stageItem.isShowStar = false;
            this._stageItem.showStageName = false;
        }
        return this._stageItem;
    }

    public index: number;
    private _data: IQualifyingAchieveRewardViewItemData;

    public get data(): IQualifyingAchieveRewardViewItemData {
        return this._data;
    }

    public set data(data: IQualifyingAchieveRewardViewItemData) {
        this.setData(data);
    }

    public setData(data: IQualifyingAchieveRewardViewItemData): void {
        if (!data) return;
        this._data = data;

        this.stageItem.level = data.level;
        this.rewardList.dataProvider = data.rewards;

        this.getBtn.color = data.state == QualifyingAchieveState.CanGet ? BTN_COLOR.YELLOW : BTN_COLOR.GRAY;
        this.getBtn.string = data.state == QualifyingAchieveState.Received ? i18n('已领取') : i18n('领取');
        this.bgImg.source = ResPathUtils.getCommonTexturePath(data.state == QualifyingAchieveState.CanGet ? 'common/phb_img_mcdi4' : 'common/common_img_touxiangditu1');
        let cfg = QualifyingUtils.getLevelCfg(data.level);
        this.stageName.string = cfg.strName;
    }

    public onEnable(): void {
        this.getBtn.addListener(BtnEventType.OnTouchTap, this._onGetBtnClick, this);
    }

    public onDisable(): void {
        this.getBtn.removeListener(BtnEventType.OnTouchTap, this._onGetBtnClick, this);
    }

    private _onGetBtnClick(): void {
        this.data.onClickGetBtn(this.data.code, this.data.level);
    }
}