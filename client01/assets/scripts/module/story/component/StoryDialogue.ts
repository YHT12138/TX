import { StorySubLO } from "../../../config/StorySubLO";
import { ResPathUtils } from "../../../core/utils/ResPathUtils";
import { AudioMgr } from "../../../extension/audio/AudioMgr";
import { Dictionary } from "../../../extension/basecore/Dictionary";
import { List } from "../../../extension/basecore/List";
import { Mathf } from "../../../extension/basecore/Mathf";
import { RoleSpine } from "../../../extension/game/RoleSpine";
import { TimeMgr } from "../../../extension/time/TimeMgr";
import { ColorUtils } from "../../../extension/utils/ColorUtils";
import UIAnimationAlpha from "../../../extension/view/animations/UIAnimationAlpha";
import { EaseType } from "../../../extension/view/types/EaseType";
import { EaseUtils } from "../../../extension/view/utils/EaseUtils";
import { PlayerModule } from "../../player/PlayerModule";
import { StoryHUD } from "./StoryHUD";
const { ccclass, property } = cc._decorator;

@ccclass
export class StoryDialogue extends cc.Component {
	private static readonly MODEL_APPEAR_POS: number = 200;
	private static readonly MODEL_DISAPPEAR_POS: number = 800;
	private static readonly MODEL_OTHER_POS: number = 220;
	private static readonly MODEL_MOVE_DURATION: number = 0.3;
	private static readonly TALK_SPEED: number = 0.03;
	private static readonly MODE_OFFSET_Y: number = -220; //-630

	@property(cc.Label)
	lb_nameA?: cc.Label = undefined;

	@property(cc.Label)
	lb_nameB?: cc.Label = undefined;

	@property(cc.Node)
	lb_node?: cc.Node = undefined;

	@property(cc.Label)
	lb_content?: cc.Label = undefined;

	@property(cc.Label)
	skip_text?: cc.Label = undefined;

	@property(cc.Node)
	mode_parent?: cc.Node = undefined;

	@property(cc.Node)
	bg?: cc.Node = undefined;

	@property(cc.Node)
	arrow_img?: cc.Node = undefined;

	@property(UIAnimationAlpha)
	masker?: UIAnimationAlpha = undefined;

	/**Tween */
	private _callback = undefined;

	private _tweens: List<cc.Tween> = new List<cc.Tween>();
	private _modeDic: Dictionary<number, List<RoleSpine>> = new Dictionary<number, List<RoleSpine>>();
	private _lastStoryLo: StorySubLO;
	private _focusMode: RoleSpine;
	private _bgTw: cc.Tween = undefined;
	private _arrowTw: cc.Tween = undefined;
	/*************/
	// 是否第一句对话
	private _isFirst: boolean = false;
	// 是否最后一句对话
	private _isLast: boolean = false;
	// 内容显示周期定时器
	private _textTimer: number = undefined;
	// 内容数量计数
	// private _contentTimerCurrentCount: number = 0;
	// 内容
	// private _richArr: ContentInfo[] = [];
	private _content:string = "";
	// 箭头原始y坐标
	private _arrowOriginY: number;
	private _bgFromY: number = 0;
	private _bgToY: number = 0;
	//已经完全显示
	private _isShowUp:boolean = false;
	// 字体
	// private _fonts: List<StoryDialogueLabel> = new List<StoryDialogueLabel>();

	onLoad() {
		this._arrowOriginY = this.arrow_img.y;
		this._lastStoryLo = null;
		this._bgFromY = -(cc.view.getVisibleSize().height * 0.5);
		this._bgToY = this._bgFromY + this.bg.height + 30;
		this.bg.y = this._bgFromY;
	}

