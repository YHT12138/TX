/*
 * @Author: yg
 * @Date: 2022/12/06
 * @Description: 排位赛挂机效率展示界面
 */

import { ScrollerListComponent } from "../../../component/ui/list/ScrollerListComponent";
import { QualifyingLevelLO } from "../../../config/QualifyingLevelLO";
import { ResPathUtils } from "../../../core/utils/ResPathUtils";
import { BaseView } from "../../../core/view/compoment/BaseView";
import { RefClass } from "../../../extension/basecore/RefDecorator";
import { IQualifyingHangUpRatioViewItemData, QualifyingHangUpRatioViewItem } from "../items/QualifyingHangUpRatioViewItem";
import { QualifyingModule } from "../QualifyingModule";

export interface IQualifyingHangUpRatioViewData {
    
}

@RefClass
export class QualifyingHangUpRatioView extends BaseView {
    private _hangUpList: ScrollerListComponent<IQualifyingHangUpRatioViewItemData>;

    public constructor() {
        super();
        this.skinName = "qualifying/prefabs/qualifyingHangUpRatioView";
    }

    public init(root: cc.Node): void {
        super.init(root);
        this._hangUpList = this.ResBase.getComponent("hangUpList", ScrollerListComponent);
        this._hangUpList.setItemComponent(QualifyingHangUpRatioViewItem);
    }

    protected addEvents(): void {
        super.addEvents();
    }

    protected removeEvents(): void {
        super.removeEvents();
    }

    public updateView(arg?: IQualifyingHangUpRatioViewData): void {
        super.updateView(arg);
        this._updateHangUpList();
    }

    private _updateHangUpList(): void {
        let listData: IQualifyingHangUpRatioViewItemData[] = [];
        let lastCfg: QualifyingLevelLO;
        let lastRank = 0;
        let targetTime = 60 * 60;
        let curLevel = QualifyingModule.Ins.info?.level ?? 1;
        let curStepLevel = 0;
        QualifyingLevelLO.store.foreach((level, cfg) => {
            let lastRewardRate = lastCfg ? (targetTime / lastCfg.hangUpCd) : 0;
            let curRewardRate = targetTime / cfg.hangUpCd;
            let showHangUp = false;
            let data: IQualifyingHangUpRatioViewItemData = { level: level, rewards: [], bgSource: ResPathUtils.getCommonTexturePath('common/common_img_touxiangditu') };
            cfg.hangUpRewards.entites.forEach((curLoader, index) => {
                let lastLoaderIndex = lastCfg?.hangUpRewards?.entites?.getIndexByFunc((loader) => loader.code == curLoader.code);
                let lastLoader = lastCfg?.hangUpRewards?.entites?.get(lastLoaderIndex);
                let curRewardNum = curLoader.num * curRewardRate;
                let lastRewardNum = lastLoader ? (lastLoader.num * lastRewardRate) : 0;
                if (curRewardNum > lastRewardNum) showHangUp = true;
                data.rewards.push({ type: curLoader.type, code: curLoader.code, num: curRewardNum });
            })
            let rank = cfg.rank;
            if (showHangUp || rank != lastRank) {
                listData.push(data);
                if (curLevel >= level) curStepLevel = level;
            }
            lastCfg = cfg;
            lastRank = rank;
        })
        for (let i = 0; i < listData.length; ++i) {
            let data = listData[i];
            if (curStepLevel == data.level) {
                data.bgSource = ResPathUtils.getCommonTexturePath('common/phb_img_mcdi2');
                this._hangUpList.scrollToIndex(i);
                break;
            }
        }
        this._hangUpList.dataProvider = listData;
    }
}