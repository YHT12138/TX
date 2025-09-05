/*
 * @Author: yg
 * @Date: 2022/07/12
 * @Description: 消耗提示组件
 */

import { BaseComponent } from "../../../extension/components/BaseComponent";
import { List } from "../../../extension/basecore/List";
import { Mathf } from "../../../extension/basecore/Mathf";
import { GameSprite } from "../../../extension/game/GameSprite";
import { UpdateMgr } from "../../../extension/update/UpdateMgr";
import { EntityDataLoader } from "../entites/EntityDataLoader";

const { ccclass, property } = cc._decorator;

@ccclass
export class CostTipsComponent extends BaseComponent {
	@property(cc.Node)
	public tweenNode: cc.Node = undefined;
	@property(cc.String)
	public costLabelNodeName: string = "costTipsLabel";
	@property(cc.String)
	public costIconNodeName: string = "costTipsIcon";
	@property(cc.Integer)
	public originY: number = 0;
	@property(cc.Integer)
	public targetY: number = 70;
	@property(cc.Float)
	public tweenTime: number = 0.4;

	protected _curPlayTime: number = 0;

	protected _animQuene = new List<{ startTime: number; tweenTime: number; startY: number; endY: number; node: cc.Node }>();

	protected _nodePool = new List<cc.Node>();

	onLoad() {}

	public showTips(costData: number[], suffix = ""): void {
		let node = this._getOneNode();
		let costLabel = node.getComponentInChildren(cc.Label);
		if (costLabel) {
			costLabel.string = `-${costData[2]}${suffix}`;
		}
		let costIcon = node.getComponentInChildren(GameSprite);
		if (costIcon) {
			let loader = EntityDataLoader.Ins.getDataLoaderByTypeCode(costData[0], costData[1]);
			costIcon.source = loader.icon;
		}

		if (this._animQuene.length == 0) this._curPlayTime = 0;
		this._animQuene.push({
			startTime: this._curPlayTime,
			tweenTime: this.tweenTime,
			startY: this.originY,
			endY: this.targetY,
			node: node,
		});

		UpdateMgr.Ins.addUpdateHandler(this);
	}

	protected _getOneNode(): cc.Node {
		let node = this._nodePool.pop();
		if (!node) node = cc.instantiate(this.tweenNode);
		node.active = true;
		this.node.addChild(node);
		return node;
	}

	protected _putOneNode(node: cc.Node): void {
		if (!node.isValid) return;
		node.removeFromParent();
		this._nodePool.push(node);
	}

	public onUpdate(deltaTime: number): void {
		this._curPlayTime += deltaTime;
		for (let i = this._animQuene.length - 1; i >= 0; --i) {
			let animData = this._animQuene.get(i);
			if (!animData.node.isValid) {
				this._animQuene.removeAt(i);
				continue;
			}
			let t = Mathf.clamp((this._curPlayTime - animData.startTime) / animData.tweenTime, 0, 1);
			if (t >= 1) {
				this._putOneNode(animData.node);
				this._animQuene.removeAt(i);
				if (this._animQuene.length == 0) {
					UpdateMgr.Ins.removeUpdateHandler(this);
				}
			} else {
				animData.node.y = Mathf.lerp(animData.startY, animData.endY, t);
			}
		}
	}

	protected onDestroy(): void {
		UpdateMgr.Ins.removeUpdateHandler(this);
		this._nodePool.forEach((node) => node.isValid && node.destroy());
		this._nodePool.clear();
	}
}
