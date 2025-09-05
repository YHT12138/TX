import { EFishType_Fishing_Enum } from "../../../proxy/proto/FishingProto";
import { Fish_GameDef_S2C } from "../../../proxy/proto/GameDefProto";

export class FishTankFishItemVo {
    // 解锁等级
    unlockLevel: number;
    // 是否为空（是则仅做暂未展示）
    isNull: boolean;
    // 置物坊uuid
    heroUuid: string;
    // 鱼的位置
    pos: number;
    // 鱼类型
    fishType: EFishType_Fishing_Enum;

    /**多队伍id */
    teamId?: number;

    /**仅展示鱼，不可操作，数据来源于下面两个参数 */
    justShowFish?: boolean;
    /**要展示的鱼 */
    showFish?: Fish_GameDef_S2C;
    /**要展示的置物坊等级 */
    showFishTankLevel?: number;

    /**饲养员属性值(万分比) */
    breederAttrValue: number;
}
