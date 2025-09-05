import { EffectManager } from '../../../core/behavior_tree/componets/effect/EffectManager';
import { DirectionType } from '../../../core/behavior_tree/types/DirectionType';
import { NodeObjectFactory } from '../../../core/pool/NodeObjectFactory';
import { NodeObjectType } from '../../../core/pool/NodeObjectType';
import { resource } from '../../../extension/resources/ResourceManager';
import { Fsm } from '../../../extension/fsm/Fsm';
import { FsmType } from '../../../extension/fsm/FsmType';
import { GameSpine, MODEL_QUALITY } from '../../../extension/game/GameSpine';
import { IPoolInstance } from '../../../extension/pool/IPoolInstance';
import { EaseType } from '../../../extension/view/types/EaseType';
import { EaseUtils } from '../../../extension/view/utils/EaseUtils';
import { BattleCampPosType, BattleUpdateFlowFlag } from '../define/BattleClientDef';
import { BattleExpressionDyingMgr } from '../expression/dying/BattleExpressionDyingMgr';
import { IBattleExpressionDying } from '../expression/dying/IBattleExpressionDying';
import { BattleBaseModel } from './BattleBaseModel';
import { BattleEntityUIInfo } from './BattleEntityUIInfo';
import { BattleBuffEffectList } from './ui/BattleBuffEffectList';
import { BattleFlowNode } from './BattleFlowNode';
import { EBattleSide_Battle_Enum } from '../../../proxy/proto/BattleProto';
import { BattleUtils } from '../utils/BattleUtils';
const { ccclass, property, menu } = cc._decorator;

@ccclass
@menu("业务组件/Battle/BattleEntityModel")
export class BattleEntityModel extends BattleBaseModel implements IPoolInstance {

    @property(GameSpine)
    model: GameSpine = undefined;

    @property(GameSpine)
    modelBase: GameSpine = undefined;

    @property(cc.Prefab)
    infoPrefab: cc.Prefab = undefined;

    @property(cc.EffectAsset)
    materialEffect: cc.EffectAsset = undefined;

    private _UIInfo: BattleEntityUIInfo = undefined;

    _fsm: Fsm;

    _actionTimeScale: number = 1;
    _isReset: boolean | undefined;

    _buffMgr: BattleBuffEffectList = undefined;

    _expression: IBattleExpressionDying = undefined;

    _hitNode: cc.Node = undefined;
    _hitBackNode: cc.Node = undefined;
    _topNode: cc.Node = undefined;
    private _colorBrightness: number = 0;
    private _colorTween: cc.Tween;
    private _hitColor: cc.Vec4 = new cc.Vec4(0.5, 0.2, 0.1, 1);
    private _isDeadState: boolean = false;
    private _nodeInit: boolean = false;

    onLoad() {
        super.onLoad();
        this._fsm = this.node.getComponent(Fsm);
        this._buffMgr = this.getComponent(BattleBuffEffectList);

        this._hitNode = this.node.getChildByName("hit");
        this._hitBackNode = this.node.getChildByName("hit_back");
        this._topNode = this.node.getChildByName("top");
        resource.ResourceManager.sInstance.cacheAsset(this.infoPrefab);
        resource.ResourceManager.sInstance.cacheAsset(this.materialEffect);
        this._isDeadState = false;
    }

    initWithUILayer(layer: cc.Node) {
        if (this._UIInfo && this._UIInfo.node.isValid) {
            this.log("节点异常")
            this._UIInfo.reset();
        } else {
            let uiInfoNode = NodeObjectFactory.Ins.get(NodeObjectType.BattleHpLine)
            if (!uiInfoNode) {
                uiInfoNode = cc.instantiate(this.infoPrefab);
            }
            layer.addChild(uiInfoNode);
            this._UIInfo = uiInfoNode.getComponent(BattleEntityUIInfo);
            this._UIInfo.node.opacity = 0;
        }
        this._nodeInit = true;
        this.setData(this._data);
    }


    onEnter() {
        this.model.setCompleteListener(this.playComplete.bind(this))
        this.model.setLoadCompletedHandle(this.completeHandler.bind(this))
        this._fsm.addListener(FsmType.InState, this.intoFSMStatus, this);
        this._fsm.addListener(FsmType.OutState, this.outFSMStatus, this);
    }

    onExit() {
        this.model.setCompleteListener(undefined)
        this.model.setLoadCompletedHandle(undefined)
        this._fsm.clearListeners();
    }

    initOpacity() {
        //cocos材质问题 重新设置一下
        // let material = cc.Material.create(this.materialEffect, 0);
        // this.model.setMaterial(0, material);
        this.node.opacity = 255;
        this.colorBrightness = 0;
    }


