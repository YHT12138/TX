import { GuildFortressMapBuildTile } from "../../map/tiles/GuildFortressMapBuildTile";
import { GuildFortressMapGroundTile } from "../../map/tiles/GuildFortressMapGroundTile";
import { MapEditorBasePreviewTouchHandler } from "./MapEditorBasePreviewTouchHandler";

/**
 * @description: 地编正常模式下的输入处理器
 * @author: Zeros
 */
export class MapEditorCommonTouchHandler extends MapEditorBasePreviewTouchHandler {

    private _selectBuild: GuildFortressMapBuildTile;
    private _selectGround: GuildFortressMapGroundTile;

    private readonly SelectColor: cc.Color = new cc.Color(50, 255, 100, 150);

    protected getPreviewTileParent(): cc.Node {
        return this._map.previewParent;
    }

    protected getPreviewColor(): cc.Color {
        return new cc.Color(50, 110, 180, 30);
    }

    protected onMouseMoveIsoPositionHandler(col: number, row: number) {
        super.onMouseMoveIsoPositionHandler(col, row);
        this._setSelects(col, row);
    }

    private _setSelects(col: number, row: number): void {
        this._clearSelects();

        
        this._selectBuild = this._map.getBuild(col, row);
        this._selectGround = this._map.getGround(col, row);

        if (this._selectBuild != null) {
            this._selectBuild.overlyColor(this.SelectColor);
        }
        if (this._selectGround != null) {
            this._selectGround.overlyColor(this.SelectColor);
        }
    }

    private _clearSelects(): void {
        if (this._selectBuild != null) {
            this._selectBuild.overlyColor(null);
            this._selectBuild = null;
        }
        if (this._selectGround != null) {
            this._selectGround.overlyColor(null);
            this._selectGround = null;
        }
    }

    public exitHandler() {
        this._clearSelects();
        super.exitHandler();
    }
}