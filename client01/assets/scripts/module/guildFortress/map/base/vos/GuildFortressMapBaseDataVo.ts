/*
 * @Author: yg
 * @Date: 2023/05/12
 * @Description: 地图完整数据
 */

import { Dictionary } from "../../../../../extension/basecore/Dictionary";
import { List } from "../../../../../extension/basecore/List";
import { RefClass } from "../../../../../extension/basecore/RefDecorator";
import { GuildFortressMapBuildTileVo } from "../../vos/GuildFortressMapBuildTileVo";
import { GuildFortressMapBaseTileVo } from "./GuildFortressMapBaseTileVo";

@RefClass
export class GuildFortressMapBaseDataVo {
    /**地图名 */
    public mapName: string;
    /**地图宽度 */
    public width: number = 0;
    /**地图高度 */
    public height: number = 0;
    /**格子大小 */
    public tileSize: number = 0;
    /**阻挡信息 */
    public blocks: List<number> = new List<number>();
    /**地表信息 */
    public grounds: Dictionary<number, GuildFortressMapBaseTileVo> = new Dictionary<number, GuildFortressMapBaseTileVo>();
    /**建筑信息 */
    public builds: Dictionary<number, GuildFortressMapBuildTileVo> = new Dictionary<number, GuildFortressMapBuildTileVo>();
    /**资源库信息 { key: 画刷名, value: 画刷对应prefab资源路径 } */
    public resStore: Dictionary<string, string> = new Dictionary<string, string>();
}