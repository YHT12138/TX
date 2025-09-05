/**布阵界面英雄itemcomp */
import { BaseItem } from "../../component/ui/item/BaseItem";
import { IListItem } from "../../component/ui/list/ListView";
import { HeroLO } from "../../config/HeroLO";
import { COLOR_2_FONT_COLOR, PROFESSION_CONFIG } from "../../core/constant/ClientEnum";
import { ResPathUtils } from "../../core/utils/ResPathUtils";
import { UIUtils } from "../../core/utils/UIUtils";
import { BaseComponent } from "../../extension/components/BaseComponent";
import { GameSprite } from "../../extension/game/GameSprite";
import { IEntityData } from "../common/entites/base/IEntityData";


const { ccclass, property } = cc._decorator;

export interface MineFormationItemCompData {
    hero: IEntityData;
    onSelect: (uuid: string) => void;
    /**当前出战位置，传0代表未出战 */
    formationPos: number;
    level: number

}

@ccclass
export class MineFormationItemComp extends BaseComponent implements IListItem {
    public index: number;

    @property(cc.Node)
    onPos: cc.Node = undefined;

    @property(GameSprite)
    professionIcon: GameSprite = undefined;

    @property(cc.Node)
    baseItemNode: cc.Node = undefined;

    private baseItem: BaseItem;

    private _itemData: MineFormationItemCompData;

    public onLoad(): void {
        this.baseItem = this.baseItemNode.getComponent(BaseItem);
        this.baseItem.isShowNumLabel = false;
        this.baseItem.isShowNameLabel = true;
        this.baseItem.itemName.node.parent.getComponent(GameSprite).source = ResPathUtils.getCommonTexturePath("common_frame/common_img_mck");
    }

    set data(data: MineFormationItemCompData) {
        this._itemData = data;
        this.baseItem.data = data.hero;
        this.onPos.active = data.formationPos === 0 ? false : true;
        UIUtils.setBlack(this.baseItem.icon.node, data.formationPos === 0 ? false : true);
        this.baseItem.level.string = String(this._itemData.level)
        this.baseItem.level.node.active = true
        let code = data.hero.code;
        this.professionIcon.source = PROFESSION_CONFIG[HeroLO.get(code).profession].smallIcon;
        this.professionIcon.node.x = -60
        this.professionIcon.node.y = -88
        let color = HeroLO.get(code).color

        this.baseItem.itemName.node.color = cc.color().fromHEX(COLOR_2_FONT_COLOR[color])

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