    onDataChanged() {
        // console.log("onDataChanged", this._data, this._nodeEnable, this._nodeInit);
        if (this._nodeInit) {
            this.updateDead()
            this.updateVisible();
            this.updateModel();
            this.updateUIInfo();
            this.updatePosition();
            this.updateColor();
            this.updateBuff();
        }
    }


    tigger(action: string, timeScale: number = 1, timeScaleReset?: boolean, mix?: number) {
        this.setActionTimeScale(timeScale, timeScaleReset);
        this._fsm.tigger(action, mix);
    }

    playHit(action: string, timeScale: number = 1, timeScaleReset?: boolean, mix?: number) {
        this.hitColorFade();
        this.setActionTimeScale(timeScale, timeScaleReset);
        this._fsm.tigger(action, mix);
    }

    private updateDead() {
        if (this._isDeadState && !this._data.isDead) {
            //死过
            this.initOpacity()
            this._fsm.reset();
            this._fsm.tigger("daiji")
            this._isDeadState = false;
        }
    }

    //刷新模型与大小
    private updateModel() {
        if (this._data.updateFlag & BattleUpdateFlowFlag.MODLE) {
            let newPath = "model/" + this._data.model + "/" + this._data.model;
            // const error = new Error();
            // console.log("updateModel error.stack------------",error.stack);
            console.log("BattleEntityModel updateModel newPath------------",newPath);
            if (this.model.source != newPath) {
                if (this._data.isModelMulTex) {
                    this.model.qualityLevel = MODEL_QUALITY.LOW;
                } else {
                    this.model.qualityLevel = MODEL_QUALITY.NORMAL;
                }
                this.model.source = newPath;
            }
            this._updateModelBaseSpine();
            this.node.angle = 0;
            this.node.scale = 1;
            this.model.node.y = 0;
            this._data.updateFlag &= ~BattleUpdateFlowFlag.MODLE;
        }
    }

    private _updateModelBaseSpine() {
        if (!this.modelBase) return;
        let info = BattleUtils.getModelBaseSpine(this._data?.dermaCode, this._data.direction, this._data.playerId);
        if (info) {
            this.modelBase.node.active = true;
            this.modelBase.source = info.source;
            this.modelBase.play(info.aniName, true, true);
        }
        else {
            this.modelBase.source = '';
            this.modelBase.node.active = false;
        }
    }

    //刷新模型与大小
    private updateColor() {
        if (this._data.updateFlag & BattleUpdateFlowFlag.COLOR) {
            if (this._data.focus) {
                this.model.node.color = cc.Color.WHITE;
            } else {
                this.model.node.color = cc.color(120, 120, 120, 255);
            }
            this._data.updateFlag &= ~BattleUpdateFlowFlag.COLOR;
        }
    }

    private updateUIInfo() {
        if (this._data.updateFlag & BattleUpdateFlowFlag.UI_INFO) {
            this._UIInfo.updateUIInfo(this._data);
            this._data.updateFlag &= ~BattleUpdateFlowFlag.UI_INFO;
        }
    }

    private updatePosition() {
        if (this._data.updateFlag & BattleUpdateFlowFlag.POSITION) {
            this.node.setPosition(this._data.pos)
            this.node.zIndex = 1000 - this._data.pos.y;
            if (this._UIInfo) {
                this._UIInfo.node.setPosition(this._data.pos)
                this._UIInfo.node.zIndex = 1000 - this._data.pos.y
            }
            this.direction = this._data.direction;
            this._data.updateFlag &= ~BattleUpdateFlowFlag.POSITION;
        }
    }

    private updateVisible() {
        if (this._data.updateFlag & BattleUpdateFlowFlag.VISIBLE) {
            this.updateModleVisible()
            if (this._UIInfo) {
                this._UIInfo.node.opacity = (this._data.visible && this._data.focus && this._data.life > 0 ? 255 : 0)
            }
            this._data.updateFlag &= ~BattleUpdateFlowFlag.VISIBLE;
        }
    }

    private updateBuff() {
        if (this._data.updateFlag & BattleUpdateFlowFlag.BUFF) {
            if (this._buffMgr) {
                this._buffMgr.updateList(this._data.buffs, this._data.dermaCode, this._data.campPosType == BattleCampPosType.Right);
            }
            if (this._UIInfo) {
                this._UIInfo.updateBuff(this._data.buffs);
            }
            this._data.updateFlag &= ~BattleUpdateFlowFlag.BUFF;
        }
    }

    private updateModleVisible() {
        if (this.isBackground || !this._data.visible || this._isDeadState) {
            this.node.opacity = 0;
        } else {
            this.node.opacity = 255;
        }
    }

