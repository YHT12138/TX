import { VehiclesLO } from "../../../config/VehiclesLO"
import { Vehicle_GameDef_S2C } from "../../../proxy/proto/GameDefProto"

export enum HorseEventType {


    horseUpdate,

    summonerWear

}



export interface HorseItemCompData {
    status: HorseStatus,

    clickFun(info: HorseItemCompData): void

    index: number

    isChoose: boolean

    horseConfig: VehiclesLO

    horseProxyData: Vehicle_GameDef_S2C

    /**是否展示主角穿戴的标签，默认不展示 */
    showSummonerWear?: boolean


}

export const enum HorseStatus {
    /**可激活 */
    canActive,
    /**已经穿戴 */
    weared,
    /**已经激活 */
    actived,
    /**不能激活 */
    unActive
}






