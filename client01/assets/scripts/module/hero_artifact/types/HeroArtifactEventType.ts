/*
 * @Descripttion: 
 * @version: 
 * @Author: yf
 * @Date: 2022-03-11 11:43:34
 * @LastEditors: yf
 * @LastEditTime: 2022-03-16 17:36:51
 */
export enum HeroArtifactEventType {
    /**卡械列表更新 */
    ArtifactListUpdate,
    /**卡械获得历史记录更新 */
    ArtifactHistoryListUpdate,
    /**卡械图鉴积分 */
    ArtifactStarPoint,
    /**风物志系统点击 */
    ToyColorClick,
    /**风物志穿戴和卸下 */
    ToyPutOnAndDown,
    /**风物志升星 */
    ToyUpStar,
  

    /** 风物志升级 */
    ToyUpGrade,
    /** 风物志升阶 */
    ToyUpSection,
    /**风物志重生预览 */
    ToyResetPre,

    /**风物志重生 */
    ToyResetSuccsee,

    /**风物志洗练接口返回 */
    HeroArtifactBaptizeRResponse,
    /**风物志洗练交换接口返回 */
    HeroArtifactBaptizeExchangeRResponse,
    /**风物志洗练接口返回 */
    HeroArtifactBaptizeResetRResponse,

    /**风物志洗练解锁红点更新 */
    ShowToyBaptizeUnlockRedUpdate,

    //精炼
    ToyBatizeUpLevel
}