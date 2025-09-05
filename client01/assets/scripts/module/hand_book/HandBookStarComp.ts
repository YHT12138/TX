
import { BaseComponent } from "../../extension/components/BaseComponent";
import { GeneralConfig } from "../../core/constant/GeneralConfig";
import { ResPathUtils } from "../../core/utils/ResPathUtils";
import { GameSprite } from "../../extension/game/GameSprite";

const { ccclass, property } = cc._decorator;

@ccclass
export class HandBookStarComp extends BaseComponent {
	@property([GameSprite])
	stars: GameSprite[] = [];

	@property([GameSprite])
	emptyStars: GameSprite[] = [];

	@property(cc.Label)
	seniorLevel: cc.Label = undefined;

	@property(cc.Node)
	seniorStarLevelNode: cc.Node = undefined;

	@property(cc.Node)
	normalStarLevelNode: cc.Node = undefined;


	private _tween: cc.Tween = null
	private _special = false
	private _starNode: cc.Node = null


	protected onLoad(): void {

	}


	getHeroStarInfo(starLevel: number, forHero = true, isAltar = false) {
		let ret = { src: "", num: 0, stage: 0 }
		if (forHero) {		// 英雄用
			//ret.src = ResPathUtils.getCommonTexturePath('star/common_img_xingxing')
			if (starLevel == 0) {
				ret.num = 0;
				return ret
			}

			let stage = Math.floor((starLevel - 1) / 5)
			ret.num = starLevel - stage * 5


		} else {
			ret.stage = Math.ceil(starLevel / 5)
			ret.num = (starLevel - 1) % 5 + 1
			//ret.src = "ui/common/border/common_img_xingxing" + (ret.stage == 1 ? "" : ret.stage.toString())
		}
		return ret
	}


	setData(starLevel: number, forHero: boolean = true, isTransform: boolean = false, isCanUpStar: boolean = false) {

		let emptySource = ''
		if (starLevel <= 20) {
			// emptySource =  'handBook/ui/ui/common_img_xingxing3'
			emptySource = ResPathUtils.getCommonTexturePath('star/common_img_xingxing2')
			//this.node.x = -66.624
		}
		else {
			// emptySource = 'handBook/ui/ui/common_img_dxxhei'
			emptySource = ResPathUtils.getCommonTexturePath('star/common_img_dxxhei')
			////this.node.x = -86.624
		}

		this.emptyStars.forEach((value) => {
			value.source = emptySource
			value.node.active = true
		})

		//传过来5星，而且可以升级
		this._special = false

		if (forHero && isTransform) {
			this.updateForTransform(starLevel, isCanUpStar);
		} else {
			if (starLevel % 5 == 0 && isCanUpStar) {
				starLevel = starLevel + 1
				this._special = true
			}
			let starInfo = this.getHeroStarInfo(starLevel, forHero, isTransform);
			let path = GeneralConfig.getHeroStarInfo(starLevel);
			this.updateNormalStar(starInfo.num, path.src, isCanUpStar);
		}
		
		if (this._special) {
			if (starLevel > 20) {
				emptySource = ResPathUtils.getCommonTexturePath('star/common_img_dxxhei')
				//this.node.x = -86.624
				this.emptyStars.forEach((value) => {
					value.source = emptySource
					value.node.active = true
				})
			}
		}
	}

	set data(data: { starLevel: number; forHero: boolean; isTransform: boolean, isCanUpStar?}) {
		this.stopTween()
		this.setData(data.starLevel, data.forHero, data.isTransform, data.isCanUpStar ? data.isCanUpStar : false);
	}

	setGap(gap: number) {
		let layout = this.normalStarLevelNode.getComponent(cc.Layout);
		if (layout) layout.spacingX = gap;
	}

	private updateNormalStar(num: number, path: string, isCanUpStar: boolean = false) {
		for (let i = 0; i < this.stars.length; i++) {
			let star = this.stars[i];
			star.source = path;
			star.node.opacity = i < num ? 255 : 0;

			//正常来说都是下一个星， 6星到7星num=1
			if (isCanUpStar) {
				let showNum = this._special ? 0 : num
				if (showNum == i) {
					//闪烁
					if (!this._tween) {
						this._tween = cc.tween(star.node)
							.to(0.5, { opacity: 0 })
							.to(0.5, { opacity: 255 })
							.delay(0.5)
							.union()
							.repeatForever()
					}
					this._tween.start()
					this._starNode = star.node
				}
			}
		}


	}
	private updateForTransform(num: number, isCanUpStar: boolean = false) {
		//this.node.x = -86.624
		this.emptyStars.forEach((value) => {
			value.source = ResPathUtils.getCommonTexturePath('star/common_img_dxxhei')
			value.node.active = true
		})
		for (let i = 0; i < this.stars.length; i++) {
			let star = this.stars[i];
			star.source = "resources/ui/common/star/common_img_dxxlan.png"
			star.node.opacity = i < num ? 255 : 0;

			//正常来说都是下一个星， 6星到7星num=1
			if (isCanUpStar && i == num) {
				//闪烁
				if (!this._tween) {
					this._tween = cc.tween(star.node)
						.to(0.5, { opacity: 0 })
						.to(0.5, { opacity: 255 })
						.delay(0.5)
						.union()
						.repeatForever()
				}
				this._tween.start()
				this._starNode = star.node
			}
		}


	}

	stopTween() {
		if (this._tween) {
			this._starNode.opacity = 255
			this._tween.stop()
			this._tween = null
		}
	}



	protected onDisable(): void {
		if (this._tween) {
			this._starNode.opacity = 255
			this._tween.stop();
			this._tween = null
		}

	}





	onDestroy() {
	}
}
