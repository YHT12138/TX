/*
 * @Author: yg
 * @Date: 2023/05/17
 * @Description: gvg地图建筑瓦片数据
 */

import { RefClass } from "../../../../extension/basecore/RefDecorator";
import { EMapGridType_GuildFortress_Enum } from "../../../../proxy/proto/GuildFortressProto";
import { GuildFortressMapBaseTileVo } from "../base/vos/GuildFortressMapBaseTileVo";

@RefClass
export class GuildFortressMapBuildTileVo extends GuildFortressMapBaseTileVo {
    /**建筑类型 */
    buildType: EMapGridType_GuildFortress_Enum = EMapGridType_GuildFortress_Enum.Empty;
}