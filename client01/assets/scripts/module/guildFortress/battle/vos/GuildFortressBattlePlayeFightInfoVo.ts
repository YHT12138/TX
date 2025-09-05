/*
 * @Author: yg
 * @Date: 2023/05/28
 * @Description: 堡垒战战斗信息
 */

import { RefClass } from "../../../../extension/basecore/RefDecorator";

@RefClass
export class GuildFortressBattlePlayeFightInfoVo {
    /**所属玩家ID */
    public playerId: number = -1;
    /**战斗目标ID，0为攻打建筑 */
    public targetId: number = -1;
    /**发生战斗的建筑ID */
    public buildId: number = -1;
    /**战斗开始时间 */
    public startDt: number = -1;
    /**战斗结束时间 */
    public endDt: number = -1;
    /**是否战斗发起者 */
    public isChallenge: boolean = false;
    /**旧连杀数据，服务端在战斗时立刻更新了连杀，这里记录下就数据 */
    public oldContinueKillCount: number = 0;
}