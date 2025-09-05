import { EMapGridType_GuildFortress_Enum } from "../../../../proxy/proto/GuildFortressProto";
import { GuildFortressMapBaseTileBrushVo } from "../../map/base/vos/GuildFortressMapBaseTileBrushVo";
import { MapEditorTileType } from "../types/MapEditorModuleEnum";
import { MapEditorTouchType } from "../types/MapEditorTouchType";


export class MapEditoUtils {

    private static readonly AddBlockName = "add_block";
    private static readonly RemoveBlockName = "remove_block";
    private static readonly DigGround = "dig_ground";
    private static readonly DigBuild = "dig_build";

    /**获取建筑名字 */
    public static getBuildName(type: EMapGridType_GuildFortress_Enum): string {
        switch (type) {
            case EMapGridType_GuildFortress_Enum.Empty:
                return "无";

            case EMapGridType_GuildFortress_Enum.Obstacle:
                return "障碍物";

            case EMapGridType_GuildFortress_Enum.BigBase:
                return "大据点";

            case EMapGridType_GuildFortress_Enum.MidBase:
                return "中据点";

            case EMapGridType_GuildFortress_Enum.SmlBase:
                return "小据点";

            case EMapGridType_GuildFortress_Enum.Crystal:
                return "魂火";

            case EMapGridType_GuildFortress_Enum.Core:
                return "核心";

            case EMapGridType_GuildFortress_Enum.Fortress:
                return "堡垒";

            default:
                return "未定义";
        }
    }

    /**获取地块类型名字 */
    public static getTileTypeName(type: MapEditorTileType): string {
        switch (type) {
            case MapEditorTileType.Ground:
                return "地表";

            case MapEditorTileType.Build:
                return "建筑";

            default:
                return "其他";
        }
    }

    /**过滤地块名 */
    public static filterEditorName(name: string): string {
        if (name.indexOf("editor") < 0) {
            return name;
        }

        switch (true) {
            case name.indexOf(MapEditoUtils.AddBlockName) >= 0:
                return "添加阻挡";

            case name.indexOf(MapEditoUtils.RemoveBlockName) >= 0:
                return "删除阻挡";

            case name.indexOf(MapEditoUtils.DigGround) >= 0:
                return "删除地表";

            case name.indexOf(MapEditoUtils.DigBuild) >= 0:
                return "删除建筑";

            default:
                return name;
        }
    }

    /**获取触摸类型 */
    public static getTouchType(brushVo: GuildFortressMapBaseTileBrushVo): MapEditorTouchType {
        let type = this.getBrushType(brushVo.brushName);
        switch (type) {
            case MapEditorTileType.Ground:
                return MapEditorTouchType.Ground;

            case MapEditorTileType.Build:
                return MapEditorTouchType.Build;

            default:
                return this.getEditorTouchType(brushVo.brushName);
        }
    }

    private static getEditorTouchType(name: string): MapEditorTouchType {
        switch (true) {
            case name.indexOf(MapEditoUtils.AddBlockName) >= 0:
                return MapEditorTouchType.AddBlock;

            case name.indexOf(MapEditoUtils.RemoveBlockName) >= 0:
                return MapEditorTouchType.RemoveBlock;

            case name.indexOf(MapEditoUtils.DigGround) >= 0:
                return MapEditorTouchType.DigGround;

            case name.indexOf(MapEditoUtils.DigBuild) >= 0:
                return MapEditorTouchType.DigBuild;


            default:
                return MapEditorTouchType.Common;
        }
    }

    /**通过画刷名获取画刷类型 */
    public static getBrushType(brushName: string): MapEditorTileType {
        if (brushName.includes('tile_')) {
            return MapEditorTileType.Ground;
        } else if (brushName.includes('build_')) {
            return MapEditorTileType.Build;
        } else {
            return MapEditorTileType.Editor;
        }
    }
}