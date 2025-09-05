import { Dictionary } from "../basecore/Dictionary";
import { List } from "../basecore/List";
import { LogMgr } from "../log/LogMgr";
import { PoolMgr } from "../pool/PoolMgr";
import { TimeMgr } from "../time/TimeMgr";
import { Loader } from "./loaders/Loader";
import { LoadInfo } from "./LoadInfo";
import { LoadPack } from "./LoadPack";
import { LoaderEventType } from "./types/LoaderEventType";
import { LoadPriorityType } from "./types/LoadPriorityType";


/**
 * @description: 
 * @author: Zeros
 */
export class LoadMgr {
    private static m_Ins: LoadMgr;

    /**
     * static Instance:LoadMgr
     */
    public static get Ins(): LoadMgr {
        if (this.m_Ins == null) {
            this.m_Ins = new LoadMgr();
        }

        return this.m_Ins;
    }

    private constructor() { }

    //资源缓存库
    private m_CacheStore: Dictionary<string, cc.Asset> = new Dictionary<string, cc.Asset>();
    //加载中的库
    private m_LoadingStore: List<Loader> = new List<Loader>();
    //待加载的包列表
    private m_PackStore: List<LoadPack> = new List<LoadPack>();
    //待加载的URL信息列表
    private m_PathStack: List<LoadInfo> = new List<LoadInfo>();


    //Id计数器
    private m_Id: number = 0;
    //线程数
    private m_Thread: number = 5;

    /**
     * @description: 初始化
     * @param thread 并发线程数
     */
    public init(thread: number = 5) {
        this.m_Thread = thread;
    }

    /**
     * @description: 加载单个资源
     * @param path 完整路径
     * @param callback 回调函数
     * @param priority 优先级
     * @param args 回调参数
     */
    public loadRes(path: string, callback: (args: any[]) => void, priority: LoadPriorityType = LoadPriorityType.Other, args: any[]): number {
        if (path == null || path.length <= 0) {
            LogMgr.logError("加载的 Url 不能为空!");
            return 0;
        }

        let pathList = new List<string>();
        pathList.add(path)
        return this.addHandler(pathList, callback, priority, args);
    }

    /**
     * @description: 加载整个列表的资源
     * @param pathList 完整路径列表
     * @param callback 回调函数
     * @param priority 优先级
     * @param args 回调参数
     */
    public loadResList(pathList: List<string>, callback: (args: any[]) => void, priority: LoadPriorityType, args: any[]): number {
        if (pathList == null || pathList.length <= 0) {
            LogMgr.logError("加载的 Url列表 不能为空!");
            return 0;
        }

        return this.addHandler(pathList, callback, priority, args);
    }

    /**
     * @description: 停止指定id的加载请求（实际上只停止了回调响应，不会立即停止正在加载的资源）
     */
    public stopLoad(id: number) {
        let packInfo: LoadPack = this.fetMatchPackInfo(id);
        if (packInfo != null) {
            if (packInfo.pathList.length > 0) {
                //检查待加载列表中的引用
                for (let i = 0; i < packInfo.pathList.length; i++) {
                    let url = packInfo.pathList.get(i);
                    let loadInfo = this.getMatchLoadInfo(url);
                    if (loadInfo != null) {
                        //减少一次请求引用
                        loadInfo.quote--;

                        if (loadInfo.quote <= 0) {
                            //没有请求的引用，移除这个加载项
                            this.m_PathStack.remove(loadInfo);
                            PoolMgr.Ins.recover(loadInfo);
                        }
                    }
                }
            }

            //回收加载包对象
            this.m_PackStore.remove(packInfo);
            PoolMgr.Ins.recover(packInfo);
        }
    }

    /**
     * @description: 添加到待加载列表中
     * @param {type} 
     */
    private addHandler(pathList: List<string>, callback: (args: any[]) => void, priority: LoadPriorityType, ...args: any[]): number {
        let list = this.filterLoadList(pathList);
        if (list == null) {
            //没有需要执行加载的请求，在下一帧回调
            TimeMgr.Ins.callFew(() => {
                callback.call(this, args);
            }, ...args)
            return;
        }

        let isUpdatePathStack = false;
        //过滤url列表
        for (let i = 0; i < list.length; i++) {
            let path = list.get(i);
            if (this.isLoading(path))
                continue;

            let loadInfo = this.getMatchLoadInfo(path);
            if (loadInfo == null) {
                //添加待加载列表的信息
                loadInfo = PoolMgr.Ins.impl(LoadInfo);
                loadInfo.path = path;
                loadInfo.priority = priority;
                loadInfo.quote = 1;

                this.m_PathStack.add(loadInfo);
                isUpdatePathStack = true;

                // LogMgr.logWarning("请求加载资源 :", path);
            } else {
                //增加引用
                loadInfo.quote++;
            }
        }

        if (isUpdatePathStack) {
            //待加载列表发生变化，重新排序
            this.m_PathStack.sort(this.sortPriority);
        }

        //加载包的信息
        let loaderArgs = PoolMgr.Ins.impl(LoadPack);
        loaderArgs.init(++this.m_Id, list, callback, args);
        this.m_PackStore.add(loaderArgs);

        this.loadNext();

        return loaderArgs.id;
    }

    /**
     * @description: 过滤需要加载的资源列表
     * @param list
     * @return: 
     */
    private filterLoadList(list: List<string>): List<string> {
        if (list == null)
            return null;

        let pathList: List<string> = null;
        //过滤url列表
        for (let i = 0; i < list.length; i++) {
            let path = list.get(i);
            if (!this.m_CacheStore.contains(path)) {
                if (pathList == null)
                    pathList = new List<string>();

                pathList.add(path);
            }
        }

        return pathList;
    }