	onEnable() {
		this.setComponentVisible(false);
		this.node.on(cc.Node.EventType.TOUCH_END, this.clickHandler, this);
		this.skip_text?.node.on(cc.Node.EventType.TOUCH_END, this.skipHandler, this);
		// 箭头上下移动

		let widget = this.arrow_img.getComponent(cc.Widget);
		if (widget != null) {
			widget.updateAlignment();
			this._arrowOriginY = this.arrow_img.y;
		}

		this._arrowTw = cc
			.tween(this.arrow_img)
			.repeatForever(
				cc
					.tween(this.arrow_img)
					.to(0.5, { y: this._arrowOriginY + 10 })
					.to(0.1, { y: this._arrowOriginY })
			)
			.start();
		
		if (this.masker != null) {
			this.masker.doOpen(null);
		}
	}

	onDisable() {
		this.clearTextTimer();
		this.node.off(cc.Node.EventType.TOUCH_END, this.clickHandler, this);
		this.skip_text?.node.off(cc.Node.EventType.TOUCH_END, this.skipHandler, this);
		if (this._arrowTw) {
			this._arrowTw.stop();
			this._arrowTw = undefined;
		}
	}

	onDestroy() {
		this.clearModes();
		// this._fonts.clear();
	}

	private skipHandler() {
		this._isLast = true;
		this._isShowUp = true;
		this._content = null;
		this.clickHandler();
	}

	private clickHandler() {
		if (!this._isShowUp)
			return;

		if (this._content == null || this.lb_content.string.length < this._content.length) {
			this.showAll();
			return;
		}

		if (this._isLast) {
			this._isFirst = false;
			this._isLast = false;
			this._isShowUp = false;

			this.node.off(cc.Node.EventType.TOUCH_END, this.clickHandler, this);
			this.clearBgTw();
			this.clearTweens();

			let leftMode = this.getCurFlipMode(1);
			if (leftMode != null) {
				this.modeHide(leftMode);
			}

			let rightMode = this.getCurFlipMode(2);
			if (rightMode != null) {
				this.modeHide(rightMode);
			}

			this._bgTw = cc.tween(this.bg).to(StoryHUD.BG_APPEAR_DURATION, { y: this._bgFromY }).start();
			let maxTime = Math.max(StoryDialogue.MODEL_MOVE_DURATION, StoryHUD.BG_APPEAR_DURATION) + 0.1;

			if (this.masker != null) {
				this.masker.doClose(null);
			}

			this.setComponentVisible(false);

			setTimeout(() => {
				this.clearBgTw();
				this.clearTweens();
				this.clearModes();

				if (this._callback) {
					this._callback();
					this._callback = null;
				}
				this.node.active = false;
			}, maxTime * 1000);
		} else {
			if (this._callback) {
				this._callback();
				this._callback = null;
			}
			// this.node.active = false;
		}
	}

	// 1. 哎，捡了个<color=#ffcc00>被别人丢下的箱子</color>”，结果就被盯上了，你
	// 1. /(\<.+?\<\/color\>)/gi => ['<color=#ffcc00>被别人丢下的箱子</color>']

	// 2. <color=#ffcc00>被别人丢下的箱子</color>
	// 2. /#([0-9a-fA-F]{6}|[0-9a-fA-F]{3})/g => ['#ffcc00']

	// 3. <color=#ffcc00>被别人丢下的箱子</color>
	// 3. /[^><]+(?=<\/color>)/gi => 被别人丢下的箱子

