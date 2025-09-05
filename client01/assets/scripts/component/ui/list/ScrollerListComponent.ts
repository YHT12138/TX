/*
 * @Author: lyf
 * @Date: 2021-07-16 14:17:11
 * @LastEditTime: 2022-09-13 11:42:50
 * @LastEditors: yf
 * @Description: In User Settings Edit
 * @FilePath: /client_v2_4/assets/scripts/component/ui/list/ListComponent.ts
 */

import NodePoolForLListHelper from "../../../core/pool/NodePoolForListHelper";
import { CustomListRender } from "../../../core/render/CustomListRender";
import { resource } from "../../../extension/resources/ResourceManager";
import { BtnEventType } from "../../../extension/components/GameBtn/BtnEventType";
import { ComponentListener } from "../../../extension/eventListener/ComponentListener";
import { GameButton } from "../../../extension/game/GameButton";
import { NodeUtils } from "../../../extension/utils/NodeUtils";
import { ViewAnimation } from "../../../extension/view/animations/ViewAnimation";
import { ListEvent } from "./event/ListEvent";
import { SLCHelperBase } from "./helper/SLCHelperBase";
import { IListItem } from "./ListView";
import { ScroLayoutTool } from "./ScroLayoutTool";

const { ccclass, property, menu } = cc._decorator;
const { Layout } = cc;

@ccclass
@menu("通用/ScrollerListComponent(复用List)")
export class ScrollerListComponent<T> extends ComponentListener<ListEvent, ScrollerListComponent<T>> {
	@property(cc.Node)
	content: cc.Node = undefined;

	@property(cc.ScrollView)
	scrollerView: cc.ScrollView = undefined;

	@property(cc.Node)
	item: cc.Node = undefined;

	@property(cc.Prefab)
	itemPrefab: cc.Prefab = undefined;
	@property(cc.Float)
	itemPrefabScale: number = 1;

	@property(cc.String)
	itemComponentName: string = "";

	@property(cc.String)
	itemPrefabPath: string = "";

	@property(cc.Node)
	emptyTip?: cc.Node = undefined;

	@property({ tooltip: "当content大小小于scroller大小时  调整item的位置使其居中 否则不变" })
	autoFitCenter?: Boolean = false;

	@property({ type: cc.Integer, tooltip: "每帧创建数量", min: 1 })
	onceCreateCount: number = 5;

	private _itemComponent?: any;
	layout: cc.Layout = undefined;

	private _delayFrame = 1;
	public set delayFrame(value: number) {
		this._delayFrame = value;
	}
	public get delayFrame() {
		return this._delayFrame;
	}

	private _dataDirty = false;
	private _layoutDirty = false;
	private _scrollDirty = false;
	private _showIndexDirty = false;

	private _dataProvider = [];
	private _itemWidth = 0;
	get itemWidth() {
		return this._itemWidth
	}
	private _itemHeight = 0;
	get itemHeight() {
		return this._itemHeight
	}

	private _itemAnchorX = 0.5;
	get itemAnchorX() {
		return this._itemAnchorX
	}
	private _itemAnchorY = 0.5;
	get itemAnchorY() {
		return this._itemAnchorY
	}
	private _cloneObj: cc.Node;
	private _useItems: Array<{ index: number; node: cc.Node; key: number }> = [];
	private _unuseItems: Array<{ index: number; node: cc.Node; key: number }> = [];

	private _contentWidth = 0;
	get contentWidth() {
		return this._contentWidth
	}
	private _contentHeight = 0;
	get contentHeight() {
		return this._contentHeight
	}
	private _colCount = 0;
	get colCount() {
		return this._colCount;
	}
	private _rowCount = 0;
	get rowCount() {
		return this._rowCount;
	}
	private _beginShowIndex = -1;
	get beginShowIndex() {
		return this._beginShowIndex
	}
	private _endShowIndex = -1;
	get endShowIndex() {
		return this._endShowIndex
	}
	private _waitToScrollIndex = -1;
	private _waitToScrollTweenTime = 0;

	@property({ tooltip: "播放进场动画(需要在item上挂载ViewAnimation，且关闭effectByView，关闭effectByView，关闭effectByView)" })
	needPlayAnimation: Boolean = false;
	@property({ type: cc.Float, tooltip: "每一个之间动画播放间隔(单位秒)" })
	animationInterval: number = 0.1;
	@property({ type: cc.Integer, tooltip: "一次播放多少个,不得大于每帧创建数量", min: 1 })
	oncePlayCount: number = 1;
	@property({ tooltip: "是否开启虚拟布局" })
	useVirtualLayout: boolean = true;

