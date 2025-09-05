import { BaseComponent } from "../../../extension/components/BaseComponent";
import { BaseItem } from "../../../component/ui/item/BaseItem";
import { IListItem } from "../../../component/ui/list/ListView";
import { ResPathUtils } from "../../../core/utils/ResPathUtils";
import { UIUtils } from "../../../core/utils/UIUtils";
import { GameSprite } from "../../../extension/game/GameSprite";
import { CanyonFormationHeroItemItemVo } from "../vos/CanyonFormationHeroItemItemVo";

const { ccclass, property } = cc._decorator;

@ccclass
export class CanyonFormationHeroItemItem extends BaseComponent implements IListItem {
	public index: number;

	@property(cc.Node)
	onPos: cc.Node = undefined;

	@property(cc.Node)
	baseItemNode: cc.Node = undefined;

	private baseItem: BaseItem;

	private _itemData: CanyonFormationHeroItemItemVo;

	public onLoad(): void {
		this.baseItem = this.baseItemNode.getComponent(BaseItem);
		this.baseItem.isShowNumLabel = false;
		this.baseItem.isShowNameLabel = true;
		this.baseItem.itemName.node.parent.getComponent(GameSprite).source = ResPathUtils.getCommonTexturePath("common_frame/common_img_mck");
	}

	set data(data: CanyonFormationHeroItemItemVo) {
		this._itemData = data;
		this.baseItem.data = data.hero;
		this.onPos.active = data.formationPos === 0 ? false : true;
		UIUtils.setBlack(this.baseItem.icon.node, data.formationPos === 0 ? false : true);
	}

	onEnable() {
		this.node.on(cc.Node.EventType.TOUCH_END, this.onClick, this);
	}

	onDisable() {
		this.node.off(cc.Node.EventType.TOUCH_END, this.onClick, this);
	}

	private onClick() {
		this._itemData.onSelect(this._itemData.hero.uuid);
	}
}
