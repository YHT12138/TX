import { BaseComponent } from "../../../extension/components/BaseComponent";
import { BaseItem } from "../../../component/ui/item/BaseItem";
import { IListItem } from "../../../component/ui/list/ListView";
import { ResPathUtils } from "../../../core/utils/ResPathUtils";
import { UIUtils } from "../../../core/utils/UIUtils";
import { GameSprite } from "../../../extension/game/GameSprite";
import { EEntityType_Common_Enum } from "../../../proxy/proto/CommonProto";
import { Hero_GameDef_S2C } from "../../../proxy/proto/GameDefProto";
import { IEntityData } from "../../common/entites/base/IEntityData";
import { EntityDataLoader } from "../../common/entites/EntityDataLoader";
import { HeroDataLoader } from "../../common/entites/loader/HeroDataLoader";

const { ccclass, property } = cc._decorator;

export interface ICanyonHeroBagViewItemData {
	heroInfo?: Hero_GameDef_S2C;
	onClick: (data: ICanyonHeroBagViewItemData) => any;
}

@ccclass
export class CanyonHeroBagViewItem extends BaseComponent implements IListItem {
	@property(cc.Node)
	public baseItemNode: cc.Node = undefined;
	@property(GameSprite)
	public onPosImg: GameSprite = undefined;

	private _baseItem: BaseItem;

	public index: number;
	private _data: ICanyonHeroBagViewItemData;

	public get data(): ICanyonHeroBagViewItemData {
		return this._data;
	}

	public set data(data: ICanyonHeroBagViewItemData) {
		this.setData(data);
	}

	onLoad() {
		this._baseItem = this.baseItemNode.getComponent(BaseItem);
		this._baseItem.isShowNumLabel = false;
		this._baseItem.isShowNameLabel = true;
		this._baseItem.itemName.node.parent.getComponent(GameSprite).source = ResPathUtils.getCommonTexturePath("common_frame/common_img_mck");
	}

	public setData(data: ICanyonHeroBagViewItemData): void {
		if (!data) return;
		this._data = data;

		let heroInfo = data.heroInfo;
		// let heroLoader = EntityDataLoader.Ins.getDataLoaderByTypeCode(EEntityType_Common_Enum.EEntityTypeHero, heroInfo.code) as HeroDataLoader;
		// heroLoader.showLevel = heroLoader.level;

		let entityData: IEntityData = {
			type: EEntityType_Common_Enum.EEntityTypeHero,
			code: heroInfo.code,
			num: 1,
			originData: heroInfo,
		};
		this._baseItem.data = entityData;
		let onPos = !!heroInfo.pos;
		this.onPosImg.node.active = onPos;
		UIUtils.setBlack(this._baseItem.icon.node, onPos ? true : false);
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
