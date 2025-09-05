/**
 * @description:
 * @author: Zeros
 */

import { IBattleEffect } from "../base/IBattleEffect";
import { DirectionType } from "../../../types/DirectionType";
import { RefClass } from "../../../../../extension/basecore/RefDecorator";
import { SimpleEventType } from "../../../../../extension/eventListener/types/SimpleEventType";
import { resource } from "../../../../../extension/resources/ResourceManager";
import { UIUtils } from "../../../../utils/UIUtils";
import { EffectLayerBtType } from "../../../types/EffectLayerBtType";
import { Listener } from "../../../../../extension/eventListener/Listener";
import { BattleEffectTimer } from "../../../../../module/battle/component/BattleEffectTimer";
import { ParticlePlayer2D } from "../../../../../component/particle/ParticlePlayer2D";
import { LogMgr } from "../../../../../extension/log/LogMgr";
import { RandomUtils } from "../../../../../extension/utils/RandomUtils";
import { GameSpine } from "../../../../../extension/game/GameSpine";

@RefClass
export abstract class BaseEffect extends Listener<SimpleEventType, BaseEffect> implements IBattleEffect {
    static s_EffectID: number = 0;

    private _position: cc.Vec3 = new cc.Vec3();
    private _scale: cc.Vec3 = new cc.Vec3(1, 1, 1);
    private _speedRate: number = 1; //播放速率
    private _configSpeedRate: number = 1; //配置的播放速率
    private _direction: DirectionType = DirectionType.Front;
    private _lifeTime: number = 5;// 播放时间，到时间自动销毁

    private _flipX: boolean = false;
    private _flipY: boolean = false;
    private _effectScale: cc.Vec3 = new cc.Vec3(1, 1, 1);

    //根对象
    protected _root !: cc.Node;
    //特效显示对象
    protected _effect?: cc.Node;

    protected _isLoop: boolean = false;

    //粒子
    protected _particle?: ParticlePlayer2D;
    //粒子初始大小
    protected _particleOriginalScale !: number;

    //spine
    protected _spine?: GameSpine;

    //加载器id
    private _loadId: number = 0;
    //资源路径
    private _resPath: string = "";

    private _animationName: string = "";

    private _isRandomAnimation : boolean = false;

    id: number = 0;

    private _layer: EffectLayerBtType = EffectLayerBtType.Top;

    constructor(){
        super();
        this.id = ++BaseEffect.s_EffectID;
    }

    private _prefab: cc.Prefab;
    public get prefab(): cc.Prefab {
        return this._prefab;
    }
    public set prefab(value: cc.Prefab) {
        if (this._prefab) resource.ResourceManager.sInstance.uncacheAsset(this._prefab);
        this._prefab = value;
        if (this._prefab) resource.ResourceManager.sInstance.cacheAsset(this._prefab);
    }

    /**
     * @description: 初始化特效资源
     * @param path 路径
     */
    public init(path: string) {
        if (!this._effect || this._resPath != path) {
            this._resPath = path;
            this.clearLoader();
            if(this._resPath != ""){
                this._loadId = resource.ResourceManager.sInstance.load(this._resPath, cc.Prefab, (err, asset) => {
                    if (!err && asset) {
                        this.updateResState(asset);
                    }
                });
            }
        }
    }

    /**
     * @description: 更新资源状态
     * @param prefab
     * @return:
     */
    protected updateResState(prefab: any) {
        this.prefab = prefab;

        this._effect = cc.instantiate(prefab);
        if (this._effect) {

            if (!this._root) {
                //TODO， 临时容错
                this.impl()
            }

            this._effectScale = new cc.Vec3(this._effect.scaleX, this._effect.scaleY, this._effect.scaleZ);
            this._root.addChild(this._effect);
            let p = this._effect.getComponent(ParticlePlayer2D);
            this.lifeTime = 5;
            if (p) {
                this._particle = p;
            }

            let spd = this._effect.getComponent(GameSpine);
            if (spd) {
                this._spine = spd;
                this._spine.setCompleteListener(this._playCompletedHangle.bind(this))
            }
            this.replay();
        }

        if (this._particle) {
            // this._particleOriginalScale = this._particle.scale;
            this._particle.scale = this.scale.x;
            this._particle.speed = this.speedRate;
        }
        this.direction = this.direction;
        this.scale = this._scale;
        this.position = this.position;
        this.angle = this.angle;
        this.speedRate = this.speedRate;
        this._loadId = 0;
        this._updateFlip();
    }

