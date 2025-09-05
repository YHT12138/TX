import { BaseComponent } from '../../../../extension/components/BaseComponent';
import { Dictionary } from '../../../../extension/basecore/Dictionary';
import { PoolMgr } from '../../../../extension/pool/PoolMgr';
import { EffectLayerBtType } from '../../types/EffectLayerBtType';
import { BattleEffectPool, EFFECT_EXCEED_TIME } from './BattleEffectPool';
import { SkillEffect } from './effects/SkillEffect';

const { ccclass, property } = cc._decorator;

const EFFECT_CHECK_TIME = 1// 1秒检测一遍特效回收

@ccclass
export class EffectManager extends BaseComponent {


    @property(cc.Node)
    msgLayer?: cc.Node = undefined;

    @property(cc.Node)
    effectLayer?: cc.Node = undefined;

    @property(cc.Node)
    objsLayer?: cc.Node = undefined;

    @property(cc.Node)
    bgLayer?: cc.Node = undefined;

    private _effectDatas :  {[key: string]:SkillEffect} = {}

    private _timeScale: number = 1;

    private _checkLifeTime: number = EFFECT_CHECK_TIME;
    private _checkexceedTime : number = EFFECT_EXCEED_TIME;

    private _willRemove: number[] = [];

    start() {
        this._effectDatas = {}
    }

    addEffect(effect: SkillEffect) {
        // this.log("加入特效", effect)

        // if(effect && (!effect.Root || effect.Root.parent)){
        //     console.log("特效异常关注一下", effect.resPath);
        // }

        if(this._isBackground) return ;
        let data = this._effectDatas[effect.id];
        if (!data) {
            effect.setTimeScale(this._timeScale);
            if(effect.pathWillLoad != ""){
                effect.init(effect.pathWillLoad)
                effect.pathWillLoad = ""
            }
            this._effectDatas[effect.id] = effect;
            switch (effect.layer) {
                case EffectLayerBtType.Bottom: {
                    // this.log("加入节点1", effect)
                    this.bgLayer?.addChild(effect.Root)
                    break
                }
                case EffectLayerBtType.Top: {
                    // this.log("加入节点", effect)
                    this.effectLayer?.addChild(effect.Root)
                    break
                }
                case EffectLayerBtType.MSG: {
                    // this.log("加入节点", effect)
                    this.msgLayer?.addChild(effect.Root)
                    break
                }
                default:
                    break
            }
            effect.replay();
        }
    }

    removeEffect(effect_ID: number) {
        let effect = this._effectDatas[effect_ID];
        if (effect) {
            // console.log("【EffectManager removeEffect】", effect_ID, this._effectDatas.length);
            BattleEffectPool.Ins.put(effect);
            delete this._effectDatas[effect_ID];
        }
    }

    play() {
        for (const key in this._effectDatas) {
            let effect = this._effectDatas[key];
            effect?.play()
        }
    }

    pause() {
        for (const key in this._effectDatas) {
            let effect = this._effectDatas[key];
            effect?.pause()
        }
    }

    setTimeScale(value: number) {
        this._timeScale = value;
        for (const key in this._effectDatas) {
            let effect = this._effectDatas[key];
            effect?.setTimeScale(value)
        }
    }

    syncEffects() {

    }

    removeAllEffect() {

    }


    setEffectPos(effect_ID: number, pos: cc.Vec3) {
        let effect = this._effectDatas[effect_ID];
        if (effect) {
            effect.position = pos;
        }
    }

    setEffectAngle(effectID: number, angle: number){
        let effect = this._effectDatas[effectID];
        if (effect) {
            effect.angle = angle;
        }
    }


    getEffectPos(effect_ID: number): cc.Vec3 | undefined {
        let effect = this._effectDatas[effect_ID];
        if (effect) {
            return effect.position;
        }
    }

    private _updateEffectLife(passTime: number) {
        this._willRemove.length = 0;
        for (const key in this._effectDatas) {
            let effect = this._effectDatas[key];
            if (effect && !effect.isLoop) {
                effect.lifeTime = effect.lifeTime - passTime;
                if (effect.lifeTime <= 0) {
                    this._willRemove.push(effect.id);
                }
            }
        }
    }

    update(deltaTime: number) {
        // [4]
        this._checkLifeTime -= deltaTime;
        if (this._checkLifeTime <= 0) {
            let passTime = EFFECT_CHECK_TIME - this._checkLifeTime;
            this._checkLifeTime = EFFECT_CHECK_TIME
            this._updateEffectLife(passTime);
        }

        this._checkexceedTime -= deltaTime;
        if(this._checkexceedTime <= 0){
            BattleEffectPool.Ins.checkExceed()
            this._checkexceedTime = EFFECT_EXCEED_TIME;
        }
    }

    lateUpdate() {
        for (let i = 0; i < this._willRemove.length; i++) {
            this.removeEffect(this._willRemove[i]);
        }
        this._willRemove.length = 0;
    }

    reset() {
        //先不处理吧
        // console.log("【EffectManager reset 数量】", this._effectDatas);
    }

    clear() {
        this.log("清理特效")
        if(this._effectDatas){
            for (const key in this._effectDatas) {
                let effect = this._effectDatas[key];
                if (effect) {
                    BattleEffectPool.Ins.put(effect);
                }
            }
            this._effectDatas = {};
        }
    }

    private _isBackground : boolean = false;
    public set isBackground(value: boolean){
        this._isBackground = value;
    }
    public get isBackground(): boolean{
        return this._isBackground;
    }
}