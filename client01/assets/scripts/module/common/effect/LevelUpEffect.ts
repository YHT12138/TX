/*
 * @Author: yg
 * @Date: 2021/10/22
 * @Description: 等级提升特效
 */

import { ResPathUtils } from "../../../core/utils/ResPathUtils";
import { GameSpine } from "../../../extension/game/GameSpine";
import { PrefabEffectBase } from "../view/CommonEffectView";

const { ccclass, property } = cc._decorator;

@ccclass
export class LevelUpEffect extends PrefabEffectBase {
    @property(GameSpine)
    public levelUpEffect: GameSpine = undefined;
    @property(cc.Node)
    public levelUpNumEffects: cc.Node = undefined;
    @property(GameSpine)
    public levelUpNumEffect: GameSpine = undefined;
    @property(cc.Label)
    public levelUpNum: cc.Label = undefined;

    public playEffect(level: number, doneCB: Function): void {
        let levelStr = level.toString();
        // 隐藏等级特效及文本
        this.levelUpNumEffects.children.forEach((node) => node.active = false);
        this.levelUpNum.node.active = false;
        // 先播放提升x级特效
        this.levelUpEffect.play("common_tyz_tishengxji", false, true);
        this.levelUpEffect.setCompleteListener(() => {
            this.levelUpEffect.setCompleteListener(null);
            doneCB();
        });
        // 延时后播放对应抖动数字
        setTimeout(() => {
            for (let i = 0; i < levelStr.length; i++) {
                let spine = this.levelUpNumEffects.children[i]?.getComponent(GameSpine);
                if (!spine) {
                    // 使用 cc.instantiate 实例化节点的话，后面设置 source 会因为名字相同进不去，导致不显示
                    spine = this._addSpineNode(this.levelUpNumEffects);
                }
                spine.node.active = true;
                spine.source = ResPathUtils.getOldUIEffectPath("common_tyz_tishengxjisz");
                spine.play("common_tyz_tishengxjisz", false, true);
            }
        }, 200);
        // 数字抖动播放完后显示实际等级文本
        this.levelUpNumEffect.setCompleteListener(() => {
            this.levelUpNumEffect.setCompleteListener(null);
            this.levelUpNumEffects.children.forEach((node) => node.active = false);
            this.levelUpNum.node.active = true;
            this.levelUpNum.string = levelStr;
            // 等级文本添加跟随特效隐藏的大致效果
            this.levelUpNum.node.opacity = 255;
            cc.Tween.stopAllByTarget(this.levelUpNum.node);
            setTimeout(() => {
                if (this.levelUpNum && this.levelUpNum.node)
                    cc.tween(this.levelUpNum.node).to(0.3, { opacity: 0 }).start();
            }, 200);
        });
    }

    private _addSpineNode(parent: cc.Node, pos?: cc.Vec2): GameSpine {
        let node = new cc.Node();
        let spine = node.addComponent(GameSpine);
        pos && node.setPosition(pos);
        parent.addChild(node);
        return spine;
    }
}