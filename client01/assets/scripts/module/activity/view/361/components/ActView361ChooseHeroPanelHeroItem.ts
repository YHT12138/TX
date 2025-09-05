/*
 * @Author: yg
 * @Date: 2023/03/29
 * @Description:
 */

import { BaseItem } from "../../../../../component/ui/item/BaseItem";
import { IListItem } from "../../../../../component/ui/list/ListView";
import { UIUtils } from "../../../../../core/utils/UIUtils";
import { BaseComponent } from "../../../../../extension/components/BaseComponent";
import { EEntityType_Common_Enum } from "../../../../../proxy/proto/CommonProto";
import { Hero_GameDef_S2C } from "../../../../../proxy/proto/GameDefProto";
import { EntityDataLoader } from "../../../../common/entites/EntityDataLoader";
import { HeroUtils } from "../../../../hero/utils/HeroUtils";

const { ccclass, property } = cc._decorator;

export interface IActView361ChooseHeroPanelHeroItemData {
    heroInfo: Hero_GameDef_S2C;
    gray?: boolean,
    choose: boolean;
    onClick: (uuid: string) => any;
}

@ccclass
export class ActView361ChooseHeroPanelHeroItem extends BaseComponent implements IListItem {
    @property(cc.Node)
    public baseItemNode: cc.Node = undefined;
    @property(cc.Label)
    public heroName: cc.Label = undefined;
    @property(cc.Node)
    public chooseImgNode: cc.Node = undefined;

    private _baseItem: BaseItem;

    public index: number;
    private _data: IActView361ChooseHeroPanelHeroItemData;

    public get data(): IActView361ChooseHeroPanelHeroItemData {
        return this._data;
    }

    public set data(data: IActView361ChooseHeroPanelHeroItemData) {
        this.setData(data);
    }

    public setData(data: IActView361ChooseHeroPanelHeroItemData): void {
        if (!data) return;
        this._data = data;

        if (!this._baseItem) {
            this._baseItem = this.baseItemNode.getComponent(BaseItem);
        }
        let heroInfo = data.heroInfo;
        let loader = EntityDataLoader.Ins.getDataLoader({ type: EEntityType_Common_Enum.EEntityTypeHero, code: heroInfo.code, originData: heroInfo });
        this._baseItem.loader = loader;
        this.heroName.string = loader.name + HeroUtils.getHeroNameSuffix(heroInfo);
        this.heroName.node.color = HeroUtils.getHeroNameColor(heroInfo);
        this.chooseImgNode.active = data.choose;

        if (this.data.gray) {
            UIUtils.setGrey(this.node, true)
        } else {
            UIUtils.setGrey(this.node, false)

        }
    }

    public onEnable(): void {
        this.node.on(cc.Node.EventType.TOUCH_END, this._onClick, this);
    }

    public onDisable(): void {
        this.node.off(cc.Node.EventType.TOUCH_END, this._onClick, this);
    }

    private _onClick(): void {
        let data = this.data;
        data.onClick(data.heroInfo.uuid);
    }
}