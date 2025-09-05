export enum RuneModuleEventType {
    /**进入游戏 */
    RuneListUpdate,
    /**穿戴 */
    RunePutAndDown,
    /**选中 */
    chooseRuneEvent,


    /**卸下 */
    RunePutDownEvent,
    /**关闭节目 */
    CloseView,

    /**合成接口回调 */
    CombineRuneRResponse,

    /**进入护身符合成界面 */
    EnterRuneCombineView,

    /**护身符合成红点跳过状态更新 */
    RuneCombineSkipUpdate,
}