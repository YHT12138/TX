import { List } from "../basecore/List";
import { IUpdate } from "./IUpdate";
import { ILateUpdate } from "./ILateUpdate";
import { RefClass } from "../basecore/RefDecorator";
import { EaseType } from "../view/types/EaseType";
import { EaseUtils } from "../view/utils/EaseUtils";



/**
 * @description: 
 * @author: Zeros
 */
@RefClass
export class UpdateMgr
{
    private static _ins:UpdateMgr;

    /**
     * static Ins:UpdateMgr
     */
    public static get Ins():UpdateMgr 
    {
        if (this._ins == null)
        {
            this._ins = new UpdateMgr();
        }

        return this._ins;
    }

    private _isRunning:boolean = true;
    private _updateList:List<IUpdate> = new List<IUpdate>();
    private _lateUpdateList:List<ILateUpdate> = new List<ILateUpdate>();

    private _timeScale:number = 1;
    private _tempScale:number = 1;

    //时间缩放对象
    //时间缩放动画对象
    private _timeScaleTween?:cc.Tween<UpdateMgr>;
    //时间缩放回调
    private _timeScaleCallback?:Function;

    /**
     * @description: 更新数据
     * @param {type} 
     */    
    public onUpdate(deltaTime:number, isSelf:boolean = false)
    {
        if (!this._isRunning)
            return;

        if (!isSelf && this._timeScale != 1)
            deltaTime *= this._timeScale;

        if (this._updateList.length > 0) {
            for (let i = this._updateList.length - 1; i >= 0; i--) {
                let handler = this._updateList[i];
                if (handler != null) {
                    handler.onUpdate(deltaTime);
                }
            }
        }
    }

    /**
     * @description: 更新数据
     * @param {type} 
     */    
    public onLateUpdate(deltaTime:number, isSelf:boolean = false)
    {
        if (!this._isRunning)
            return;

        if (!isSelf && this._timeScale != 1)
            deltaTime *= this._timeScale;

        if (this._lateUpdateList.length > 0) {
            for (let i = this._lateUpdateList.length - 1; i >= 0; i--) {
                let handler = this._lateUpdateList[i];
                if (handler != null) {
                    handler.onLateUpdate(deltaTime);
                }
            }
        }
    }

    /**
     * @description: 添加响应对象
     * @param handler 侦听器
     */
    public addLateUpdateHandler(handler:ILateUpdate)
    {
        if (!this._lateUpdateList.contains(handler))
            this._lateUpdateList.add(handler);
    }


    /**
     * @description: 移除响应对象
     * @param handler 侦听器
     */    
    public removeLateUpdateHandler(handler:ILateUpdate) {
        this._lateUpdateList.remove(handler);
    }

    /**
     * @description: 添加响应对象
     * @param handler 侦听器
     */
    public addUpdateHandler(handler:IUpdate)
    {
        if (!this._updateList.contains(handler))
            this._updateList.add(handler);
    }


    /**
     * @description: 移除响应对象
     * @param handler 侦听器
     */    
    public removeUpdateHandler(handler:IUpdate) {
        this._updateList.remove(handler);
    }

    public pause()
    {
        this._isRunning = false;
    }

    public resume()
    {
        this._isRunning = true;
    }

    public get timeScale():number
    {
        return this._timeScale;
    }
    public set timeScale(value:number)
    {
        if (this._timeScale == value)
            return;
        
        this._timeScale = value;
        cc.director.getScheduler().setTimeScale(this._timeScale);
        // cc.director._scheduler.getTimeScale();
        // sp["timeScale"] = this.m_TimeScale;
    }

    private get tempScale():number {
        return this._tempScale;
    }
    private set tempScale(value:number) {
        this._tempScale = value;
        this.timeScale = value;
    }


    /**
     * @description: 播放时间缩放动画
     * @param duration 持续时间
     * @param start 起始缩放值
     * @param end 结束缩放值
     * @param ease 缓动类型
     * @param callback 回调
     */
    public playTimeTween(duration:number, start:number, to:number, ease:EaseType, callback:Function)
    {
        this.clearTimeTween();

        this._timeScaleCallback = callback;
        this._timeScaleTween = cc.tween(this);
        
        this._timeScaleTween.to(duration, {timeScale:to}, EaseUtils.GetEaseData(ease));
        this._timeScaleTween.call(this.timeTweenDoneHandler.bind(this));
        this._timeScaleTween.start();
    }


    /**
     * @description: 时间缩放动画播放完毕
     */
    private timeTweenDoneHandler()
    {
        this._timeScaleTween = undefined;
        this.clearTimeTween(true);
    }

    /**
     * @description: 移除时间缩放动画
     * @param isDispose 销毁状态，为true时不会调用回调
     */
    public clearTimeTween(isDispose:boolean = false)
    {
        if (this._timeScaleCallback != undefined)
        {
            let callback = this._timeScaleCallback;
            this._timeScaleCallback = undefined;
            if (isDispose && callback != undefined)
                callback();
        }

        if (this._timeScaleTween != undefined)
        {
            this._timeScaleTween.stop();
            this._timeScaleTween = undefined;
        }
    }
}