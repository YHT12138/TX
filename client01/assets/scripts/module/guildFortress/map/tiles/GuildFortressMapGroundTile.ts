/*
 * @Author: yg
 * @Date: 2023/05/16
 * @Description: gvg地图地表瓦片
 */

import { RefClass } from "../../../../extension/basecore/RefDecorator";
import { GameSprite } from "../../../../extension/game/GameSprite";
import { GuildFortressMapBase } from "../base/GuildFortressMapBase";
import { GuildFortressMapBaseTile } from "../base/GuildFortressMapBaseTile";
import { GuildFortressMapBaseTileVo } from "../base/vos/GuildFortressMapBaseTileVo";

@RefClass
export class GuildFortressMapGroundTile extends GuildFortressMapBaseTile<GuildFortressMapBaseTileVo, GuildFortressMapBase> {
    /**地块颜色节点 */
    private _colorSprite: GameSprite;

    public init(map: GuildFortressMapBase, parent: cc.Node): void {
        super.init(map, parent);

        this.updateColor();
    }

    protected onBeforeAddParent(): void {
        super.onBeforeAddParent();
        if (this._colorSprite == null) {
            let colorNode = this._map.createNode('colorNode');
            colorNode.anchorX = colorNode.anchorY = 0.5;
            this._root.addChild(colorNode);
            this._colorSprite = colorNode.addComponent(GameSprite);
        }
    }

    /**更新显示内容 */
    public updateColor(color?: cc.Color): void {
        if (!this._colorSprite) return;

        if (color) {
            this._colorSprite.source = 'guildFortress/ui/tile/blz_img_fangkuaik';
            this._colorSprite.node.active = true;
            this._colorSprite.node.color = color;
        } else {
            this._colorSprite.node.active = false;
        }
    }

    public impl(): void {
        super.impl();
    }

    public recover(): void {
        super.recover();
    }

    public destroy(): void {
        super.destroy();

        if (this._colorSprite) {
            // 这里只是给source赋值空字符串的话，gamesprite需要下一帧才会去减资源引用，但此时该组件已经不会再调用update了，导致资源无法销毁
            this._colorSprite.forceClearImg();
        }
    }
}