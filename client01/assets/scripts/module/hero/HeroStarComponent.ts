/*
 * @Descripttion: 
 * @version: 
 * @Author: Jopix
 * @Date: 2021-08-03 19:13:53
 * @LastEditors: Jopix
 * @LastEditTime: 2021-08-18 13:42:59
 */
import { BaseComponent } from "../../extension/components/BaseComponent";
import { GeneralConfig } from "../../core/constant/GeneralConfig";
import { GameSprite } from "../../extension/game/GameSprite";
import { GameSpine } from "../../extension/game/GameSpine";

const { ccclass, property } = cc._decorator;

@ccclass
export class HeroStarComponent extends BaseComponent {
	@property([GameSprite])
	stars: GameSprite[] = [];
	@property([GameSpine])
	effects: GameSpine[] = [];
	@property(cc.Node)
	normalStarLevelNode: cc.Node = undefined;

	setData(starLevel: number, customStarImg?: string[], customStarEffect?: string[]) {
		let starInfo = GeneralConfig.getHeroStarInfo(starLevel);
		this._updateNormalStar(starInfo.num, starInfo.src, customStarImg, customStarEffect);
	}

	set data(data: { starLevel: number, customStarImg?: string[], customStarEffect?: string[] }) {
		this.setData(data.starLevel, data.customStarImg, data.customStarEffect);
	}

	setGap(gap: number) {
		let layout = this.normalStarLevelNode.getComponent(cc.Layout);
		if (layout) layout.spacingX = gap;
	}

	private _updateNormalStar(num: number, defaultPath: string, imgs: string[] = [], effects: string[] = []) {
		for (let i = 0; i < this.stars.length; i++) {
			let star = this.stars[i];
			star.source = imgs[i] ?? defaultPath;
			star.node.active = i < num ? true : false;
			if (this.effects[i]) {
				let starEffect = effects[i] ?? '';
				this.effects[i].source = starEffect;
				if (starEffect) {
					let splits = starEffect.split('/');
					this.effects[i].play(splits[splits.length - 1], true);
				}
			}
		}
	}
}
