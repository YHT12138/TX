/*
 * @Author: yg
 * @Date: 2023/06/01
 * @Description: 击败显示信息数据
 */

import { RefClass } from "../../../../extension/basecore/RefDecorator";
import { GuildFortressBattleBaseShowInfoVo } from "./GuildFortressBattleBaseShowInfoVo";


@RefClass
export class GuildFortressBattleDefeatShowInfoVo extends GuildFortressBattleBaseShowInfoVo {
    /**胜利者ID */
    public winId: number = 0;
    /**失败者ID */
    public loseId: number = 0;
}