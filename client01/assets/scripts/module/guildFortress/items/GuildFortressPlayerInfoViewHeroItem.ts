/*
 * @Author: yg
 * @Date: 2023/05/28
 * @Description: 堡垒战玩家详细信息界面英雄item
 */

import { BaseItem } from "../../../component/ui/item/BaseItem";
import { IListItem } from "../../../component/ui/list/ListView";
import { UIMgr } from "../../../core/manager/UIMgr";
import { List } from "../../../extension/basecore/List";
import { BaseComponent } from "../../../extension/components/BaseComponent";
import { UILayerType } from "../../../extension/view/types/UILayerType";
import { EAttrType_Battle_Enum } from "../../../proxy/proto/BattleProto";
import { EEntityType_Common_Enum } from "../../../proxy/proto/CommonProto";
import { Equip_GameDef_S2C, Fish_GameDef_S2C, HeroArtifact_GameDef_S2C, Magical_GameDef_S2C, Rune_GameDef_S2C } from "../../../proxy/proto/GameDefProto";
import { GuildFortressHeroInfo_GuildFortress_S2C } from "../../../proxy/proto/GuildFortressProto";
import { CommonHeroInfoDetailView, ICommonHeroInfoDetailViewData } from "../../common/view/CommonHeroInfoDetailView";

const { ccclass, property } = cc._decorator;

export interface IGuildFortressPlayerInfoViewHeroItemData {
    heroInfo?: GuildFortressHeroInfo_GuildFortress_S2C;
    hpPercent?: number;
}

@ccclass
export class GuildFortressPlayerInfoViewHeroItem extends BaseComponent implements IListItem {
    @property(cc.Node)
    public itemNode: cc.Node = undefined;
    @property(cc.ProgressBar)
    public hpBar: cc.ProgressBar = undefined;
    @property(cc.Node)
    public emptyNode: cc.Node = undefined;

    private _baseItme: BaseItem;

    public index: number;
    private _data: IGuildFortressPlayerInfoViewHeroItemData;

    public get data(): IGuildFortressPlayerInfoViewHeroItemData {
        return this._data;
    }

    public set data(data: IGuildFortressPlayerInfoViewHeroItemData) {
        this.setData(data);
    }

    public setData(data: IGuildFortressPlayerInfoViewHeroItemData): void {
        if (!data) return;
        this._data = data;

        let info = data.heroInfo;
        let curLife = info?.nowHp ?? 0;
        if (curLife > 0) {
            this.emptyNode.active = false;
            this.itemNode.active = true;
            this.hpBar.node.active = true;

            let hero = info.hero;
            if (hero) {
                if (!this._baseItme) {
                    this._baseItme = this.itemNode.getComponent(BaseItem);
                    this._baseItme.touchEnable = false;
                }
                this._baseItme.data = { type: EEntityType_Common_Enum.EEntityTypeHero, code: hero.code, originData: hero };
                let maxLife = (hero.attr?.getValue(EAttrType_Battle_Enum.Life) ?? curLife) * data.hpPercent;
                this.hpBar.progress = curLife / maxLife;
            }
        } else {
            this.emptyNode.active = true;
            this.itemNode.active = false;
            this.hpBar.node.active = false;
        }
    }

    public onEnable(): void {
        this.itemNode.on(cc.Node.EventType.TOUCH_END, this._onClick, this);
    }

    public onDisable(): void {
        this.itemNode.off(cc.Node.EventType.TOUCH_END, this._onClick, this);
    }

    private _onClick(): void {
        let info = this.data?.heroInfo;
        if (info && info.hero) {
            let viewData: ICommonHeroInfoDetailViewData = {
                hero: info.hero,
                equipList: info.equipList ?? new List<Equip_GameDef_S2C>(),
                runeList: info.runeList ?? new List<Rune_GameDef_S2C>(),
                heroArtifactList: info.heroArtifactList ?? new List<HeroArtifact_GameDef_S2C>(),
                magicalList: info.magicalList ?? new List<Magical_GameDef_S2C>(),
                fishList: info.fishList ?? new List<Fish_GameDef_S2C>(),
                fishTankLevel: info.hero?.fishTankLevel ?? 1,
                horseInfo: info?.vehicle
            };
            UIMgr.Ins.open(CommonHeroInfoDetailView, UILayerType.View, viewData);
        }
    }
}