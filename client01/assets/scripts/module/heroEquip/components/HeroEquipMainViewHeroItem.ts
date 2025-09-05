/*
 * @Author: yg
 * @Date: 2022/04/24
 * @Description: 装备主界面英雄item
 */

import { BaseComponent } from "../../../extension/components/BaseComponent";
import { IListItem } from "../../../component/ui/list/ListView";
import { ResPathUtils } from "../../../core/utils/ResPathUtils";
import { GameSprite } from "../../../extension/game/GameSprite";
import { MathLabel } from "../../../extension/game/MathLabel";
import { EaseType } from "../../../extension/view/types/EaseType";
import { EaseUtils } from "../../../extension/view/utils/EaseUtils";
import { EEntityType_Common_Enum } from "../../../proxy/proto/CommonProto";
import { Hero_GameDef_S2C } from "../../../proxy/proto/GameDefProto";
import { EntityDataLoader } from "../../common/entites/EntityDataLoader";
import { HeroEquipModule } from "../HeroEquipModule";
import { HeroAltarModule } from "../../heroAltar/HeroAltarModule";
import { ColorUtils } from "../../../extension/utils/ColorUtils";

const { ccclass, property } = cc._decorator;

const ITEM_COLOR_2_FRAME_PLUS = {
    "0": "",
    "1": "",
    "2": ResPathUtils.getCommonTexturePath("item_frame/common_img_pinzhikuang_1"),
    "3": ResPathUtils.getCommonTexturePath("item_frame/common_img_pinzhikuang_2"),
    "4": ResPathUtils.getCommonTexturePath("item_frame/common_img_pinzhikuang_3"),
    "5": ResPathUtils.getCommonTexturePath("item_frame/common_img_pinzhikuang_4"),
    "6": ResPathUtils.getCommonTexturePath("item_frame/common_img_pinzhikuang_5"),
    "7": ResPathUtils.getCommonTexturePath("item_frame/common_img_pinzhikuang_6"),
    "8": "",
};

export interface IHeroEquipMainViewHeroItemData {
    hero?: Hero_GameDef_S2C;
    selected?: boolean;
    onClick: (uuid: string) => any;
}

@ccclass
export class HeroEquipMainViewHeroItem extends BaseComponent implements IListItem {
    @property(GameSprite)
    public itemBg: GameSprite = undefined;
    @property(GameSprite)
    public heroIcon: GameSprite = undefined;
    @property(cc.Node)
    public redNode: cc.Node = undefined;
    @property(MathLabel)
    public heroLevel: MathLabel = undefined;
    @property(GameSprite)
    public selectImg: GameSprite = undefined;

    public index: number;
    private _data: IHeroEquipMainViewHeroItemData;

    public get data(): IHeroEquipMainViewHeroItemData {
        return this._data;
    }

    public set data(data: IHeroEquipMainViewHeroItemData) {
        this.setData(data);
    }

    public setData(data: IHeroEquipMainViewHeroItemData): void {
        if (!data) return;
        if (!this._data) {
            this._initState();
        }
        this._data = data;

        let heroInfo = data.hero;
        if (heroInfo) {
            let loader = EntityDataLoader.Ins.getDataLoader({ type: EEntityType_Common_Enum.EEntityTypeHero, code: heroInfo.code, uuid: heroInfo.uuid });
            this.itemBg.source = ITEM_COLOR_2_FRAME_PLUS[loader.color];
            this.heroIcon.source = loader.icon;
            this.heroLevel.value = heroInfo.level;
            let isAltar = HeroAltarModule.Ins.isAltarHero(heroInfo.uuid)
            this.heroLevel.node.color = isAltar ? ColorUtils.hexToCCColor(0x69ef9b) : cc.Color.WHITE;
        } else {
            this.heroIcon.node.active = false;
        }
        this.selectImg.node.active = data.selected;
        this.updateRed();
        this._doTween();
    }

    private _initState(): void {
        let info = this._getStateInfo();
        this.node.x = info.x;
        this.node.scale = info.scale;
        this.itemBg.node.color = cc.color().fromHEX(info.color);
        this.heroIcon.node.color = cc.color().fromHEX(info.color);
    }

    private _getStateInfo(): { x: number, scale: number, color: string } {
        let result = {
            x: this.data?.selected ? 30 : 0,
            scale: this.data?.selected ? 1 : 0.8,
            color: this.data?.selected ? '#ffffff' : '#8b8b8b'
        }
        return result;
    }

    private _doTween(): void {
        let info = this._getStateInfo();
        if (this.node.x != info.x) {
            this._clearTween();
            let time = 0.3;
            cc.tween(this.node).to(time, { x: info.x, scale: info.scale }, EaseUtils.GetEaseData(EaseType.OutBack)).start();
            cc.tween(this.itemBg.node).to(time, { color: cc.color().fromHEX(info.color) }).start();
            cc.tween(this.heroIcon.node).to(time, { color: cc.color().fromHEX(info.color) }).start();
        }
    }

    private _clearTween(): void {
        cc.Tween.stopAllByTarget(this.node);
        cc.Tween.stopAllByTarget(this.itemBg.node);
        cc.Tween.stopAllByTarget(this.heroIcon.node);
    }

    public onEnable(): void {
        this.node.on(cc.Node.EventType.TOUCH_END, this._onClick, this);
    }

    public onDisable(): void {
        this.node.off(cc.Node.EventType.TOUCH_END, this._onClick, this);
        this._clearTween();
        this._initState();
    }

    private _onClick(): void {
        if (this.data.hero) {
            this.data.onClick(this.data.hero.uuid);
        }
    }

    public updateRed(): void {
        let heroInfo = this.data?.hero;
        this.redNode.active = heroInfo ? HeroEquipModule.Ins.isHeroHaveEquipRed(heroInfo.uuid) : false;
    }
}