	private _hasPlayAnimation = false;
	get hasPlayAnimation() {
		return this._hasPlayAnimation
	}
	set hasPlayAnimation(value: boolean) {
		this._hasPlayAnimation = value;
		this.needEffectBeginIndex = -1;
		this.needEffectEndIndex = -1;
	}
	private needEffectBeginIndex = -1;
	private needEffectEndIndex = -1;

	private touchEvents: Array<{
		func: (args: any, index: number, data: any) => any;
		thisObj: any;
		args: any;
	}> = [];

	private _nodePoolHelper: NodePoolForLListHelper;

	private _helpers: SLCHelperBase<T>[] = [];

	// 每个 item的 ViewAnimation动画开始播放时/播放结束时/立即结束时
	private _itemOpenAniCompleteCallback: (index: number, hasPlayAnimation: boolean) => void;
	private _itemOpenAniStartCallback: (index: number) => void;
	private _itemOpenAniDoneImmediatelyCallback: (index: number) => void;

	private _scroLayoutTool: ScroLayoutTool = undefined
	private _canUpdate: boolean = true

	// protected onLoad(): void {
	// }

	onLoad() {
		this._canUpdate = true
		if (this.itemPrefab) {
			resource.ResourceManager.sInstance.cacheAsset(this.itemPrefab);
		}
		if (!this.content) {
			console.error("content为空", this);
			return;
		}
		//强制左上角
		if (this.scrollerView) {
			this.content.anchorX = 0;
			this.content.anchorY = 1;
		}
		let layout = this.content.getComponent(cc.Layout);
		if (layout) {
			layout.enabled = false;
			this.layout = layout;
			if (layout.resizeMode != Layout.ResizeMode.CONTAINER) {
				console.warn("ScrollerListComponent只支持且强制使用Layout.ResizeMode.CONTAINER");
			}
		} else {
			console.error("content节点未添加cc.Layout组件", this.node);
			return;
		}

		// 如果不关闭widget，滚动位置后再打开界面会显示不全
		let widget = this.content.getComponent(cc.Widget);
		if (widget) {
			widget.enabled = false;
		}

		if (this.item) {
			this._cloneObj = this.item;
			this._cloneObj.removeFromParent();
			this._cloneObj.active = true;
			let t = this._cloneObj.scale;
			this._cloneObj.scale = (this.itemPrefabScale || 1) * t;
		}
		if (!this._cloneObj && this.itemPrefabPath) {
			this._canUpdate = false
			//手动load
			resource.ResourceManager.sInstance.load(this.itemPrefabPath, cc.Prefab, ((err: Error, assets: cc.Prefab) => {
				if (err) {
					throw new Error("请写入正确路径");
				}
				this._cloneObj = cc.instantiate(assets)
				this._cloneObj.scale = this.itemPrefabScale || 1;
				let widComp = this._cloneObj.getComponent(cc.Widget)
				if (widComp) {
					console.warn("ScrollerListComponent:  itemrender不应该带有cc.widget组件");
					widComp.enabled = false;
				}
				this._itemWidth = this._cloneObj.width * this._cloneObj.scaleX;
				this._itemHeight = this._cloneObj.height * this._cloneObj.scaleY;
				this._itemAnchorX = this._cloneObj.anchorX;
				this._itemAnchorY = this._cloneObj.anchorY;
				this._canUpdate = true
			}))
		}

		this.content.destroyAllChildren();
		this._nodePoolHelper = this.getComponent(NodePoolForLListHelper);
		this._scroLayoutTool = new ScroLayoutTool();
		this._scroLayoutTool.init(this)
		this.initHelpers();

		if (!this._canUpdate) {
			return
		}


		if (!this._cloneObj && this.itemPrefab) {
			this._cloneObj = cc.instantiate(this.itemPrefab);
			this._cloneObj.scale = this.itemPrefabScale || 1;
		}

		if (!this._cloneObj) {
			throw new Error("List需要指定itemrender");
		}


		if (this._cloneObj.getComponent(cc.Widget)) {
			console.warn("ScrollerListComponent:  itemrender不应该带有cc.widget组件");
			this._cloneObj.getComponent(cc.Widget).enabled = false;
		}

		this._itemWidth = this._cloneObj.width * this._cloneObj.scaleX;
		this._itemHeight = this._cloneObj.height * this._cloneObj.scaleY;
		this._itemAnchorX = this._cloneObj.anchorX;
		this._itemAnchorY = this._cloneObj.anchorY;
	}

