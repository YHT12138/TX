/*
 * @Author: yg
 * @Date: 2022/08/18
 * @Description: 武器选择界面item
 */

import { BaseComponent } from "../../../extension/components/BaseComponent";
import { BaseItem } from "../../../component/ui/item/BaseItem";
import { IListItem, ListView } from "../../../component/ui/list/ListView";
import { MagicalLO } from "../../../config/MagicalLO";
import { SkillBaseLO } from "../../../config/SkillBaseLO";
import { COLOR_2_FONT_COLOR } from "../../../core/constant/ClientEnum";
import { UIMgr } from "../../../core/manager/UIMgr";
import { BtnEventType } from "../../../extension/components/GameBtn/BtnEventType";
import { ColorUtils } from "../../../extension/utils/ColorUtils";
import { UILayerType } from "../../../extension/view/types/UILayerType";
import { EEntityType_Common_Enum } from "../../../proxy/proto/CommonProto";
import { Magical_GameDef_S2C } from "../../../proxy/proto/GameDefProto";
import { MagicalType_Magical_Enum } from "../../../proxy/proto/MagicalProto";
import { CommonButtonComponent } from "../../common/component/CommonButtonComponent";
import { HeroAttrItemComponent, IHeroAttrItemComponentData } from "../../common/component/HeroAttrItemComponent";
import { EntityDataLoader } from "../../common/entites/EntityDataLoader";
import { MagicalUtil } from "../utils/MagicalUtil";
import { IMagicalDetailPanelData, MagicalDetailPanel } from "../views/MagicalDetailPanel";

const { ccclass, property } = cc._decorator;

export interface IMagicalSelectPanelItemData {
    magicalInfo: Magical_GameDef_S2C;
    onClick: (magicalInfo: Magical_GameDef_S2C) => any;
}

@ccclass
export class MagicalSelectPanelItem extends BaseComponent implements IListItem {
    @property(cc.Node)
    public baseItemNode: cc.Node = undefined;
    @property(cc.Label)
    public magicalName: cc.Label = undefined;
    @property(ListView)
    public attrList: ListView = undefined;
    @property(CommonButtonComponent)
    public selectBtn: CommonButtonComponent = undefined;


    public index: number;
    private _data: IMagicalSelectPanelItemData;

    private _baseItem: BaseItem;
    private get baseItem() {
        if (!this._baseItem) {
            this._baseItem = this.baseItemNode.getComponent(BaseItem);
            this._baseItem.isShowNumLabel = false;
        }
        return this._baseItem;
    }

    public get data(): IMagicalSelectPanelItemData {
        return this._data;
    }

    public set data(data: IMagicalSelectPanelItemData) {
        this.setData(data);
    }

    public setData(data: IMagicalSelectPanelItemData): void {
        if (!data) return;
        this._data = data;

        let magicalInfo = data.magicalInfo;
        let loader = EntityDataLoader.Ins.getDataLoader({ type: EEntityType_Common_Enum.EEntityTypeMagical, code: magicalInfo.code, uuid: magicalInfo.uuid });
        this.baseItem.loader = loader;
        this.magicalName.string = loader.name;
        this.magicalName.node.color = cc.color().fromHEX(COLOR_2_FONT_COLOR[loader.color]);

        this._updateAttrList();
    }

    private _updateAttrList(): void {
        this.attrList.setItemComponent(HeroAttrItemComponent);
        let attrListData: IHeroAttrItemComponentData[] = [];
        let skillListData: IHeroAttrItemComponentData[] = [];
        this.data.magicalInfo.entry?.foreach((pos, info) => {
            if (info.isShow) {
                let curCfg = MagicalUtil.getMagicalAttrUpStarCfg(info.id, info.level);
                if (curCfg.skill) {
                    let skillCfg = SkillBaseLO.get(curCfg.skill);
                    skillListData.push({ directNameTxt: i18n`技能：${skillCfg.name}`, typeTxtColor: ColorUtils.hexToCCColor(0xb43d14) });
                } else {
                    let attr: number[][] = JSON.parse(curCfg.attr);
                    let type = attr[0][0], value = attr[0][1];
                    attrListData.push({ type: type, value: value, valuePrefix: '+', typeTxtColor: ColorUtils.hexToCCColor(0x513b2a), valueTxtColor: ColorUtils.hexToCCColor(0x1d8558), toFixed: 2 });
                }
            }
        });
        this.attrList.dataProvider = attrListData.concat(skillListData);
    }

    public onEnable(): void {
        this.baseItemNode.on(cc.Node.EventType.TOUCH_END, this._onBastItemClick, this);
        this.selectBtn.addListener(BtnEventType.OnTouchTap, this._onSelectBtnClick, this);
    }

    public onDisable(): void {
        this.baseItemNode.off(cc.Node.EventType.TOUCH_END, this._onBastItemClick, this);
        this.selectBtn.removeListener(BtnEventType.OnTouchTap, this._onSelectBtnClick, this);
    }

    private _onSelectBtnClick(): void {
        this.data.onClick(this.data.magicalInfo);
    }

    private _onBastItemClick(): void {
        let cfg = MagicalLO.get(this.data.magicalInfo.code);
        if (cfg.type == MagicalType_Magical_Enum.Normal) {
            let param: IMagicalDetailPanelData = {
                myMagicalUuid: this.data.magicalInfo.uuid,
                notShowOperateBtn: true,
                notShowHero: true,
            }
            UIMgr.Ins.open(MagicalDetailPanel, UILayerType.View, param);
        }
    }
}