	public playDialogue(contentId: number, isFist: boolean, isLast: boolean, callback: () => void) {
		this.node.active = true;

		if (this._isLast == true && this._isLast == isLast) {
			if (callback != null) {
				callback();
			}
			return;
		}
		let storyLo = StorySubLO.get(contentId);
		this._content = storyLo.content.replace("%name%", PlayerModule.Ins.playerInfo.name);
		this._isFirst = isFist;
		this._isLast = isLast;
		this._callback = callback;
		// this._contentTimerCurrentCount = 0;

		if (this._isFirst) {
			this.clearBgTw();
			this.clearTweens();

			this._bgTw = cc.tween(this.bg).to(StoryHUD.BG_APPEAR_DURATION, { y: this._bgToY })
			.call(()=>{this._isShowUp = true;})
			.start();
			
		} else {
			this.setComponentVisible(true);
		}

		let mode = this.getCurFlipMode(storyLo.flipX);
		if (mode == null) {
			//指定方向的位置没有角色，创建新模型出现动画
			mode = this.getNewRole(storyLo.flipX, ResPathUtils.getModelPath(`${storyLo.npcUrl}/${storyLo.npcUrl}`), storyLo.quality);
			this.modeFocusOn(mode, storyLo.flipX);
		} else {
			//同位置有历史对白
			let source = ResPathUtils.getModelPath(`${storyLo.npcUrl}/${storyLo.npcUrl}`);
			if (mode.source != source) {
				//需要展示的模型不一致，旧的消失
				this.modeHide(mode);

				//创建新模型动画
				let newMode = this.getNewRole(storyLo.flipX, source, storyLo.quality);
				this.modeFocusOn(newMode, storyLo.flipX);
			} else if (this._focusMode != mode) {
				//需要展示的模型不一致，旧的消失
				this.modeHide(this._focusMode);
				this.modeFocusOn(mode, storyLo.flipX);
			}
		}

		if (this._lastStoryLo != null) {
			//有历史对白
			if (this._lastStoryLo.flipX != storyLo.flipX) {
				let other = this.getCurFlipMode(this._lastStoryLo.flipX);
				if (other != null) {
					//另一个方向有模型
					this.modeFocusOff(other);
				}
			}
		}

		if (storyLo.flipX == 1) {
			this.lb_nameA.string = storyLo.npcName;
			this.lb_nameB.string = "";
			this.bg.scaleX = 1;
		} else {
			this.lb_nameB.string = storyLo.npcName;
			this.lb_nameA.string = "";
			this.bg.scaleX = -1;
		}

		if (storyLo.voice != null) {
			AudioMgr.Ins.playVoice(storyLo.voice)
		}

		this._lastStoryLo = storyLo;
		
		

		// 内容
		// eg. 哎，捡了个<color=#ffcc00>被别人丢下的箱子</color>”，结果就被盯上了，你
		// ['<color=#ffcc00>被别人丢下的箱子</color>']
		// let reg01 = new RegExp(/(\<.+?\<\/color\>)/gi);
		// // ['#ffcc00']
		// let reg02 = new RegExp(/#([0-9a-fA-F]{6}|[0-9a-fA-F]{3})/g);
		// // 被别人丢下的箱子
		// let reg03 = new RegExp(/[^><]+(?=<\/color>)/gi);

		// let richTxt: Dictionary<number, Array<ContentInfo>> = new Dictionary<number, Array<ContentInfo>>();
		// let richStrArr: string[] = content.match(reg01);
		// richStrArr?.forEach((richStr: string, index: number) => {
		// 	let color = richStr.match(reg02)[0];
		// 	let strArr: ContentInfo[] = richStr
		// 		.match(reg03)[0]
		// 		.split("")
		// 		.map((str: string) => {
		// 			return { str: str, color: Number(color.replace("#", "0x")) };
		// 		});
		// 	richTxt[index] = strArr;
		// });

		// this._richArr.length = 0;
		// let index = 0;
		// content.split(reg01).forEach((str: string) => {
		// 	if (reg01.test(str)) {
		// 		richTxt[index].forEach((txt: ContentInfo) => {
		// 			this._richArr.push(txt);
		// 		});
		// 		index++;
		// 	} else {
		// 		str.split("").forEach((txt: string) => {
		// 			this._richArr.push({ str: txt, color: 0x78534d });
		// 		});
		// 	}
		// });

		// 有字体缓存，则先回收
		// while (this._fonts.length) {
		// 	PoolMgr.Ins.recover(this._fonts.shift());
		// }
		// 第一句时需等待背景升起来后才开始播文字
		this.lb_content.string = "";
		this.clearTextTimer();
		let delay = this._isFirst ? StoryHUD.BG_APPEAR_DURATION : 0;
		if (delay > 0) {

			this.setComponentVisible(false);

			this._textTimer = TimeMgr.Ins.callLater(delay, ()=>{
				this._textTimer = TimeMgr.Ins.callInterval(StoryDialogue.TALK_SPEED, this.playTextHandler.bind(this));
				this.setComponentVisible(true);
			});	

		} else {
			this._textTimer = TimeMgr.Ins.callInterval(StoryDialogue.TALK_SPEED, this.playTextHandler.bind(this));
		}
		
		// this.lb_content_gp.removeAllChildren();
		// setTimeout(
		// 	() => {
		// 		let len = 0;
		// 		this._textTimer = setInterval(() => {
		// 			if (this.lb_content.string.length >= this._lastStoryLo.content.length) {
		// 				this.clearTextTimer();
		// 			}
		// 			if (this._contentTimerCurrentCount > storyLo.content.length) {
		// 				this.showAll();
		// 				return;
		// 			}


						
		// 			if (this._textTimer) {
		// 				let curCount = this._contentTimerCurrentCount;
		// 				let strInfo = this.richStrSlice(curCount, this._contentTimerCurrentCount++);
		// 				strInfo.forEach((info: ContentInfo) => {
		// 					this.lb_content_gp.addChild(this.craeteLabel(info.str, info.color));
		// 				});
		// 			}
		// 		}, StoryDialogue.TALK_SPEED);
		// 	},
		// 	this._isFirst ? StoryHUD.BG_APPEAR_DURATION * 1000 : 0
		// );
	}

