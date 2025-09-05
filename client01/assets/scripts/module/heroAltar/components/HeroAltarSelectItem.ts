import { BaseItem } from "../../../component/ui/item/BaseItem";
import { ListItemRenderComponent } from "../../../component/ui/list/ListItemRenderComponent";
import { ResPathUtils } from "../../../core/utils/ResPathUtils";
import { UIUtils } from "../../../core/utils/UIUtils";
import { GameSprite } from "../../../extension/game/GameSprite";
import { EEntityType_Common_Enum } from "../../../proxy/proto/CommonProto";
import { HeroModule } from "../../hero/HeroModule";

/*
 * @Descripttion:
 * @version:
 * @Author: yf
 * @Date: 2023-06-27 11:51:04
 * @LastEditors: yf
 * @LastEditTime: 2023-08-14 16:00:25
 */

export interface HeroAltarSelectItemData {
    uuid: string,
    color: number,
    code: number,
    data: any,
    selected?: boolean,
    locked?: boolean,
    gray?: boolean,
}

const { ccclass, property } = cc._decorator;

@ccclass
export class HeroAltarSelectItem extends ListItemRenderComponent<HeroAltarSelectItemData>{

    @property(cc.Node)
    public base_item_plus: cc.Node = undefined;
    @property(GameSprite)
    public onPosImg: GameSprite = undefined;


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
        if (this.data.data.pos) {
            this.onPosImg.node.active = true
        } else {
            this.onPosImg.node.active = false
        }

        UIUtils.setGrey(this.node, this.data.gray)
    }



}