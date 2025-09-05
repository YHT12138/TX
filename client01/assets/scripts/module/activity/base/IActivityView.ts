/*
 * @Descripttion: 
 * @version: 
 * @Author: yf
 * @Date: 2021-09-16 10:54:19
 * @LastEditors: yf
 * @LastEditTime: 2021-10-19 14:28:45
 */

import { EActivityType_Activity_Enum, Activity_Activity_S2C } from "../../../proxy/proto/ActivityProto";


export interface IActivityView {
    code: EActivityType_Activity_Enum
    info: Activity_Activity_S2C

    data: any

    onDataUpdate(source: any, args: any[]): any
}