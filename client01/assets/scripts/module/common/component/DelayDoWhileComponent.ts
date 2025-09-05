/*
 * @Author: your name
 * @Date: 2021-08-06 17:19:48
 * @LastEditTime: 2021-08-11 14:59:29
 * @LastEditors: yf
 * @Description: In User Settings Edit
 * @FilePath: /client_v2_4/assets/scripts/module/common/component/MopUpComponent.ts
 */

import { BaseComponent } from '../../../extension/components/BaseComponent';
import { CommonModule } from '../CommonModule';
import { CommonModuleEventType } from '../types/CommonModuleEventType';
const { ccclass } = cc._decorator;

interface DelayDoWhileComponentConfig {
    goNext: Function, //拉取数据
    canStop: Function, //根据最后一次返回的数据返回是否停止（比如失败了就停）
}

/**
 * @description: goNext 执行某个操作.     在收到CommonModuleEventType.DelayTimeComponentGoNext事件后 如果不停止 则在延迟后再次调用goNext
 * 
 *  可以理解成以下代码
 *      do{
 *          goNext()
 *          await  event CommonModuleEventType.DelayTimeComponentGoNext //等待事件发起
 *          if(canStop()) break
 *          await timer end     //再等待一个时间
 *      }while(1);
 */
@ccclass
export class DelayDoWhileComponent extends BaseComponent {

    private _timer: any

    private _config: DelayDoWhileComponentConfig
    set config(v: DelayDoWhileComponentConfig) {
        this._config = v
    }
    get config() {
        return this._config
    }

    private _waitTime: number = 300
    /**
     * @description: 一项显示完毕后停留时间 单位毫秒
     */
    set waitTime(value: number) {
        this._waitTime = value
    }
    get waitTime() {
        return this._waitTime
    }

    start() {

    }

    public goNext() {
        if (this._config && this._config.goNext) {
            this._config.goNext()
        }
    }

    private onDataCome(source: any, datas: any) {
        if (this._timer) {
            clearInterval(this._timer)
        }
        let stop = false
        if (this._config.canStop) {
            let canStop = this._config.canStop(datas[0])
            if (canStop) {
                stop = true
            }
        }
        if (this._waitTime > 0) {
            if (!stop)
                this._timer = setTimeout(this.goNext.bind(this), this._waitTime);
        } else {
            if (!stop)
                this.goNext()
        }
    }

    public stop() {
        if (this._timer) {
            clearInterval(this._timer)
        }
    }

    onEnable() {
        CommonModule.Ins.addListener(CommonModuleEventType.DelayDoWhileComponentGoNext, this.onDataCome, this)
    }

    onDisable() {
        CommonModule.Ins.removeListener(CommonModuleEventType.DelayDoWhileComponentGoNext, this.onDataCome, this)
        this.stop()
    }
}