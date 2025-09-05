/*
 * @Author: yf
 * @Date: 2021-07-23 13:56:33
 * @LastEditTime: 2022-11-15 16:09:32
 * @LastEditors: yf
 * @Description: In User Settings Edit
 * @FilePath: /client_v2_4/assets/scripts/module/common/component/GameSpine.ts
 */

import { Mathf } from "../basecore/Mathf";
import { LogMgr } from "../log/LogMgr";
import { GameSpine, MODEL_QUALITY, SPINE_LOAD_COMPLETE } from "./GameSpine";

const { ccclass, property, executeInEditMode, menu } = cc._decorator;


export enum ROLE_ACTION {
	DJ = "daiji",
	DJ2 = "daiji1",
	PB = "paobu",
	GJ = "gongji",
	SJ = "gongji",
	CJ = "jineng", // 采集
	HH = "jineng", // 欢呼
	SK = "shouji", // 烧烤
	SK2 = "shouji", // 烧烤2
	XJ = "jineng", // 选角
	XJ2 = "jineng", // 选角2
	PB2 = "jineng", // 跑步2 - 举蛋
}


@ccclass
@executeInEditMode
@menu("通用/RoleSpine(角色动画)")
export class RoleSpine extends GameSpine {
	@property
	private _scale: number = 1;
	@property({ tooltip: "缩放" })
	get scale(): number {
		return this._scale;
	}
	set scale(value: number) {
		this._scale = value;
		this.node.scale = this._scale;
		let scaleX = this._isFlipX ? -this._scale : this._scale;
		this.node.setScale(scaleX, this._scale);
	}

	@property
	private _isFlipX: boolean = false;
	@property({ tooltip: "反转X" })
	get isFlipX(): boolean {
		return this._isFlipX;
	}
	set isFlipX(value: boolean) {
		this._isFlipX = value;
		this.scale = this.scale;
	}

	@property
	private _defaultAction: ROLE_ACTION = ROLE_ACTION.DJ;
	@property({ tooltip: "默认动作" })
	get defaultAction(): ROLE_ACTION {
		return this._defaultAction;
	}
	set defaultAction(value: ROLE_ACTION) {
		this._defaultAction = value;
	}

	@property
	private _defaultTimeScale: number = 1;
	@property({ tooltip: "默认播放速度" })
	get defaultTimeScale(): number {
		return this._defaultTimeScale;
	}
	set defaultTimeScale(value: number) {
		this._defaultTimeScale = value;
	}

	@property({ override: true })
	protected _qualityLevel: number = MODEL_QUALITY.HIGH;
	@property({ type: MODEL_QUALITY, tooltip: "模型品质" })
	get qualityLevel(): number {
		return this._qualityLevel;
	}
	set qualityLevel(value: number) {
		if (value != this._qualityLevel) {
			// if (value == MODEL_QUALITY.NORMAL) {
			// 	let tips = "英雄模型目前只支持高或低精度";
			// 	if (CC_EDITOR) {
			// 		Editor.error(tips);
			// 	} else {
			// 		LogMgr.logError(tips);
			// 	}
			// 	return;
			// }
			this._qualityLevel = value;

			this._dirty = true;
		}
	}

	private _lastAction: ROLE_ACTION = ROLE_ACTION.DJ;
	private _curAction: ROLE_ACTION = ROLE_ACTION.DJ;
	private _force: boolean = false;
	private _autoReset: boolean = true;
	private _callback: Function;
	private _genMipmaps: boolean = false;
	private _hitY: number = 230;
	private _topY: number = 460;

	private _mix: number = 0;
	private _timeScale = 1;

	public onLoad() {
		super.onLoad();
		this.setAnimationCacheMode(sp.Skeleton.AnimationCacheMode.SHARED_CACHE)
		if (this.animation != null) {
			let act = ROLE_ACTION[this.animation];
			if (act != null) {
				this._curAction = this._lastAction = act;
			}
		}
		this.timeScale = this.defaultTimeScale;
		this.playCustomAction(this._curAction, this._isLoop, true, this._autoReset, this._callback, this._timeScale, this._mix);
	}

	/**
	 * @description: 播放动作，默认循环
	 * @param {string} action 动作
	 * @param {boolean} force 强制重播
	 * @param {number} timeScale 播放速度
	 * @param {number} mix 强制重播
	 */
	public playAction(action: ROLE_ACTION, force: boolean = false, timeScale: number = 1, mix: number = 0) {
		let change = false
		if (this.findAnimation(ROLE_ACTION.DJ2) && (action == ROLE_ACTION.DJ || action == ROLE_ACTION.DJ2)) {
			this.schedule(() => {//删除定时器事件
				if (change) {
					console.log("playAction111111111111111111111111111111")
					this.playCustomAction(ROLE_ACTION.DJ, true, force, false, null, timeScale, mix);
					change = false;
				}else {
					console.log("playAction222222222222222222222222222222")
					this.playCustomAction(ROLE_ACTION.DJ2, true, force, false, null, timeScale, mix);
					change = true;
				}
			}, 3);
		}else {
			this.playCustomAction(action, true, force, false, null, timeScale, mix);
		}
	}

