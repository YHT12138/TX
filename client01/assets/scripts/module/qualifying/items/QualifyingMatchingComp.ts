/*
 * @Author: yg
 * @Date: 2022/12/08
 * @Description: 排位赛匹配动画组件
 */

import { BaseComponent } from "../../../extension/components/BaseComponent";

const { ccclass, property } = cc._decorator;

@ccclass
export class QualifyingMatchingComp extends BaseComponent {
    @property([cc.Node])
    public scrollImgs: cc.Node[] = [];
    @property(cc.Integer)
    public speed: number = 1200;
    @property(cc.Integer)
	private gap: number = 100;

    public onEnable(): void {
        for (let i = 0; i < this.scrollImgs.length; ++i) {
            let node = this.scrollImgs[i];
            node.x = this._getNodePos(i);
        }
    }

    public onDisable(): void {
        
    }

    public update(dt: number): void {
        let dis = dt * this.speed;
        for (let i = 0; i < this.scrollImgs.length; ++i) {
            this.scrollImgs[i].x -= dis;
            this._tryCycleNodePos(i);
        }
    }

    private _getNodePos(index: number): number {
        let x = 0;
        for (let i = 1; i <= index; ++i) {
            let preNode = this.scrollImgs[i - 1];
            let curNode = this.scrollImgs[i];
            x += (this._getNodePosWidth(preNode) + this._getNodePosWidth(curNode) + this.gap);
        }
        return x;
    }

    private _getNodePosWidth(node?: cc.Node): number {
        let nodeWidth = node?.width ?? 0;
        let nodeScale = node?.scale ?? 0;
        return nodeWidth * nodeScale / 2;
    }

    private _tryCycleNodePos(index: number): void {
        let curNode = this.scrollImgs[index];
        let curNodePosWidth = this._getNodePosWidth(curNode);
        if (curNode && (curNode.x + curNodePosWidth) <  -(this._getNodePosWidth(this.node))) {
            let preIndex = index - 1;
            preIndex = preIndex < 0 ? this.scrollImgs.length - 1 : preIndex;
            let preNode = this.scrollImgs[preIndex];
            if (preNode) {
                let preNodePosWidth = this._getNodePosWidth(preNode);
                curNode.x = preNode.x + preNodePosWidth + curNodePosWidth + this.gap;
            }
        }
    }
}