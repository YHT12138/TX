import { IListItem } from "../../component/ui/list/ListView";
import { GeneralConfig } from "../../core/constant/GeneralConfig";
import { NumberFormatUtils } from "../../core/utils/NumberFormatUtils";
import { BaseComponent } from "../../extension/components/BaseComponent";
import { GameSprite } from "../../extension/game/GameSprite";
import { MathLabel } from "../../extension/game/MathLabel";
import { EAttrType_Battle_Enum } from "../../proxy/proto/BattleProto";

const { ccclass, property } = cc._decorator;

export interface IHeroTransformViewAttrItemData {
    /**基础属性类型 */
    type: EAttrType_Battle_Enum;
    /**当前属性数值 */
    curValue: number;
    /**下一星属性数值 */
    nextValue: number;
}

@ccclass
export class HeroTransformViewAttrItem extends BaseComponent implements IListItem {
    @property(GameSprite)
    attrIcon: GameSprite = undefined;
    @property(cc.Label)
    attrName: cc.Label = undefined;
    @property(MathLabel)
    attrCurValue: MathLabel = undefined;
    @property(MathLabel)
    attrNextValue: MathLabel = undefined;
    @property(GameSprite)
    arrowImg: GameSprite = undefined;

    public index: number;

    private _data: IHeroTransformViewAttrItemData;
    public get data(): IHeroTransformViewAttrItemData { return this._data; }
    public set data(data: IHeroTransformViewAttrItemData) { this.setData(data); }

    public setData(data: IHeroTransformViewAttrItemData): void {
        if (!data) return console.error(`数据为空`);
        this._data = data;

        let type = data.type;
        this.attrName.string = GeneralConfig.getAttrName(type);
        let curValue = GeneralConfig.getAttrValue(type, data.curValue, 0);
        NumberFormatUtils.formatNumStyleToMathValue(curValue, this.attrCurValue);
        let nextValue = GeneralConfig.getAttrValue(type, data.nextValue, 0);
        NumberFormatUtils.formatNumStyleToMathValue(nextValue, this.attrNextValue);
        let attrSuffix = GeneralConfig.getAttrSuffix(type);
        if (attrSuffix) {
            this.attrCurValue.suffix += attrSuffix;
            this.attrNextValue.suffix += attrSuffix;
        }
    }
}
