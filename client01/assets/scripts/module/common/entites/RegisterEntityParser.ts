import { EntityDataParser } from "./EntityDataParser"

/*
 * @Descripttion: parser注册函数
 * @version: 
 * @Author: yf
 * @Date: 2021-11-16 15:04:46
 * @LastEditors: yf
 * @LastEditTime: 2021-11-16 15:15:03
 */
export function RegisterEntityParser(code: number): Function {
    return (target: any) => {
        EntityDataParser.registerConfig(code, target)
    }
}