    completeHandler() {

        let scale = this._data.modelScale;
        let FIX_SCALE = scale * this._data.scale;
        this.modelScale = FIX_SCALE;

        let born_root = this.model.findBone("root") as sp.spine.Bone;
        let scaleYRoot = 1;
        if (born_root) {
            scaleYRoot = born_root.scaleY
        }

        let born_hit = this.model.findBone("hit") as sp.spine.Bone;
        if (born_hit) {
            let hitY = born_hit.y * scale * scaleYRoot;
            this._hitNode.position = cc.v3(0, hitY, 0);
            this._hitBackNode.position = cc.v3(0, hitY, 0);
            // console.log("hit高度", hitY);
        }

        let born_top = this.model.findBone("top") as sp.spine.Bone;
        let topY = 0
        if (born_top) {
            topY = born_top.y * scale * scaleYRoot;
            this._topNode.position = cc.v3(0, topY * 0.6, 0);
            // console.log("top高度", topY);
            // console.log(born_top.y);
            // console.log(scale);
            // console.log(scaleYRoot);
        }


        this.node.setContentSize(90 * this._data.scale, this._topNode.y * this._data.scale);
        if (this._UIInfo) {
            this._UIInfo.updateModle(this._data);
            this._UIInfo.updateTipPos(topY * this._data.scale);
        }

        this.updateModleVisible();
        if (this._UIInfo) {
            this._UIInfo.isBackground = this.isBackground
        }

        let fn = this.node.getComponent(BattleFlowNode);
        if (fn) {
            fn.forceCheck();
        }
    }

    private _modelScale: number = 1;

    private get modelScale(): number { return this._modelScale; }
    private set modelScale(v: number) {
        if (this._modelScale != v) {
            this._modelScale = v;
            this._updateModelScale()
        }
    }

    private _direction: DirectionType = DirectionType.Front;
    private get direction(): DirectionType { return this._direction; }
    private set direction(v: DirectionType) {
        if (this._direction != v) {
            this._direction = v;
            this._updateModelScale()
        }
    }

    private _updateModelScale() {
        this.model.node.setScale(cc.v3(this._modelScale * this._direction, this._modelScale, this._modelScale));
    }

    private _lastAction = ""
    playArction(name: string, isLoop: boolean = false, mix: number = 0) {
        // console.log("name", this._data.entityId, name);
        // const error = new Error();
        // console.log("playArction stack------------",error.stack);
        if (this.isBackground) {
            this._lastAction = name;
            return;
        }
        // console.log("arction name ",name);
        this.model.play(name, false, true, mix);
    }

    playComplete() {
        this.outFSMStatus()
    }


    //fsm相关 后面在抽象出实现
    outFSMStatus() {
        this._fsm.playerOneCallback()
        if (this._isReset) {
            this.setActionTimeScale(1);
        }
    }

    intoFSMStatus(target: Fsm, params: any[]) {
        // this.log("intoFSMStatus", params)
        if (params.length > 1 && params[1] != "") {
            this.playArction(params[1], false, params[2] || 0)
        } else {
            this.outFSMStatus();
        }
    }

    playDying(effectMgr: EffectManager) {
        // this.log("检查死亡状态", this._data.entityId, this._data.isDead)
        if (this._data.isDead && !this._isDeadState) {
            if (!this._expression) {
                this._expression = BattleExpressionDyingMgr.Ins.getExpress(this._data.exitWay);
            }
            this._expression.setTimeScale(this._timeScale);
            this._expression.initAndPlay(this, effectMgr);
            this._isDeadState = true;
        }
    }

    playRevived() {
        // if(this._data.isDead){
        if (this._isDeadState) {
            this.initOpacity();
            this._fsm.reset();
            this._fsm.tigger("daiji");
            if (this._expression) {
                this._expression.reset();
            }
        }
    }


    public getUIInfo(): BattleEntityUIInfo {
        return this._UIInfo;
    }


    play() {
        this.model.timeScale = this._timeScale * this._actionTimeScale
        if (this._buffMgr) {
            this._buffMgr.play()
        }
        if (this._expression) {
            this._expression.play();
        }
    }

    pause() {
        this.model.timeScale = 0
        if (this._buffMgr) {
            this._buffMgr.pause()
        }
        if (this._expression) {
            this._expression.pause();
        }
    }

    onTimeScaleChanged() {
        this.model.timeScale = this._timeScale * this._actionTimeScale;
        if (this._buffMgr) {
            this._buffMgr.setTimeScale(this._timeScale);
        }
        if (this._expression) {
            this._expression.setTimeScale(this._timeScale);
        }
    }

