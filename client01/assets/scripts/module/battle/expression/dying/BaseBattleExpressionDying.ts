/**
 * @description: 死亡表现
 * @author: chenxia
 */

import { BattleEffectPool } from "../../../../core/behavior_tree/componets/effect/BattleEffectPool";
import { EffectManager } from "../../../../core/behavior_tree/componets/effect/EffectManager";
import { SkillEffect } from "../../../../core/behavior_tree/componets/effect/effects/SkillEffect";
import { EffectLayerBtType } from "../../../../core/behavior_tree/types/EffectLayerBtType";
import { List } from "../../../../extension/basecore/List";
import { RefClass } from "../../../../extension/basecore/RefDecorator";
import { BaseLog } from "../../../../extension/log/BaseLog";
import { BattleEntityModel } from "../../component/BattleEntityModel";
import { IBattleExpressionDying } from "./IBattleExpressionDying";


 @RefClass 
 export abstract class BaseBattleExpressionDying extends BaseLog implements IBattleExpressionDying {
    abstract update(dt: number):void;
    private _effectList: List<SkillEffect> = new  List<SkillEffect>();
    private _effectMgr : EffectManager;
    initAndPlay(target: BattleEntityModel , effectMgr: EffectManager): void {
        this._effectList.clear();
        this._effectMgr = effectMgr;
        this.play();
    }


    public addEffect(path: string, animationName: string, position: cc.Vec3, scale: number, dir:  number, layer: EffectLayerBtType, loop: boolean =false){
        //复活特效
        let effect = BattleEffectPool.Ins.get(path);
        effect.init(path);
        effect.animationName = animationName;
        effect.position = position;
        effect.angle = 0;
        effect.scale = new cc.Vec3(scale, scale, scale);
        effect.configSpeedRate = 1;
        effect.flipX = false;
        effect.flipY = false;
        effect.direction = dir;
        effect.layer = EffectLayerBtType.Top;
        if(loop){
            effect.isLoop = loop
            effect.lifeTime = 5
        }
        this._effectMgr.addEffect(effect);
        this._effectList.push(effect);
        return effect.id;
    }


    public removeEffect(id: number){
        for (let i = this._effectList.length - 1; i >= 0; i--) {
            let effect = this._effectList.get(i);
            if(effect.id == id){
                this._effectList.removeAt(i);
                this._effectMgr.removeEffect(id);
                break;
            }
        }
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
        this._isCompleted = false;
    };

    clear() {
        this._playing = false;
        this._timeScale = 1;
        this._isCompleted = false;
        for (let i = 0; i < this._effectList.length; i++) {
            let effect = this._effectList.get(i);
            this._effectMgr.removeEffect(effect.id);
        }
        this._effectList.clear();
    };
}