    /**
     * @description: 坐标
     */
    public get position(): cc.Vec3 {
        return this._position;
    }
    public set position(value: cc.Vec3) {
        this._position.set(value);
        if (this._root != null)
            this._root.position = this._position;
    }

    /**
     * @description: 坐标
     */
    public get isLoop(): boolean {
        return this._isLoop;
    }
    public set isLoop(value: boolean) {
        this._isLoop = value;
    }

    /**
    * @description: 旋转
    */
    private _angle: number = 0;
    public get angle(): number {
        return this._angle;
    }
    public set angle(value: number) {
        this._angle = value;
        if (this._root != null)
            this._root.angle = this._angle;
    }

    /**
     * @description: 缩放
     */
    public get scale(): cc.Vec3 {
        return this._scale;
    }
    public set scale(value: cc.Vec3) {
        this._scale = value;
    }

    public set flipX(flipX: boolean) {
        if (this._flipX != flipX) {
            this._flipX = flipX;
            this._updateFlip();
        }
    }

    public get flipX(): boolean {
        return this._flipX
    }

    public set flipY(flipY: boolean) {
        if (this._flipY != flipY) {
            this._flipY = flipY;
            this._updateFlip();
        }
    }

    public get flipY(): boolean {
        return this._flipY
    }


    private _updateFlip() {
        if (this._effect) {
            let x = this._effectScale.x;
            let y = this._effectScale.y;
            UIUtils.setScaleVec3(this._effect, new cc.Vec3(this._flipX ? x * -1 : x, this._flipY ? y * -1 : y, this._effectScale.z));
        }
    }

    /**
     * @description: 播放速率
     */
    public get speedRate(): number {
        return this._speedRate;
    }
    public set speedRate(value: number) {
        this._speedRate = value;

        if (this._spine)
            this._spine.timeScale = this._speedRate;

        if (this._particle) {
            this._particle.speed = this.speedRate;
        }
    }

    /**
     * @description: 配置的播放速率
     */
    public get configSpeedRate(): number {
        return this._configSpeedRate;
    }
    public set configSpeedRate(value: number) {
        this._configSpeedRate = value;
    }



    public get animationName(): string {
        return this._animationName;
    }
    public set animationName(value: string) {
        this._animationName = value;
    }

    public get lifeTime(): number {
        return this._lifeTime;
    }

    public set lifeTime(time: number) {
        this._lifeTime = time;
    }

    public set layer(value: EffectLayerBtType) {
        this._layer = value
    }

    public get layer(): EffectLayerBtType {
        return this._layer;
    }


    /**
     * @description: 方向
     */
    public get direction(): DirectionType {
        return this._direction;
    }
    public set direction(value: DirectionType) {
        this._direction = value;
        this._updateRootScale();
    }

    protected _updateRootScale() {
        if (this._root) {
            let newScale = cc.v3(this.scale.x * this.direction, this.scale.y, this.scale.z);
            UIUtils.setScaleVec3(this._root, newScale);
        }

        if (this._particle) {
            // this._particle.scale = this._particleOriginalScale * this.scale.x;
            this._particle.scale = this.scale.x;
        }
    }

    private _playCompletedHangle(){
        if(!this.isLoop){
            this.lifeTime = 0;
        }
    }

    /**
     * @description: 显示对象
     */
    public get Root(): cc.Node {
        return this._root;
    }

    //行为树播放对象需要支持的接口
    public play() {
        this.speedRate = this.speedRate
    }