	private playTextHandler() {
		if (this._content == null || this.lb_content.string.length >= this._lastStoryLo.content.length) {
			this.clearTextTimer();
			this.setComponentVisible(true);
			return;
		}

		let len = Mathf.clamp(this.lb_content.string.length + 1, 0, this._lastStoryLo.content.length);
		this.lb_content.string = this._lastStoryLo.content.substring(0, len);
		// LogMgr.log(this.lb_content.string);
	}

	/**
	 * @description: 模型开始焦点动画
	 * @param {RoleSpine} mode
	 * @param {number} flip
	 */
	private modeFocusOn(mode: RoleSpine, flip: number) {
		if (flip == 0) return;

		let toX = flip == 1 ? -StoryDialogue.MODEL_APPEAR_POS : StoryDialogue.MODEL_APPEAR_POS;
		this._tweens.add(this.getTween(mode.node, toX, ColorUtils.hexToCCColor(0xffffff)));
		this._focusMode = mode;
	}

	/**
	 * @description: 模型失去焦点动画
	 * @param {RoleSpine} mode
	 * @param {number} flip
	 */
	private modeFocusOff(mode: RoleSpine) {
		let toX = mode.node.x < 0 ? -StoryDialogue.MODEL_OTHER_POS : StoryDialogue.MODEL_OTHER_POS;
		this._tweens.add(this.getTween(mode.node, toX, ColorUtils.hexToCCColor(0x737171)));
	}

	/**
	 * @description: 模型隐藏动画
	 * @param {RoleSpine} mode
	 * @param {number} flip
	 */
	private modeHide(mode: RoleSpine) {
		let toX = mode.node.x < 0 ? -StoryDialogue.MODEL_DISAPPEAR_POS : StoryDialogue.MODEL_DISAPPEAR_POS;
		this._tweens.add(this.getTween(mode.node, toX, ColorUtils.hexToCCColor(0x737171), EaseType.InCirc));
	}

	// private richStrSlice(start: number, end: number): ContentInfo[] {
	// 	if (start < 0) {
	// 		start = 0;
	// 	}
	// 	if (end >= this._richArr.length) {
	// 		end = this._richArr.length - 1;
	// 	}
	// 	let res = [];
	// 	let count = 0;
	// 	while (start <= end) {
	// 		res.push(this._richArr[start++]);
	// 		count++;
	// 	}
	// 	return res;
	// }

