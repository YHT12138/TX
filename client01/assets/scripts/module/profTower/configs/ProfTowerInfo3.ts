/*
 * @Author: yg
 * @Date: 2023/07/11
 * @Description: 职业塔3
 */

import { ProfPagodaTeam3LO } from "../../../config/ProfPagodaTeam3LO";
import { RefClass } from "../../../extension/basecore/RefDecorator";
import { ProfTowerCfgInfo } from "../types/ProfTowerModuleEnum";
import { ProfTowerInfoBase } from "./ProfTowerInfoBase";

@RefClass
export class ProfTowerInfo3 extends ProfTowerInfoBase {
    /**获取塔配置 */
    public getTowerCfg(id: number): ProfTowerCfgInfo | undefined {
        return ProfPagodaTeam3LO.get(id);
    }

    /**获取最大塔ID */
    public getMaxFloorId(): number {
        if (!this._maxId) {
            let allCfgs = ProfPagodaTeam3LO.store;
            this._maxId = allCfgs.getKeyByIndex(allCfgs.length - 1);
        }
        return this._maxId;
    }
}