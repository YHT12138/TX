/*
 * @Author: yg
 * @Date: 2023/07/11
 * @Description: 职业塔信息基类
 */

import { UnlockMgr } from "../../../core/utils/UnlockMgr";
import { RefClass } from "../../../extension/basecore/RefDecorator";
import { MODULE_Common_Enum } from "../../../proxy/proto/CommonProto";
import { ProfPagodaInfo_ProfPagoda_S2C } from "../../../proxy/proto/ProfPagodaProto";
import { ProfTowerModule } from "../ProfTowerModule";
import { ProfTowerCfgInfo } from "../types/ProfTowerModuleEnum";


@RefClass
export abstract class ProfTowerInfoBase {
    protected _moduleId: MODULE_Common_Enum;
    protected _maxId: number;

    public lastChallenge: number = 0;
	public tryGetDataTimes: number = 0;

    public autoRecoverPower: boolean = false;

    public constructor(moduelId: MODULE_Common_Enum) {
        this._moduleId = moduelId;
    }

    /**塔信息 */
    protected get towerInfo(): ProfPagodaInfo_ProfPagoda_S2C | undefined {
        return ProfTowerModule.Ins.getTowerInfo(this._moduleId);
    }

    /**获取塔配置 */
    public abstract getTowerCfg(id: number): ProfTowerCfgInfo | undefined;

    /**获取最大塔ID */
    public abstract getMaxFloorId(): number;

    /**是否通关所有塔 */
    public isPassAllFloor(): boolean {
        let towerInfo = this.towerInfo;
        let curId = towerInfo?.id ?? 1;
        return curId > this.getMaxFloorId();
    }

    /**检查当前是否可领取奖励 */
    public checkCurLayerCanGet(): boolean {
        let towerInfo = this.towerInfo;
        if (!towerInfo) return false;

        // 上一id有奖励且未领取时返回true
        let maxId = this.getMaxFloorId();
        let id = towerInfo.id;
        id = id > maxId ? maxId : (id - 1);
        let result = false;
        let cfg = this.getTowerCfg(id);
        if (cfg && cfg.achievementReward != "") {
            result = !this.isRewardReveiced(id);
        }
        return result;
    }

    /**是否领取了对应楼层奖励 */
    public isRewardReveiced(id: number): boolean {
        let result = false;
        let targetedInfo = this.towerInfo?.targeted;
        if (targetedInfo?.length) {
            let cfg = this.getTowerCfg(id);
            for (let i = 0; i < targetedInfo.length; ++i) {
                let reward = targetedInfo.get(i);
                if (reward == cfg.id) {
                    result = true;
                    break;
                }
            }
        }
        return result;
    }

    /**检查是否有可挑战红点 */
    public checkTowerChallengeRed(): boolean {
        if (!UnlockMgr.Ins.checkPass(MODULE_Common_Enum.ProfPagoda, false).allow) return false;
        if (!ProfTowerModule.Ins.isTowerOpenToday(this._moduleId)) return false;

		if (!this.isPassAllFloor() && this._checkTowerCanChallenge()) {
			return true;
		}
		return false;
	}

    /**检查是否有奖励红点 */
    public checkTowerRewardRed(): boolean {
        if (!UnlockMgr.Ins.checkPass(MODULE_Common_Enum.ProfPagoda, false).allow) return false;
        if (!ProfTowerModule.Ins.isTowerOpenToday(this._moduleId)) return false;

        return this.checkCurLayerCanGet();
	}

    /**检查是否可挑战 */
    private _checkTowerCanChallenge(): boolean {
        let towerInfo = this.towerInfo;
		if (towerInfo?.challengeInfo) {
			return towerInfo.challengeInfo.count > 0;
		}
		return false;
	}
}