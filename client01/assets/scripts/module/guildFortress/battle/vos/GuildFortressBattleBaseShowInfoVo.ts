/*
 * @Author: yg
 * @Date: 2023/06/01
 * @Description: 战场显示信息基础数据
 */

import { RefClass } from "../../../../extension/basecore/RefDecorator";


@RefClass
export class GuildFortressBattleBaseShowInfoVo {
    /**信息ID */
    public messageId: number = 0;
    /**结束展示时间 */
    public endDt: number = 0;
}