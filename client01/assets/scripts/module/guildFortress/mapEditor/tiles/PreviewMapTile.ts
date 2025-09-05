import { RefClass } from "../../../../extension/basecore/RefDecorator";
import { GuildFortressMapBaseTile } from "../../map/base/GuildFortressMapBaseTile";
import { GuildFortressMapUtil } from "../../map/base/GuildFortressMapUtil";
import { GuildFortressMapBaseTileVo } from "../../map/base/vos/GuildFortressMapBaseTileVo";
import { EditorMap } from "../EditorMap";

/**
 * @description: 
 * @author: Zeros
 */
@RefClass
export class PreviewMapTile extends GuildFortressMapBaseTile<GuildFortressMapBaseTileVo, EditorMap> {

    private _previewColor: cc.Color;
    private _previewGraphics: cc.Graphics;

    public setPosition(col: number, row: number) {
        if (!this._tileVo) return;

        let [q, r, s] = GuildFortressMapUtil.offset2CubeCoordinateFlat(col, row);
        this._tileVo.q = q;
        this._tileVo.r = r;
        this._tileVo.s = s;

        this._updatePosition();
    }

    public getPosition(): cc.Vec2 {
        if (!this._tileVo) return cc.v2(0, 0);

        let tileVo = this._tileVo;
        let [col, row] = GuildFortressMapUtil.cube2OffsetCoordinateFlat(tileVo.q, tileVo.r, tileVo.s);
        return cc.v2(col, row);
    }

    public updatePreview(): void {
        if (this._render != null) {
            if (this._previewColor != null) {
                this._render.node.color = this._previewColor;
                this._render.node.opacity = this._previewColor.a;
            } else {
                this._render.node.opacity = 150;
            }
        }

        if (this._previewGraphics == null) {
            this._previewGraphics = this._map.createNode("grid").addComponent(cc.Graphics);
            this._previewGraphics.node.zIndex = -1;
            this._previewGraphics.node.opacity = 150;
            this._root.addChild(this._previewGraphics.node);
        }

        if (this._previewGraphics != null) {
            this._previewGraphics.fillColor = this._previewColor != null ? this._previewColor : new cc.Color(255,255,255,0);
        }

        let tileInterRadius = this._map.tileInterRadius;
        let tileOuterRadius = this._map.tileOuterRadius;

        this._previewGraphics.clear();
        // 左上
        this._previewGraphics.moveTo(-tileOuterRadius / 2, tileInterRadius);
        // 左中
        this._previewGraphics.lineTo(-tileOuterRadius, 0);
        // 左下
        this._previewGraphics.lineTo(-tileOuterRadius / 2, -tileInterRadius);
        // 右下
        this._previewGraphics.lineTo(tileOuterRadius / 2, -tileInterRadius);
        // 右中
        this._previewGraphics.lineTo(tileOuterRadius, 0);
        // 右上
        this._previewGraphics.lineTo(tileOuterRadius / 2, tileInterRadius);

        this._previewGraphics.fill();

    }

    public get previewColor(): cc.Color {
        return this._previewColor;
    }
    public set previewColor(value: cc.Color) {
        this._previewColor = value;
        this.updatePreview();
    }

    public updateTileVo(tileVo: GuildFortressMapBaseTileVo): void {
        super.updateTileVo(tileVo);
        this.updatePreview();
        this.active = true;
    }

    public recover(): void {
        this._previewColor = null;

        super.recover();
    }
}