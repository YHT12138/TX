// import { RefClass } from "../../extension/basecore/RefDecorator";
// import { ModuleHelpLO } from "../../config/ModuleHelpLO";
// import { PopMgr } from "../../core/popMessage/PopMgr";
// import { BaseView } from "../../core/view/compoment/BaseView";
// import { UIMgr } from "../../core/manager/UIMgr";
// import { UILayerType } from "../../extension/view/types/UILayerType";
// import { ResPathUtils } from "../../core/utils/ResPathUtils";
// import { TimeMgr } from "../../extension/time/TimeMgr";
// import { List } from "../../extension/basecore/List";
// import { UIEventType } from "../../extension/view/types/UIEventType";
// import { ClassUtils } from "../../extension/utils/ClassUtils";
// import { PopMsgView } from "../popMessage/PopMsgView";
// import { GameButton } from "../../extension/game/GameButton";
// import { BtnEventType } from "../../extension/components/GameBtn/BtnEventType";

// export interface CommonRulerHelperViewVo {
// 	// 模块id
// 	moduleId?: number;
// 	// 自定义内容
// 	content?: string[];
// 	// 按钮世界坐标位置
// 	worldPos: cc.Vec2;
// }

// @RefClass
// export class CommonRulerHelperView extends BaseView {
// 	// 文字容器最大高度
// 	private static readonly CONTENT_MAX_HEIGHT: number = 256;
// 	// 可视区域最多容纳字数
// 	private static readonly CONTENT_WORDS_LENGTH: number = 180;

// 	private _view: cc.Node;
// 	private _jiantou: cc.Node;
// 	private _content_node: cc.Node;
// 	private _rt_item: cc.Label;
// 	private _ScrollListView: cc.ScrollView;
// 	private gp_content: cc.Node;
// 	private _touchNode: GameButton;

// 	// 底框一半宽度
// 	private _halfOfContentWidth: number = 0;
// 	private _params: CommonRulerHelperViewVo = null;

// 	public constructor() {
// 		super();
// 		this.skinName = ResPathUtils.getPrefabPath("view/common/commonRuleHelperView");
// 	}

// 	public init(root: cc.Node): void {
// 		super.init(root);
// 		this._rt_item = this.ResBase.getComponent("rt_item", cc.Label);
// 		this._ScrollListView = this.ResBase.getComponent("ScrollListView", cc.ScrollView);
// 		this._view = this.ResBase.getNode("view");
// 		this._jiantou = this.ResBase.getNode("jiantou");
// 		this._content_node = this.ResBase.getNode("content_node");
// 		this.gp_content = this.ResBase.getNode("gp_content");
// 		this._touchNode = this.ResBase.getComponent("touchNode", GameButton);

// 		this._halfOfContentWidth = this._content_node.width / 2;
// 	}

// 	public initRunData(args?: CommonRulerHelperViewVo): void {
// 		super.initRunData(args);
// 		this._ScrollListView.scrollToTop();
// 	}

// 	public updateView(args?: CommonRulerHelperViewVo) {
// 		super.updateView(args);
// 		this._params = args;

// 		let moduleId = args.moduleId;
// 		if (moduleId) {
// 			let config = ModuleHelpLO.get(moduleId)?.content;
// 			if (config) {
// 				this.updateContent(JSON.parse(config));
// 			} else {
// 				PopMgr.Ins.show("找不到对应说明配置");
// 			}
// 		} else if (args.content) {
// 			this.updateContent(args.content);
// 		}
// 	}

// 	private _timerList: List<number> = new List<number>();

// 	private updateContent(config: string[]) {
// 		let all = "";
// 		config.forEach((e) => {
// 			all += e + "\n";
// 		});

// 		this._rt_item.string = all;

