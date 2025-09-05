/*
 * @Author: yg
 * @Date: 2023/06/01
 * @Description: gvg地图特效瓦片数据
 */

import { RefClass } from "../../../../extension/basecore/RefDecorator";
import { GuildFortressMapBaseTileVo } from "../base/vos/GuildFortressMapBaseTileVo";

@RefClass
export class GuildFortressMapEffectTileVo extends GuildFortressMapBaseTileVo {
    effectSource: string = '';
    effectAnim: string = '';
    offsetX: number = 0;
    offsetY: number = 0;
    scale: number = 1;
}