/*
 * @Author: yg
 * @Date: 2023/06/01
 * @Description: 挑战显示信息数据
 */

import { RefClass } from "../../../../extension/basecore/RefDecorator";
import { GuildFortressBattleBaseShowInfoVo } from "./GuildFortressBattleBaseShowInfoVo";


@RefClass
export class GuildFortressBattleChallengeShowInfoVo extends GuildFortressBattleBaseShowInfoVo {
    /**挑战者ID */
    public challengeId: number = 0;
}