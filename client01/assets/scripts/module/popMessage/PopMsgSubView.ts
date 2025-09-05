import { COLOR_2_FONT_COLOR } from "../../core/constant/ClientEnum";
import { EventSubView } from "../../core/view/compoment/EventSubView";
import { RefClass } from "../../extension/basecore/RefDecorator";
import { GameSprite } from "../../extension/game/GameSprite";
import { IPoolInstance } from "../../extension/pool/IPoolInstance";
import { TimeMgr } from "../../extension/time/TimeMgr";
import { EaseType } from "../../extension/view/types/EaseType";
import { EaseUtils } from "../../extension/view/utils/EaseUtils";
import { IEntityDataLoader } from "../common/entites/loader/IEntityDataLoader";
import { PopViewEventType } from "./types/PopViewEventType";

// const { ccclass } = _decorator;
// @ccclass
@RefClass
export class PopMsgSubView extends EventSubView<PopViewEventType, PopMsgSubView> implements IPoolInstance {
	private _scaleRoot: cc.Node;
	private _label: cc.RichText;
	private _iconlabel: cc.Label;
	private _icon: GameSprite;
	private _iconNode: cc.Node;
	private bg: cc.Node;

	private _scaleTween: cc.Tween<cc.Node>;
	private _moveTween: cc.Tween<cc.Node>;

	private static readonly ScaleTo = 1;
	// private static readonly ScaleTo: cc.Vec3 = new cc.Vec3(1, 1, 1);
	private static readonly ScaleTime: number = 0.2;
	private static readonly ScaleStayTime: number = 2;
	private static readonly MoveTime: number = 0.5;

	public init(root: cc.Node) {
		super.init(root);

		// this.m_ScaleRoot = this.ResBase.getNode("ScaleRoot");
		this._scaleRoot = root;
		this._label = this.ResBase.getComponent("Text", cc.RichText);
		this._iconlabel = this.ResBase.getComponent("iconText", cc.Label);
		this._icon = this.ResBase.getComponent("icon", GameSprite);
		this._iconNode = this.ResBase.getNode("MsgScaleRoot");
		this.bg = this.ResBase.getNode("bg");
	}

	/**
	 * @description: 开始飘字动画
	 * @param info 文本信息
	 * @param x 初始位置x
	 * @param y 初始位置y
	 */
	public play(info: string | IEntityDataLoader, x: number, y: number) {
		this._root.active = true;

		if (typeof info == "string") {
			this._iconNode.active = false;
			this._label.node.active = true;
			this._label.string = info;
		} else {
			this._iconNode.active = false;
			this._label.node.active = false;
			this._iconlabel.string = `${info.name}x${info.num}`;
			this._iconlabel.node.color = new cc.Color().fromHEX(COLOR_2_FONT_COLOR[info.color]);
			this._icon.source = info.icon;
			if (info.icon != "") {
				this._iconNode.active = true;
			}
		}
		// 强制计算文本宽高，富文本不需要
		// (<any>this._label)._forceUpdateRenderData();
		// (<any>Label).Assembler.getAssembler(this.m_Label);
		// 手动设置父级高度，使背景图自适应文字行数高度
		this._scaleRoot.height = this.root.children[0].height;
		this.root.setPosition(x, y);
		this._scaleRoot.setScale(0, 0);

		if (this._scaleTween != null) {
			this._scaleTween.stop();
			this._scaleTween = null;
		}

		this._scaleTween = cc.tween(this._scaleRoot);
		this._scaleTween.to(PopMsgSubView.ScaleTime, { scale: PopMsgSubView.ScaleTo }, { easing: EaseUtils.GetEaseFun(EaseType.OutBack) });
		this._scaleTween.delay(PopMsgSubView.ScaleStayTime);
		this._scaleTween.call(this.scaleDoneHandler.bind(this));
		this._scaleTween.start();

		TimeMgr.Ins.callFew(() => {
			if (this.bg && this._iconNode && this._label) {
				if (typeof info == "string") {
					this.bg.height = this._label.node.height + 13;
				} else {
					this.bg.height = this._iconNode.height + 13;
				}
			}
		});
	}

	/**
	 * @description: 缩放动画完成
	 */
	private scaleDoneHandler() {
		this._scaleTween = null;

		this.dispatchEvent(PopViewEventType.Complete);
	}

	/**
	 * @description: 移动偏移
	 * @param y 偏移到位置y
	 */
	public moveOffset(y: number) {
		if (this._moveTween != null) {
			this._moveTween.stop();
			this._moveTween = null;
		}

		//移动
		this._moveTween = cc.tween(this._root);
		this._moveTween.to(PopMsgSubView.MoveTime, { y: y }, { easing: cc.easing.circOut });
		this._moveTween.call(this.moveDoneHandler.bind(this));
		this._moveTween.start();
	}

	/**
	 * @description: 缩放动画完成
	 */
	private moveDoneHandler() {
		this._moveTween = null;

		// this.dispatchEvent(PopViewEventType.Complete);
	}

	public get height(): number {
		return this._scaleRoot.height;
	}

	public get info(): string {
		return this._label.string;
	}

	public impl() {}

	public recover() {
		this.clearListeners();

		if (this._scaleTween != null) {
			this._scaleTween.stop();
			this._scaleTween = null;
		}
		if (this._moveTween != null) {
			this._moveTween.stop();
			this._moveTween = null;
		}

		this._root.active = false;
		this._scaleRoot.setScale(1, 1);
	}
}
