/*
 * @Author: yg
 * @Date: 2022/08/24
 * @Description: 武器刻印子界面属性item
 */

import { BaseComponent } from "../../../extension/components/BaseComponent";
import { IListItem } from "../../../component/ui/list/ListView";
import { SkillBaseLO } from "../../../config/SkillBaseLO";
import { GeneralConfig } from "../../../core/constant/GeneralConfig";
import { PopMgr } from "../../../core/popMessage/PopMgr";
import { UIUtils } from "../../../core/utils/UIUtils";
import { GameSpine } from "../../../extension/game/GameSpine";
import { GameSprite } from "../../../extension/game/GameSprite";
import { entryInfo_GameDef_S2C } from "../../../proxy/proto/GameDefProto";
import { MagicalUtil } from "../utils/MagicalUtil";

const { ccclass, property } = cc._decorator;

export interface IMagicalEngraveSubViewAttrItemData {
    index: number;
    pos: number;
    info: entryInfo_GameDef_S2C;
    hideNext: boolean;
    isSkill: boolean;
    showBg?: boolean;
    canSelect: boolean;
    selected: boolean;
    cantSelectTips: string;
    onSelect: (pos: number, index: number) => any;
}

@ccclass
export class MagicalEngraveSubViewAttrItem extends BaseComponent implements IListItem {
    @property(GameSprite)
    public attrBgImg: GameSprite = undefined;
    @property(cc.Label)
    public attrName: cc.Label = undefined;
    @property(cc.Label)
    public attrLeftValue: cc.Label = undefined;
    @property(cc.Label)
    public attrRightValue: cc.Label = undefined;
    @property(GameSpine)
    public engraveEffect: GameSpine = undefined;
    @property(GameSpine)
    public updateEffect: GameSpine = undefined;
    @property(GameSprite)
    public selectImgBg: GameSprite = undefined;
    @property(GameSprite)
    public selectImg: GameSprite = undefined;


    public index: number;
    private _data: IMagicalEngraveSubViewAttrItemData;

    public get data(): IMagicalEngraveSubViewAttrItemData {
        return this._data;
    }

    public set data(data: IMagicalEngraveSubViewAttrItemData) {
        this.setData(data);
    }

    public setData(data: IMagicalEngraveSubViewAttrItemData): void {
        if (!data) return;
        this._data = data;

        this.attrBgImg.node.active = data.showBg;

        let info = data.info;
        if (info.isShow) {
            let cfg = MagicalUtil.getMagicalAttrUpStarCfg(info.id, info.level);
            if (data.isSkill) {
                this.attrName.string = i18n('技能：');
                let skillCfg = SkillBaseLO.get(cfg.skill);
                this.attrLeftValue.string = skillCfg.name;
                this.attrRightValue.string = data.hideNext ? '???' : skillCfg.name;
            } else {
                let attr: number[][] = JSON.parse(cfg.attr);
                let type = attr[0][0], value = attr[0][1];
                this.attrName.string = GeneralConfig.getAttrName(type) + '：';
                let valueStr = GeneralConfig.getAttrValueStr(type, value);
                this.attrLeftValue.string = valueStr;
                this.attrRightValue.string = data.hideNext ? '???' : valueStr;
            }
        } else {
            this.attrName.string = i18n('无特性');
            this.attrLeftValue.string = '';
        }

        this.selectImg.node.active = data.selected;
        UIUtils.setGrey(this.selectImg.node, !data.canSelect);
    }

    public playEngraveEffect(effectSource: string, animName: string, rightValue: string, cb: () => any): void {
        this.engraveEffect.source = effectSource;
        this.engraveEffect.setCompleteListener(() => {
            this.attrRightValue.string = rightValue;
            cb();
        });
        this.engraveEffect.play(animName, false, true);
    }

    public playUpdateEffect(effectSource: string, animName: string, afterData: IMagicalEngraveSubViewAttrItemData, cb?: () => any): void {
        this.updateEffect.source = effectSource;
        this.updateEffect.setCompleteListener(() => {
            this.data = afterData;
            cb && cb();
        });
        this.updateEffect.play(animName, false, true);
    }

    public onEnable(): void {
        this.selectImgBg.node.on(cc.Node.EventType.TOUCH_END, this._onSelectImgBgClick, this);
    }

    public onDisable(): void {
        this.selectImgBg.node.off(cc.Node.EventType.TOUCH_END, this._onSelectImgBgClick, this);
    }

    private _onSelectImgBgClick(): void {
        if (this.data?.canSelect) {
            this.data.onSelect(this.data.pos, this.data.index);
        } else {
            if (!this.data?.selected) {
                PopMgr.Ins.show(this.data.cantSelectTips);
            }
        }
    }
}