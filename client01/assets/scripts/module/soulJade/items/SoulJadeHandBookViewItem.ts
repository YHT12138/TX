/*
 * @Description: 魂玉图鉴item
 */

import { BaseComponent } from "../../../extension/components/BaseComponent";
import { BaseItem } from "../../../component/ui/item/BaseItem";
import { IListItem, ListView } from "../../../component/ui/list/ListView";
import { SoulJadeLO } from "../../../config/SoulJadeLO";
import { SkillBaseLO } from "../../../config/SkillBaseLO";
import { BTN_COLOR, COLOR_2_FONT_COLOR } from "../../../core/constant/ClientEnum";
import { UIMgr } from "../../../core/manager/UIMgr";
import { BtnEventType } from "../../../extension/components/GameBtn/BtnEventType";
import { ColorUtils } from "../../../extension/utils/ColorUtils";
import { UILayerType } from "../../../extension/view/types/UILayerType";
import { EEntityType_Common_Enum } from "../../../proxy/proto/CommonProto";
import { SoulJade_GameDef_S2C } from "../../../proxy/proto/GameDefProto";
import { CommonButtonComponent } from "../../common/component/CommonButtonComponent";
import { HeroAttrItemComponent, IHeroAttrItemComponentData } from "../../common/component/HeroAttrItemComponent";
import { EntityDataLoader } from "../../common/entites/EntityDataLoader";
import { SoulJadeUtil } from "../utils/SoulJadeUtil";
import { HeroSoulJadeDataLoader } from "../../common/entites/loader/HeroSoulJadeDataLoader";
import { GameSprite } from "../../../extension/game/GameSprite";

const { ccclass, property } = cc._decorator;

export interface ISoulJadeHandBookViewItemData {
    soulJadeInfo: SoulJade_GameDef_S2C;
}

@ccclass
export class SoulJadeHandBookViewItem extends BaseComponent implements IListItem {
    @property(cc.Node)
    public baseItemNode: cc.Node = undefined;
    @property(cc.Label)
    public soulJadeName: cc.Label = undefined;
    @property(ListView)
    public attrList: ListView = undefined;
    @property(cc.Label)
    public soulJadeName1: cc.Label = undefined;
    @property(ListView)
    public attrList1: ListView = undefined;


    public index: number;
    private _data: ISoulJadeHandBookViewItemData;

    private _baseItem: BaseItem;
    private get baseItem() {
        if (!this._baseItem) {
            this._baseItem = this.baseItemNode.getComponent(BaseItem);
            this._baseItem.isShowNumLabel = false;
        }
        return this._baseItem;
    }

    public get data(): ISoulJadeHandBookViewItemData {
        return this._data;
    }

    public set data(data: ISoulJadeHandBookViewItemData) {
        this.setData(data);
    }

    public setData(data: ISoulJadeHandBookViewItemData): void {
        if (!data) return;
        this._data = data;

        //道具图标
        let soulJadeInfo = data.soulJadeInfo;
        let a = SoulJadeLO.get(soulJadeInfo.code)
        let loader = EntityDataLoader.Ins.getDataLoader({ type: EEntityType_Common_Enum.EEntityTypeSoulJade, code: soulJadeInfo.code, uuid: soulJadeInfo.uuid });
        this.baseItem.loader = loader;
        //道具名
        this.soulJadeName.string = a.name + "Lv.1";
        this.soulJadeName1.string = a.name + "Lv.30";

        this._updateAttrList();
    }

    private _updateAttrList(): void {
        this.attrList.setItemComponent(HeroAttrItemComponent);
        this.attrList1.setItemComponent(HeroAttrItemComponent);

        this.attrList.dataProvider = this.updateList(1);
        this.attrList1.dataProvider = this.updateList(30);
    }

    private updateList(Level: number) {
        let attrListData: IHeroAttrItemComponentData[] = [];
        let loader = SoulJadeUtil.getSoulJadeUpLevelCfg(this.data.soulJadeInfo.code, Level)
        let attr = JSON.parse(loader.attr);
        attr.forEach((value, index) => {
            let type = value[0];
            let num = value[1];
            attrListData.push({ type: type, value: num, valuePrefix: '+', typeTxtColor: ColorUtils.hexToCCColor(0x513b2a), valueTxtColor: ColorUtils.hexToCCColor(0x1d8558), toFixed: 2 });
        })

        return attrListData
    }
}