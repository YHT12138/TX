import { Dictionary } from "../../../extension/basecore/Dictionary";
import { EFishType_Fishing_Enum } from "../../../proxy/proto/FishingProto";
import { Fish_GameDef_S2C } from "../../../proxy/proto/GameDefProto";

export class FishTankFishSwimCmpVo {
    heroUuid?: string = "";
    /**鱼类型 -> (位置 -> 鱼信息) */
    showFish?: Dictionary<EFishType_Fishing_Enum, Dictionary<number, Fish_GameDef_S2C>>;
}
