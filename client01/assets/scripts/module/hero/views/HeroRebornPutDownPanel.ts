/*
 * @Author: yg
 * @Date: 2022/04/27
 * @Description: 英雄重生下阵界面
 */

import { ListView } from "../../../component/ui/list/ListView";
import { BasePanel } from "../../../core/view/compoment/BasePanel";
import { RefClass } from "../../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../../extension/components/GameBtn/BtnEventType";
import { HeroRollbackPreviewR_Hero_S2C, HeroRollbackType_Hero_Enum } from "../../../proxy/proto/HeroProto";
import { HeroProxy } from "../../../proxy/proxy/HeroProxy";
import { CommonButtonComponent } from "../../common/component/CommonButtonComponent";
import { HeroModule } from "../HeroModule";
import { HeroRebornPutDownPanelItem, IHeroRebornPutDownPanelItemData } from "../items/HeroRebornPutDownPanelItem";
import { EHeroEventType } from "../types/EHeroEventType";

export interface IHeroRebornPutDownPanelData {
    heroUuid: string;
}

@RefClass
export class HeroRebornPutDownPanel extends BasePanel {
    private _rewardList: ListView;
    private _putDownBtn: CommonButtonComponent;
    private _rebornBtn: CommonButtonComponent;

    private _param: IHeroRebornPutDownPanelData;

    public constructor() {
        super();
        this.skinName = "hero/prefabs/heroRebornPutDownPanel";
    }

    public init(root: cc.Node): void {
        super.init(root);
        this._rewardList = this.ResBase.getComponent("rewardList", ListView);
        this._rewardList.setItemComponent(HeroRebornPutDownPanelItem);
        this._putDownBtn = this.ResBase.getComponent("putDownBtn", CommonButtonComponent);
        this._rebornBtn = this.ResBase.getComponent("rebornBtn", CommonButtonComponent);
    }

    protected addEvents(): void {
        super.addEvents();
        this._putDownBtn.addListener(BtnEventType.OnTouchTap, this._onClickPutDownBtn, this);
        this._rebornBtn.addListener(BtnEventType.OnTouchTap, this._onClickRebornBtn, this);
    }

    protected removeEvents(): void {
        super.removeEvents();
        this._putDownBtn.removeListener(BtnEventType.OnTouchTap, this._onClickPutDownBtn, this);
        this._rebornBtn.removeListener(BtnEventType.OnTouchTap, this._onClickRebornBtn, this);
    }

    public updateView(arg?: IHeroRebornPutDownPanelData): void {
        super.updateView(arg);
        this._param = arg;
        this._rewardList.dataProvider = [];
        HeroProxy.Ins.HeroRollbackPreviewRequest({ uuid: this._param.heroUuid, type: HeroRollbackType_Hero_Enum.Level }, [this._updateRewrdList.bind(this)]);
    }

    private _updateRewrdList(s2c: HeroRollbackPreviewR_Hero_S2C): void {
        if (s2c?.rewardPreview?.rewards?.length) {
            let listData: IHeroRebornPutDownPanelItemData[] = [];
            s2c.rewardPreview.rewards.forEach((reward) => {
                listData.push({ itemData: { type: reward.type, code: reward.code, num: reward.num } });
            })
            this._rewardList.dataProvider = listData;
        }
    }

    private _onClickPutDownBtn(): void {
        HeroModule.Ins.dispatchEvent(EHeroEventType.NormalPutDown, this._param.heroUuid);
        this.close();
    }

    private _onClickRebornBtn(): void {

        //不允许
        if (HeroModule.Ins.isHeroInResetState(this._param.heroUuid)) {
            this.close();
            return;
        }


        HeroModule.Ins.dispatchEvent(EHeroEventType.RebornPutDown, this._param.heroUuid);
        this.close();
    }
}