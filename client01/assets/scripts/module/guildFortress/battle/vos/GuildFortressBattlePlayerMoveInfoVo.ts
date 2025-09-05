/*
 * @Author: yg
 * @Date: 2023/05/25
 * @Description: 堡垒战移动信息
 */

import { RefClass } from "../../../../extension/basecore/RefDecorator";

@RefClass
export class GuildFortressBattlePlayerMoveInfoVo {
    /**所属玩家ID */
    public playerId: number = -1;
    /**出发位置 */
    public originGridId: number = -1;
    /**目标位置 */
    public targetGridId: number = -1;
    /**移动开始时间 */
    public startDt: number = -1;
    /**移动结束时间 */
    public endDt: number = -1;
    /**移动总耗时 */
    public costTime: number = 0;
    /**加速cd结束时间 */
    public speedUpCdEndDt: number = 0;
}