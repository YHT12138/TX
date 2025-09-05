import { BaseComponent } from "../../../../extension/components/BaseComponent";
import { BattleEffectPool } from "../../../../core/behavior_tree/componets/effect/BattleEffectPool";
import { SkillEffect } from "../../../../core/behavior_tree/componets/effect/effects/SkillEffect";
import { IBTPlayerObjts } from "../../../../core/behavior_tree/componets/render/IBTPlayerObj";
import { ResPathUtils } from "../../../../core/utils/ResPathUtils";
import { Dictionary } from "../../../../extension/basecore/Dictionary";
import { List } from "../../../../extension/basecore/List";
import { PoolMgr } from "../../../../extension/pool/PoolMgr";
import { BuffData } from "../../data/BattleDataDefine";
import { BattleExpressionBuffMgr } from "../../expression/buff/BattleExpressionBuffMgr";
import { IBattleExpressionBuff } from "../../expression/buff/IBattleExpressionBuff";
import { BattlePathUtils } from "../../utils/BattlePathUtils";

const { ccclass, property, menu } = cc._decorator;

@ccclass
@menu("业务组件/Battle/BattleBuffEffectList")
export class BattleBuffEffectList extends BaseComponent implements IBTPlayerObjts {

    @property(cc.Node)
    topNode: cc.Node = undefined;

    @property(cc.Node)
    hitNode: cc.Node = undefined;

    @property(cc.Node)
    rootNode: cc.Node = undefined;

    @property(cc.Node)
    backNode: cc.Node = undefined;

    @property(cc.Node)
    bottomNode: cc.Node = undefined;

    @property(cc.Node)
    hitOnModel: cc.Node = undefined;

    private _buffs: Dictionary<number, SkillEffect> = new Dictionary<number, SkillEffect>();

    private _timeScale: number = 1;

    private _buffExpression: Dictionary<number, IBattleExpressionBuff> = new Dictionary<number, IBattleExpressionBuff>();

    onEnable() {

    }

    updateList(lst: List<BuffData>, dermaCode: number = 0, flipX = false) {

        if (!this.rootNode) return;

        // this.log("刷新", lst, dermaCode);
        //删除不存在的
        let oldKeys = this._buffs.getKeys();
        for (let i = 0; i < oldKeys.length; i++) {
            let type = oldKeys.get(i);
            let miss = true;
            for (let j = 0; j < lst.length; j++) {
                if (lst.get(j).type == type) {
                    miss = false
                    break
                }
            }
            if (miss) {
                let obj = this._buffs.remove(type);
                if (obj) {
                    BattleEffectPool.Ins.put(obj);
                }
            }
        }

        //修改创建新的
        for (let i = 0; i < lst.length; i++) {
            let buffData = lst.get(i);
            let resPath = buffData.config.modelId;
            if (resPath != "") {

                if (dermaCode > 0 && buffData.config.derma) {
                    for (let j = 0; j < buffData.config.derma.length; j++) {
                        let de = buffData.config.derma[j];
                        if (de[0] == dermaCode) {
                            resPath = de[1];
                            break;
                        }
                    }
                }

                let obj = this._buffs.getValue(buffData.type)
                let path = BattlePathUtils.getSkillEffectPath(resPath);
                // this.log("获取对象", buffData.type)
                if (obj == undefined) {
                    let obj = BattleEffectPool.Ins.get(path);
                    obj.flipX = !!flipX
                    this.updateObjForPath(obj, path, buffData);
                    this._buffs.setValue(buffData.type, obj);
                } else {
                    if (obj.resPath != path) {
                        obj.recover()
                        obj.impl();
                        this.updateObjForPath(obj, path, buffData);
                    }
                }
            }
        }

        //处理特殊表现
        //删除不存在的
        let oldExpressKeys = this._buffExpression.getKeys();
        for (let i = 0; i < oldExpressKeys.length; i++) {
            let type = oldExpressKeys.get(i);
            let miss = true;
            for (let j = 0; j < lst.length; j++) {
                if (lst.get(j).type == type) {
                    miss = false
                    break
                }
            }
            if (miss) {
                let obj = this._buffExpression.remove(type);
                obj?.reset();
            }
        }

        //修改创建新的
        for (let i = 0; i < lst.length; i++) {
            let buffData = lst.get(i);
            if (BattleExpressionBuffMgr.Ins.containsExpress(buffData.type)) {
                let obj = this._buffExpression.getValue(buffData.type)
                if (obj == undefined) {
                    obj = BattleExpressionBuffMgr.Ins.getExpress(buffData.type);
                    obj.initAndPlay(this.node);
                    this._buffExpression.setValue(buffData.type, obj);
                } else {
                    // obj.reset();
                }
            }
        }
    }

    private updateObjForPath(obj: SkillEffect, path: string, buffData: BuffData) {
        obj.init(path);
        obj.isLoop = true;
        obj.setTimeScale(this._timeScale);
        obj.Root.zIndex = buffData.config.effectlayer;

        switch (buffData.config.effectPosition) {
            case 0: {
                this.topNode.addChild(obj.Root);
                break;
            } case 1: {
                this.hitNode.addChild(obj.Root);
                break;
            } case 2: {
                this.backNode.addChild(obj.Root);
                break;
            } case 3: {
                this.rootNode.addChild(obj.Root);
                break;
            } case 4: {
                this.bottomNode.addChild(obj.Root);
                break;
            } case 5: {
                this.hitOnModel.addChild(obj.Root);
                break;
            } default: {
                this.rootNode.addChild(obj.Root);
                break;
            }
        }
        // //侦听播放结束
        obj.configSpeedRate = this._timeScale;
    }


    play() {
        for (let i = 0; i < this._buffs.length; i++) {
            let effect = this._buffs.getValueByIndex(i);
            effect.play();
        }
    }

    pause() {
        for (let i = 0; i < this._buffs.length; i++) {
            let effect = this._buffs.getValueByIndex(i);
            effect.pause();
        }
    }

    setTimeScale(value: number) {
        this._timeScale = value;
        for (let i = 0; i < this._buffs.length; i++) {
            let effect = this._buffs.getValueByIndex(i);
            effect.setTimeScale(value);
        }
    }


    reset() {

    }

    clear() {
        for (let i = 0; i < this._buffs.length; i++) {
            let effect = this._buffs.getValueByIndex(i);
            if (effect) {
                // PoolMgr.Ins.recover(effect);
                BattleEffectPool.Ins.put(effect);
            }
        }

        for (let i = 0; i < this._buffExpression.length; i++) {
            let expression = this._buffExpression.getValueByIndex(i);
            expression.reset();
        }
        this._buffExpression.clear();
        this._buffs.clear();
        this._timeScale = 1;
    }
}
