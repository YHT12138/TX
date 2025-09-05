import { StoryDialogue } from "./StoryDialogue";
const { ccclass, property } = cc._decorator;

@ccclass
export class StoryHUD extends cc.Component {
	public static readonly BG_APPEAR_DURATION: number = 0.25;

	@property(cc.Node)
	msgLayer?: cc.Node = undefined;

	@property(cc.Node)
	effectLayer?: cc.Node = undefined;

	@property(cc.Node)
	objsLayer?: cc.Node = undefined;

	@property(cc.Node)
	bgLayer?: cc.Node = undefined;

	@property(cc.Node)
	storyNode?: cc.Node = undefined;

	@property(cc.Node)
	top_black?: cc.Node = undefined;

	@property(cc.Node)
	bottom_black?: cc.Node = undefined;

	// @property(cc.Node)
	// chapter_name_gp?: cc.Node = undefined;

	// @property(cc.Label)
	// chapter_name_lb?: cc.Label = undefined;

	// @property(cc.Node)
	// black_bg?: cc.Node = undefined;

	private _topBlackTw: cc.Tween = undefined;
	private _bottomBlackTw: cc.Tween = undefined;

	start() {
		// [3]
	}

	onEnable() {
		// this.chapter_name_gp.opacity = 0;
		// this.black_bg.opacity = 0;
	}

	onDisable() {}

	play() {}

	playStage() {
		this.setBlackOpacity(255, StoryHUD.BG_APPEAR_DURATION, null);
	}

	endStage() {
		this.setBlackOpacity(0, StoryHUD.BG_APPEAR_DURATION, null);
	}

	playDialogue(contentId: number, isFist: boolean, isLast: boolean, callback: () => void) {
		this.storyNode.getComponent(StoryDialogue).playDialogue(contentId, isFist, isLast, callback);
	}

	private _bigBlackOpacityTw: cc.Tween = undefined;
	setFullBlackOpacity(opacity: number, duration: number, callback: () => void) {
		// this._clearFullBlackOpacityTw();
		// if (duration == 0) {
		// 	this.black_bg.opacity = opacity;
		// 	callback && callback();
		// } else {
		// 	this._bigBlackOpacityTw = cc
		// 		.tween(this.black_bg)
		// 		.to(duration, { opacity: opacity })
		// 		.call(() => {
		// 			callback && callback();
		// 		})
		// 		.start();
		// }
	}

	private _chapterNameOpacityTw: cc.Tween = undefined;
	setChapterNameOpacity(opacity: number, duration: number, callback: () => void) {
		// this._clearChapterNameOpacityTw();
		// if (duration == 0) {
		// 	this.chapter_name_gp.opacity = opacity;
		// 	callback && callback();
		// } else {
		// 	this._chapterNameOpacityTw = cc
		// 		.tween(this.chapter_name_gp)
		// 		.to(duration, { opacity: opacity })
		// 		.call(() => {
		// 			callback && callback();
		// 		})
		// 		.start();
		// }
	}

	/**
	 * 设置上下黑幕的透明度
	 * @param opacity 透明值
	 */
	setBlackOpacity(opacity: number, duration: number, callback: () => void) {
		this._clearBlackTw();
		if (duration == 0) {
			this.top_black.opacity = opacity;
			this.bottom_black.opacity = opacity;
			callback && callback();
		} else {
			let topComplete = false;
			let bottomComplete = false;
			this._topBlackTw = cc
				.tween(this.top_black)
				.to(duration, { opacity: opacity })
				.call(() => {
					topComplete = true;
					if (bottomComplete) {
						callback && callback();
					}
				})
				.start();
			this._bottomBlackTw = cc
				.tween(this.bottom_black)
				.to(duration, { opacity: opacity })
				.call(() => {
					bottomComplete = true;
					if (topComplete) {
						callback && callback();
					}
				})
				.start();
		}
	}

	pause() {
		// let entityObjs = this._heroObjs.getValues();
		// for (let i = 0; i < entityObjs.length; i++) {
		//     let entity = entityObjs.get(i);
		//     // entity.getComponent(BattleEntityModel)?.pause()
		// }
	}

	setTimeScale(value: number) {
		// let entityObjs = this._heroObjs.getValues();
		// for (let i = 0; i < entityObjs.length; i++) {
		//     let entity = entityObjs.get(i);
		//     // entity.getComponent(BattleEntityModel)?.setTimeScale(value)
		// }
	}

	update() {}

	clear() {
		// console.log("清理英雄")
		// if(this._heroObjs){
		//     for (let i = 0; i < this._heroObjs.length; i++) {
		//         let obj = this._heroObjs.getValueByIndex(i);
		//         obj?.destroy();
		//     }
		//     this._heroObjs.clear();
		// }
		this._clearBlackTw();
		this._clearFullBlackOpacityTw();
		this._clearChapterNameOpacityTw();
	}

	private _clearBlackTw() {
		if (this._topBlackTw) {
			this._topBlackTw.stop();
			this._topBlackTw = undefined;
		}
		if (this._bottomBlackTw) {
			this._bottomBlackTw.stop();
			this._bottomBlackTw = undefined;
		}
	}

	private _clearFullBlackOpacityTw() {
		if (this._bigBlackOpacityTw) {
			this._bigBlackOpacityTw.stop();
			this._bigBlackOpacityTw = undefined;
		}
	}

	private _clearChapterNameOpacityTw() {
		if (this._chapterNameOpacityTw) {
			this._chapterNameOpacityTw.stop();
			this._chapterNameOpacityTw = undefined;
		}
	}

	onDestroy() {
		this.clear();
	}
}
