import { Dictionary } from "../../../extension/basecore/Dictionary";
import { EFishType_Fishing_Enum } from "../../../proxy/proto/FishingProto";
import { Fish_GameDef_S2C } from "../../../proxy/proto/GameDefProto";

export class FishTankMainViewVo {
    heroUuid: string;
    /**多队伍id */
    teamId?: number;

    /**要展示的置物坊数据，传递该值后不可操作，仅查看 */
    showFishInfos?: {
        /**置物坊等级 */
        level: number,
        /**鱼类型 -> (位置 -> 鱼信息) */
        fishInfo: Dictionary<EFishType_Fishing_Enum, Dictionary<number, Fish_GameDef_S2C>>,
    }
}