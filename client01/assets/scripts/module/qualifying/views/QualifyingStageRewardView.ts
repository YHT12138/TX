/*
 * @Author: yg
 * @Date: 2022/12/07
 * @Description: 排位赛等级奖励领取界面
 */

import { ScrollerListComponent } from "../../../component/ui/list/ScrollerListComponent";
import { QualifyingHLevelLO } from "../../../config/QualifyingHLevelLO";
import { PopMgr } from "../../../core/popMessage/PopMgr";
import { BaseView } from "../../../core/view/compoment/BaseView";
import { RefClass } from "../../../extension/basecore/RefDecorator";
import { QualifyingProxy } from "../../../proxy/proxy/QualifyingProxy";
import { IQualifyingAchieveRewardViewItemData, QualifyingAchieveRewardViewItem, QualifyingAchieveState } from "../items/QualifyingAchieveRewardViewItem";
import { QualifyingModule } from "../QualifyingModule";
import { QualifyingModuleEventType } from "../types/QualifyingModuleEventType";

export interface IQualifyingAchieveRewardViewData {
    
}

@RefClass
export class QualifyingStageRewardView extends BaseView {
    private _stageRewardList: ScrollerListComponent<IQualifyingAchieveRewardViewItemData>;

    public constructor() {
        super();
        this.skinName = "qualifying/prefabs/qualifyingStageRewardView";
    }

    public init(root: cc.Node): void {
        super.init(root);
        this._stageRewardList = this.ResBase.getComponent("stageRewardList", ScrollerListComponent);
        this._stageRewardList.setItemComponent(QualifyingAchieveRewardViewItem);
    }

    protected addEvents(): void {
        super.addEvents();
        QualifyingModule.Ins.addListener(QualifyingModuleEventType.InfoUpdate, this._updateStageRewardList, this);
    }

    protected removeEvents(): void {
        super.removeEvents();
        QualifyingModule.Ins.removeListener(QualifyingModuleEventType.InfoUpdate, this._updateStageRewardList, this);
    }

    public updateView(arg?: IQualifyingAchieveRewardViewData): void {
        super.updateView(arg);
        this._updateStageRewardList();
    }

    private _updateStageRewardList(): void {
        let listData: IQualifyingAchieveRewardViewItemData[] = [];
        QualifyingHLevelLO.store.foreach((code, cfg) => {
            listData.push({
                code: cfg.code,
                level: cfg.key,
                rewards: cfg.rewards.entites.getArray(),
                state: this._getItemState(code, cfg.key),
                onClickGetBtn: this._onClickGetBtn.bind(this)
            })
        });
        listData.sort((a, b) => {
            return a.state - b.state;
        })
        this._stageRewardList.replaceAll(listData);
    }

    private _getItemState(code: number, needLevel: number): QualifyingAchieveState {
        if (QualifyingModule.Ins.isHLevelRewardReceived(code)) {
            return QualifyingAchieveState.Received;
        } else {
            let hLevel = QualifyingModule.Ins.info?.hLevel ?? 0;
            return hLevel >= needLevel ? QualifyingAchieveState.CanGet : QualifyingAchieveState.CantGet;
        }
    }

    private _onClickGetBtn(code: number, level: number): void {
        let state = this._getItemState(code, level);
        if (state == QualifyingAchieveState.Received) {
            PopMgr.Ins.show(i18n('已领取'));
        } else if (state == QualifyingAchieveState.CantGet) {
            PopMgr.Ins.show(i18n('段位不足'));
        } else {
            QualifyingProxy.Ins.ReceiveHLevelRewardRequest({code: code});
        }
    }
}