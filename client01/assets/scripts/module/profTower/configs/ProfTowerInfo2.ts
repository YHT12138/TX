/*
 * @Author: yg
 * @Date: 2023/07/11
 * @Description: 职业塔2
 */

import { ProfPagodaTeam2LO } from "../../../config/ProfPagodaTeam2LO";
import { RefClass } from "../../../extension/basecore/RefDecorator";
import { ProfTowerCfgInfo } from "../types/ProfTowerModuleEnum";
import { ProfTowerInfoBase } from "./ProfTowerInfoBase";

@RefClass
export class ProfTowerInfo2 extends ProfTowerInfoBase {
    /**获取塔配置 */
    public getTowerCfg(id: number): ProfTowerCfgInfo | undefined {
        return ProfPagodaTeam2LO.get(id);
    }

    /**获取最大塔ID */
    public getMaxFloorId(): number {
        if (!this._maxId) {
            let allCfgs = ProfPagodaTeam2LO.store;
            this._maxId = allCfgs.getKeyByIndex(allCfgs.length - 1);
        }
        return this._maxId;
    }
}