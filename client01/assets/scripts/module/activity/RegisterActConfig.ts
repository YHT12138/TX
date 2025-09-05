/*
 * @Descripttion: 
 * @version: 
 * @Author: yf
 * @Date: 2021-09-16 10:38:53
 * @LastEditors: yf
 * @LastEditTime: 2021-09-16 10:45:29
 */

import { ActivityConfig } from "./ActivityConfig";

export function RegisterActConfig(code: number): Function {
    return (target: any) => {
        ActivityConfig.registerConfig(code, target)
    }
}