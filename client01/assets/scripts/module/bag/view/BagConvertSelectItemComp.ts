import { BaseItem } from "../../../component/ui/item/BaseItem";
import { IListItem, ListView } from "../../../component/ui/list/ListView";
import { RuneLO } from "../../../config/RuneLO";
import { SkillBaseLO } from "../../../config/SkillBaseLO";
import { BTN_COLOR, COLOR_2_FONT_COLOR } from "../../../core/constant/ClientEnum";
import { PopMgr } from "../../../core/popMessage/PopMgr";
import { UIUtils } from "../../../core/utils/UIUtils";
import { BtnEventType } from "../../../extension/components/GameBtn/BtnEventType";
import { ColorUtils } from "../../../extension/utils/ColorUtils";
import { EEntityType_Common_Enum } from "../../../proxy/proto/CommonProto";
import { Magical_GameDef_S2C, Rune_GameDef_S2C } from "../../../proxy/proto/GameDefProto";
import { CommonButtonComponent } from "../../common/component/CommonButtonComponent";
import { HeroAttrItemComponent, IHeroAttrItemComponentData } from "../../common/component/HeroAttrItemComponent";
import { EntityDataLoader } from "../../common/entites/EntityDataLoader";
import { MagicalUtil } from "../../magical/utils/MagicalUtil";


const { ccclass, property } = cc._decorator;


export interface BagConverSelectItemCompData {
    itemInfo: Magical_GameDef_S2C | Rune_GameDef_S2C,

    onClick: (magicalInfo: Magical_GameDef_S2C | Rune_GameDef_S2C, type: EEntityType_Common_Enum) => any;

    type: EEntityType_Common_Enum,

    curChooseUUid: string,

    sortIndex: number,

    isGary: boolean
}

@ccclass
export class BagConverSelectItemComp extends cc.Component implements IListItem {

    @property(cc.Label)
    itemName: cc.Label = null;

    @property(cc.Label)
    hasNum: cc.Label = null;

    @property(cc.Node)
    baseItem: cc.Node = null;

    @property(ListView)
    attrList: ListView = undefined


    @property(CommonButtonComponent)
    btn: CommonButtonComponent = undefined

    // private _isGray: boolean = false;

    index: number;

    get data() {
        return this._data
    }

    private _data: BagConverSelectItemCompData = undefined

    set data(value: BagConverSelectItemCompData) {
        this._data = value
        let loader = EntityDataLoader.Ins.getDataLoader({ type: value.type, code: value.itemInfo.code, uuid: value.itemInfo.uuid })
        let comp = this.baseItem.getComponent(BaseItem)
        comp.isShowNameLabel = false
        comp.isShowNumLabel = false
        comp.loader = loader
        comp.touchEnable = true
        this.itemName.string = loader.name;
        this.itemName.node.color = cc.color().fromHEX(COLOR_2_FONT_COLOR[loader.color]);

        // this._isGray = false;


        if (value.type == EEntityType_Common_Enum.EEntityTypeMagical) {
            this._updateAttrList();
            this.hasNum.node.parent.active = false;
            // //@ts-ignore
            // let ccc: Magical_GameDef_S2C = value.itemInfo;
            // if (ccc.exp != 0 || !this._isOriMagic(ccc)) {
            //     this._isGray = true;
            // }
        }
        else if (value.type == EEntityType_Common_Enum.EEntityTypeRune) {
            this._runeListView();
            this.hasNum.node.parent.active = true;
            this.hasNum.string = String(loader.hasNum)
        }

        if (!this._data.curChooseUUid) {
            this.btn.string = '选择'
            this.btn.color = BTN_COLOR.YELLOW
        }
        else {
            if (this._data.curChooseUUid == value.itemInfo.uuid) {
                this.btn.string = '取消'
                this.btn.color = BTN_COLOR.GREEN

            }
            else {
                this.btn.string = '替换'
                this.btn.color = BTN_COLOR.YELLOW

            }
        }

        UIUtils.setGrey(this.node, this._data.isGary);

    }

    private _isOriMagic(val: Magical_GameDef_S2C) {
        let entry = val.entry
        for (let i = 0; i < entry?.length; ++i) {
            let entryInfo = entry.getValueByIndex(i);
            if (entryInfo.level != 0) {
                return false
            }
        }
        return true;

    }


    private _runeListView() {
        //属性
        let config = RuneLO.get(this._data.itemInfo.code)

        let attr = JSON.parse(config.attr)
        let attrList = []
        attr.forEach((value, index) => {
            let type = value[0];
            let num = value[1];
            attrList.push({ type: type, value: num, valuePrefix: '+', showAttrIcon: false, toFixed: 2 });
        })
        let RuneProxy = this._data.itemInfo as Rune_GameDef_S2C

        RuneProxy.choseAttr?.foreach?.((type, value) => {
            attrList.push({ type: type, value: value, valuePrefix: '+', showAttrIcon: false, toFixed: 2 });
        })
        this.attrList.dataProvider = attrList;
    }

    private _updateAttrList(): void {
        this.attrList.setItemComponent(HeroAttrItemComponent);
        let attrListData: IHeroAttrItemComponentData[] = [];
        let skillListData: IHeroAttrItemComponentData[] = [];

        let info: Magical_GameDef_S2C = this._data.itemInfo as Magical_GameDef_S2C

        info.entry?.foreach((pos, info) => {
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




    private click() {
        if (this._data.onClick) {
            if (this._data.isGary && this._data.type == EEntityType_Common_Enum.EEntityTypeMagical) {
                PopMgr.Ins.show("不能转换已培养过的武器");
                return
            }

            this._data.onClick(this._data.itemInfo, this._data.type)
        }
    }

    protected onEnable(): void {
        this.btn.addListener(BtnEventType.OnTouchEnd, this.click, this)
    }


    protected onDisable(): void {
        this.btn.removeListener(BtnEventType.OnTouchEnd, this.click, this);
        // this._isGray = false;

    }
}