	private initHelpers() {
		this._helpers = this.getComponents(SLCHelperBase) || [];
		let customListRender = this.content.getComponent(CustomListRender);
		// if (!customListRender) {
		//     if (this.content.getComponent(cc.RenderComponent)) {
		//         this.logWarning("content含有RenderComponent组件 无法开启批次渲染")
		//     } else {
		//         customListRender = this.content.getComponent(CustomListRender)
		//         if (!customListRender) {
		//             this.content.addComponent(CustomListRender)
		//         }
		//     }
		// }

		if (this._cloneObj && customListRender) {
			//设置渲染队列
			//@ts-ignore
			let orders = [];
			NodeUtils.getRenderOrder(this.node, orders);
			customListRender.orders = orders;
		}

		this._helpers.forEach((e) => {
			e.init(this);
		});
	}

	onEnable() {
		if (this.content) {
			if (this.scrollerView) {
				this.content.anchorX = 0;
				this.content.anchorY = 1;
			}
			let layout = this.content.getComponent(cc.Layout);
			if (layout) {
				layout.enabled = false;
				this.layout = layout;
				if (layout.resizeMode == Layout.ResizeMode.CHILDREN) {
					console.warn("ScrollerListComponent暂不支持Layout.ResizeMode.CHILDREN布局 将使用Layout.ResizeMode.CONTENT");
				}
			} else {
				console.error("content节点未添加cc.Layout组件", this.node);
			}
		}
		if (this.scrollerView) {
			this.scrollerView.node.on(cc.Node.EventType.SIZE_CHANGED, this.onScrollerViewSizeChanged, this);

			this.scrollerView.node.on("scroll-began", this._onScrollBegin, this);
			this.scrollerView.node.on("scrolling", this.onScrollerChange, this);
			this.scrollerView.node.on("scroll-ended", this._onScrollEnd, this);
		}
		this._useItems.forEach((e) => {
			if (e && e.node) {
				let compo = e.node.getComponent(GameButton)
				if (compo) {
					compo.blockClickEvent = false
				}
				if (!e.node.parent)
					this.content.addChild(e.node);
			}
		});
		this._unuseItems.forEach((e) => {
			if (e && e.node) {
				let compo = e.node.getComponent(GameButton)
				if (compo) {
					compo.blockClickEvent = false
				}
				if (!e.node.parent)
					this.content.addChild(e.node);
			}
		});
		this._hasPlayAnimation = false;
	}

	onDisable() {
		this.stopAllItemAnimation();
		//不能在节点onDisable过程中移除节点
		// this.content.removeAllChildren()

		if (this.scrollerView) {
			this.scrollerView.node.off(cc.Node.EventType.SIZE_CHANGED, this.onScrollerViewSizeChanged, this);
			this.scrollerView.node.off("scroll-began", this._onScrollBegin, this);
			this.scrollerView.node.off("scrolling", this.onScrollerChange, this);
			this.scrollerView.node.off("scroll-ended", this._onScrollEnd, this);
		}
		//事件一定要移除监听 不然会触发不了
		this._useItems.forEach((e) => {
			// if (e && e.node) {
			// 	e.node.off(cc.Node.EventType.TOUCH_START, this.onItemTouch, this);
			// 	// this.destoryOneNode(e.node);
			// }
		});
		this._unuseItems.forEach((e) => {
			// if (e && e.node) {
			// 	e.node.off(cc.Node.EventType.TOUCH_START, this.onItemTouch, this);
			// 	// this.destoryOneNode(e.node);
			// }
		});
		this._itemOpenAniCompleteCallback = null;
	}


	onClose() {
		this._useItems.forEach((e) => {
			this.recycleItem(e);
		});
		this._useItems.length = 0;

		// this._unuseItems.length = 0;
		this._dataProvider = [];
		this._beginShowIndex = -1;
		this._endShowIndex = -1;
	}

