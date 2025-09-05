/**
 * @description: MVC注册 调取单例函数
 * @author: Zeros
 */

import { ModuleMgr } from "../module/ModuleMgr";

export function MVCRegister(target: any): void {
    let gamemvc = ModuleMgr.Ins
    if (gamemvc.modules.indexOf(target) < 0) {
        gamemvc.modules.push(target)
    }
}