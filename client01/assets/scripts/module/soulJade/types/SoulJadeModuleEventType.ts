import { SoulJade_GameDef_S2C } from "../../../proxy/proto/GameDefProto";

export enum SoulJadeModuleEventType {
    /**进入游戏 */
    SoulJadeListUpdate,
    /**穿戴 */
    SoulJadePutAndDown,
    /**选中 */
    chooseSoulJadeEvent,


    /**卸下 */
    SoulJadePutDownEvent,
    /**关闭节目 */
    CloseView,
}


export interface ISoulJadeAllInfo {
    soulJadeInfo: Map<number, SoulJade_GameDef_S2C>;
}
