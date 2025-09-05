/*
 * @Author: yg
 * @Date: 2023/05/16
 * @Description: gvg地图建筑瓦片
 */

import { ColorOffsetEffect } from "../../../../component/effects/ColorOffsetEffect";
import { RefClass } from "../../../../extension/basecore/RefDecorator";
import { GuildFortressMapBase } from "../base/GuildFortressMapBase";
import { GuildFortressMapBaseTile } from "../base/GuildFortressMapBaseTile";
import { GuildFortressMapBuildTileVo } from "../vos/GuildFortressMapBuildTileVo";

@RefClass
export class GuildFortressMapBuildTile extends GuildFortressMapBaseTile<GuildFortressMapBuildTileVo, GuildFortressMapBase> {
    /**颜色调节组件 */
    private _colorOffsetComp: ColorOffsetEffect;

    /**当前是否选中 */
    private _isSelect = false;
    public set isSelect(value: boolean) {
        this._isSelect = value;
        if (this._colorOffsetComp) {
            this._colorOffsetComp.enabled = this.isSelect;
        }
    }
    public get isSelect(): boolean {
        return this._isSelect;
    }

    public updateTileVo(vo: GuildFortressMapBuildTileVo): void {
        super.updateTileVo(vo);
        if (!this._colorOffsetComp) {
            if (this._render) {
                this._colorOffsetComp = this._render.node.addComponent(ColorOffsetEffect);
                this._colorOffsetComp.minFactor = 0;
                this._colorOffsetComp.maxFactor = 0.7;
                this._colorOffsetComp.cycleTime = 0.3;
                this.isSelect = this.isSelect;
            }
        }
    }

    public recover(): void {
        super.recover();
        
        this.isSelect = false;
    }

    public destroy(): void {
        super.destroy();

        if (this._colorOffsetComp) {
            this._render.node.removeComponent(ColorOffsetEffect);
            this._colorOffsetComp.destroy();
            this._colorOffsetComp = null;
        }
    }
}