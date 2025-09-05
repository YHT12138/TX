import { ListItemRenderComponent } from "../../../component/ui/list/ListItemRenderComponent";
import { ITEM_COLOR_2_FRAME } from "../../../core/constant/ClientEnum";
import { UIUtils } from "../../../core/utils/UIUtils";
import { GameLabel } from "../../../extension/game/GameLabel";
import { GameSprite } from "../../../extension/game/GameSprite";
import { EEntityType_Common_Enum } from "../../../proxy/proto/CommonProto";
import { EntityDataLoader } from "../../common/entites/EntityDataLoader";

/*
 * @Descripttion:
 * @version:
 * @Author: yf
 * @Date: 2023-08-09 14:13:49
 * @LastEditors: yf
 * @LastEditTime: 2023-08-11 17:33:05
 */

const { ccclass, property } = cc._decorator;

export type HeroVoidChallengeLevelItemData = {
    index: number,
    id: number,
    code: number,
    selected?: boolean,
    hasPass: boolean,
    rewards: string,
    canFight: boolean,
}


@ccclass
export class HeroVoidChallengeLevelItem extends ListItemRenderComponent<HeroVoidChallengeLevelItemData> {

    @property(GameSprite)
    public img_bg: GameSprite = undefined;
    @property(GameSprite)
    public img_icon: GameSprite = undefined;
    @property(GameSprite)
    public img_chose: GameSprite = undefined;
    @property(GameLabel)
    public lb_id: GameLabel = undefined;
    @property(GameSprite)
    public img_pass: GameSprite = undefined;

    public dataChanged(): void {

        this.img_pass.node.active = this.data.hasPass
        this.lb_id.string = (this.data.index + 1) + ""
        this.img_chose.node.active = this.data.selected

        let loader = EntityDataLoader.Ins.getDataLoader({
            type: EEntityType_Common_Enum.EEntityTypeHero,
            code: this.data.code
        })

        this.img_icon.source = loader.icon
        this.img_bg.source = ITEM_COLOR_2_FRAME[loader.color]

        if (this.data.hasPass) {
            UIUtils.setGrey(this.node, true)
        } else {
            UIUtils.setGrey(this.node, false)
        }
    }

}