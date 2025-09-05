/*
 * @Author: yg
 * @Date: 2023/05/25
 * @Description: 堡垒战建筑信息
 */

import { RefClass } from "../../../../extension/basecore/RefDecorator";
import { EMapGridType_GuildFortress_Enum } from "../../../../proxy/proto/GuildFortressProto";
import { GuildFortressBattleBuildShowState } from "../types/GuildFortressBattleEnum";

@RefClass
export class GuildFortressBattleBuildInfoVo {
    /**建筑id，对应地块id */
    public buildId: number = -1;
    /**建筑名字 */
    public name: string = '';
    /**守卫名字 */
    public guardName: string = '';
    /**归属蝶屋，为0时未被占领 */
    public guildId: number = 0;
    /**当前血量 */
    public curLife: number = 0;
    /**最大血量 */
    public maxLife: number = 0;
    /**占领积分 */
    public score: number = 0;
    /**攻打消耗精力值 */
    public costPower: number = 0;
    /**攻打消耗时间 */
    public costTime: number = 0;
    /**原始公会ID, 有值则为大本营 */
    public originGuildId: number = 0;
    /**建筑类型 */
    public buildType: EMapGridType_GuildFortress_Enum = EMapGridType_GuildFortress_Enum.Empty;
    /**当前状态 */
    public curState: GuildFortressBattleBuildShowState = GuildFortressBattleBuildShowState.Normal;
    /**服务端状态，瞬时修改 */
    public serverState: GuildFortressBattleBuildShowState = GuildFortressBattleBuildShowState.Normal;
}