/*
 * @Author: yg
 * @Date: 2023/05/12
 * @Description: 地图基础瓦片数据
 */

import { RefClass } from "../../../../../extension/basecore/RefDecorator";

@RefClass
export class GuildFortressMapBaseTileVo {
    public q: number = 0;
    public r: number = 0;
    public s: number = 0;
    public brushName: string = '';
}