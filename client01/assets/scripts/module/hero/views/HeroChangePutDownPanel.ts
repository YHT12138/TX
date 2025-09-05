/*
 * @Author: yg
 * @Date: 2022/04/27
 * @Description: 英雄无损换将界面
 */

import { BaseItem } from "../../../component/ui/item/BaseItem";
import { HeroLO } from "../../../config/HeroLO";
import { UIMgr } from "../../../core/manager/UIMgr";
import { PopMgr } from "../../../core/popMessage/PopMgr";
import { BasePanel } from "../../../core/view/compoment/BasePanel";
import { RefClass } from "../../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../../extension/components/GameBtn/BtnEventType";
import { UILayerType } from "../../../extension/view/types/UILayerType";
import { EEntityType_Common_Enum } from "../../../proxy/proto/CommonProto";
import { CommonButtonComponent } from "../../common/component/CommonButtonComponent";
import { HeroModule } from "../HeroModule";
import { EHeroEventType } from "../types/EHeroEventType";
import { HeroUtils } from "../utils/HeroUtils";
import { HeroRebornPutDownPanel, IHeroRebornPutDownPanelData } from "./HeroRebornPutDownPanel";
import { HeroSelectView, IHeroSelectViewData } from "./HeroSelectView";

export interface IHeroChangePutDownPanelData {
    heroUuid: string;
}

@RefClass
export class HeroChangePutDownPanel extends BasePanel {
    private _tips: cc.RichText;
    private _heroItem: BaseItem;
    private _putDownBtn: CommonButtonComponent;
    private _lossLessChangeBtn: CommonButtonComponent;
    private _heroName: cc.Label;

    private _param: IHeroChangePutDownPanelData;

    public constructor() {
        super();
        this.skinName = "hero/prefabs/heroChangePutDownPanel";
    }

    public init(root: cc.Node): void {
        super.init(root);
        this._tips = this.ResBase.getComponent("tips", cc.RichText);
        this._heroItem = this.ResBase.getComponent("heroItem", BaseItem);
        this._putDownBtn = this.ResBase.getComponent("putDownBtn", CommonButtonComponent);
        this._lossLessChangeBtn = this.ResBase.getComponent("lossLessChangeBtn", CommonButtonComponent);
        this._heroName = this.ResBase.getComponent("heroName", cc.Label);
    }

    protected addEvents(): void {
        super.addEvents();
        this._putDownBtn.addListener(BtnEventType.OnTouchTap, this._onClickPutDownBtn, this);
        this._lossLessChangeBtn.addListener(BtnEventType.OnTouchTap, this._onClickLossLessBtn, this);
    }

    protected removeEvents(): void {
        super.removeEvents();
        this._putDownBtn.removeListener(BtnEventType.OnTouchTap, this._onClickPutDownBtn, this);
        this._lossLessChangeBtn.removeListener(BtnEventType.OnTouchTap, this._onClickLossLessBtn, this);
    }

    public updateView(arg?: IHeroChangePutDownPanelData): void {
        super.updateView(arg);
        this._param = arg;
        let heroInfo = HeroModule.Ins.getHero(this._param.heroUuid);
        let heroCfg = HeroLO.get(heroInfo.code);
        let heroName = HeroModule.Ins.getHeroNameFromLo(heroCfg);
        this._tips.string = i18n`对队士<color=#c9383f>${heroName}</c>进行如下操作`;
        this._heroItem.data = { type: EEntityType_Common_Enum.EEntityTypeHero, code: heroInfo.code, uuid: heroInfo.uuid };
        this._heroName.string = heroName + HeroUtils.getHeroNameSuffix(heroInfo);
        this._heroName.node.color = HeroUtils.getHeroNameColor(heroInfo);
    }

    private _onClickPutDownBtn(): void {
        if (HeroModule.Ins.onPosCount > 1) {
            let uuid = this._param.heroUuid;
            if (HeroUtils.isCanRebornPutDownHero(uuid)) {
                let param: IHeroRebornPutDownPanelData = {
                    heroUuid: uuid
                }
                UIMgr.Ins.open(HeroRebornPutDownPanel, UILayerType.View, param);
            } else {
                HeroModule.Ins.dispatchEvent(EHeroEventType.NormalPutDown, uuid);
            }
        } else {
            PopMgr.Ins.show(i18n('不能下阵所有队士'));
        }
        this.close();
    }

    private _onClickLossLessBtn(): void {
        let param: IHeroSelectViewData = {
            originUuid: this._param.heroUuid
        }
        UIMgr.Ins.open(HeroSelectView, UILayerType.View, param);
        this.close();
    }
}