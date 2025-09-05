import { HaloLO } from "../../../config/HaloLO"
import { Halo_GameDef_S2C, Vehicle_GameDef_S2C } from "../../../proxy/proto/GameDefProto"

export enum HaloEventType {


    haloUpdate,

    summonerWear,

    haloProSelect,

    haloPassSelect,

    haloinheritSelect,

}



export interface HaloItemCompData {
    status: HaloStatus,

    clickFun(info: HaloItemCompData): void

    index: number

    isChoose: boolean

    haloConfig: HaloLO

    haloProxyData: Halo_GameDef_S2C

    /**是否展示主角穿戴的标签，默认不展示 */
    showSummonerWear?: boolean

}


export const enum HaloStatus {
    /**可激活 */
    canActive,
    /**已经穿戴 */
    weared,
    /**已经激活 */
    actived,
    /**不能激活 */
    unActive
}






