/*
 * @Author: yg
 * @Date: 2023/05/25
 * @Description: 堡垒战玩家数据
 */

import { RefClass } from "../../../../extension/basecore/RefDecorator";
import { GuildFortressBattlePlayerState } from "../types/GuildFortressBattleEnum";

@RefClass
export class GuildFortressBattlePlayerInfoVo {
    /**玩家id */
    public playerId: number = 0;
    /**玩家名字 */
    public playerName: string = '';
    /**玩家头像 */
    public playerAvatar: string = '';
    /**当前精力值 */
    public curPower: number = 0;
    /**当前精力值 */
    public maxPower: number = 0;
    /**剩余重生次数，只有玩家自己的数据有意义 */
    public life: number = 0;
    /**所属蝶屋ID */
    public guildId: number = 0;
    /**所在服务器ID */
    public serverId: number = 0;
    /**所在地块ID，移动状态时值为目标地块，负值代表公会已被淘汰 */
    public gridId: number = -1;
    /**战力 */
    public fightCap: number = 0;
    /**连杀数 */
	public continueKillCount: number = 0;
    /**当前状态 */
    public curState: GuildFortressBattlePlayerState = GuildFortressBattlePlayerState.Init;
    /**服务端状态，瞬时修改 */
    public serverState: GuildFortressBattlePlayerState = GuildFortressBattlePlayerState.Init;
}