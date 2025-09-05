/*
 * @Author: yg
 * @Date: 2021/10/22
 * @Description: 战力提升特效
 */

import { ResPathUtils } from "../../../core/utils/ResPathUtils";
import { GameSpine } from "../../../extension/game/GameSpine";
import { ColorUtils } from "../../../extension/utils/ColorUtils";
import { PrefabEffectBase } from "../view/CommonEffectView";

const { ccclass, property } = cc._decorator;

@ccclass
export class FightUpEffect extends PrefabEffectBase {
    @property(GameSpine)
    public fightUpEffect: GameSpine = undefined;
    @property(cc.Node)
    public totalFightNums: cc.Node = undefined;
    @property(cc.Label)
    public totalFightNum: cc.Label = undefined;
    @property(cc.Node)
    public totalFightEffects: cc.Node = undefined;
    @property(GameSpine)
    public totalFightEffect: GameSpine = undefined;
    @property(cc.Label)
    public changeFightNum: cc.Label = undefined;


    private _fontSize = 36
    private _labelGap = -5

    public playEffect(param: { add: number, total: number }, doneCB: Function): void {
        this.node.opacity = 255
        let add = param.add;
        let total = param.total;
        // 判断战力增减
        if (add > 0) {
            this.changeFightNum.node.color = ColorUtils.hexToCCColor(0x36ffac)
            this.changeFightNum.string = "+" + add;
        } else {
            this.changeFightNum.node.color = ColorUtils.hexToCCColor(0x36ffac)
            this.changeFightNum.string = add.toString();
        }
        // 隐藏总战斗力文本
        let totalFightStr = total.toString();
        this.totalFightNums.active = false;
        // 播放总战力特效
        this.fightUpEffect.play("ui_zhanlitisheng_1_02", true, true);
        this.fightUpEffect.setCompleteListener(() => {
            this.fightUpEffect.setCompleteListener(null);
            this.changeFightNum.node.opacity
            let t = cc.tween(this.node).to(0.35, { opacity: 0 }).call(() => {
                doneCB()
            })
            t.start()
            // setTimeout(() => {
            //     doneCB();
            // }, 350);
        });
        // 播放总战力文本特效
        this.totalFightEffects.children.forEach((node) => node.active = false);
        this.totalFightNums.children.forEach((node) => node.active = false);

        for (let i = 0; i < totalFightStr.length; i++) {
            // 单个字特效节点
            let spine = this.totalFightEffects.children[i]?.getComponent(GameSpine);
            if (!spine) {
                // 使用 cc.instantiate 实例化节点的话，后面设置 source 会因为名字相同进不去，导致不显示
                spine = this._addSpineNode(this.totalFightEffects);
            }
            spine.node.active = true;
            spine.node.x = (this._fontSize / 2) + i * (this._fontSize + this._labelGap);
            spine.source = ResPathUtils.getNewUIEffectPath("ui_zhanlitisheng_1_03");
            spine.play("ui_zhanlitisheng_1_03", false, true);
            spine.timeScale = 1
            // 单个字文本节点，因为文本宽度不一致，所以这里要挨个创建以对应特效字位置
            let fontNode = this.totalFightNums.children[i];
            if (!fontNode) {
                fontNode = cc.instantiate(this.totalFightNum.node);
                this.totalFightNums.addChild(fontNode);
            }
            fontNode.active = true;
            fontNode.x = (this._fontSize / 2) + i * (this._fontSize + this._labelGap);
            fontNode.getComponent(cc.Label).string = totalFightStr[i];
        }
        // 总战力文本特效播放完后显示总战力
        this.totalFightEffect.setCompleteListener(() => {
            this.totalFightEffect.setCompleteListener(null);
            this.totalFightEffects.children.forEach((node) => node.active = false);
            this.totalFightNums.active = true;
        });

        let allWidth = totalFightStr.length * (this._fontSize + this._labelGap) - this._labelGap

        this.changeFightNum.node.x = allWidth / 2
        this.totalFightEffects.x = -allWidth / 2
        this.totalFightNums.x = -allWidth / 2
    }

    private _addSpineNode(parent: cc.Node, pos?: cc.Vec2): GameSpine {
        let node = new cc.Node();
        let spine = node.addComponent(GameSpine);
        pos && node.setPosition(pos);
        parent.addChild(node);
        return spine;
    }
}