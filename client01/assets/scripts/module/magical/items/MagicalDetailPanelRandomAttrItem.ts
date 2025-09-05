/*
 * @Author: yg
 * @Date: 2022/08/22
 * @Description: 武器详情界面随机词条item
 */

import { BaseComponent } from "../../../extension/components/BaseComponent";
import { IListItem } from "../../../component/ui/list/ListView";
import { SkillBaseLO } from "../../../config/SkillBaseLO";
import { GeneralConfig } from "../../../core/constant/GeneralConfig";
import { RichTextLabelType, RichTextUtils } from "../../../core/utils/RichTextUtils";
import { GameSprite } from "../../../extension/game/GameSprite";
import { EAttrType_Battle_Enum } from "../../../proxy/proto/BattleProto";

const { ccclass, property } = cc._decorator;

export interface IMagicalDetailPanelRandomAttrItemData {
    /**属性类型 */
    type?: EAttrType_Battle_Enum;
    /**属性数值 */
    value?: number;
    /**属性数值前缀 */
    valuePrefix?: string;
    /**技能id */
    skillId?: number;

    /**追加文本 */
    appendTxt?: string;
}

@ccclass
export class MagicalDetailPanelRandomAttrItem extends BaseComponent implements IListItem {
    @property(cc.Label)
    attrName: cc.Label = undefined;
    @property(cc.Label)
    attrValue: cc.Label = undefined;
    @property(GameSprite)
    iconSprite: GameSprite = undefined;
    @property(cc.RichText)
    skillDesc?: cc.RichText = undefined;
    @property(cc.Label)
    attrValueAppendTxt?: cc.Label = undefined;


    public index: number;
    private _data: IMagicalDetailPanelRandomAttrItemData;

    public get data(): IMagicalDetailPanelRandomAttrItemData {
        return this._data;
    }

    public set data(data: IMagicalDetailPanelRandomAttrItemData) {
        this.setData(data);
    }

    public setData(data: IMagicalDetailPanelRandomAttrItemData): void {
        if (!data) return;
        this._data = data;

        let isSkill = !!data.skillId;
        this.skillDesc && (this.skillDesc.node.active = isSkill);
        this.attrName.node.active = !isSkill;
        this.attrValue.node.active = !isSkill;
        this.attrValueAppendTxt && (this.attrValueAppendTxt.node.active = !isSkill);
        if (isSkill) {
            let skillCfg = SkillBaseLO.get(data.skillId);
            this.iconSprite.source = 'magical/ui/auto/shenqi_img_jineng';
            this.skillDesc && (this.skillDesc.string = `${RichTextUtils.decorateLabel(RichTextLabelType.Color, skillCfg.name, ['#c07ec9'])}:${skillCfg.desc}`);
            this.node.height = this.skillDesc.node.height;
        } else {
            let type = data.type;
            this.iconSprite.source = GeneralConfig.getAttrIcon2(type);
            this.attrName.string = GeneralConfig.getAttrName(type);
            let prefix = (data?.valuePrefix ?? '');
            let suffix = GeneralConfig.isWholeAttrType(type) ? i18n('（唯一）') : '';
            this.attrValue.string = prefix + GeneralConfig.getAttrValueStr(type, data.value) + suffix;
            this.node.height = 40;
            let appendTxt = data.appendTxt ?? '';
            this.attrValueAppendTxt && (this.attrValueAppendTxt.string = appendTxt);
        }
    }
}