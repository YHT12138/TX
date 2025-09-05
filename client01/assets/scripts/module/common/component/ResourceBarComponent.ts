import { BaseComponent } from "../../../extension/components/BaseComponent";
import { ResourseBarItemComponent } from "./ResourceBarItemComponent";
import { resource } from "../../../extension/resources/ResourceManager";
import { RESOURCE_BAR_WAY_CONFIG } from "./ResourceBarConfig";
import { ResPathUtils } from "../../../core/utils/ResPathUtils";
import { CustomListRender } from "../../../core/render/CustomListRender";
const { ccclass, property } = cc._decorator;

export interface IResourseBarData {
	data: any[][]; // [[type: number, code: number, showAdd: boolean, num:number]]
	costs?: number[][]; // [[type: number, code: number, num:number]]
	gap?: number;
	showHave?: boolean;
	showEnough?: boolean;
}

@ccclass
export class ResourceBarComponent extends BaseComponent {
	@property(cc.Node)
	public itemNode: cc.Node = undefined;

	private _data: IResourseBarData;

	private _itemPrefab: cc.Prefab;

	public onLoad(): void {
		if (this.node.getComponent(CustomListRender) == null) {
			this.node.addComponent(CustomListRender);
		}
	}

	setData(data: IResourseBarData) {
		this._data = data;
		if (!this._data.data) {
			this._data.data = [];
			this._data.costs.forEach((c) => {
				this._data.data.push([c[0], c[1], false, c[2]]);
			});
		}
		if (this.itemNode) {
			this.itemNode.removeFromParent();
		}
		if (!this.itemNode && this._itemPrefab == null) {
			resource.ResourceManager.sInstance.load(ResPathUtils.getPrefabPath("common/resourseBar/resourceBarItem"), cc.Prefab, (err, prefab) => {
				if (!err && prefab) {
					resource.ResourceManager.sInstance.cacheAsset(prefab);
					this._itemPrefab = <any>prefab;
					this.updateBar(this._data);
				}
			});
		} else {
			this.updateBar(this._data);
		}
	}

	public getCostData() {
		let costs = [];
		this._data.data.forEach((e) => {
			costs.push([e[0], e[1], e[3] || 0]);
		});
		return costs;
	}

	private updateBar(data: IResourseBarData) {
		let gap = data.gap || 15;

		let rebuild: boolean = false;
		if (data.data.length != this.node.children.length) {
			rebuild = true;
			let children: cc.Node[] = [];
			for (let i = 0; i < this.node.children.length; i++) {
				children.push(this.node.children[i]);
			}
			this.node.removeAllChildren();
			for (let i = 0; i < children.length; i++) {
				children[i].active = false;
				children[i].destroy();
			}
			children.splice(0);
		}

		let layout = this.node.getComponent(cc.Layout);
		if (layout) {
			layout.spacingX = gap;
		}
		for (let i = 0; i < data.data.length; i++) {
			let type = data.data[i][0];
			let code = data.data[i][1];
			let num = data.data[i][3];
			// @ts-ignore
			let itemNode: cc.Node = rebuild ? cc.instantiate(this.itemNode ?? this._itemPrefab) : this.node.children[i];
			let resourseBarItemComponent = itemNode.getComponent(ResourseBarItemComponent);
			if (resourseBarItemComponent) {

				resourseBarItemComponent?.setData({
					type: type,
					code: code,
					num: num,
					showHave: data.showHave,
					showEnough: data.showEnough,
					clickFunc: data.data[i][2] && this.getWayConfig(type, code) ? this.getWayConfig(type, code) : undefined,
				});
			}
			if (rebuild) {
				this.node.addChild(itemNode);
			}
		}

	}

	private getWayConfig(type: number, code: number) {
		let config = RESOURCE_BAR_WAY_CONFIG[type] && RESOURCE_BAR_WAY_CONFIG[type][code]
		if (config) {
			if (config.isOpen) {
				let ret = config.isOpen()
				if (!ret) return undefined
			}
			return config.openWay;
		}
		return undefined;
	}

	onDisable() {
		if (!this._data) {
			return;
		}
		for (let i = 0; i < this._data.data.length; i++) {
			let type = this._data.data[i][0];
			let code = this._data.data[i][1];

		}
	}

	onDestroy() {
		resource.ResourceManager.sInstance.uncacheAsset(this._itemPrefab);
		this._itemPrefab = null;
		if (this.itemNode) {
			this.itemNode.destroy();
		}
	}
}
