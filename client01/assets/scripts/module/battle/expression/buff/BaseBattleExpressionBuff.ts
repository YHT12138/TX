/**
 * @description: buff特殊表现
 * @author: chenxia
 */

import { RefClass } from "../../../../extension/basecore/RefDecorator";
import { BaseLog } from "../../../../extension/log/BaseLog";
import { PoolMgr } from "../../../../extension/pool/PoolMgr";
import { BattleEntityModel } from "../../component/BattleEntityModel";
import { IBattleExpressionBuff } from "./IBattleExpressionBuff";


 @RefClass 
 export abstract class BaseBattleExpressionBuff extends BaseLog implements IBattleExpressionBuff {
    abstract update(dt: number):void;

    initAndPlay(target: cc.Node): void {
        this.play();
    }

    private _playing: boolean;
    play() {
        this._playing = true;
    };
    pause(){
        this._playing = false;
    };

    get playing(): boolean{
        return this._playing;
    }

    private _timeScale: number = 1;
    setTimeScale(value: number): void {
        this._timeScale = value;
    }

    protected get timeScale(): number{
        return this._timeScale;
    }

    private _isCompleted : boolean = false;
    public get isCompleted(): boolean{
        return this._isCompleted;
    }

    public set isCompleted(v: boolean){
        this._isCompleted = v;
    }

    reset() {
        this._playing = false;
        this._timeScale = 1;
        this._isCompleted = false;
    };
}