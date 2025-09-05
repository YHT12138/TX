/*
 * @Author: yg
 * @Date: 2022/08/23
 * @Description: 武器升星子界面属性item
 */

import { BaseComponent } from "../../../extension/components/BaseComponent";
import { IListItem } from "../../../component/ui/list/ListView";
import { SkillBaseLO } from "../../../config/SkillBaseLO";
import { GeneralConfig } from "../../../core/constant/GeneralConfig";
import { GameSpine } from "../../../extension/game/GameSpine";
import { GameSprite } from "../../../extension/game/GameSprite";
import { entryInfo_GameDef_S2C } from "../../../proxy/proto/GameDefProto";
import { MagicalUtil } from "../utils/MagicalUtil";

const { ccclass, property } = cc._decorator;

export interface IMagicalUpStarSubViewAttrItemData {
    pos: number;
    info: entryInfo_GameDef_S2C;
    actived: boolean;
    selected: boolean;
    canActive: boolean;
    onClickItem: (pos: number) => any;
}

@ccclass
export class MagicalUpStarSubViewAttrItem extends BaseComponent implements IListItem {
    @property(GameSprite)
    public activedLine: GameSprite = undefined;
    @property(GameSprite)
    public attrBg: GameSprite = undefined;
    @property(GameSprite)
    public selectImg: GameSprite = undefined;
    @property(GameSprite)
    public lockImg: GameSprite = undefined;
    @property(cc.Label)
    public attrName: cc.Label = undefined;
    @property(GameSpine)
    public canUpEffect: GameSpine = undefined;


    public index: number;
    private _data: IMagicalUpStarSubViewAttrItemData;

    public get data(): IMagicalUpStarSubViewAttrItemData {
        return this._data;
    }

    public set data(data: IMagicalUpStarSubViewAttrItemData) {
        this.setData(data);
    }

    public setData(data: IMagicalUpStarSubViewAttrItemData): void {
        if (!data) return;
        this._data = data;

        let info = data.info;
        this.activedLine.node.active = data.actived;
        // this.selectImg.node.active = data.selected;
        this.selectImg.node.active = false;
        //this.attrBg.source = `magical/ui/auto/${data.actived ? 'shenqi_img_quan1' : 'shenqi_img_quan2'}`;
        this.attrBg.node.active = data.actived
        // this.lockImg.node.active = !info.isShow;
        // this.canUpEffect.node.active = data.canActive;
        this.lockImg.node.active = false;
        let isMax = !MagicalUtil.getMagicalUpStarPosCfg(data.pos, info.level + 1);
        this.canUpEffect.node.active = data.selected && !isMax;

        if (info.isShow) {
            let cfg = MagicalUtil.getMagicalAttrUpStarCfg(info.id, info.level);
            if (cfg.skill) {
                this.attrName.string = SkillBaseLO.get(cfg.skill).name;
            } else {
                let attr: number[][] = JSON.parse(cfg.attr);
                this.attrName.string = GeneralConfig.getAttrName(attr[0][0]);
            }
        } else {
            this.attrName.string = i18n('无特性');
        }
    }

    public onEnable(): void {
        this.node.on(cc.Node.EventType.TOUCH_END, this._onClick, this);
    }

    public onDisable(): void {
        this.node.off(cc.Node.EventType.TOUCH_END, this._onClick, this);
    }

    private _onClick(): void {
        this.data.onClickItem(this.data.pos);
    }
}