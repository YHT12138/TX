import { List } from "../../../extension/basecore/List";

/*
 * @Descripttion:
 * @version:
 * @Author: yf
 * @Date: 2021-09-23 14:17:06
 * @LastEditors: yf
 * @LastEditTime: 2023-10-13 18:23:54
 */
export interface ActivityDataItem {
    activityCode: number,
    id: number,
    title: string,  //左上角的描述
    status: number,
    rewards: number[][],
    bg?: string,
    key?: any,  //右上角进度当前值
    max?: number,  //右上角进度最大值
    tip?: string,  //右上角进度整体描述(感觉压根没用到)
    ext?: any,
    discount?: number,

    btnLabel?: string,
    btnColor?: number,

    costIcon?:string,
    costNum?:number

    btnFunc: (data: any) => any
}