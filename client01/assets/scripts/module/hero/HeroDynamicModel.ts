import { BaseComponent } from "../../extension/components/BaseComponent";
import { CreepLO } from "../../config/CreepLO";
import { HeroLO } from "../../config/HeroLO";
import { AudioMgr } from "../../extension/audio/AudioMgr";
import { MODEL_QUALITY } from "../../extension/game/GameSpine";
import { RoleSpine, ROLE_ACTION } from "../../extension/game/RoleSpine";
import { RandomUtils } from "../../extension/utils/RandomUtils";
import { EEntityType_Common_Enum } from "../../proxy/proto/CommonProto";
import { EntityDataLoader } from "../common/entites/EntityDataLoader";
import { HeroDataLoader } from "../common/entites/loader/HeroDataLoader";
import { HeroUtils } from "./utils/HeroUtils";

const { ccclass, property, executeInEditMode, requireComponent, menu } = cc._decorator;

@ccclass
@executeInEditMode
@requireComponent(RoleSpine)
@menu("通用/HeroDynamicModel(英雄模型)")
export class HeroDynamicModel extends BaseComponent {
	@property(cc.Node)
	public touchRectNode: cc.Node = undefined;

	// 模型宽度
	private static readonly MODEL_WIDTH: number = 220;

	private _display: RoleSpine = undefined;

	@property
	enableClickReact: boolean = false;

	@property
	isStatic: boolean = false;

	@property
	private _code: number = 0;

	@property
	isSpecial: boolean = false;

	@property({ tooltip: "英雄id" })
	get code(): number {
		return this._code;
	}
	set code(value: number) {
		if (this._code != value) {
			this._code = value;
			if (CC_EDITOR) {
				return;
			}

			let heroCode: number;
			let config = HeroLO.get(this.code);
			if (config) {
				heroCode = this.code;
			} else {
				let creepConfig = CreepLO.get(this.code);
				if (creepConfig) {
					config = HeroLO.get(creepConfig.heroId);
					if (config) {
						heroCode = config.code;
					}
				}
			}

			if (heroCode) {
				let heroDataLoader = EntityDataLoader.Ins.getDataLoaderByTypeCode(EEntityType_Common_Enum.EEntityTypeHero, heroCode) as HeroDataLoader;
				this.updateModel(heroDataLoader.model);
			}
		}
	}

	@property
	private _actionChangeInterval: number = 7;
	private _randomActionList: ROLE_ACTION[] = [ROLE_ACTION.DJ];
	private _touchActionList: ROLE_ACTION[] = [ROLE_ACTION.GJ];

	private _qualityLevel: number = MODEL_QUALITY.HIGH;
	get qualityLevel(): number {
		return this._qualityLevel;
	}
	set qualityLevel(value: number) {
		this._qualityLevel = value;
		if (this._display) {
			this._display.qualityLevel = this._qualityLevel;
		}
	}

	public onLoad() {
		this._display = this.getComponent(RoleSpine);
		this._display.scale = 0.7;
		this.qualityLevel = this.qualityLevel;

		this.updateModel(this._model, true);
	}

	public start() { }

	/**模型完整路径 */
	private _model: string = "";
	get model(): string {
		return this._model;
	}
	set model(value: string) {
		this.updateModel(value);
	}

	private _isFreeze: boolean = false;
	/**
	 * @description: 停止动画的播放 停留在待机动作
	 * @param {boolean} value
	 */
	set isFreeze(value: boolean) {
		if (value != this.isFreeze) {
			this._isFreeze = value;
			if (value) {
				this._display.playCustomAction(ROLE_ACTION.DJ, false, true, false, undefined, 0);
			} else {
				this.changeAction();
				this._display.timeScale = 1;
			}
		}
	}

	public playVoice() {
		HeroUtils.playHeroVoice(this.code);
	}

	public stopVoice() {
		AudioMgr.Ins.stopVoice();
	}


	private updateModel(model: string, force: boolean = false) {
		if (this._display == null) {
			this._model = model;
			return;
		}
		if (this._model == model && !force) {
			return;
		}
		this._model = model;

		if (this._model == null || this._model.length <= 0) {
			this._display.source = null;
		} else {
			this._display.source = model;
			this._display.setLoadCompletedHandle(() => {
				let self = this;
				if (self.touchRectNode) {
					self.touchRectNode.setContentSize(HeroDynamicModel.MODEL_WIDTH * self.node.scaleX, self._display.getTopPosition().y * self.node.scaleY);
					self._display.setLoadCompletedHandle(null);
				}
				this.changeAction();
			});
		}
	}

	private changeAction() {
		// 2024年5月24日 新增特殊spine待机动画
		if(this.isSpecial){
			if(this._display.findAnimation(ROLE_ACTION.DJ2)){
				// this._display.playCustomAction(ROLE_ACTION.DJ2, true);
				this._display.playAction(ROLE_ACTION.DJ2, true);
			}else{
				// this._display.playCustomAction(ROLE_ACTION.DJ, true);
				this._display.playAction(ROLE_ACTION.DJ, true);
			}
			return;
		}
		if (this._randomActionList == null || this._randomActionList.length == 0) {
			this._display.playCustomAction(ROLE_ACTION.DJ, true);
			return;
		}

		if (this._randomActionList.length == 1) {
			this._display.playAction(this._randomActionList[0], true);
		} else {
			let actionName = RandomUtils.getRandomArrayElm(this._randomActionList);
			this._display.playOnceAction(actionName, this.onAnimationPlayComplete.bind(this), true, 1, 0.5);
		}
	}

	private onAnimationPlayComplete() {
		if (!this.isStatic && !this._isFreeze) {
			this.scheduleOnce(this.changeAction.bind(this), this._actionChangeInterval);
		}
	}

	public onEnable() {
		if (this.touchRectNode && !this.touchRectNode.hasEventListener(cc.Node.EventType.TOUCH_END)) {
			this.touchRectNode.on(cc.Node.EventType.TOUCH_END, this.onModelClick, this);
		}
	}

	public onDisable() {
		if (this.node.isValid) {
			if (this.touchRectNode && this.touchRectNode.hasEventListener(cc.Node.EventType.TOUCH_END)) {
				this.touchRectNode.off(cc.Node.EventType.TOUCH_END, this.onModelClick, this);
			}
		}
	}

	private onModelClick() {
		if (this.enableClickReact) {
			this.unscheduleAllCallbacks();
			let actionName = RandomUtils.getRandomArrayElm(this._touchActionList);
			this._display.playOnceAction(actionName, this.onAnimationPlayComplete.bind(this));
		}
	}

	public setLoadCompletedHandle(handle: Function): void {
		this._display.setLoadCompletedHandle(handle);
	}
	public removeLoadCompletedHandle(): void {
		this._display.removeLoadCompletedHandle();
	}
}
