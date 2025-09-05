/*
 * @Author: yg
 * @Date: 2023/05/12
 * @Description: gvg地图瓦片基类
 */

import { RefClass } from "../../../../extension/basecore/RefDecorator";
import { GameSprite } from "../../../../extension/game/GameSprite";
import { IPoolInstance } from "../../../../extension/pool/IPoolInstance";
import { ClassUtils } from "../../../../extension/utils/ClassUtils";
import { GuildFortressMapBase } from "./GuildFortressMapBase";
import { GuildFortressMapUtil } from "./GuildFortressMapUtil";
import { GuildFortressMapBaseTileBrushVo } from "./vos/GuildFortressMapBaseTileBrushVo";
import { GuildFortressMapBaseTileVo } from "./vos/GuildFortressMapBaseTileVo";


@RefClass
export class GuildFortressMapBaseTile<T extends GuildFortressMapBaseTileVo, U extends GuildFortressMapBase> implements IPoolInstance {
    /**地图对象 */
    protected _map: U;
    /**数据对象 */
    protected _tileVo: T;
    /**根节点 */
    protected _root: cc.Node;
    /**显示组件 */
    protected _render: GameSprite;

    /**是否激活 */
    private _active: boolean = false;

    private _tempPos = new cc.Vec2();

    private static readonly DarkColor:cc.Color = new cc.Color(200, 200, 200, 255);

    /**当前画刷数据 */
    protected get _brushVo(): GuildFortressMapBaseTileBrushVo | undefined {
        if (this._map && this._tileVo) {
            return this._map.getBrushVo(this._tileVo.brushName);
        }
        return undefined;
    }


    public init(map: U, parent: cc.Node): void {
        this._map = map;
        if (this._root == null) {
            this._root = this._map.createNode(ClassUtils.getClassName(this));
            this._root.anchorX = this._root.anchorY = 0.5;
        }
        if (this._render == null) {
            let renderNode = this._map.createNode("renderNode");
            renderNode.anchorX = renderNode.anchorY = 0.5;
            this._root.addChild(renderNode);
            this._render = renderNode.addComponent(GameSprite);
        }
        if (this._root.parent != parent) {
            this._root.removeFromParent();
            this.onBeforeAddParent();
            parent.addChild(this._root);
        }

        this.active = false;
    }

    /**添加到父节点之前，用于提前创建所有节点，否则无法渲染合批 */
    protected onBeforeAddParent(): void {

    }

    /**更新瓦片数据 */
    public updateTileVo(vo: T): void {
        this._tileVo = vo;

        this._updatePosition();
        this._updateSprite();
        // this.overlyColor(GuildFortressMapBaseTile.DarkColor);
    }

    /**用现有数据刷新显示 */
    public refresh(): void {
        this.updateTileVo(this._tileVo);
    }

    /**覆盖颜色 */
    public overlyColor(color?: cc.Color): void {
        if (this._render != null) {
            if (color) {
                this._render.node.color = color;
                this._render.node.opacity = color.a;
            } else {
                let brushVo = this._brushVo;
                if (brushVo) {
                    this._render.node.color = brushVo.spriteColor;
                    this._render.node.opacity = brushVo.spriteOpacity;
                }
            }
        }
    }

    protected _updatePosition(): void {
        if (this._map == null) return;

        this._map.getTileLocalPositionByCube(this._tileVo.q, this._tileVo.r, this._tileVo.s, this._tempPos);
        this._root.setPosition(this._tempPos);

        this._root.zIndex = this._map.getZIndex(this._tileVo.q, this._tileVo.r, this._tileVo.s);
    }

    protected _updateSprite(): void {
        if (!this._render) return;

        let brushVo = this._brushVo;
        if (brushVo == null) {
            this._render.spriteFrame = undefined;
        } else {
            this._render.spriteFrame = brushVo.spriteFrame;
            // this._render.genMipmaps = true;
            this._render.node.rotation = brushVo.spritRotate;
            this._render.node.setPosition(brushVo.spritPosOffset);
            this._render.node.color = brushVo.spriteColor;
            this._render.node.opacity = brushVo.spriteOpacity;
        }
    }

    public impl(): void {

    }

    /**回收瓦片，这里会在地图移动时频繁调用 */
    public recover(): void {
        // 该时机不需要清理资源，不显示即可，下次复用时节点还是在对应层级，只需要更新位置
        this._map = null;
        this.active = false;
        this._tileVo = null;
    }

    /**销毁瓦片资源，在地图回收时调用 */
    public destroy(): void {
        // 频繁移除、添加节点的消耗太大，这里只在地图回收时处理，其他时机大部分只是更新节点位置，没必要移除节点
        if (this._root.parent != null) {
            this._root.removeFromParent();
        }

        if (this._render) {
            this._render.spriteFrame = null;
        }
    }

    public get active(): boolean {
        return this._active;
    }
    public set active(value: boolean) {
        if (!this._root) return;

        this._active = value;
        // 开启了批次渲染无法使用 UIUtils.setNodeRenderAble 设置节点不显示，这里先用透明度为0代替
        this._root.opacity = value ? 255 : 0;
    }

    /**瓦片当前偏移坐标 */
    public get offsetPos(): [col: number, row: number] {
        if (!this._tileVo) return [-1, -1];

        return GuildFortressMapUtil.cube2OffsetCoordinateFlat(this._tileVo.q, this._tileVo.r, this._tileVo.s);
    }

    /**瓦片当前下标 */
    public get index(): number {
        if (!this._map) return -1;

        return this._map.getIndexPosByCube(this._tileVo.q, this._tileVo.r, this._tileVo.s);
    }
}