/*
 * @Author: yg
 * @Date: 2022/09/07
 * @Description: 主公技能item
 */

import { BaseComponent } from "../../../extension/components/BaseComponent";
import { IListItem } from "../../../component/ui/list/ListView";
import { SkillBaseLO } from "../../../config/SkillBaseLO";
import { ResPathUtils } from "../../../core/utils/ResPathUtils";
import { GameSprite } from "../../../extension/game/GameSprite";

const { ccclass, property } = cc._decorator;

export interface ISummonerSkillItemData {
    pos: number;
    skillCode?: number;
    selected?: boolean;
}

@ccclass
export class SummonerSkillItem extends BaseComponent implements IListItem {
    @property(GameSprite)
    public itemIcon: GameSprite = undefined;
    @property(GameSprite)
    public addImg: GameSprite = undefined;
    @property(cc.Label)
    public posLabel: cc.Label = undefined;
    @property(cc.Label)
    public nameLabel: cc.Label = undefined;
    @property(GameSprite)
    public selectImg: GameSprite = undefined;


    public index: number;
    private _data: ISummonerSkillItemData;

    public get data(): ISummonerSkillItemData {
        return this._data;
    }

    public set data(data: ISummonerSkillItemData) {
        this.setData(data);
    }

    public setData(data: ISummonerSkillItemData): void {
        if (!data) return;
        this._data = data;

        if (this.posLabel) {
            this.posLabel.string = data.pos.toString();
        }
        let haveSkill = !!data.skillCode;
        this.itemIcon.node.active = haveSkill;
        this.addImg.node.active = !haveSkill;
        if (this.nameLabel) {
            this.nameLabel.node.active = haveSkill;
        }
        if (this.selectImg) {
            this.selectImg.node.active = !!data.selected;
        }

        if (haveSkill) {
            let skillCfg = SkillBaseLO.get(data.skillCode);
            this.itemIcon.source = ResPathUtils.getShuzhiPath(skillCfg.iconName);
            if (this.nameLabel) {
                this.nameLabel.string = skillCfg.name;
            }
        }
    }

    public onEnable(): void {
        this.node.on(cc.Node.EventType.TOUCH_END, this._onClick, this);
    }

    public onDisable(): void {
        this.node.off(cc.Node.EventType.TOUCH_END, this._onClick, this);
    }

    private _onClick(): void {

    }
}