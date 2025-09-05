import { EntityDataLoader } from "./EntityDataLoader"

/*
 * @Descripttion: loader注册函数
 * @version: 
 * @Author: yf
 * @Date: 2021-11-16 15:04:46
 * @LastEditors: yf
 * @LastEditTime: 2021-11-16 15:15:27
 */
export function RegisterEntityLoader(code: number): Function {
    return (target: any) => {
        EntityDataLoader.registerConfig(code, target)
    }
}