	/**创建一个文字 */
	// private craeteLabel(str: string, color: number) {
	// 	let label = PoolMgr.Ins.impl(StoryDialogueLabel);
	// 	label.init(str, color);
	// 	this._fonts.add(label);
	// 	return label.root;
	// }

	/**
	 * 设置组件显隐
	 * @param value
	 */
	private setComponentVisible(value: boolean) {
		this.lb_nameA.node.active = value;
		this.lb_nameB.node.active = value;
		this.arrow_img.active = value;
		this.lb_content.node.active = value;
		// this.skip_text.node.active = value;
	}

	/**
	 * @description: 获取当前位置的模型
	 * @param {number} flip
	 */
	private getCurFlipMode(flip: number): RoleSpine {
		if (flip == 0) {
			return null;
		}

		if (this._modeDic[flip] == null) {
			return null;
		}

		let modes = this._modeDic[flip];
		return modes[0];
	}

	/**
	 * @description: 添加一个指定位置的模型
	 * @param {RoleSpine} mode
	 * @param {number} flip
	 */
	private addFlipMode(mode: RoleSpine, flip: number) {
		if (flip == 0) {
			return;
		}

		if (this._modeDic[flip] == null) {
			this._modeDic.add(flip, new List<RoleSpine>());
		}

		let modes = this._modeDic[flip];
		modes.insert(0, mode);
	}

	/**
	 * @description: 获取一个新角色
	 * @param {number} flip
	 * @param {string} source
	 * @return {*}
	 */
	private getNewRole(flip: number, source: string, quality:number): RoleSpine {
		// if (flip == 0) return null;
		flip = 1;

		let node = new cc.Node();
		// node.scale = 0.5;
		let spine = node.addComponent(RoleSpine);
		spine.qualityLevel = quality;
		spine.source = source;
		// this._effectRole.source = ResPathUtils.getModelPath("ZHUJUE_01/ZHUJUE_01")
		spine.isFlipX = flip == 1 ? false : true;
		this.mode_parent.addChild(node);
		node.x = flip == 1 ? -StoryDialogue.MODEL_DISAPPEAR_POS : StoryDialogue.MODEL_DISAPPEAR_POS;
		node.y = this._bgToY + StoryDialogue.MODE_OFFSET_Y;
		// LogMgr.logWarning("roleY:", node.y);
		this.addFlipMode(spine, flip);

		return spine;
	}

	private clearModes() {
		this._focusMode = null;
		for (let i = 0; i < this._modeDic.length; i++) {
			let models = this._modeDic.getValueByIndex(i);
			while (models.length > 0) {
				let mode = models.removeAt(0);
				// 有可能 parent 被 destroy 了，mode.node 同时也被 destroy 了，这时再去 destroy 就有问题了
				mode?.node?.destroy();
			}
		}
	}

	/**
	 * 显示对话全部内容
	 */
	private showAll() {
		this.clearTextTimer();
		if (this.lb_content != null && this._lastStoryLo != null) {
			this.lb_content.string = this._lastStoryLo.content;
		}
	}

	private getTween(model: cc.Node, pos: number, color: cc.Color, ease: EaseType = EaseType.OutCirc) {
		cc.Tween.stopAllByTarget(model);

		if (model.color.equals(color) || color == null) {
			return cc.tween(model).to(StoryDialogue.MODEL_MOVE_DURATION, { x: pos }, EaseUtils.GetEaseData(ease)).start();
		} else {
			return cc.tween(model).to(StoryDialogue.MODEL_MOVE_DURATION, { x: pos, color: color }, EaseUtils.GetEaseData(ease)).start();
		}
	}

	private clearTextTimer() {
		if (this._textTimer > 0) {
			TimeMgr.Ins.remove(this._textTimer);
			this._textTimer = 0;
		}
	}

	private clearTweens() {
		while (this._tweens.length > 0) {
			let tween = this._tweens.removeAt(0);
			tween.stop();
		}
	}

	private clearBgTw() {
		if (this._bgTw) {
			this._bgTw.stop();
			this._bgTw = undefined;
		}
	}
}
