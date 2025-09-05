import { EFishType_Fishing_Enum } from "../../../proxy/proto/FishingProto";

export class FishTankChangeFishViewVo {
    // 鱼uuid（有穿戴的情况下需要传）
    fishUuid: string;
    // 置物坊uuid
    heroUuid: string;
    // 鱼类型
    fishType: EFishType_Fishing_Enum;
    // 鱼的位置
    pos: number;

    /**多队伍id */
    teamId?: number;
}