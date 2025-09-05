/**
 * @description: 
 * @author: Zeros
 */

import { List } from '../../extension/basecore/List';
import { ComponentListener } from '../../extension/eventListener/ComponentListener';
import { ParticleSouceData } from './ParticleSouceData';
import { ParticleEventType } from './types/ParticleEventType';
const { ccclass, property, menu } = cc._decorator;

@ccclass
@menu("粒子/ParticlePlayer2D(2D粒子播放器))")
export class ParticlePlayer2D extends ComponentListener<ParticleEventType, ParticlePlayer2D> {

    private _scale:number = 1;
    private _speed:number = 1;
    private _list:List<ParticleSouceData>;

    @property({type:cc.Float, tooltip:"生存时间"})
    LifeTime:number = 5;

    private _liftTime:number = 0;

    public play(time:number = -1) {
        this.LifeTime = time > 0 ? time : this.LifeTime;
        this.node.active = true;
        this.enabled = true;
    }

    
    onEnable () {
        this._liftTime = this.LifeTime;
        // LogMgr.logWarning("开始播放特效");

        if (this._list == null)
            return;

        for (let i = 0; i < this._list.length; i++) {
            let p = this._list.get(i);

            p.target.resetSystem();
        }
    }

    onDisable() {
        // LogMgr.logWarning("特效播放结束");

        if (this._list == null)
            return;

        for (let i = 0; i < this._list.length; i++) {
            let p = this._list.get(i);

            p.target.stopSystem();
            // p.resetSystem();
        }
    }

    update (deltaTime: number) {
        this._liftTime -= deltaTime;
        if (this._liftTime > 0)
            return;

        this.node.active = false;
        this.enabled = false;
        this.dispatchEvent(ParticleEventType.End);
    }

    public get scale(): number {
        return this._scale;
    }
    public set scale(value: number) {
        value = Math.max(value, 0);
        if (value > 0) {
            this.updateScale(value / this._scale);
            this._scale = value;
            // LogMgr.logWarning("修改scale", this._scale);
        }
    }

    public get speed(): number {
        return this._speed;
    }
    public set speed(value: number) {
        value = Math.max(value, 0);
        if (value > 0) {
            this.updateSpeed(value);
            this._speed = value;
            // LogMgr.logWarning("修改scale", this._scale);
        }
    }

    

    start () {
        
    }

    onLoad() {
        if (this._list == null) {
            this._list = new List<ParticleSouceData>();

            let pList = this.node.getComponentsInChildren(cc.ParticleSystem);
            if (pList != null && pList.length > 0) {

                for (let i = 0; i < pList.length; i++) {

                    let pData = new ParticleSouceData();
                    pData.target = pList[i];
                    pData.lifeTime = pData.target.life;
                    pData.lifeTimeVar = pData.target.lifeVar;
                    pData.speed = pData.target.speed;
                    pData.speedVar = pData.target.speedVar;

                    pData.scaleRate = 1;
                    pData.speedRate = 1;

                    this._list.add(pData);
                }
            }
        }
    }

    onDestroy() {
        this._list = null;
        super.onDestroy && super.onDestroy();
    }

    private updateScale(scale:number) {
        if (this._list == null || this._list.length <= 0) {
            return;
        }

        for (let i = 0; i < this._list.length; i++) {
                let p = this._list[i];
                p.scaleRate = scale;
        }

        // for (let i = 0; i < this._particles.length; i++) {
        //     let p = this._particles.get(i);

        //     //速度缩放
        //     this.updateCurve(p.startSpeed, scale);
        
        //     //尺寸缩放
        //     this.updateCurve(p.startSize, scale);

        //     if (p.shapeModule != null && p.shapeModule.enable) {
        //         p.shapeModule.radius *= scale;
        //         p.shapeModule.position = p.shapeModule.position.multiplyScalar(scale);
        //     }

        //     //根据时间变化的尺寸
        //     if (p.sizeOvertimeModule != null && p.sizeOvertimeModule.enable) {
        //         this.updateCurve(p.sizeOvertimeModule.size, scale);
        //         if (p.sizeOvertimeModule.separateAxes) {
        //             this.updateCurve(p.sizeOvertimeModule.x, scale);
        //             this.updateCurve(p.sizeOvertimeModule.y, scale);
        //             this.updateCurve(p.sizeOvertimeModule.z, scale);
        //         }
        //     }
        // }
    }

    // private updateCurve(curve:cc.CurveRange, scale:number) {
    //     if (curve.mode == cc.CurveRange.Mode.Constan) {
    //         curve.constant *= scale;
    //     } 
    //     else if (curve.mode == cc.CurveRange.Mode.TwoConstants) {
    //         curve.constantMin *= scale;
    //         curve.constantMax *= scale;
    //     } 
    //     else if (curve.mode == cc.CurveRange.Mode.Curve || curve.mode == cc.CurveRange.Mode.TwoCurves) {
    //         if (curve.multiplier !== 1)
    //             curve.multiplier *= scale;
    //     }
    // }

    /**
     * @description: 更新速度
     * @param {number} speed 速度倍率
     */    
    private updateSpeed(speed:number) {

        if (this._list == null || this._list.length <= 0) {
            return;
        }

        let rate = 1 / speed;
        for (let i = 0; i < this._list.length; i++) {
            let p = this._list[i];

            if (p.speedRate == speed)
                continue;

            p.target.life = p.lifeTime * rate;
            p.target.lifeVar = p.lifeTimeVar * rate;
            p.target.speed = p.speed / rate;
            p.target.speedVar = p.speedVar / rate;

            p.speedRate = speed;
        }
    }
}