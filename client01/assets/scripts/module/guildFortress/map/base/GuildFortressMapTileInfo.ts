/*
 * @Author: yg
 * @Date: 2023/05/24
 * @Description: 地块信息组件
 */

import { EMapGridType_GuildFortress_Enum } from "../../../../proxy/proto/GuildFortressProto";
import { GVGAStarPathCost } from "../pathFind/AStarPathFindEnum";

const { ccclass, property } = cc._decorator;

@ccclass
export class GuildFortressMapTileInfo extends cc.Component {
    @property({ type: cc.Integer, tooltip: '寻路消耗' })
    public weight: number = GVGAStarPathCost.Normal;
    @property({ type: cc.Enum(EMapGridType_GuildFortress_Enum), tooltip: '建筑类型' })
    public buildType: number = EMapGridType_GuildFortress_Enum.Empty;
}