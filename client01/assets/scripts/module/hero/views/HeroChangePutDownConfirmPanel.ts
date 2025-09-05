/*
 * @Author: yg
 * @Date: 2022/04/27
 * @Description: 英雄无损换将确认界面
 */

import { BaseItem } from "../../../component/ui/item/BaseItem";
import { HeroLO } from "../../../config/HeroLO";
import { UIMgr } from "../../../core/manager/UIMgr";
import { BasePanel } from "../../../core/view/compoment/BasePanel";
import { RefClass } from "../../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../../extension/components/GameBtn/BtnEventType";
import { EEntityType_Common_Enum } from "../../../proxy/proto/CommonProto";
import { CommonButtonComponent } from "../../common/component/CommonButtonComponent";
import { HeroModule } from "../HeroModule";
import { EHeroEventType } from "../types/EHeroEventType";
import { HeroUtils } from "../utils/HeroUtils";
import { HeroSelectView } from "./HeroSelectView";

export interface IHeroChangePutDownConfirmPanelData {
    originUuid: string;
    targetUuid: string;
}

@RefClass
export class HeroChangePutDownConfirmPanel extends BasePanel {
    private _tips: cc.RichText;
    private _originHeroItem: BaseItem;
    private _targetHeroItem: BaseItem;
    private _cancelBtn: CommonButtonComponent;
    private _okBtn: CommonButtonComponent;
    private _originHeroName: cc.Label;
    private _targetHeroName: cc.Label;

    private _param: IHeroChangePutDownConfirmPanelData;

    public constructor() {
        super();
        this.skinName = "hero/prefabs/heroChangePutDownConfirmPanel";
    }

    public init(root: cc.Node): void {
        super.init(root);
        this._tips = this.ResBase.getComponent("tips", cc.RichText);
        this._originHeroItem = this.ResBase.getComponent("originHeroItem", BaseItem);
        this._targetHeroItem = this.ResBase.getComponent("targetHeroItem", BaseItem);
        this._cancelBtn = this.ResBase.getComponent("cancelBtn", CommonButtonComponent);
        this._okBtn = this.ResBase.getComponent("okBtn", CommonButtonComponent);
        this._originHeroName = this.ResBase.getComponent("originHeroName", cc.Label);
        this._targetHeroName = this.ResBase.getComponent("targetHeroName", cc.Label);
    }

    protected addEvents(): void {
        super.addEvents();
        this._cancelBtn.addListener(BtnEventType.OnTouchTap, this._onClickCancelBtn, this);
        this._okBtn.addListener(BtnEventType.OnTouchTap, this._onClickOkBtn, this);
    }

    protected removeEvents(): void {
        super.removeEvents();
        this._cancelBtn.removeListener(BtnEventType.OnTouchTap, this._onClickCancelBtn, this);
        this._okBtn.removeListener(BtnEventType.OnTouchTap, this._onClickOkBtn, this);
    }

    public updateView(arg?: IHeroChangePutDownConfirmPanelData): void {
        super.updateView(arg);
        this._param = arg;
        let originHeroInfo = HeroModule.Ins.getHero(this._param.originUuid);
        let originHeroCfg = HeroLO.get(originHeroInfo.code);
        let targetHeroInfo = HeroModule.Ins.getHero(this._param.targetUuid);
        let targetHeroCfg = HeroLO.get(targetHeroInfo.code);
        let originHeroName = HeroModule.Ins.getHeroNameFromLo(originHeroCfg);
        let targetHeroName = HeroModule.Ins.getHeroNameFromLo(targetHeroCfg);
        this._tips.string = i18n`将<color=#e74e35>${originHeroName}</c>的等级装备无损转换至<color=#e74e35>${targetHeroName}</color>`;
        this._originHeroItem.data = { type: EEntityType_Common_Enum.EEntityTypeHero, code: originHeroInfo.code, uuid: originHeroInfo.uuid };
        this._targetHeroItem.data = { type: EEntityType_Common_Enum.EEntityTypeHero, code: targetHeroInfo.code, uuid: targetHeroInfo.uuid };
        this._originHeroName.string = originHeroName + HeroUtils.getHeroNameSuffix(originHeroInfo);
        this._originHeroName.node.color = HeroUtils.getHeroNameColor(originHeroInfo);
        this._targetHeroName.string = targetHeroName + HeroUtils.getHeroNameSuffix(targetHeroInfo);
        this._targetHeroName.node.color = HeroUtils.getHeroNameColor(targetHeroInfo);
    }

    private _onClickCancelBtn(): void {
        this.close();
    }

    private _onClickOkBtn(): void {
        HeroModule.Ins.dispatchEvent(EHeroEventType.ChangePutDown, this._param.targetUuid, this._param.targetUuid);
        UIMgr.Ins.close(HeroSelectView);
        this.close();
    }
}