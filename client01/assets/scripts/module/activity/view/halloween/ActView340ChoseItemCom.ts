import { BaseItem } from "../../../../component/ui/item/BaseItem";
import { ListItemRenderComponent } from "../../../../component/ui/list/ListItemRenderComponent";
import { BtnEventType } from "../../../../extension/components/GameBtn/BtnEventType";
import { GameButton } from "../../../../extension/game/GameButton";
import { GameSprite } from "../../../../extension/game/GameSprite";
import { ColorUtils } from "../../../../extension/utils/ColorUtils";
import { ActivityDataItem } from "../../base/ActivityDataItem";

/*
 * @Descripttion: 
 * @version: 
 * @Author: yf
 * @Date: 2022-10-21 11:17:43
 * @LastEditors: yf
 * @LastEditTime: 2022-10-24 10:36:02
 */
const { ccclass, property } = cc._decorator
@ccclass
export class ActView340ChoseItemCom extends ListItemRenderComponent<ActivityDataItem> {
    @property(BaseItem)
    public base_item: BaseItem = undefined;
    @property(cc.Label)
    public lb_left: cc.Label = undefined;
    @property(cc.Label)
    public lb_max: cc.Label = undefined;
    @property(GameSprite)
    public img_chose: GameSprite = undefined;

    public onUpdateComponentDone() {
        let reward = this.data.rewards[0]
        this.base_item.data = {
            type: reward[0],
            code: reward[1],
            num: reward[2],
        }


        this.lb_max.string = `/${this.data.max}`
        this.lb_left.string = `${this.data.max - this.data.key}`

        if (this.data.key >= this.data.max) {
            this.lb_left.node.color = ColorUtils.hexToCCColor(0xff666c)
        } else {
            this.lb_left.node.color = ColorUtils.hexToCCColor(0xfcffaa)
        }

        this.img_chose.node.active = !!this.data.ext.chosen
    }

    private _onTap() {
        this.data.btnFunc(this.data)
    }

    onEnable() {
        //bind优先级比call高
        this.getComponent(GameButton).addListener(BtnEventType.OnTouchTap, this._onTap, this)
    }
    onDisable() {
        this.getComponent(GameButton).removeListener(BtnEventType.OnTouchTap, this._onTap, this)
    }
}