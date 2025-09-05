import { FishLO } from "../../../config/FishLO";
import { ResPathUtils } from "../../../core/utils/ResPathUtils";
import { BaseComponent } from "../../../extension/components/BaseComponent";
import { GameSpine, SPINE_LOAD_COMPLETE } from "../../../extension/game/GameSpine";
import { GameSprite } from "../../../extension/game/GameSprite";

const { ccclass, property, executeInEditMode, requireComponent } = cc._decorator;

@ccclass
@executeInEditMode
@requireComponent(GameSprite)
export class FishModelComponent extends BaseComponent {
	@property(GameSprite)
	icon: GameSprite = undefined;

	@property(cc.Integer)
	code: number = 0;

	@property(cc.Boolean)
	isAni: boolean = true;


	set data(value: number) {
		this.icon.node.active = true;
		if (this.code != value) {
			this.code = value;
			let fishCfg = FishLO.get(this.code);
			if (fishCfg) {
				// this.spine.setLoadCompletedHandle(this._onLoadCompleteHandler.bind(this));
				// this.spine.source = ResPathUtils.getModelPath(`${fishCfg.model}/${fishCfg.model}`)
				// this.spine.play('daiji', true)
				this.icon.source = ResPathUtils.getShuzhiPath(fishCfg.model);
			}
		}
	}

	get data() {
		return this.code
	}

	public reset() {
		this.code = 0;
		this.icon.source = '';
		this.icon.node.active = false;
	}

	protected onEnable(): void {
		if (this.isAni) {
			let posY = -174.006;
			cc.tween(this.node).to(1, { y: posY + 50 }).to(1, { y: posY - 50 }).union().repeatForever().start();
		}

	}

	protected onDisable(): void {

	}

}
