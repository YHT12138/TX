/*
 * @Author: yg
 * @Date: 2022/10/10
 * @Description: 多队伍英雄改映射界面
 */

import { BaseComponent } from "../../../extension/components/BaseComponent";
import { BaseItem } from "../../../component/ui/item/BaseItem";
import { IListItem } from "../../../component/ui/list/ListView";
import { UIUtils } from "../../../core/utils/UIUtils";
import { GameSprite } from "../../../extension/game/GameSprite";
import { EEntityType_Common_Enum } from "../../../proxy/proto/CommonProto";
import { Hero_GameDef_S2C } from "../../../proxy/proto/GameDefProto";
import { EntityDataLoader } from "../../common/entites/EntityDataLoader";
import { HeroUtils } from "../../hero/utils/HeroUtils";

const { ccclass, property } = cc._decorator;

export interface IBattleFormationMapChangePanelHeroItemData {
    heroInfo: Hero_GameDef_S2C;
    showOnPosImg: boolean;
    onClick: (data: IBattleFormationMapChangePanelHeroItemData) => any;
}

@ccclass
export class BattleFormationMapChangePanelHeroItem extends BaseComponent implements IListItem {
    @property(cc.Node)
    public baseItemNode: cc.Node = undefined;
    @property(GameSprite)
    public onPosImg: GameSprite = undefined;
    @property(cc.Label)
    heroName: cc.Label = undefined;

    public index: number;
    private _data: IBattleFormationMapChangePanelHeroItemData;

    private _baseItem: BaseItem;

    public get data(): IBattleFormationMapChangePanelHeroItemData {
        return this._data;
    }

    public set data(data: IBattleFormationMapChangePanelHeroItemData) {
        this.setData(data);
    }

    public setData(data: IBattleFormationMapChangePanelHeroItemData): void {
        if (!data) return;
        this._data = data;

        if (!this._baseItem) {
            this._baseItem = this.baseItemNode.getComponent(BaseItem);
            this._baseItem.isShowNumLabel = false;
            this._baseItem.isShowNameLabel = false;
        }
        let heroInfo = data.heroInfo;
        if (heroInfo) {
            let loader = EntityDataLoader.Ins.getDataLoader({ type: EEntityType_Common_Enum.EEntityTypeHero, code: heroInfo.code, uuid: heroInfo.uuid, originData: heroInfo });
            this._baseItem.loader = loader;
            let onPos = data.showOnPosImg;
            this.onPosImg.node.active = onPos;
            UIUtils.setBlack(this._baseItem.icon.node, onPos ? true : false);
            this.heroName.string = loader.name + HeroUtils.getHeroNameSuffix(heroInfo);
            this.heroName.node.color = HeroUtils.getHeroNameColor(heroInfo);
        }
    }

    public onEnable(): void {
        this.baseItemNode.on(cc.Node.EventType.TOUCH_END, this._onClick, this);
    }

    public onDisable(): void {
        this.baseItemNode.off(cc.Node.EventType.TOUCH_END, this._onClick, this);
    }

    private _onClick(): void {
        this.data.onClick(this.data);
    }
}