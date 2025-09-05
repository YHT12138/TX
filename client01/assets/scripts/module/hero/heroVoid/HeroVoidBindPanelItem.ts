import { BaseItem } from "../../../component/ui/item/BaseItem";
import { ListItemRenderComponent } from "../../../component/ui/list/ListItemRenderComponent";
import { ResPathUtils } from "../../../core/utils/ResPathUtils";
import { UIUtils } from "../../../core/utils/UIUtils";
import { GameSprite } from "../../../extension/game/GameSprite";
import { EEntityType_Common_Enum } from "../../../proxy/proto/CommonProto";
import { HeroModule } from "../HeroModule";

/*
 * @Descripttion:
 * @version:
 * @Author: yf
 * @Date: 2023-08-01 11:01:47
 * @LastEditors: yf
 * @LastEditTime: 2023-08-14 16:01:47
 */
const { ccclass, property } = cc._decorator;


export type HeroVoidBindPanelItemData = {
    uuid: string,
    code: number,
    data: any,
    selected?: boolean,
    locked?: boolean,
    gray?: boolean,
}


@ccclass
export class HeroVoidBindPanelItem extends ListItemRenderComponent<HeroVoidBindPanelItemData>{

    @property(cc.Node)
    public base_item_plus: cc.Node = undefined;
    @property(GameSprite)
    public im_chose: GameSprite = undefined;
    @property(GameSprite)
    public im_onPos: GameSprite = undefined;


    onLoad() {
        super.onLoad && super.onLoad()
        this.base_item_plus.getComponent(BaseItem).itemNameBg = ResPathUtils.getCommonTexturePath("common_frame/common_img_mck");
        this.base_item_plus.getComponent(BaseItem).isShowNameLabel = true
    }


    public dataChanged(): void {
        let vo = HeroModule.Ins.getHero(this.data.uuid)
        this.base_item_plus.getComponent(BaseItem).data = {
            uuid: this.data.uuid,
            code: vo.code,
            type: EEntityType_Common_Enum.EEntityTypeHero
        }

        UIUtils.setGrey(this.node, this.data.gray)

        this.im_chose.node.active = this.data.selected
        this.im_onPos.node.active = this.data.data.onPos
    }



}