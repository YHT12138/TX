/**
 * @description: 
 * @author: Zeros
 */

import { List } from '../../extension/basecore/List';
const { ccclass, property, menu } = cc._decorator;

@ccclass
@menu("粒子/ParticlePlayer(粒子播放器))")
export class ParticlePlayer extends cc.Component {

    @property({type:cc.Float,
    tooltip:"生存时间"})
    LifeTime:number = 5;

    
    @property({type:cc.Float,
        tooltip:"缩放比例"})
    Scale:number = 100;

    // @property({type:cc.Boolean,
    //     tooltip:"激活时自动播放"})
    // PlayOnAwake:boolean = true;
    
    private _liftTime:number = 0;
    private _autoDestroy:boolean = false;
    private _isPlaying = false;

    public play(liftTime:number = 5, autoDestroy:boolean = true) {
        this._liftTime = liftTime;
        this._autoDestroy = autoDestroy;

        this._isPlaying = true;
        if (this._particles == null)
            return;

        for (let i = 0; i < this._particles.length; i++) {
            let p = this._particles.get(i);

            p.play();
        }
    }
    public stop() {
        
        if (!this._isPlaying)
            return ;

        if (this._particles == null)
            return;

        for (let i = 0; i < this._particles.length; i++) {
            let p = this._particles.get(i);
            p.stop();
            p.clear();
        }
        
        this._isPlaying = false;
    }


    onLoad() {
        if (this._particles == null) {
            this._particles = new List<cc.ParticleSystem3D>();

            let pList = this.node.getComponentsInChildren(cc.ParticleSystem3D);
            if (pList != null && pList.length > 0) {
                this._particles.addArray(pList);

            }
            this.scale = this.Scale;
        }
    }

    start () {
        
        
    }


    onEnable () {
        this._liftTime = this.LifeTime;
        // LogMgr.logWarning("开始播放特效");

        if (this._particles == null)
            return;

        if(this._isPlaying){
            this.play(this._liftTime, this._autoDestroy);
        }
    }

    onDisable() {
        // LogMgr.logWarning("特效播放结束");

        if (this._particles == null)
            return;

        for (let i = 0; i < this._particles.length; i++) {
            let p = this._particles.get(i);
            p.stop();
            p.clear();
        }
    }

    update (deltaTime: number) {
        this._liftTime -= deltaTime;
        if (this._liftTime > 0)
            return;

        if (this._autoDestroy) {
            if (this.node.parent != null) {
                this.node.removeFromParent();
            }
            this.node.destroy();
        } else {
            // this.node.active = false;
            this.stop();
            this.play(this.LifeTime, this._autoDestroy);
        }
    }

    public get scale(): number {
        return this._scale;
    }
    public set scale(value: number) {
        value = Math.max(value, 0);
        if (value > 0) {
            this.updateScale(value / this._scale);
            this._scale = value;
        }
    }

    private _scale: number = 1;
    private _particles:List<cc.ParticleSystem3D>;

    onDestroy() {
        this._particles = null;
        super.onDestroy && super.onDestroy();
    }

    // private updateScale(scale:number) {
    //     if (this._particles == null || this._particles.length <= 0) {
    //         return;
    //     }

    //     for (let i = 0; i < this._particles.length; i++) {
    //         let p = this._particles.get(i);

    //         //速度缩放
    //         this.updateCurve(p.startSpeed, scale);
        
    //         //尺寸缩放
    //         this.updateCurve(p.startSize, scale);

    //         if (p.shapeModule != null && p.shapeModule.enable) {
    //             p.shapeModule.radius *= scale;
    //             p.shapeModule.position = p.shapeModule.position.multiplyScalar(scale);
    //         }

    //         //根据时间变化的尺寸
    //         if (p.sizeOvertimeModule != null && p.sizeOvertimeModule.enable) {
    //             this.updateCurve(p.sizeOvertimeModule.size, scale);
    //             if (p.sizeOvertimeModule.separateAxes) {
    //                 this.updateCurve(p.sizeOvertimeModule.x, scale);
    //                 this.updateCurve(p.sizeOvertimeModule.y, scale);
    //                 this.updateCurve(p.sizeOvertimeModule.z, scale);
    //             }
    //         }

    //         //渲染模式
    //         // p.renderer.velocityScale *= scale;
    //         // p.renderer.lengthScale *= scale;

    //         // if (p.renderer.renderMode ==  4) {

    //         // }
    //     }

    // }

    
    private updateScale(scale:number) {
        if (this._particles == null || this._particles.length <= 0) {
            return;
        }

        for (let i = 0; i < this._particles.length; i++) {
            let p = this._particles.get(i);
            p.node.scale = this.Scale;
        }

    }

    private updateCurve(curve:cc.CurveRange, scale:number) {
        if (curve.mode == cc.CurveRange.Mode.Constan) {
            curve.constant *= scale;
        } 
        else if (curve.mode == cc.CurveRange.Mode.TwoConstants) {
            curve.constantMin *= scale;
            curve.constantMax *= scale;
        } 
        else if (curve.mode == cc.CurveRange.Mode.Curve || curve.mode == cc.CurveRange.Mode.TwoCurves) {
            if (curve.multiplier !== 1)
                curve.multiplier *= scale;
        }
    }
}