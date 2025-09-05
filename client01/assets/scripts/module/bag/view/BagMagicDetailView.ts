import { BaseItem } from "../../../component/ui/item/BaseItem";
import { ListView } from "../../../component/ui/list/ListView";
import { COLOR_2_FONT_COLOR, COLOR_CONFIG } from "../../../core/constant/ClientEnum";
import { GeneralConfig } from "../../../core/constant/GeneralConfig";
import { BasePanel } from "../../../core/view/compoment/BasePanel";
import { RefClass } from "../../../extension/basecore/RefDecorator";
import { GameLabel } from "../../../extension/game/GameLabel";
import { Magical_GameDef_S2C } from "../../../proxy/proto/GameDefProto";
import { IEntityDataLoader } from "../../common/entites/loader/IEntityDataLoader";
import { IMagicalDetailPanelRandomAttrItemData, MagicalDetailPanelRandomAttrItem } from "../../magical/items/MagicalDetailPanelRandomAttrItem";
import { MagicalUtil } from "../../magical/utils/MagicalUtil";


export interface BagMagicalDetailViewData {
    leftMagic: Magical_GameDef_S2C,

    itemInfo: IEntityDataLoader
}

@RefClass
export class BagMagicalDetailView extends BasePanel {
    private _magicalQuality: GameLabel;
    private _magicalItem: BaseItem;
    private _basicAttrList: ListView;
    private _randomAttrList: ListView;
    private _randomAttrDesc1: GameLabel;
    private _randomAttrDesc2: GameLabel;
    private _magicalDesc: GameLabel;
    private _magicalName: cc.Label;
    public constructor() {
        super();
        this.skinName ='bag/prefabs/view/bagMagicDetailView'
    }

    public init(root: cc.Node): void {
        super.init(root);
        this._magicalItem = this.ResBase.getComponent("magicalItem", BaseItem);
        this._magicalQuality = this.ResBase.getComponent("magicalQuality", GameLabel);
        this._basicAttrList = this.ResBase.getComponent("basicAttrList", ListView);
        this._basicAttrList.setItemComponent(MagicalDetailPanelRandomAttrItem)

        this._randomAttrList = this.ResBase.getComponent("randomAttrList", ListView);
        this._randomAttrList.setItemComponent(MagicalDetailPanelRandomAttrItem)
        this._randomAttrDesc1 = this.ResBase.getComponent("randomAttrDesc1", GameLabel);
        this._randomAttrDesc2 = this.ResBase.getComponent("randomAttrDesc2", GameLabel);
        this._magicalDesc = this.ResBase.getComponent("magicalDesc", GameLabel);
        this._magicalName = this.ResBase.getComponent("magicalName", cc.Label);


    }

    public updateView(args: BagMagicalDetailViewData): void {
        if (args.leftMagic) {
            this._randomAttrList.node.active = true
            this._randomAttrDesc1.node.active = false
            this._randomAttrDesc2.node.active = false

            let randomAttrlistData: IMagicalDetailPanelRandomAttrItemData[] = [];
            let randomSkilllistData: IMagicalDetailPanelRandomAttrItemData[] = [];
            let star = args.leftMagic.reformStar ?? 0;
            let attrAddPercent = MagicalUtil.getMagicalTransformStarCfg(args.leftMagic.code, star)?.attr ?? 0;
            let showAttrAdd = attrAddPercent > 0;
            args.leftMagic.entry?.foreach((pos, info) => {
                if (info.isShow) {
                    let cfg = MagicalUtil.getMagicalAttrUpStarCfg(info.id, info.level);
                    if (cfg.skill) {
                        randomSkilllistData.push({ skillId: MagicalUtil.getMagicalTransformSkillCfg(info.id, star) ?? cfg.skill });
                    } else {
                        let attr: number[][] = JSON.parse(cfg.attr);
                        let type = attr[0][0];
                        let value = attr[0][1];
                        let appendTxt: string;
                        if (showAttrAdd) {
                            let addValue = Math.floor(value * attrAddPercent);
                            appendTxt = `(+${GeneralConfig.getAttrValue(type, addValue)}${GeneralConfig.getAttrSuffix(type)})`;
                        }
                        randomAttrlistData.push({ type: type, value: value, valuePrefix: '+', appendTxt: appendTxt });
                    }
                }
            })
            this._randomAttrList.dataProvider = randomAttrlistData.concat(randomSkilllistData);
        }
        else {
            this._randomAttrList.node.active = false
            this._randomAttrDesc1.node.active = true
            this._randomAttrDesc2.node.active = true
        }


        let basicAttrlistData: IMagicalDetailPanelRandomAttrItemData[] = [];
        let upLevelCfg = MagicalUtil.getMagicalUpLevelCfg(args.itemInfo.code, 1);
        (JSON.parse(upLevelCfg.attr) as number[][]).forEach((attr) => {
            let type = attr[0];
            let value = attr[1];
            let appendTxt: string;
            // if (showAttrAdd) {
            //     let addValue = Math.floor(value * attrAddPercent);
            //     appendTxt = `(+${GeneralConfig.getAttrValue(type, addValue)}${GeneralConfig.getAttrSuffix(type)})`;
            // }
            basicAttrlistData.push({ type: type, value: value, valuePrefix: '+', appendTxt: appendTxt });
        })
        this._basicAttrList.dataProvider=basicAttrlistData
        this._magicalName.string = args.itemInfo.name;
        this._magicalName.node.color = cc.color().fromHEX(COLOR_2_FONT_COLOR[args.itemInfo.color]);
        this._magicalQuality.string = i18n`品质：${COLOR_CONFIG[args.itemInfo.color].qualityName}`;
        this._magicalDesc.string = args.itemInfo.desc
        this._magicalItem.loader = args.itemInfo;
    }

}