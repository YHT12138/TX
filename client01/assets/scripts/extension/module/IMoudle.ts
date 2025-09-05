/**
 * @description:
 * @author: Zeros
 */
/**
 * @description:
 * @author: Zeros
 */
export interface IModule {
    /**
     * 游戏启动时
     * 按需使用该周期函数，没必要在游戏启动时加载数据的，
     * 无需实现该函数，避免增加游戏启动时的负担
     * @memberof IModule
     */
    onLoad(): void;

    /**
     * 进入游戏时
     * 按需使用该周期函数，没必要在进入游戏时加载数据的，
     * 无需实现该函数，避免增加进入游戏时的负担
     * @memberof IModule
     */
    onEnterGame(): void;

    /**
     * 退出游戏时
     * @memberof IModule
     */
    onExitGame(): void;

    /**
     * 刷新数据
     * @memberof IModule
     */
    onUpdateData(isPassDay: boolean): void;

    /**
     * @description: 加载持久化数据
    */
    loadCacheData(): void;

    /**
     * @description: 保存持久化数据
     */
    saveCacheData(): void;

    /**
     * @description: 清空持久化数据
     */
    clearCacheData(): void;

    /**
     * @description: 获取模块名
     */
    moduleName: string;
}