	/**
	 * @description: 播放一次动作，默认不循环
	 * @param {ROLE_ACTION} action 动作
	 * @param {boolean} autoReset 播放完毕后自动重置到默认动作
	 * @param {Function} callback 动作回调
	 * @param {number} timeScale 速度
	 * @param {number} mix 混合动画时间
	 */
	public playOnceAction(action: ROLE_ACTION, callback: Function = null, autoReset: boolean = true, timeScale: number = 1, mix: number = 0) {
		this.playCustomAction(action, false, true, autoReset, callback, timeScale, mix);
	}

	/**
	 * @description: 播放动作，最全参数
	 * @param {ROLE_ACTION} action
	 * @param {boolean} isLoop
	 * @param {boolean} force
	 * @param {boolean} autoReset
	 * @param {Function} callback
	 * @param {number} timeScale
	 * @param {number} mix
	 */
	public playCustomAction(action: ROLE_ACTION, isLoop: boolean = true, force: boolean = false, autoReset: boolean = true, callback: Function = null, timeScale: number = 1, mix: number = 0) {
		if (this.skeletonData == null) {
			this._curAction = action;
			this._isLoop = isLoop;
			this._force = force;
			this._autoReset = autoReset;
			this._callback = callback;
			this._timeScale = timeScale;
			this._mix = mix;
			return;
		}

		if (action == null || action.length <= 0) {
			return;
		}

		this.timeScale = timeScale;

		if (force || this._curAction != action || this._isLoop != isLoop) {
			this._curAction = action;
			this._isLoop = isLoop;
			if (!this.findAnimation(this._curAction)) {
				LogMgr.logError(`模型${this.source}找不到对应动画${this._curAction}`);
				return;
			}

			if (mix > 0 && this._lastAction != this._curAction) {
				this.setMix(this._lastAction, this._curAction, mix);
			}

			this._lastAction = this._curAction;

			this.setCompleteListener(null);
			this.setAnimation(0, this._curAction, this._isLoop);
			if (!this._isLoop) {
				this._callback = callback;
				this.setCompleteListener(this.actionDone.bind(this, autoReset));
			}
		}
	}

	private actionDone(autoReset: boolean) {
		this.setCompleteListener(null);

		let callback = this._callback;
		this._callback = null;

		if (autoReset) {
			this.playAction(this.defaultAction, true, this._timeScale, this._mix);
			// this.playCustomAction(this._curAction, this._isLoop, true, this._autoReset, this._callback, this._timeScale, this._mix);
		}

		if (callback != null) {
			callback();
		}
	}

	protected onLoadCompleteHandler() {
		this.playCustomAction(this._curAction, this._isLoop, true, this._autoReset, this._callback, this._timeScale, this._mix);
		let born_hit = this.findBone("hit") as sp.spine.Bone;
		if (born_hit) {
			this._hitY = born_hit.y * 0.46;
			// console.log("hit高度", this._topY, born_hit.a);
		}

		let born_top = this.findBone("top") as sp.spine.Bone;
		if (born_top) {
			this._topY = born_top.y * 0.46;
			// console.log("top高度", this._topY, born_top.a);
		}

		this.genMipmaps = this.genMipmaps;
		if (this._loadCompletedHandle) {
			this._loadCompletedHandle();
		}
		this.node.emit(SPINE_LOAD_COMPLETE);
	}

	public get genMipmaps(): boolean {
		return this._genMipmaps;
	}
	public set genMipmaps(value: boolean) {
		this._genMipmaps = value;
		if (this.skeletonData != null && this.skeletonData.textures != null && this.skeletonData.textures.length > 0) {
			for (let i = 0; i < this.skeletonData.textures.length; i++) {
				let t2d = this.skeletonData.textures[i];
				if (t2d.genMipmaps == this.genMipmaps) {
					return;
				}

				if (!Mathf.isPow2(t2d.width) || !Mathf.isPow2(t2d.height)) {
					LogMgr.logWarning("[RoleSpine] 当贴图宽高不是2次幂的时候，设置genMipmaps无效!");
					continue;
				}
				t2d.genMipmaps = this._genMipmaps;
			}
		}
	}

	public getHitPosition(): cc.Vec2 {
		return cc.v2(0, this._hitY * this.scale);
	}

	public getTopPosition(): cc.Vec2 {
		return cc.v2(0, this._topY * this.scale);
	}

	public onDestroy() {
		this.setCompleteListener(null);
		this.unscheduleAllCallbacks();
		super.onDestroy();
	}
}
