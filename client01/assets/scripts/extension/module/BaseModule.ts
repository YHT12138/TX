/**
 * @description:
 * @author: Zeros
 */
import { IModule } from "./IMoudle";
import { Listener } from "../eventListener/Listener";
import { ClassUtils } from "../utils/ClassUtils";

export abstract class BaseModule<T extends string | number> extends Listener<T, BaseModule<T>> implements IModule {
    constructor() {
        super();
    }

    /**
     * @description: 初始化时的优先级 初始为0 越大优先级越高
     */
    public initPriority = 0

    /**
     *
     *
     * @memberof BaseModule
     */
    abstract onLoad() : void;
    /**
     *
     *【系统统一调用】进入游戏
     * @memberof BaseModule
     */
    abstract onEnterGame() : void;
    /**
     * * 【系统统一调用】退出游戏
     * @memberof BaseModule
     */
    abstract onExitGame() : void;

    /**
     * 【系统统一调用】跨点/重连引起数据刷新
     * @memberof BaseModule
     */
    abstract onUpdateData(isPassDay: boolean) : void;

    /**
     * @description: 加载持久化数据
     */
    public loadCacheData() {

    }

    /**
     * @description: 保存持久化数据
     */
    public saveCacheData() {

    }

    /**
     * @description: 清空持久化数据
     */
    public clearCacheData() {
        this.clearListeners();
    }

    /**
     * @description: 获取模块名
     */
    public get moduleName(): string {
        return ClassUtils.getClassName(this);
    }
}