    public replay() {
        this.lifeTime = 5;

        if (this._particle) {
            this._particle.node.active = false
            this._particle.node.active = true;
        }

        if (this._spine) {
            let playAni = () => {
                if(this._isRandomAnimation){
                    let animations =this._spine.skeletonData.getRuntimeData().animations
                    let animation = animations[RandomUtils.getRandomInt(0, animations.length - 1)];
                    this._animationName = animation.name
                }

                let aName = this._animationName;
                if (!aName || aName == "" ) {
                    aName = this._spine.defaultAnimation || this._spine.animation;
                    // }else{
                    //     if (!this._spine.findAnimation(this._animationName)) {
                    //         LogMgr.log(`技能${this._resPath}找不到对应动画${this._animationName}`);
                    //         this._animationName = this._spine.defaultAnimation
                    //         aName = this._animationName;
                    //     }
                }
                // this._spine.setAnimation(0, aName, this.isLoop);
                this._spine.play(aName, this.isLoop, true);
                // console.log("播发", this._resPath, aName);
                // if(track){
                    // this.lifeTime = track.animationEnd
                // }
            }

            if (this._spine.isLoaded) {
                playAni();
            } else {
                this._spine.setLoadCompletedHandle(() => {
                    this._spine.setLoadCompletedHandle(null);
                    playAni();
                });
            }
        }

        if (this._effect) {
            let lifeCom = this._effect.getComponent(BattleEffectTimer);
            if (lifeCom) {
                this.lifeTime = lifeCom.time;
            }
        }
        // console.log("时间", this._resPath, this.lifeTime);
    }

    public pause() {
        if (this._spine)
            this._spine.timeScale = 0;
    }


    public stop() {
        if (this._spine)
            this._spine.timeScale = 0;

        this.clearLoader();
    }

    public setTimeScale(value: number) {
        this.speedRate = this._configSpeedRate * value;
    };


    public get resPath(): string {
        return this._resPath;
    }

    public _pathWillLoad: string = "";

    public get pathWillLoad(){
        return this._pathWillLoad;
    }

    public set pathWillLoad(s: string){
        this._pathWillLoad = s;
    }

    public set isRandomAnimation(v: boolean){
        this._isRandomAnimation = v;
    }

    /**
     * @description: 清空加载器
     */
    protected clearLoader() {
        if (this._loadId > 0) {
            resource.ResourceManager.sInstance.stopLoad(this._loadId);
            this._loadId = 0;
        }
    }

    public implForBattle() {
        if (this._root) {
            this._root.active = true;
        }
        this.id = ++BaseEffect.s_EffectID;
    }

    /*
    * 重置一个特效，不清除对象
    */
    public recoverForBattle() {
        this.clearLoader();
        if (this._root) {
            this._root.parent = null
            this._root.active = false;
        }
    }

    public impl() {
        if (this._root == null) {
            this._root = new cc.Node("Effect");
        }
        this._root.active = true;
        this.id = ++BaseEffect.s_EffectID;
    }

    //类的对象池
    public recover() {
        this._angle = 0;
        this._scale = new cc.Vec3(1, 1, 1);
        this._speedRate = 1;
        this._position = new cc.Vec3();
        this._direction = DirectionType.Front;

        this._flipX = false;
        this._flipY = false;
        this._effectScale = new cc.Vec3(1, 1, 1);
        this._resPath = "";
        this._pathWillLoad = ""
        this._animationName = "";
        this._layer = EffectLayerBtType.Top;
        this.clearLoader();
        this.clearListeners();
        if (this._effect != undefined) {
            this._effect.scaleX = this._effectScale.x;
            this._effect.scaleY = this._effectScale.y;
            this._effect.scaleZ = this._effectScale.z;
        }
        if(this._spine){
            this._spine.setLoadCompletedHandle(null);
            this._spine.setCompleteListener(undefined);
        }
        this._spine = undefined;
        this._particle = undefined;
        this._effect = undefined;
        this.prefab = undefined;

        if (this._root && this._root.isValid) {
            this._root.destroy();
        }
        this._root = undefined;
    }

    public destory() {
        this.recover();
    }
}