	onDestroy() {
		//不能在节点onDestroy过程中移除节点
		// this.content.removeAllChildren()
		//此处单独销毁 不经过releaseDynamicNode（需要在disable之后依然存在)



		if (this.itemPrefab) {
			resource.ResourceManager.sInstance.uncacheAsset(this.itemPrefab);
		}

		//这个是预制上的 不要进对象池
		if (!this._cloneObj.parent)
			this._cloneObj.destroy()
		// this.destoryOneNode(this._cloneObj);
		this._cloneObj = undefined;

		this._useItems.forEach((e) => {
			this.recycleItem(e);
		});
		this._useItems.length = 0;
		this._unuseItems.forEach((e) => {
			if (e && e.node) {
				// e.node.off(cc.Node.EventType.TOUCH_START, this.onItemTouch, this);
				this.destoryOneNode(e.node);
			}
		});
		this._unuseItems.length = 0;

		this.touchEvents.length = 0;

		super.onDestroy();
	}

	update() {
		if (!this._canUpdate) {
			return
		}
		if (this._delayFrame > 0) {
			this._delayFrame--;
			return;
		}
		if (this._dataDirty || this._layoutDirty) {
			this._updateContentSize();
		}
		//_scrollDirty放前面
		let scrollDirty = this._scrollDirty;
		if (this._scrollDirty || this._dataDirty || this._layoutDirty) {
			if (this._waitToScrollIndex >= 0) {
				this._scrollToIndex(this._waitToScrollIndex, this._waitToScrollTweenTime);
				this._waitToScrollIndex = -1;
				this._waitToScrollTweenTime = 0;
				// if (!changed) {
				// }
			}
			this._updateShowIndexRange();
		}

		if (this._showIndexDirty) {
			let map: { [key: number]: boolean } = {};
			let needRemove = [];
			this._useItems.forEach((e, index) => {
				if (e.index < this._beginShowIndex || e.index >= this._endShowIndex) {
					needRemove.push(index);
				} else {
					map[e.index] = true;
				}
			});
			//倒序移除
			needRemove.sort((a, b) => {
				return b - a;
			});
			needRemove.forEach((index) => {
				let item = this._useItems[index];
				this._useItems.splice(index, 1);
				this.recycleItem(item);
			});

			let hasChangeCount = 0;
			for (let i = this._beginShowIndex; i < this._endShowIndex; i++) {
				if (map[i]) continue;
				if (hasChangeCount >= this.onceCreateCount) {
					break;
				}
				hasChangeCount++;

				let key = this._dataProvider[i]?.alterOptiId || i

				let item = this.getOneItem(key);
				item.index = i;
				let position = this.getItemPosition(i);
				item.node.setPosition(position.x, position.y);
				let dataComponent = item.node.getComponent(this.itemComponentName || this._itemComponent) as any;
				if (dataComponent) {
					dataComponent.data = this._dataProvider[i];
				} else {
					console.log("item未找到dataComponent");
				}
				if (this.needPlayAnimation) {
					if (!this._hasPlayAnimation) {
						if (i >= this.needEffectBeginIndex && i < this.needEffectEndIndex) {
							this.setNodeAnimation(item.node, Math.floor(i / this.oncePlayCount) * this.animationInterval);
							this.startItemAnimation(item.node, i);
						} else {
							this.disAbleAnimation(item.node);
						}
					} else {
						this.disAbleAnimation(item.node);
					}
				} else {
					//此处和needPlayAnimation是冲突的
					this._helpers.forEach((e) => {
						e.updateItem(item);
					});
				}
			}
			if (hasChangeCount == 0) {
				this.dispatchEvent(ListEvent.ShowNodeUpdateFinish, this._beginShowIndex, this.endShowIndex);
				this._showIndexDirty = false;
			}
		}

		if (this._dataDirty) {
			this._updateDatas();
		}

		if (scrollDirty) {
			this._helpers.forEach((e) => {
				e.onScrollChange();
			});
		}
	}

	private _onScrollBegin() {
		this._helpers.forEach((e) => {
			e.onScrollBegin();
		});
		this.dispatchEvent(ListEvent.ScrollBegin)

		this.doneAllItemAnimation()
	}
	private _onScrollEnd() {
		this._helpers.forEach((e) => {
			e.onScrollEnd();
		});
		this.dispatchEvent(ListEvent.ScrollEnd)
	}

	private getItemCompoent(node: cc.Node): cc.Component | null {
		if (this.itemComponentName) {
			return node.getComponent(this.itemComponentName);
		} else {
			return node.getComponent(this._itemComponent);
		}
	}

