/*
 * @Author: yg
 * @Date: 2023/06/05
 * @Description: 堡垒战战斗广播信息数据
 */

import { RefClass } from "../../../../extension/basecore/RefDecorator";
import { GuildFortressBattleBaseShowInfoVo } from "./GuildFortressBattleBaseShowInfoVo";

@RefClass
export class GuildFortressBattleBroadcastShowInfoVo extends GuildFortressBattleBaseShowInfoVo {
    /**广播类型提示信息 */
    BroadcastTypeString: string = '';
    /**广播信息 */
    BroadcastString: string = '';
}