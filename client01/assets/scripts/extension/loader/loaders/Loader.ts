/**
 * @description: 
 * @author: Zeros
 */
import { Listener } from "../../eventListener/Listener";
import { LoaderEventType } from "../types/LoaderEventType";
import { IPoolInstance } from "../../pool/IPoolInstance";
import { LoadInfo } from "../LoadInfo";
import { LogMgr } from "../../log/LogMgr";
import { RefClass } from "../../basecore/RefDecorator";

// const { ccclass, property, type } = _decorator;
// @ccclass("Loader")
@RefClass
export class Loader extends Listener<LoaderEventType, Loader> implements IPoolInstance {
    private _loadInfo!: LoadInfo;

    /**
     * @description: 开始加载资源
     * @param {type} 
     */
    public load(loadInfo: LoadInfo) {
        this._loadInfo = loadInfo;

        LogMgr.log("加载资源:", this._loadInfo.path);
        cc.assetManager.resources.load(this._loadInfo.path, this.completeHandler.bind(this));
    }


    /**
     * @description: 资源加载完毕
     */
    private completeHandler(error: any, resource: cc.Asset) {
        if (error != null)
            LogMgr.logError("资源加载发生错误 url:", this.path, "\n状态：:", error.status, "   错误信息：" + error);
        else
            LogMgr.log("资源加载成功 url:", this.path);

        this.dispatchEvent(LoaderEventType.Complete, resource);
    }

    /**
     * @description: 资源路径
     */
    public get path(): string {
        return this._loadInfo.path;
    }

    /**
     * @description: 加载信息
     */
    public get LoadInfo(): LoadInfo {
        return this._loadInfo;
    }

    public impl() { }

    public recover() {

        this.clearListeners();
        this._loadInfo = undefined;
    }
}