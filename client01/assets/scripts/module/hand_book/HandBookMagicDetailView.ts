import { BaseItem } from "../../component/ui/item/BaseItem";
import { ListView } from "../../component/ui/list/ListView";
import { MagicalPositionAttrLO } from "../../config/MagicalPositionAttrLO";
import { COLOR_2_FONT_COLOR, COLOR_CONFIG } from "../../core/constant/ClientEnum";
import { UIMgr } from "../../core/manager/UIMgr";
import { BasePanel } from "../../core/view/compoment/BasePanel";
import { Dictionary } from "../../extension/basecore/Dictionary";
import { RefClass } from "../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../extension/components/GameBtn/BtnEventType";
import { GameButton } from "../../extension/game/GameButton";
import { UILayerType } from "../../extension/view/types/UILayerType";
import { EEntityType_Common_Enum } from "../../proxy/proto/CommonProto";
import { HeroAttrItemComponent, IHeroAttrItemComponentData } from "../common/component/HeroAttrItemComponent";
import { EntityDataLoader } from "../common/entites/EntityDataLoader";
import { MagicalModule } from "../magical/MagicalModule";
import { MagicalUtil } from "../magical/utils/MagicalUtil";
import { HandBookMagicAttrDetailView } from "./HandBookMagicAttrDetailView";

export interface HandBookMagicalDetailViewData {
    magicalCode: number;
    /**是否显示初始属性，默认显示满级满星属性 */
    showInitValue?: boolean;
}

@RefClass
export class HandBookMagicalDetailView extends BasePanel {
    private _magicalItem: BaseItem;
    private _magicalName: cc.Label;
    private _magicalQuality: cc.Label;
    private _basicAttrList: ListView;
    private _magicalDesc: cc.Label;
    private _attrName_random: cc.Label;
    private _upStarAttrList: ListView;
    private _upStarAttrGroup: cc.Node;
    private _freeBtn: GameButton;

    private _magicCode: number;

    public constructor() {
        super();
        this.skinName = 'handBook/prefabs/view/handBookMagicDetailView';
    }

    public init(root: cc.Node): void {
        super.init(root);
        this._magicalItem = this.ResBase.getComponent("magicalItem", BaseItem);
        this._magicalItem.isShowNumLabel = false;
        this._magicalName = this.ResBase.getComponent("magicalName", cc.Label);
        this._magicalQuality = this.ResBase.getComponent("magicalQuality", cc.Label);
        this._basicAttrList = this.ResBase.getComponent("basicAttrList", ListView);
        this._basicAttrList.setItemComponent(HeroAttrItemComponent);
        this._magicalDesc = this.ResBase.getComponent("magicalDesc", cc.Label);
        this._freeBtn = this.ResBase.getComponent("freeBtn", GameButton);
        this._upStarAttrList = this.ResBase.getComponent("upStarAttrList", ListView);
        this._upStarAttrList.setItemComponent(HeroAttrItemComponent);
        this._upStarAttrGroup = this.ResBase.getNode("upStarAttrGroup");
        this._attrName_random = this.ResBase.getComponent("attrName_random", cc.Label);
    }

    protected addEvents(): void {
        super.addEvents();
        this._freeBtn.addListener(BtnEventType.OnTouchTap, this._openAttrView, this);
    }

    protected removeEvents(): void {
        super.removeEvents();
        this._freeBtn.removeListener(BtnEventType.OnTouchTap, this._openAttrView, this);
    }

    private _openAttrView() {
        let data: HandBookMagicalDetailViewData = {
            magicalCode: this._magicCode
        };
        UIMgr.Ins.open(HandBookMagicAttrDetailView, UILayerType.View, data);
    }


    public updateView(arg?: HandBookMagicalDetailViewData): void {
        super.updateView(arg);
        this._magicCode = arg.magicalCode;
        this._updateMagicalInfo();
        this._updateAttrAndSkill(!!arg?.showInitValue);
    }


    private _updateMagicalInfo(): void {
        let loader = EntityDataLoader.Ins.getDataLoader({
            type: EEntityType_Common_Enum.EEntityTypeMagical,
            code: this._magicCode,
        });

        this._magicalItem.loader = loader;
        this._magicalName.string = loader.name;
        this._magicalName.node.color = cc.color().fromHEX(COLOR_2_FONT_COLOR[loader.color]);
        let colorConfig = COLOR_CONFIG[loader.color];
        this._magicalQuality.string = i18n`品质：${colorConfig.qualityName}`;
        this._magicalDesc.string = loader.desc;

        let [min, max] = MagicalUtil.getMagicalRandomAttrNum(loader.code);
        this._attrName_random.string = i18n`${colorConfig.name}品质武器随机获取${min}${max > min ? ('~' + max) : ''}条随机属性`;
    }

    private _updateAttrAndSkill(showInit: boolean): void {
        let basicAttrlistData: IHeroAttrItemComponentData[] = [];
        let upStarAttrlistData: IHeroAttrItemComponentData[] = [];
        let targetLevel = showInit ? 1 : MagicalUtil.getMagicalMaxLevel(this._magicCode);
        let upLevelCfg = MagicalUtil.getMagicalUpLevelCfg(this._magicCode, targetLevel);
        (JSON.parse(upLevelCfg.attr) as number[][]).forEach((attr) => {
            basicAttrlistData.push({ type: attr[0], value: attr[1], valuePrefix: '+', toFixed: 2 });
        })
        this._basicAttrList.dataProvider = basicAttrlistData;

        let loader = EntityDataLoader.Ins.getDataLoader({
            type: EEntityType_Common_Enum.EEntityTypeMagical,
            code: this._magicCode,
        });

        this._upStarAttrGroup.active = loader.color >= MagicalModule.Ins.MinUpStarMagicalColoe && !showInit;
        if (this._upStarAttrGroup.active) {
            let maxStar = MagicalUtil.getMagicalMaxStar();
            let dictionaryAttr = new Dictionary<number, number>();
            MagicalPositionAttrLO.store.forEach((value) => {
                if (value.level == maxStar) {
                    let attr = JSON.parse(value.attr);
                    if (attr[0]) {
                        let keyAttr = attr[0][0]
                        let valueAttr = attr[0][1]
                        if (dictionaryAttr.getValue(keyAttr)) {
                            let cur = dictionaryAttr.getValue(keyAttr)
                            cur += valueAttr;
                            dictionaryAttr.setValue(keyAttr, cur)
                        }
                        else {
                            dictionaryAttr.setValue(keyAttr, valueAttr)
                        }
                    }
                }
            })
            dictionaryAttr.foreach((key, value) => {
                upStarAttrlistData.push({ type: key, value: value, valuePrefix: '+', toFixed: 2 });
            })
            this._upStarAttrList.dataProvider = upStarAttrlistData;
        }
    }
}