	/******--------对外API Part Begin-------------------- */
	/**
	 * @description: 设置数据
	 * @param {Array} value
	 */
	set dataProvider(value: Array<T>) {
		this.stopAllItemAnimation();
		if (this.scrollerView) {
			this.scrollerView.stopAutoScroll();
			this.scrollerView.scrollToTopLeft();
		}
		this._beginShowIndex = this._endShowIndex = -1;

		let newMap = {}
		value.forEach((e: any) => {
			if (e && e.alterOptiId || e.alterOptiId == 0) {
				newMap[e.alterOptiId] = true
			}
		})
		let newArr = []
		this._useItems.forEach((e: any) => {
			if (newMap[e.alterOptiId])
				newArr.push(e);
			else this.recycleItem(e)
		});
		this._useItems = newArr

		this._dataProvider = value;
		this._scrollDirty = true;
		this._dataDirty = true;

		if (this.emptyTip) {
			this.emptyTip.active = value.length == 0;
		}

		this.setSLCHelperIndex(0);
	}

	get dataProvider() {
		return this._dataProvider;
	}

	public setItemComponent<T extends IListItem>(c: new () => T) {
		this._itemComponent = c;
	}

	replaceAll(value: Array<T>) {
		if (value != this._dataProvider) {
			this._dataProvider = value;
			this.scrollerView && this.scrollerView.stopAutoScroll();
			this._scrollDirty = true;
			this._dataDirty = true;

			if (this.emptyTip) {
				this.emptyTip.active = value.length == 0;
			}
		}
	}

	updateItem(index: number, data: T) {
		this._dataProvider[index] = data;
		if (index >= this._beginShowIndex && index < this._endShowIndex) {
			this._useItems.forEach((e) => {
				if (e.index == index) {
					let temComponent = e.node.getComponent(this.itemComponentName || this._itemComponent) as any;
					if (temComponent) {
						temComponent.data = data;
					}
				}
			});
		}
	}

	public getItemComponentByIndex(index: number) {
		let ret = undefined;
		if (index >= this._beginShowIndex && index < this._endShowIndex) {
			let component = this.itemComponentName || this._itemComponent;
			this._useItems.forEach((e) => {
				if (e.index == index) {
					ret = e.node.getComponent(component);
				}
			});
		}
		return ret;
	}

	public getItemByIndex(index: number): cc.Node {
		let ret = undefined;
		if (index >= this._beginShowIndex && index < this._endShowIndex) {
			this._useItems.forEach((e) => {
				if (e.index == index) {
					ret = e.node;
				}
			});
		}
		return ret;
	}

	public setSLCHelperIndex(index: number) {
		if (this._helpers.length == 0) {
			this.initHelpers();
		}
		this._helpers.forEach((e) => {
			e.setIndex(index);
		});
	}

	public updateLayout() {
		this._layoutDirty = true
		this._beginShowIndex = this._endShowIndex = 0
	}

	/**
	 * @description: 滚动到指定index的位置
	 * @description: 如果需要在第一次显示的时候跳转 content不能带有约束否则会被约束改写
	 * @param {number} index
	 */
	public scrollToIndex(index: number, tweenTime = 0) {
		if (this.scrollerView) {
			if (!this.scrollerView.enabled) {
				this.scrollerView.enabled = true;
			}
			this._waitToScrollIndex = index;
			this._waitToScrollTweenTime = tweenTime < 0 ? 0 : tweenTime;
			this._scrollDirty = true;
		}
	}
	private _scrollToIndex(index: number, tweenTime = 0) {
		if (this.scrollerView) {
			if (!this.scrollerView.enabled) {
				this.scrollerView.enabled = true;
			}
			let position = this.getItemPosition(index);
			let targetX = position.x - this._itemWidth * this._itemAnchorX - (this.layout.paddingLeft || 0);
			let targetY = -position.y - this._itemHeight * this._itemAnchorY - (this.layout.paddingTop || 0);
			this.scrollerView.stopAutoScroll();
			this.scrollerView.scrollToOffset(new cc.Vec2(targetX, targetY), tweenTime);
			this.setSLCHelperIndex(index);
		}
	}

	public updateItemSize(): void {
		this._itemWidth = this._cloneObj.width * this._cloneObj.scaleX;
		this._itemHeight = this._cloneObj.height * this._cloneObj.scaleY;
	}

