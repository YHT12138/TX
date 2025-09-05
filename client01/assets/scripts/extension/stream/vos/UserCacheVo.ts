/*
 * @Descripttion: 
 * @version: 
 * @Author: yf
 * @Date: 2022-07-01 14:54:56
 * @LastEditors: yf
 * @LastEditTime: 2022-07-01 14:56:07
 */

import { RefClass } from "../../basecore/RefDecorator";

@RefClass
export class UserCacheVo {
    data: string = "";
    type: string;
}