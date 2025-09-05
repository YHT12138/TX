import { BaseItem } from "../../../component/ui/item/BaseItem";
import { IListItem, ListView } from "../../../component/ui/list/ListView";
import { MagicalLO } from "../../../config/MagicalLO";
import { SkillBaseLO } from "../../../config/SkillBaseLO";
import { COLOR_2_FONT_COLOR, BTN_COLOR } from "../../../core/constant/ClientEnum";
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
import { MagicalUtil } from "../../magical/utils/MagicalUtil";
import { IMagicalDetailPanelData, MagicalDetailPanel } from "../../magical/views/MagicalDetailPanel";

const { ccclass, property } = cc._decorator;

export interface MagicTranSelectItemCompData {
    magicalInfo?: Magical_GameDef_S2C
    cb(info: Magical_GameDef_S2C, index?: number, fakeUuid?: string): void // 点击选择的回调

    haveHero?: number,  // 是否有英雄穿戴 1 / 0
    color?: number,     // 颜色品质

    selected?: boolean, // 是否选中
    fakeUuid?: string,     // 风物志虚拟uuid，格式：uuid#num
    index?: number; // item下标

    /**是否初始 */
    isInit: boolean;
}


@ccclass
export class MagicTranSelectItemComp extends cc.Component implements IListItem {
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


    index: number;
    private _baseItem: BaseItem;
    private get baseItem() {
        if (!this._baseItem) {
            this._baseItem = this.baseItemNode.getComponent(BaseItem);
            this._baseItem.isShowNumLabel = false;
        }
        return this._baseItem;
    }

    private _data: MagicTranSelectItemCompData = undefined
    get data(): MagicTranSelectItemCompData {
        return this._data
    }

    set data(value: MagicTranSelectItemCompData) {
        this._data = value
        this.setData(value)
    }

    public setData(data: MagicTranSelectItemCompData): void {
        if (!data) return;
        this._data = data;

        let magical = data.magicalInfo;
        let loader = EntityDataLoader.Ins.getDataLoader({ type: EEntityType_Common_Enum.EEntityTypeMagical, code: magical.code, uuid: magical.uuid }) as MagicalDataLoader;
        this.baseItem.loader = loader;
        this.itemName.string = loader.name;
        this.itemName.node.color = cc.color().fromHEX(COLOR_2_FONT_COLOR[loader.color]);


        if (data.selected) {
            this.selectBtn.color = BTN_COLOR.RED;
            this.selectBtn.string = i18n('取 消');
            this.itemBg.source = ResPathUtils.getCommonTexturePath('common/phb_img_mcdi3');
        } else {
            this.selectBtn.color = BTN_COLOR.YELLOW;
            this.selectBtn.string = i18n('选 择');
            this.itemBg.source = ResPathUtils.getCommonTexturePath('common/common_img_touxiangditu');
        }

        let onPos = data.haveHero == 1;
        if (onPos) {
            this.selectBtn.string = i18n('已穿戴');
        }
        let lock = !data.isInit || onPos;
        if (this.lockImg) {
            this.lockImg.node.active = lock;
        }
        UIUtils.setGrey(this.baseItemNode, lock);
        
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
        this.data.cb(this.data.magicalInfo, this._data.index, this._data.fakeUuid);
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
