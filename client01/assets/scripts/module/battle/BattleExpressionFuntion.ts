/*
 * @Descripttion: 
 * @version: 
 * @Author: Jopix
 * @Date: 2020-04-20 11:46:19
 * @LastEditors: Jopix
 * @LastEditTime: 2021-08-31 17:00:22
 */

import { ExpressionParser } from "../../extension/basecore/ExpressionParser";


const skillEffectNum = function (args: any[]) {

    return 3
}

const readStringData = function (args: any[]){
    let blackboard = args[0];
    return blackboard.readStringData(args[1])
}

export const BattleExpressionFuntion = function(express: ExpressionParser):any{
    express.addFunction("skillEffectNum", skillEffectNum);
    express.addFunction("readStringData", readStringData);
}
