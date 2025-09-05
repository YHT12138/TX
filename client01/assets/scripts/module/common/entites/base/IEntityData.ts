/*
 * @Descripttion: 
 * @version: 
 * @Author: Jopix
 * @Date: 2021-08-27 13:37:06
 * @LastEditors: yf
 * @LastEditTime: 2022-05-27 10:49:22
 */

export interface IEntityData {
    readonly code: number;
    readonly type: number;
    readonly num?: number;
    readonly playerId?: number;
    readonly uuid?: string;
    readonly originData?: any;
}