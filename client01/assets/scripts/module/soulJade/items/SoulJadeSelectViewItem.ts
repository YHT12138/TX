/*
 * @Author: yg
 * @Date: 2022/08/18
 * @Description: 武器选择界面item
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

export interface ISoulJadeSelectViewItemData {
    isPut: boolean;
    soulJadeInfo: SoulJade_GameDef_S2C;
    onClick: (soulJadeInfo: SoulJade_GameDef_S2C, isPut: boolean) => any;
}

@ccclass
export class SoulJadeSelectViewItem extends BaseComponent implements IListItem {
    @property(cc.Node)
    public baseItemNode: cc.Node = undefined;
    @property(GameSprite)
    public bg: GameSprite = undefined;
    @property(cc.Label)
    public soulJadeName: cc.Label = undefined;
    @property(ListView)
    public attrList: ListView = undefined;
    @property(CommonButtonComponent)
    public selectBtn: CommonButtonComponent = undefined;


    public index: number;
    private _data: ISoulJadeSelectViewItemData;

    private _baseItem: BaseItem;
    private get baseItem() {
        if (!this._baseItem) {
            this._baseItem = this.baseItemNode.getComponent(BaseItem);
            this._baseItem.isShowNumLabel = false;
        }
        return this._baseItem;
    }

    public get data(): ISoulJadeSelectViewItemData {
        return this._data;
    }

    public set data(data: ISoulJadeSelectViewItemData) {
        this.setData(data);
    }

    public setData(data: ISoulJadeSelectViewItemData): void {
        if (!data) return;
        this._data = data;

        let soulJadeInfo = data.soulJadeInfo;
        let loader = EntityDataLoader.Ins.getDataLoader({ type: EEntityType_Common_Enum.EEntityTypeSoulJade, code: soulJadeInfo.code, uuid: soulJadeInfo.uuid });
        this.baseItem.loader = loader;
        this.soulJadeName.string = loader.name;
        this.soulJadeName.node.color = cc.color().fromHEX(COLOR_2_FONT_COLOR[loader.color]);

        this.selectBtn.color = this.data.isPut ? BTN_COLOR.GREEN : BTN_COLOR.BLUE;
        this.selectBtn.string = this.data.isPut ? "拆 卸" : "穿 戴";
        this.bg.source = this.data.isPut ? "resources/ui/common/common/phb_img_mcdi1.png" : "resources/ui/common/common/common_img_touxiangditu.png";

        this._updateAttrList();
    }

    private _updateAttrList(): void {
        this.attrList.setItemComponent(HeroAttrItemComponent);
        let attrListData: IHeroAttrItemComponentData[] = [];
        let loader = EntityDataLoader.Ins.getDataLoader({ type: EEntityType_Common_Enum.EEntityTypeSoulJade, code: this.data.soulJadeInfo.code, uuid: this.data.soulJadeInfo.uuid }) as HeroSoulJadeDataLoader;
        let attr = JSON.parse(loader.attr);
        attr.forEach((value, index) => {
            let type = value[0];
            let num = value[1];
            attrListData.push({ type: type, value: num, valuePrefix: '+', typeTxtColor: ColorUtils.hexToCCColor(0x513b2a), valueTxtColor: ColorUtils.hexToCCColor(0x1d8558), toFixed: 2 });
        })
        this.attrList.dataProvider = attrListData;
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
        this.data.onClick(this.data.soulJadeInfo, this.data.isPut);
    }

    private _onBastItemClick(): void {
        // let cfg = SoulJadeLO.get(this.data.soulJadeInfo.code);
        // if (cfg.type == SoulJadeType_SoulJade_Enum.Normal) {
        //     let param: ISoulJadeDetailPanelData = {
        //         mySoulJadeUuid: this.data.soulJadeInfo.uuid,
        //         notShowOperateBtn: true,
        //         notShowHero: true,
        //     }
        //     UIMgr.Ins.open(SoulJadeDetailPanel, UILayerType.View, param);
        // }
    }
}