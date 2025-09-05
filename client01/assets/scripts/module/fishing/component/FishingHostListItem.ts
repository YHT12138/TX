/*
 * @Author: jinkyle.li
 * @Date: 2022-11-07 15:28:26
 * @Last Modified by: jinkyle.li
 * @Last Modified time: 2022-11-09 14:30:44
 */

import { ListEvent } from "../../../component/ui/list/event/ListEvent";
import { IListItem } from "../../../component/ui/list/ListView";
import { BaseComponent } from "../../../extension/components/BaseComponent";
import { ColorUtils } from "../../../extension/utils/ColorUtils";
import { GameLabel } from "../../../extension/game/GameLabel";
import { GameSprite } from "../../../extension/game/GameSprite";

const { ccclass, property } = cc._decorator;

interface IFishingHostListItemData {
    /**文本字符串 */
    labelString?: string;
    /**属性数值文本颜色 */
    labelTxtColor?: cc.Color;

    SpriteSource: string;

    select: boolean;
}

/**
 * list用到的itemrender通用label组件，实现简单赋值渲染
 */
@ccclass
export class FishingHostListItem extends BaseComponent implements IListItem {


    @property(cc.Label || GameLabel)
    labelItem: cc.Label | GameLabel = undefined;

    @property(GameSprite)
    sprite: GameSprite = undefined;

    public index: number;

    set data(data: IFishingHostListItemData) {
        this.setData(data);
    }

    onEnable() {
        this.node.on(cc.Node.EventType.TOUCH_END, this._onClick, this);
    }

    onDisable() {
        this.node.off(cc.Node.EventType.TOUCH_END, this._onClick, this);
    }

    public setData(data: IFishingHostListItemData): void {
        if (!data) return;
        if (this.labelItem) {
            this.labelItem.string = data.labelString;
            if(data.labelTxtColor){
                this.labelItem.node.color = data.labelTxtColor;
            }
        }
        // if (this.sprite && data.SpriteSource) {
        //     this.sprite.source = data.SpriteSource;
        // }
        if (data.select == true) {
            this.node.getComponent(GameSprite).source = "fishing/ui/gonghui_btn_lianmeng.png";
            this.labelItem.node.color = ColorUtils.hexToCCColor(0xFFFFFF);
        } else {
            this.node.getComponent(GameSprite).source = "";
            this.labelItem.node.color = ColorUtils.hexToCCColor(0xA2A4B3);
        }
    }

    private _onClick() {
		this.node.emit(ListEvent.ListItemTouched, this.index, true);
	}
}
