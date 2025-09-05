/*
 * @Author: yg
 * @Date: 2022/04/27
 * @Description: 装备进阶界面
 */

import { BaseItem } from "../../../component/ui/item/BaseItem";
import { PopMgr } from "../../../core/popMessage/PopMgr";
import { BasePanel } from "../../../core/view/compoment/BasePanel";
import { RefClass } from "../../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../../extension/components/GameBtn/BtnEventType";
import { EEntityType_Common_Enum } from "../../../proxy/proto/CommonProto";
import { EquipProxy } from "../../../proxy/proxy/EquipProxy";
import { CommonButtonComponent } from "../../common/component/CommonButtonComponent";
import { EntityDataLoader } from "../../common/entites/EntityDataLoader";
import { HeroEquipDataLoader } from "../../common/entites/loader/HeroEquipDataLoader";
import { EntityGetWayType } from "../../common/entites/types/EntityGetWayType";
import { HeroEquipModule } from "../HeroEquipModule";
import { HeroEquipUtils } from "../utils/HeroEquipUtils";

export interface IMagicalUpSectionPanelData {
    equipUuid: string;
}

@RefClass
export class HeroEquipUpSectionPanel extends BasePanel {
    private _curEquip: BaseItem;
    private _nextEquip: BaseItem;
    private _cancelBtn: CommonButtonComponent;
    private _confirmBtn: CommonButtonComponent;

    private _curUuid: string;
    private _curUpCost: number[][];

    public constructor() {
        super();
        this.skinName = "heroEquip/prefabs/heroEquipUpSectionPanel";
    }

    public init(root: cc.Node): void {
        super.init(root);
        this._curEquip = this.ResBase.getComponent("curEquip", BaseItem);
        this._curEquip.touchEnable = true;
        this._curEquip.isShowNumLabel = false;
        this._nextEquip = this.ResBase.getComponent("nextEquip", BaseItem);
        this._nextEquip.touchEnable = true;
        this._nextEquip.isShowNumLabel = false;
        this._cancelBtn = this.ResBase.getComponent("cancelBtn", CommonButtonComponent);
        this._confirmBtn = this.ResBase.getComponent("confirmBtn", CommonButtonComponent);
    }

    protected addEvents(): void {
        super.addEvents();
        this._cancelBtn.addListener(BtnEventType.OnTouchTap, this.close, this);
        this._confirmBtn.addListener(BtnEventType.OnTouchTap, this._onClickUpSectionBtn, this);
    }

    protected removeEvents(): void {
        super.removeEvents();
        this._cancelBtn.removeListener(BtnEventType.OnTouchTap, this.close, this);
        this._confirmBtn.removeListener(BtnEventType.OnTouchTap, this._onClickUpSectionBtn, this);
    }

    public updateView(arg?: IMagicalUpSectionPanelData): void {
        super.updateView(arg);
        this._curUuid = arg.equipUuid;
        let equipInfo = HeroEquipModule.Ins.getEquipByUuid(this._curUuid);
        let code = equipInfo.code;
        let sectionLevel = equipInfo.sectionLevel;
        let curLoader = EntityDataLoader.Ins.getDataLoader({ type: EEntityType_Common_Enum.EEntityTypeEquip, code: code, uuid: this._curUuid }) as HeroEquipDataLoader;
        this._curEquip.loader = curLoader;
        let nextLoader = EntityDataLoader.Ins.getDataLoader({ type: EEntityType_Common_Enum.EEntityTypeEquip, code: code, uuid: this._curUuid }) as HeroEquipDataLoader;
        nextLoader.forceShowSectionLevel = sectionLevel + 1;
        nextLoader.forceShowLevel = equipInfo.level + 1;
        nextLoader.forceAddSuitNum = 1;
        this._nextEquip.loader = nextLoader;
        this._curUpCost = HeroEquipUtils.getUpSectionCost(code, sectionLevel);
    }

    private _onClickUpSectionBtn(): void {
        let equipInfo = HeroEquipModule.Ins.getEquipByUuid(this._curUuid);
        if (HeroEquipUtils.checkCanUpSectionWithMaster(equipInfo)) {
            if (EntityDataLoader.Ins.checkEnough(this._curUpCost, true, EntityGetWayType.Panel)) {
                EquipProxy.Ins.EquipUpSectionRequest({ uuid: equipInfo.uuid }, [() => {
                    this.close();
                }]);
            }
        } else {
            PopMgr.Ins.show(i18n('装备等级不能高于主公等级'));
        }
    }
}