// 		// 动态设定框体高度
// 		if (all.length > CommonRulerHelperView.CONTENT_WORDS_LENGTH) {
// 			// 下一帧设置高度
// 			let timer = TimeMgr.Ins.callFew(() => {
// 				if (this._view) {
// 					this._view.getComponent(cc.Layout).enabled = false;
// 					this._view.getComponent(cc.Layout).resizeMode = cc.Layout.ResizeMode.NONE;
// 					this._view.height = CommonRulerHelperView.CONTENT_MAX_HEIGHT;
// 				}
// 				TimeMgr.Ins.remove(timer);
// 			});

// 			this._timerList.add(timer);
// 		} else {
// 			this._view.getComponent(cc.Layout).enabled = true;
// 			this._view.getComponent(cc.Layout).resizeMode = cc.Layout.ResizeMode.CONTAINER;
// 		}

// 		let timer = TimeMgr.Ins.callFew(() => {
// 			this.gp_content.getComponent(cc.Layout).updateLayout();
// 			this.gp_content.getComponent(cc.Widget).updateAlignment();
// 			TimeMgr.Ins.remove(timer);
// 		});
// 		this._timerList.add(timer);

// 		// 按钮世界坐标转本地坐标
// 		let localPos = this.root.convertToNodeSpaceAR(this._params.worldPos);

// 		// 设置整体的垂直位置
// 		let halfOfUIHeight: number = UIMgr.Ins.getLayer(UILayerType.View).height / 2;
// 		if (localPos.y < -(halfOfUIHeight - CommonRulerHelperView.CONTENT_MAX_HEIGHT - 43 - this._jiantou.height)) {
// 			this._jiantou.y = localPos.y + 43;
// 			this._jiantou.scaleY = -1;
// 			this._content_node.y = localPos.y + 43 + 9;
// 			this._content_node.anchorY = 0;
// 		} else {
// 			this._jiantou.y = localPos.y - 43;
// 			this._jiantou.scaleY = 1;
// 			this._content_node.y = localPos.y - 43 - 9;
// 			this._content_node.anchorY = 1;
// 		}

// 		// 设置整体的水平位置
// 		this._jiantou.x = localPos.x;
// 		if (localPos.x > 0) {
// 			////////// 在右边 //////////
// 			if (localPos.x >= this._halfOfContentWidth - 29) {
// 				////////// 处于靠右边边界 //////////
// 				// 底框移动到靠右边边界距离10像素位置
// 				this._content_node.x = 360 - this._halfOfContentWidth - 10;
// 			} else {
// 				// 底框居中
// 				this._content_node.x = 0;
// 			}
// 		} else {
// 			////////// 在左边 //////////
// 			if (localPos.x <= this._halfOfContentWidth + 29) {
// 				////////// 处于靠左边边界 //////////
// 				this._content_node.x = -(360 - this._halfOfContentWidth - 10);
// 			} else {
// 				this._content_node.x = 0;
// 			}
// 		}
// 	}

// 	protected addEvents() {
// 		this._touchNode.addListener(BtnEventType.OnTouchTap, this._onClickToClose, this);
// 		UIMgr.Ins.addListener(UIEventType.Open, this._onViewOpenHandler, this);
// 	}

// 	protected removeEvents() {
// 		this._touchNode.removeListener(BtnEventType.OnTouchTap, this._onClickToClose, this);
// 		UIMgr.Ins.removeListener(UIEventType.Open, this._onViewOpenHandler, this);
// 	}

// 	private _onClickToClose() {
// 		this.close();
// 	}

// 	private _onViewOpenHandler(target: UIMgr, args: [string]) {
// 		let clazzName: string = args[0];
// 		if (clazzName == this.name || clazzName == ClassUtils.getClassName(PopMsgView)) {
// 			return;
// 		}
// 		this.close();
// 	}

// 	protected onClose() {
// 		super.onClose();

// 		while (this._timerList.length > 0) {
// 			TimeMgr.Ins.remove(this._timerList.shift());
// 		}
// 	}
// }
