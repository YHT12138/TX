/*
 * @Author: yg
 * @Date: 2023/05/25
 * @Description: 堡垒战公会信息
 */

import { RefClass } from "../../../../extension/basecore/RefDecorator";
import { GuildFortressBattleGuildState } from "../types/GuildFortressBattleEnum";

@RefClass
export class GuildFortressBattleGuildInfoVo {
    /**蝶屋ID */
    public id: number = -1;
    /**大本营建筑id */
    public homeId: number = -1;
    /**代表色ID */
    public colorId: number = -1;
    /**蝶屋名字 */
    public name: string = '';
    /**蝶屋所在服id */
    public serverId: number = 0;
    /**击败你的公会id */
    public killerId: number = 0;
    /**当前状态 */
    public curState: GuildFortressBattleGuildState = GuildFortressBattleGuildState.Normal;
    /**服务端状态，瞬时修改 */
    public serverState: GuildFortressBattleGuildState = GuildFortressBattleGuildState.Normal;
}