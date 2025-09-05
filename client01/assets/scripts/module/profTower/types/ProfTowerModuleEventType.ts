export enum ProfTowerModuleEventType {
    /**塔信息更新，派发参数为更新信息塔的模块ID */
    TowerInfoUpdata,
    /**展示下一个塔 */
	ShowNextTower,

    /**获取通关信息接口返回 */
    GetPassStageInfoRResponse,

    /**刷新战斗界面塔信息 */
	RefreshBattleTowerInfo,
}