	public forceClearItems(): void {
		this._useItems.forEach((e) => {
			this.recycleItem(e);
		});
		this._useItems.length = 0;
		this._unuseItems.forEach((e) => {
			if (e && e.node) {
				// e.node.off(cc.Node.EventType.TOUCH_START, this.onItemTouch, this);
				e.node.removeFromParent();
				this.destoryOneNode(e.node);
			}
		});
		this._unuseItems.length = 0;
	}

	/******--------对外API Part End-------------------- */

	/******--------点击 Part Begin-------------------- */
	public addItemTouchEvent(func: (args: any, index: number, data: T) => any, thisObj: any, args?: any) {
		this.touchEvents.push({
			func: func,
			thisObj: thisObj,
			args: args,
		});
	}

	public removeItemTouchEvent(func: (args: any, index: number, data: any) => any, thisObj: any) {
		this.touchEvents.forEach((e, index) => {
			if (e.func == func && e.thisObj == thisObj) {
				this.touchEvents.splice(index, 1);
			}
		});
	}

	private onItemTouch(source: any, args: any[]) {
		let event: cc.Event = args[0]
		let target = event.currentTarget as cc.Node;
		let index = -1;
		this._useItems.forEach((e) => {
			if (e.node && e.node.uuid == target.uuid) index = e.index;
		});

		this.touchEvents.forEach((e) => {
			e.func.call(e.thisObj, e.args, index, this._dataProvider[index]);
		});
	}

	public callItemTapFunc(index: number) {
		this.touchEvents.forEach((e) => {
			e.func.call(e.thisObj, e.args, index, this._dataProvider[index]);
		});
	}
	/******--------点击 Part End-------------------- */

	/******--------list Part Begin-------------------- */

	private _updateDatas() {
		this._dataDirty = false;

		if (!this.itemComponentName && !this._itemComponent) {
			console.warn("list未指定itemrender的 component");
			return;
		}
		for (let i = this._beginShowIndex; i < this._endShowIndex; i++) {
			let temNode = this._useItems.find((e) => {
				return e.index == i;
			});
			if (temNode && temNode.node) {
				let temComponent = temNode.node.getComponent(this.itemComponentName || this._itemComponent) as any;
				if (temComponent) {
					temComponent.data = this._dataProvider[temNode.index];
				}
			} else {
				//未创建 等待创建时自动赋值
			}
		}
	}
	public getItemPosition(index: number) {
		return this._scroLayoutTool.getItemPosition(index)
	}

	onScrollerViewSizeChanged() {
		this._layoutDirty = true;
		this.scrollerView.scrollToTopLeft()
		let widget = this.node.parent.getComponent(cc.Widget);
		if (widget) {
			widget.updateAlignment();
		}
	}
	private onScrollerChange() {
		this._scrollDirty = true;
	}
	private _updateContentSize() {
		let a = this._scroLayoutTool.updateContentSize();
		this._contentHeight = a.contentHeight
		this._contentWidth = a.contentWidth
		this._rowCount = a.rowCount
		this._colCount = a.colCount
	}

	//更新需要显示的item的index范围
	private _updateShowIndexRange() {
		this._scrollDirty = false;
		this._layoutDirty = false;
		let a = this._scroLayoutTool.updateShowIndexRange()
		this._updateShowItems(a[0], a[1]);
	}

	//更新显示出来的那些item的数量和位置
	private _updateShowItems(beginIndex: number, endIndex: number) {
		if (beginIndex < 0 || endIndex < 0) {
			this._useItems.forEach((e) => {
				// e.index = -1;
				// e.node.active = false;
				this.recycleItem(e)
			});
			this._useItems.length = 0
			// this._updateDatas()
			this._beginShowIndex = 0;
			this._endShowIndex = 0;
			return;
		}
		if (this._beginShowIndex != beginIndex || this._endShowIndex != endIndex) {
			this._showIndexDirty = true;
			this._beginShowIndex = beginIndex;
			this._endShowIndex = endIndex;
			if (this.needPlayAnimation && !this.hasPlayAnimation && this.needEffectBeginIndex < 0 && this.needEffectEndIndex < 0) {
				this.needEffectBeginIndex = beginIndex;
				this.needEffectEndIndex = endIndex;
			}
		}
	}
	/******--------list Part Begin-------------------- */

