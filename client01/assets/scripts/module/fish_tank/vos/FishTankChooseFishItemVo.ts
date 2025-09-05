import { Fish_GameDef_S2C } from "../../../proxy/proto/GameDefProto";

export class FishTankChooseFishItemVo {
    // 置物坊uuid
    heroUuid: string;
    // 鱼数据
    fishS2C: Fish_GameDef_S2C;
    // 鱼的位置
    pos: number;
    // 已上阵
    onPos: boolean;

    /**多队伍id */
    teamId?: number;
}
