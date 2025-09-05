/*
 * @Author: yg
 * @Date: 2023/05/28
 * @Description: 堡垒战死亡信息
 */

import { RefClass } from "../../../../extension/basecore/RefDecorator";

@RefClass
export class GuildFortressBattlePlayeDeadInfoVo {
    /**所属玩家ID */
    public playerId: number = -1;
    /**战斗开始时间 */
    public startDt: number = -1;
    /**战斗结束时间 */
    public endDt: number = -1;
}