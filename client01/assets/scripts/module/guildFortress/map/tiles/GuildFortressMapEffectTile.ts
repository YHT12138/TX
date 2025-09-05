/*
 * @Author: yg
 * @Date: 2023/06/01
 * @Description: gvg地图特效瓦片
 */

import { RefClass } from "../../../../extension/basecore/RefDecorator";
import { GameSpine } from "../../../../extension/game/GameSpine";
import { GuildFortressMapBase } from "../base/GuildFortressMapBase";
import { GuildFortressMapBaseTile } from "../base/GuildFortressMapBaseTile";
import { GuildFortressMapEffectTileVo } from "../vos/GuildFortressMapEffectTileVo";

@RefClass
export class GuildFortressMapEffectTile extends GuildFortressMapBaseTile<GuildFortressMapEffectTileVo, GuildFortressMapBase> {
    /**特效节点 */
    private _effect: GameSpine;

    protected onBeforeAddParent(): void {
        super.onBeforeAddParent();
        if (!this._effect) {
            let effectNode = this._map.createNode('effect');
            this._root.addChild(effectNode);
            this._effect = effectNode.addComponent(GameSpine);
            this._effect.setAnimationCacheMode(sp.Skeleton.AnimationCacheMode.SHARED_CACHE);
            // 要不要开启合批有待验证
            this._effect.enableBatch = true;
        }
    }

    /**更新瓦片数据 */
    public updateTileVo(vo: GuildFortressMapEffectTileVo): void {
        this._tileVo = vo;
        // 这里只更新位置即可，不需要显示图片
        this._updatePosition();
        this._updateEffect();
    }

    private _updateEffect(): void {
        if (!this._effect) return;

        this._effect.source = this._tileVo.effectSource;
        this._effect.play(this._tileVo.effectAnim, true, false);
        this._effect.node.x = this._tileVo.offsetX;
        this._effect.node.y = this._tileVo.offsetY;
        this._effect.node.scale = this._tileVo.scale;
    }

    public impl(): void {
        super.impl();
    }

    public recover(): void {
        super.recover();
    }

    public destroy(): void {
        super.destroy();
        
        if (this._effect) {
            // 这里只是给source赋值空字符串的话，gamespine需要下一帧才会去减资源引用，但此时该组件已经不会再调用update了，导致资源无法销毁
            this._effect.forceClearModel();
        }
    }
}