    /**
     * @description: 指定的Path是否已存在于待加载列表中
     * @param {type} 
     */
    private getMatchLoadInfo(path: string): LoadInfo {
        if (this.m_PathStack.length > 0) {
            for (let i = 0; i < this.m_PathStack.length; i++) {
                let loadInfo = this.m_PathStack.get(i);
                if (loadInfo.path == path)
                    return loadInfo;
            }
        }

        return null;
    }

    /**
     * @description: 指定的Path是否已存在于待加载列表中
     * @param {type} 
     */
    private fetMatchPackInfo(id: number): LoadPack {
        if (this.m_PackStore.length > 0) {
            for (let i = 0; i < this.m_PackStore.length; i++) {
                let packInfo = this.m_PackStore.get(i);
                if (packInfo.id == id) {
                    return packInfo;
                }
            }

        }

        return null;
    }

    /**
     * @description: 加载下一个资源
     */
    private loadNext() {
        if (this.m_LoadingStore.length >= this.m_Thread)
            return;

        if (this.m_PathStack.length <= 0)
            return;


        let loadInfo = this.m_PathStack.get(0);
        if (this.isLoading(loadInfo.path))
            return;

        this.m_PathStack.shift();
        let loader = PoolMgr.Ins.impl(Loader);
        this.m_LoadingStore.add(loader);


        loader.addListener(LoaderEventType.Complete, this.loadCompleteHandler, this);
        loader.load(loadInfo);
    }

    /**
     * @description: 检查资源是否正在加载中
     * @param path 路径
     * @return: 
     */
    private isLoading(path: string): boolean {
        if (this.m_LoadingStore.length > 0) {
            for (let i = 0; i < this.m_LoadingStore.length; i++) {
                let loader = this.m_LoadingStore.get(i);
                if (loader.path == path)
                    return true;
            }
        }

        return false;
    }

    /** 资源加载完毕
     * @description: 
     * @param {type} 
     */
    private loadCompleteHandler(loader: Loader, args: any[]) {
        let resource: cc.Asset = args[0];
        // if (resource == null)
        //     resource.addRef();

        //将资源放到缓存库，加载出错会放入null，不堵塞线程
        this.m_CacheStore.add(loader.path, resource);

        //回收
        this.m_LoadingStore.remove(loader);
        PoolMgr.Ins.recover(loader);

        if (this.m_PackStore.length > 0) {
            //检查加载包的进度
            for (let i = this.m_PackStore.length - 1; i >= 0; i--) {
                let packInfo = this.m_PackStore.get(i);
                if (packInfo.isComplete()) {
                    //加载包任务完成
                    let callback = packInfo.callback;
                    let args = packInfo.args;

                    PoolMgr.Ins.recover(packInfo);
                    this.m_PackStore.removeAt(i);

                    if (callback != null)
                        callback.call(this, args);
                }
            }
        }

        this.loadNext();
    }

    /**
     * @description: 优先级排序
     * @param {type} 
     */
    private sortPriority(a: LoadInfo, b: LoadInfo) {
        if (a == null || b == null)
            return 0;

        if (a.priority > b.priority)
            return 1;

        if (a.priority < b.priority)
            return -1;

        return 0;
    }

    /**
     * @description: 是否缓存了指定的资源
     * @param {type} 
     */
    public hasRes(url: string): boolean {
        return this.m_CacheStore.contains(url);
    }

    /**
     * @description: 获取指定的资源
     * @param path 路径 
     */
    public getRes<T extends cc.Asset>(path: string): T {
        return this.m_CacheStore.getValue(path) as T;
    }

    /**
     * @description: 获取预制体
     * @param path 路径 
     */
    public getPrefab(path: string): cc.Prefab {
        return this.getRes(path) as cc.Prefab
    }

    /**
     * @description: 获取贴图SpriteFrame
     * @param path 路径 
     */
    public getTexture(path: string): cc.SpriteFrame {
        let t2d = this.getRes<cc.Texture2D>(path);
        if (t2d != null)
            return new cc.SpriteFrame(t2d);

        // return t2d;
    }

    public async getAsyncTexture(path: string): Promise<cc.SpriteFrame> {
        let promise = new Promise<cc.SpriteFrame>(resolve => {
            if (this.hasRes(path))
                return this.getTexture(path);

            this.loadRes(path, (args: any[]) => {
                return this.getTexture(path);
            }, LoadPriorityType.Other, []);
        });
        return promise;
    }

    /**
     * @description: 获取二进制数据
     * @param path 路径
     */
    public getBytes(path: string): Uint8Array {
        let asset = this.m_CacheStore.getValue(path);
        if (asset != null) {
            if (asset["_nativeAsset"] != null)
                return new Uint8Array(asset["_nativeAsset"]);
        }

        return null;
    }

    /**
     * @description: 是否缓存了指定的资源列表
     * @param {type} 
     */
    public hasResList(pathList: List<string>): boolean {
        if (pathList == null || pathList.length <= 0)
            return true;

        for (let i = 0; i < pathList.length; i++) {
            if (!this.hasRes(pathList[i]))
                return false;
        }

        return true;
    }

    public releaseRes(target: string | cc.Asset) {
        if (typeof target == "string")
            target = this.m_CacheStore.remove(target);

        cc.assetManager.releaseAsset(target);
    }
}