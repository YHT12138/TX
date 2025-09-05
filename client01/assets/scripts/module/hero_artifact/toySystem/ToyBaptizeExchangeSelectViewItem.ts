/*
 * @Author: yg
 * @Date: 2023/09/18
 * @Description: 风物志洗练交换选择界面item
 */

import { BaseItem } from "../../../component/ui/item/BaseItem";
import { IListItem } from "../../../component/ui/list/ListView";
import { COLOR_2_FONT_COLOR } from "../../../core/constant/ClientEnum";
import { UIUtils } from "../../../core/utils/UIUtils";
import { BaseComponent } from "../../../extension/components/BaseComponent";
import { EEntityType_Common_Enum } from "../../../proxy/proto/CommonProto";
import { HeroArtifact_GameDef_S2C } from "../../../proxy/proto/GameDefProto";
import { EntityDataLoader } from "../../common/entites/EntityDataLoader";

const { ccclass, property } = cc._decorator;

export interface IToyBaptizeExchangeSelectViewItemData {
    toyInfo: HeroArtifact_GameDef_S2C;
    gray: boolean;
    onClick: (toyInfo: HeroArtifact_GameDef_S2C) => any;
}

@ccclass
export class ToyBaptizeExchangeSelectViewItem extends BaseComponent implements IListItem {
    @property(cc.Node)
    public baseItemNode: cc.Node = undefined;
    @property(cc.Label)
    public itemName: cc.Label = undefined;
    @property(cc.Node)
    public toyLevelGp: cc.Node = undefined;
    @property(cc.Label)
    public labelLevel: cc.Label = undefined;


    public index: number;
    private _data: IToyBaptizeExchangeSelectViewItemData;

    private _baseItem: BaseItem;

    public get data(): IToyBaptizeExchangeSelectViewItemData {
        return this._data;
    }

    public set data(data: IToyBaptizeExchangeSelectViewItemData) {
        this.setData(data);
    }

    public setData(data: IToyBaptizeExchangeSelectViewItemData): void {
        if (!data) return;
        this._data = data;

        let toy = data.toyInfo;
        if (!this._baseItem) {
            this._baseItem = this.baseItemNode.getComponent(BaseItem);
            this._baseItem.isShowNameLabel = false;
        }
        let loader = EntityDataLoader.Ins.getDataLoader({ type: EEntityType_Common_Enum.EEntityTypeHeroArtifact, code: toy.code, uuid: toy.uuid })
        this._baseItem.loader = loader;
        UIUtils.setGrey(this.baseItemNode, data.gray);

        this.itemName.string = loader.name;
        this.itemName.node.color = cc.color().fromHEX(COLOR_2_FONT_COLOR[loader.color] ?? '#ffffff');

        if (this.data?.toyInfo?.level > 0) {
            this.toyLevelGp.active = true;
            this.labelLevel.string = `+${this.data.toyInfo.level}`;
        }
        else {
            this.toyLevelGp.active = false;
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
        data.onClick(data.toyInfo);
    }
}