    setActionTimeScale(value: number, isReset?: boolean) {
        this._actionTimeScale = value;
        this.model.timeScale = this._timeScale * this._actionTimeScale;
        this._isReset = isReset;
    }

    update(dt: number): void {
        if (this._expression) {
            this._expression.update(dt);
        }
    }

    private stopHitColorTween() {
        if (this._colorTween != null) {
            this._colorTween.stop();
            this._colorTween = null;
        }
    }

    // private _getSlotMaterial () {
    //     let ret : cc.Material = undefined;
    //     let locSkeleton = this.model._skeleton;
    //     if(locSkeleton){
    //         for (let slotIdx = 0, slotCount = locSkeleton.drawOrder.length; slotIdx < slotCount; slotIdx++) {
    //             let slot = locSkeleton.drawOrder[slotIdx];
    //             let attachment = slot.getAttachment();
    //             if(attachment){
    //                 let tex = attachment.region.texture._texture;
    //                 let src = 1;
    //                 let dst = 771;

    //                 let baseMaterial = this.model._materials[0];
    //                 if (!baseMaterial) return null;

    //                 let key = tex.getId() + src + dst + true + true;
    //                 let materialCache = this.model._materialCache;
    //                 let material = materialCache[key];
    //                 ret = material;
    //             }
    //             break;
    //         }
    //     }

    //     return ret;
    // }

    /**
     * @description: 击中颜色变化
     */
    public hitColorFade() {
        if (this.isBackground) return

        this.model.getMaterial(0).setProperty("shine_color", this._hitColor);
        this.colorBrightness = 2.5;
        this.stopHitColorTween();

        this._colorTween = cc.tween(this);
        this._colorTween.to(0.3, { colorBrightness: 0 }, EaseUtils.GetEaseData(EaseType.OutCirc));
        this._colorTween.start();
    }

    public recoverColorFade() {
        // this.model.getMaterial(0).setProperty("shine_color", new cc.Vec4(1, 0, 0, 1));
    }

    public get colorBrightness(): number {
        return this._colorBrightness;
    }
    public set colorBrightness(value: number) {
        this._colorBrightness = value;
        if (this.isBackground) return;
        this.model.getMaterial(0).setProperty("shine_strength", this._colorBrightness);
    }

    public isExpressionCompleted() {
        if (this._expression) {
            return this._expression.isCompleted;
        } else {
            return true;
        }
    }

    protected onBackgroundChanged() {
        if (!this.isBackground) {
            this.colorBrightness = this.colorBrightness;
            if (this._lastAction != "") {
                this.playArction(this._lastAction);
                this._lastAction = ""
            }
        }
        this.updateModleVisible();
        if (this._UIInfo) {
            this._UIInfo.isBackground = this.isBackground
        }
    }

    private _dieTween: cc.Tween;
    public playDieAnimation() {
        if (this._dieTween) {
            this._dieTween.stop();
        }
        this._dieTween = cc.tween(this.node).to(0.5, { opacity: 0 }).start();
    }

    public stopDieTween() {
        if (this._dieTween) {
            this._dieTween.stop();
        }
        this._dieTween = undefined;
    }

    reset() {
        //状态重置
        this.initOpacity();
        this.stopHitColorTween();
        this.colorBrightness = 0;
        this.node.stopAllActions();
        if (this._expression) {
            this._expression.reset();
        }
        if (this._UIInfo) {
            this._UIInfo.reset();
        }
        let fn = this.node.getComponent(BattleFlowNode);
        if (fn) {
            fn.reset();
        }
        this._buffMgr.reset();
        this._fsm.reset();
        this._fsm.tigger("daiji");
        this.stopDieTween()
    }

    clear() {
        this.node.stopAllActions();
        this.stopDieTween()
        if (this._UIInfo) {
            this._UIInfo.clear();
        }
        if (this._expression) {
            this._expression.clear();
            this._expression = undefined;
        }

        this._timeScale = 1;
        this._actionTimeScale = 1;
        this._fsm.clear();

        if (this._UIInfo.node && this._UIInfo.node.isValid) {
            NodeObjectFactory.Ins.put(NodeObjectType.BattleHpLine, this._UIInfo.node)
        }
        this._UIInfo = undefined;
        this._buffMgr.clear();
        this.stopHitColorTween();
        this.model.source = ""
        this.colorBrightness = 0;
        this._nodeInit = false;
    }

    public impl(): void {
        // this.updateDead();
        this.node.active = true;
        this.reset();
    }

    public recover(): void {
        this.clear();
    }

    onDestroy() {
        resource.ResourceManager.sInstance.uncacheAsset(this.infoPrefab);
        resource.ResourceManager.sInstance.uncacheAsset(this.materialEffect);
        // console.log("已经没了");
    }
}