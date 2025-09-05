/**
 * @description: 登录界面
 * @author: Zeros
 */

import { UIMgr } from "../../core/manager/UIMgr";
import { Dictionary } from "../../extension/basecore/Dictionary";
import { List } from "../../extension/basecore/List";
import { MVCRegister } from "../../extension/basecore/MVCRegister";
import { RefClass } from "../../extension/basecore/RefDecorator";
import { LogMgr } from "../../extension/log/LogMgr";
import { BaseModule } from "../../extension/module/BaseModule";
import { PoolMgr } from "../../extension/pool/PoolMgr";
import { BaseModuleEventType } from "../base/BaseModuleEventType";
import { LoadingRequestGroupInfo } from "./LoadingRequestGroupInfo";
import { LoadingView } from "./LoadingView";

@RefClass
@MVCRegister
export class LoadingModule extends BaseModule<BaseModuleEventType> {

    private static _instance: LoadingModule;
	public static get Ins(): LoadingModule {
		if (!this._instance) {
			this._instance = new LoadingModule();
		}
		return this._instance;
	}

    onLoad(): void {
        
    }
    onEnterGame(): void {
        
    }
    onExitGame(): void {
        
    }
    onUpdateData(): void {
        
    }
    
    //正在请假加载的组
    private _groups:Dictionary<string, LoadingRequestGroupInfo> = new Dictionary<string, LoadingRequestGroupInfo>();
    
    /**
     * @description: 启动加载
     * @param {Function} callback 回调
     * @param {string} groupName 加载资源组的别名
     */    
    public start(callback:Function, groupName:string) {
        if (groupName == null || groupName.length <= 0) {
            LogMgr.logError("请求加载的资源别名不能为空。");
            return;
        }
        if (this._groups.contains(groupName)) {
            LogMgr.logError("请求加载的资源组已存在，不要重复请求。", "[" + groupName + "]");
            return;
        }

        let info = PoolMgr.Ins.impl(LoadingRequestGroupInfo);
        info.groupName = groupName;
        info.startCallback = callback;

        this._groups.add(groupName, info);

        if (UIMgr.Ins.isOpen(LoadingView)) {
            if(callback){
                callback();
            }
            return;
        }

        LoadingView.open(this.openFinishHandler.bind(this));
    }

    /**
     * @description: 结束加载
     * @param {Function} callback 回调
     * @param {string} groupName 加载资源组的别名
     */    
    public end(callback:Function, groupName:string) {
        if (groupName == null || groupName.length <= 0) {
            LogMgr.logError("请求结束的资源别名不能为空。");
            return;
        }

        let info = this._groups.getValue(groupName);
        if (info == null) {
            LogMgr.logWarning("请求结束的资源组不存在。", "[" + groupName + "]");
            return;
        }

        info.isDone = true;
        info.doneCallback = callback;

        if (!this.isAllGroupsFinish()) {
            //还有资源组加载未完成
            return;
        }
            
        let view:LoadingView = UIMgr.Ins.getView(LoadingView) as LoadingView;
        if (view == null) {
            if(callback){
                callback();
            }
            return;
        }

        view.toFinish(this.endFinishHandler.bind(this));
    }

    /**
     * @description: 检查是否所有组加载完毕
     */
    private isAllGroupsFinish():boolean {
        if (this._groups.length > 0) {
            for (let i = 0; i < this._groups.length; i++) {
                let info = this._groups.getValueByIndex(i);
                if (!info.isDone)
                    return false;
            }
        }

        return true;
    }

    /**
     * @description: 加载界面启动结束回调
     */
    private openFinishHandler() {
        if (this._groups.length > 0) {
            this._groups.getValues().forEach((value:LoadingRequestGroupInfo, index:number)=>{
                if (value.startCallback != null)
                    value.startCallback();
            })
        }
    }


    /**
     * @description: 加载界面动画结束回调
     */
    private endFinishHandler() {
        if (this._groups.length > 0) {
            let handlers:List<Function> = new List<Function>();
            while(this._groups.length > 0) {
                let info:LoadingRequestGroupInfo = this._groups.removeAt(0);
                
                if (info.doneCallback != null)
                    handlers.add(info.doneCallback);

                PoolMgr.Ins.recover(info);
            }

            while (handlers.length > 0) {
                let fn = handlers.removeAt(0);
                fn();
            }
        }

        UIMgr.Ins.close(LoadingView);
    }
}

