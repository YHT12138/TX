/*
 * @Author: yg
 * @Date: 2022/08/23
 * @Description: 武器升星道具选择界面item
 */

import { BaseComponent } from "../../../extension/components/BaseComponent";
import { BaseItem } from "../../../component/ui/item/BaseItem";
import { IListItem, ListView } from "../../../component/ui/list/ListView";
import { MagicalLO } from "../../../config/MagicalLO";
import { SkillBaseLO } from "../../../config/SkillBaseLO";
import { BTN_COLOR, COLOR_2_FONT_COLOR } from "../../../core/constant/ClientEnum";
import { UIMgr } from "../../../core/manager/UIMgr";
import { ResPathUtils } from "../../../core/utils/ResPathUtils";
import { UIUtils } from "../../../core/utils/UIUtils";
import { BtnEventType } from "../../../extension/components/GameBtn/BtnEventType";
import { GameSprite } from "../../../extension/game/GameSprite";
import { ColorUtils } from "../../../extension/utils/ColorUtils";
import { UILayerType } from "../../../extension/view/types/UILayerType";
import { EEntityType_Common_Enum } from "../../../proxy/proto/CommonProto";
import { Magical_GameDef_S2C } from "../../../proxy/proto/GameDefProto";
import { MagicalType_Magical_Enum } from "../../../proxy/proto/MagicalProto";
import { CommonButtonComponent } from "../../common/component/CommonButtonComponent";
import { HeroAttrItemComponent, IHeroAttrItemComponentData } from "../../common/component/HeroAttrItemComponent";
import { EntityDataLoader } from "../../common/entites/EntityDataLoader";
import { MagicalDataLoader } from "../../common/entites/loader/MagicalDataLoader";
import { MagicalUtil } from "../utils/MagicalUtil";
import { IMagicalDetailPanelData, MagicalDetailPanel } from "../views/MagicalDetailPanel";

const { ccclass, property } = cc._decorator;

export interface IMagicalUpStarItemSelectPanelItemData {
    uuid: string;
    selected: boolean;
    magicalInfo: Magical_GameDef_S2C;
    onSelect: (uuid: string, magical: Magical_GameDef_S2C) => any;
}

@ccclass
export class MagicalUpStarItemSelectPanelItem extends BaseComponent implements IListItem {
    @property(cc.Node)
    public baseItemNode: cc.Node = undefined;
    @property(cc.Label)
    public itemName: cc.Label = undefined;
    @property(ListView)
    public attrList: ListView = undefined;
    @property(CommonButtonComponent)
    public selectBtn: CommonButtonComponent = undefined;
    @property(GameSprite)
    public itemBg: GameSprite = undefined;
    @property(GameSprite)
    public lockImg: GameSprite = undefined;
    @property(cc.Label)
    public descTxt: cc.Label = undefined;

    public index: number;
    private _data: IMagicalUpStarItemSelectPanelItemData;

    private _baseItem: BaseItem;
    private get baseItem() {
        if (!this._baseItem) {
            this._baseItem = this.baseItemNode.getComponent(BaseItem);
            this._baseItem.isShowNumLabel = false;
        }
        return this._baseItem;
    }

    public get data(): IMagicalUpStarItemSelectPanelItemData {
        return this._data;
    }

    public set data(data: IMagicalUpStarItemSelectPanelItemData) {
        this.setData(data);
    }

    public setData(data: IMagicalUpStarItemSelectPanelItemData): void {
        if (!data) return;
        this._data = data;

        let magical = data.magicalInfo;
        let loader = EntityDataLoader.Ins.getDataLoader({ type: EEntityType_Common_Enum.EEntityTypeMagical, code: magical.code, uuid: magical.uuid }) as MagicalDataLoader;
        this.baseItem.loader = loader;
        this.itemName.string = loader.name;
        this.itemName.node.color = cc.color().fromHEX(COLOR_2_FONT_COLOR[loader.color]);
        let lock = !magical.isInit
        this.lockImg.node.active = lock;
        UIUtils.setGrey(this.baseItemNode, lock);
        if (data.selected) {
            this.selectBtn.color = BTN_COLOR.RED;
            this.selectBtn.string = i18n('取 消');
            this.itemBg.source = ResPathUtils.getCommonTexturePath('common/phb_img_mcdi3');
        } else {
            this.selectBtn.color = BTN_COLOR.YELLOW;
            this.selectBtn.string = i18n('选 择');
            this.itemBg.source = ResPathUtils.getCommonTexturePath('common/common_img_touxiangditu');
        }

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
        this.descTxt.node.active = this.attrList.dataProvider.length <= 0;
        if (this.descTxt.node.active) {
            this.descTxt.string = MagicalLO.get(this.data.magicalInfo.code).desc;
        }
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
        this.data.onSelect(this.data.uuid, this.data.magicalInfo);
    }

    private _onBastItemClick(): void {
        let cfg = MagicalLO.get(this.data.magicalInfo.code);
        if (cfg.type == MagicalType_Magical_Enum.Normal) {
            let param: IMagicalDetailPanelData = {
                myMagicalUuid: this.data.magicalInfo.uuid,
                notShowOperateBtn: true
            }
            UIMgr.Ins.open(MagicalDetailPanel, UILayerType.View, param);
        }
    }
}