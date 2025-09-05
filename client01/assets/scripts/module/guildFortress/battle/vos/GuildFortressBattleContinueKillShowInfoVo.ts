/*
 * @Author: yg
 * @Date: 2023/06/01
 * @Description: 连杀显示信息数据
 */

import { RefClass } from "../../../../extension/basecore/RefDecorator";
import { GuildFortressBattleBaseShowInfoVo } from "./GuildFortressBattleBaseShowInfoVo";


@RefClass
export class GuildFortressBattleContinueKillShowInfoVo extends GuildFortressBattleBaseShowInfoVo {
    /**连杀者ID */
    public playerId: number = 0;
    /**连杀数量 */
    public killNum: number = 0;
}