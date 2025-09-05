/*
 * @Author: jinkyle.li
 * @Date: 2022-11-07 15:28:26
 * @Last Modified by: jinkyle.li
 * @Last Modified time: 2022-11-25 15:03:11
 */
import { BaseComponent } from "../../../../extension/components/BaseComponent";
import { IListItem } from "../../../../component/ui/list/ListView";
import { GameSprite } from "../../../../extension/game/GameSprite";

const { ccclass, property } = cc._decorator;

interface ISimpleGameSpiteItemRenderData {
    /**纹理路径 */
    spriteSource?: string;
    // todo 自行扩展
}

/**
 * list用到的itemrender通用label组件，实现简单赋值渲染
 */
@ccclass
export class SimpleGameSpiteItemRenderComponent extends BaseComponent implements IListItem {

    @property({ tooltip: "需要读取的属性字段" })
    valueKey: string = "spriteSource";

    @property(GameSprite)
    gameSpriteItem: GameSprite = undefined;

    public index: number;

    set data(data: ISimpleGameSpiteItemRenderData) {
        this.setData(data);
    }

    public setData(data: ISimpleGameSpiteItemRenderData): void {
        if (!data) return;
        let source = data[this.valueKey]
        if (this.gameSpriteItem) {
            if (source != undefined) {
                this.gameSpriteItem.source = source
            } else {
                this.gameSpriteItem.source = '';
            }
        }
    }
}
