/*
 * @Author: yg
 * @Date: 2022/09/06
 * @Description: 主公天命界面item
 */

import { BaseComponent } from "../../../extension/components/BaseComponent";
import { IListItem } from "../../../component/ui/list/ListView";
import { SkillBaseLO } from "../../../config/SkillBaseLO";
import { SummonerDestinyLO } from "../../../config/SummonerDestinyLO";
import { UIMgr } from "../../../core/manager/UIMgr";
import { ResPathUtils } from "../../../core/utils/ResPathUtils";
import { UIUtils } from "../../../core/utils/UIUtils";
import { GameSpine } from "../../../extension/game/GameSpine";
import { GameSprite } from "../../../extension/game/GameSprite";
import { UILayerType } from "../../../extension/view/types/UILayerType";
import { HeroAttrItemComponent, IHeroAttrItemComponentData } from "../../common/component/HeroAttrItemComponent";
import { ISummonerSkillDetailPanelData, SummonerSkillDetailPanel } from "../views/SummonerSkillDetailPanel";
import { EntityDataLoader } from "../../common/entites/EntityDataLoader";
import { GeneralConfig } from "../../../core/constant/GeneralConfig";

const { ccclass, property } = cc._decorator;

export interface ISummonerDestinyItemData {
    cfg: SummonerDestinyLO;
    actived: boolean;
    selected: boolean;
}

@ccclass
export class SummonerDestinyItem extends BaseComponent implements IListItem {
    @property(GameSprite)
    public attrIcon: GameSprite = undefined;
    @property(GameSprite)
    public skillIcon: GameSprite = undefined;
    @property(GameSprite)
    public selectImg: GameSprite = undefined;
    @property(GameSpine)
    public selectEffect: GameSpine = undefined;
    @property(HeroAttrItemComponent)
    public attrItem: HeroAttrItemComponent = undefined;
    @property(cc.Label)
    public skillName: cc.Label = undefined;


    public index: number;
    private _data: ISummonerDestinyItemData;

    public get data(): ISummonerDestinyItemData {
        return this._data;
    }

    public set data(data: ISummonerDestinyItemData) {
        this.setData(data);
    }

    public setData(data: ISummonerDestinyItemData): void {
        if (!data) return;
        this._data = data;

        let cfg = data.cfg;
        let actived = data.actived;
        let labelColor = new cc.Color().fromHEX(actived ? 'ffe970' : 'ede5c6');
        let isSkill = !!cfg.desSkill;
        let isDestiny = !!cfg.hangUpBuff;
        let isSpecial = !!cfg.rareAttr;
        if (isSpecial) {
            let attrIcon = `summoner/ui/auto/${actived ? 'tm_img_jndi1' : 'tm_img_jndi2'}`;
            let selectImg = `summoner/ui/auto/tm_img_xzk1`;
            let specialAtt: number[][] = JSON.parse(cfg.baseAttr);
            let oneType = specialAtt[0][0];
            let oneNum = specialAtt[0][1];
            this._setIconInfo(1, attrIcon, selectImg, {
                skillIcon: `summoner/ui/auto/destinyAttrs/${cfg.icon}`,
                skillColor: labelColor,
                skillName: `${GeneralConfig.getAttrName(oneType)}+${GeneralConfig.getAttrValue(oneType, oneNum)}${GeneralConfig.getAttrSuffix(oneType)}`
            });
        }
        else if (isDestiny) {
            let attrIcon = `summoner/ui/auto/${actived ? 'tm_img_jndi1' : 'tm_img_jndi2'}`;
            let selectImg = `summoner/ui/auto/tm_img_xzk1`;
            let attrs = JSON.parse(cfg.hangUpBuff);
            let typeI = attrs[0][0];
            let codeI = attrs[0][1];
            let numI = attrs[0][2];
            let loader = EntityDataLoader.Ins.getDataLoader({ type: typeI, code: codeI });

            this._setIconInfo(1, attrIcon, selectImg, {
                skillIcon: `summoner/ui/auto/destinyAttrs/${cfg.icon}`,
                skillColor: labelColor,
                skillName: `挂机${loader.name}收益+${numI / 10}%`
            });

            UIUtils.setGrey(this.skillIcon.node.parent, !actived);
        }
        else if (isSkill) {
            let attrIcon = `summoner/ui/auto/${actived ? 'tm_img_jndi1' : 'tm_img_jndi2'}`;
            let selectImg = `summoner/ui/auto/tm_img_xzk2`;
            UIUtils.setGrey(this.skillIcon.node.parent, !actived);
            let skillCode = JSON.parse(cfg.desSkill)[0];
            let skillCfg = SkillBaseLO.get(skillCode);
            this._setIconInfo(1, attrIcon, selectImg, {
                skillIcon: ResPathUtils.getShuzhiPath(skillCfg.iconName),
                skillColor: labelColor,
                skillName: skillCfg.name
            });
        } else {
            let attrIcon = `summoner/ui/auto/destinyAttrs/${cfg.icon}${actived ? '' : '2'}`;
            let selectImg = `summoner/ui/auto/tm_img_xzk2`;
            let attrs: number[][] = JSON.parse(cfg.baseAttr);
            this._setIconInfo(2, attrIcon, selectImg, undefined, { type: attrs[0][0], value: attrs[0][1], toFixed: 2, typeTxtColor: labelColor, valueTxtColor: labelColor, valuePrefix: '+' });
        }

        this.selectImg.node.active = data.selected;
        this.selectEffect.node.active = data.selected;
        this.selectEffect.node.scale = isSkill ? 1 : 0.5;

    }

    /**
     * 
     * @param type 1大图标（）技能，2小图标
     * @param attrIcon 
     * @param selectImg 
     * @param skillInfo 技能数据
     * @param attrUseInfo 数值数据
     */
    private _setIconInfo(type: number, attrIcon: string, selectImg: string, skillInfo?: { skillIcon: string, skillName: string, skillColor: cc.Color }, attrUseInfo?: IHeroAttrItemComponentData) {
        if (type == 1) {
            this.attrIcon.node.active = false;
            this.skillIcon.node.parent.active = true;
            this.skillName.node.active = true;
            this.attrItem.node.active = false;
            if (skillInfo) {
                this.skillIcon.source = skillInfo.skillIcon;
                console.log("this.skillIcon.source ",this.skillIcon.source)
                this.skillName.string = skillInfo.skillName;
                this.skillName.node.color = skillInfo.skillColor;
            }
        }
        else if (type == 2) {
            this.attrIcon.node.active = true;
            this.skillIcon.node.parent.active = false;
            this.skillName.node.active = false;
            this.attrItem.node.active = true;
            if (attrUseInfo) {
                this.attrItem.setData(attrUseInfo);
            }
        }
        this.selectImg.source = selectImg;
        this.attrIcon.source = attrIcon;
    }




    public onEnable(): void {
        this.node.on(cc.Node.EventType.TOUCH_END, this._onClick, this);
    }

    public onDisable(): void {
        this.node.off(cc.Node.EventType.TOUCH_END, this._onClick, this);
    }

    private _onClick(): void {
        if (this.data.cfg.desSkill) {
            let param: ISummonerSkillDetailPanelData = {
                id: this.data.cfg.code
            }
            UIMgr.Ins.open(SummonerSkillDetailPanel, UILayerType.View, param);
        }
    }
}