	/******--------对象池 Part Begin-------------------- */
	private instantiateOneNode() {
		let node = undefined;
		if (this._nodePoolHelper) {
			node = this._nodePoolHelper.getNode();
		}
		if (!node) {
			node = cc.instantiate(this._cloneObj);
		}
		node.scale = this._cloneObj.scale
		this._helpers.forEach((e) => {
			e.initItem(node);
		});
		let compo: GameButton = node.getComponent(GameButton)
		if (!compo) {
			compo = node.addComponent(GameButton)
			compo.Scale = this._cloneObj.scale
		}
		compo.addListener(BtnEventType.OnTouchTap, this.onItemTouch, this)
		return node;
	}

	private destoryOneNode(node: cc.Node) {
		if (node && node.isValid) {
			if (this._nodePoolHelper) {
				this._nodePoolHelper.putOneNode(node);
			} else {
				node.destroy();
			}
		}
	}

	private getOneItem(key: number): { index: number; node: cc.Node } {
		let ret: {
			index: number;
			node: cc.Node;
			key: number
		} = undefined
		this._unuseItems.forEach((e, index) => {
			if (!ret && e.key == key) {
				ret = e
				this._unuseItems.splice(index, 1)
			}
		})
		if (!ret)
			ret = this._unuseItems.pop();
		if (!ret) {
			ret = { index: -1, node: this.instantiateOneNode(), key: key };
			if (!ret.node.parent)
				this.content.addChild(ret.node);
		}
		this._useItems.push(ret);
		ret.node.active = true;
		return ret;
	}
	private recycleItem(item: { index: number; node: cc.Node; key: number }) {
		item.index = -1;
		item.node.active = false;
		if (this.needPlayAnimation && !this._hasPlayAnimation) {
			let components = item.node.getComponents(ViewAnimation);
			components.forEach((e) => {
				e.doneOpenImmediately();
			});
		}
		this._unuseItems.push(item);
		this._unuseItems.sort((a, b) => {
			return a.key - b.key
		})
	}
	/******--------对象池 Part End-------------------- */

	/******--------Animation Part Begin-------------------- */
	private setNodeAnimation(node: cc.Node, delay: number = 0) {
		this._scroLayoutTool.setNodeAnimation(node, delay)
	}

	private startItemAnimation(node: cc.Node, index: number) {
		let callback = this._itemOpenAniStartCallback;
		callback && callback(index);

		let components = node.getComponents(ViewAnimation);
		node.active = true;
		components.forEach((component, componentIndex) => {
			if (componentIndex == 0) {
				component.doOpen(this.onAnimationDone.bind(this, index));
			} else {
				component.doOpen(undefined);
			}
		});
	}

	private onAnimationDone(index: number) {
		if (index == this.needEffectEndIndex - 1) {
			this._hasPlayAnimation = true;
		}

		let callback = this._itemOpenAniCompleteCallback;
		callback && callback(index, this._hasPlayAnimation);
	}

	private onAnimationDoneImmediately(index: number) {
		let callback = this._itemOpenAniDoneImmediatelyCallback;
		callback && callback(index);
	}

	private stopAllItemAnimation() {
		if (this.needPlayAnimation) {
			this._useItems.forEach((e) => {
				let node = e.node;
				let components = node.getComponents(ViewAnimation);
				components.forEach((c) => {
					c.stop();
				});
			});
		}
	}

	private disAbleAnimation(item: cc.Node) {
		let components = item.getComponents(ViewAnimation);
		components.forEach((c) => {
			c.enabled = false;
		});
	}

	public doneAllItemAnimation() {
		if (this.needPlayAnimation) {
			this._useItems.forEach((e, index) => {
				let node = e.node;
				let components = node.getComponents(ViewAnimation);
				components.forEach((c) => {
					c.doneOpenImmediately(this.onAnimationDoneImmediately.bind(this, index));
				});
			});
		}
		if (this.needPlayAnimation)
			this._hasPlayAnimation = true
	}

	public setItemOpenAniCompleteCallback(itemAniCompleteCallback: (index: number, hasPlayAnimation: boolean) => void) {
		this._itemOpenAniCompleteCallback = itemAniCompleteCallback;
	}
	public setItemOpenAniStartCallback(itemOpenAniStartCallback: (index: number) => void) {
		this._itemOpenAniStartCallback = itemOpenAniStartCallback;
	}
	public setitemOpenAniDoneImmediatelyCallback(itemOpenAniDoneImmediatelyCallback: (index: number) => void) {
		this._itemOpenAniDoneImmediatelyCallback = itemOpenAniDoneImmediatelyCallback;
	}

	/******--------Animation Part End-------------------- */
}
