/*
 * @Descripttion:
 * @version:
 * @Author: Jopix
 * @Date: 2021-09-14 16:45:10
 * @LastEditors: yf
 * @LastEditTime: 2023-08-21 17:06:03
 */
import { IListItem } from "../../../component/ui/list/ListView";
import { AvatarLO } from "../../../config/AvatarLO";
import { HeroArtifactLO } from "../../../config/HeroArtifactLO";
import { HeroDermaLO } from "../../../config/HeroDermaLO";
import { HeroLO } from "../../../config/HeroLO";
import { MagicalLO } from "../../../config/MagicalLO";
import { SummonerDermaLO } from "../../../config/SummonerDermaLO";
import { HANDBOOK_CONFIG, PROFESSION_CONFIG } from "../../../core/constant/ClientEnum";
import { UIMgr } from "../../../core/manager/UIMgr";
import { ResPathUtils } from "../../../core/utils/ResPathUtils";
import { BaseComponent } from "../../../extension/components/BaseComponent";
import { BtnEventType } from "../../../extension/components/GameBtn/BtnEventType";
import { GrayEffect } from "../../../extension/components/GrayEffect";
import { GameButton } from "../../../extension/game/GameButton";
import { GameSprite } from "../../../extension/game/GameSprite";
import { UILayerType } from "../../../extension/view/types/UILayerType";
import { EEntityType_Common_Enum } from "../../../proxy/proto/CommonProto";
import { HeroArtifactProxy } from "../../../proxy/proxy/HeroArtifactProxy";
import { HeroDermaProxy } from "../../../proxy/proxy/HeroDermaProxy";
import { HeroProxy } from "../../../proxy/proxy/HeroProxy";
import { MagicalProxy } from "../../../proxy/proxy/MagicalProxy";
import { SummonerDermaProxy } from "../../../proxy/proxy/SummonerDermaProxy";
import { CommonButtonComponent } from "../../common/component/CommonButtonComponent";
import { HeroModule } from "../HeroModule";
import { EHeroEventType } from "../types/EHeroEventType";
import { HeroUtils } from "../utils/HeroUtils";
import { HeroTransformUtil } from "../../heroTransform/utils/HeroTransformUtil";
import { HeroArtifactModule } from "../../hero_artifact/HeroArtifactModule";
import { ToyDetailView } from "../../hero_artifact/toySystem/ToyDetailView";
import { ToyItemData } from "../../hero_artifact/toySystem/ToyItemComp";
import { HeroArtifactEventType } from "../../hero_artifact/types/HeroArtifactEventType";
import { HeroDermaModule } from "../../hero_derma/HeroDermaModule";
import { HeroDermaModuleEventType } from "../../hero_derma/types/HeroDermaModuleEventType";
import { MagicalModule } from "../../magical/MagicalModule";
import { MagicalModuleEventType } from "../../magical/types/MagicalModuleEventType";
import { SummonerSkinModule } from "../../summoner/SummonerSkinModule";
import { SummonerModuleEventType } from "../../summoner/types/SummonerModuleEventType";
import { HandBookStarComp } from "../../hand_book/HandBookStarComp";
import { IEntityDataLoader } from "../../../module/common/entites/loader/IEntityDataLoader";
import { EntityActionType } from "../../../module/common/entites/types/EntityActionType";

export interface HeroBagBigItemData {
	loader: IEntityDataLoader;
	type: number;
	code: number;
	star: number;
	subType: number;
	// heroExt?: {
	// 	transformSection: number
	// }
}

const { ccclass, property } = cc._decorator;
@ccclass
export class HeroBagItemTwo extends BaseComponent implements IListItem {
	index: number;
	isSelect?: boolean;

	@property(GameSprite)
	hero_icon: GameSprite = undefined;

	@property(GameSprite)
	hero_iconBg: GameSprite = undefined;

	@property(cc.Label)
	lb_name: cc.Label = undefined;

	@property(GrayEffect)
	private grayEffect: GrayEffect = undefined;

	@property(HandBookStarComp)
	heroStarNew: HandBookStarComp = undefined;

	@property(GameSprite)
	professionalIcon: GameSprite = undefined;

	private _loader?: IEntityDataLoader;

	private _data: HeroBagBigItemData = undefined;
	set data(data: HeroBagBigItemData) {
		console.log("HeroBagItemTwo set data", data)
		this._data = data;
		this._loader = data.loader;
		this.removeAllEvent()
		this.updateData()
	}
	get data(): HeroBagBigItemData {
		return this._data;
	}

	public updateData() {
		if (!this.data) return;

		let data = this._data;
		let type = data.type;

		// this.btnGrayEffect.enabled = true

		let needShowStar = true

		if (type == EEntityType_Common_Enum.EEntityTypeHero) {
			let ret = this.updateHeroItem();
			this.professionalIcon.node.opacity = 255
			needShowStar = ret.needShowStar
		}
	}


	//英雄
	updateHeroItem() {
		let heroConfig: HeroLO = HeroLO.get(this._data.code)
		this.heroStarNew.data = { starLevel: this.data.star, forHero: true, isTransform: false };
		let ava = AvatarLO.get(heroConfig.avatarCode)
		this.hero_icon.source = ResPathUtils.getShuzhiPath(ava.avatarFull)
		// this.hero_icon.trim = true;
		// this.hero_icon.sizeMode = cc.Sprite.SizeMode.CUSTOM;
    	// this.hero_icon
		this.lb_name.string = ava.name;
		this.professionalIcon.source = HANDBOOK_CONFIG[heroConfig.profession].icon

		let maxTransformLevel = HeroModule.Ins.getHeroMaxTransformLevelBySubtype(heroConfig.subType)
		if (maxTransformLevel > 0) {
			let gotLevel = HeroModule.Ins.getHeroTransformMaxGotLevel(heroConfig.subType)
			let section = HeroTransformUtil.getTransformSectionByLevel(gotLevel)
			this.heroStarNew.data = { starLevel: this.data.star, forHero: true, isTransform: true, isCanUpStar: false };
		}

		let needShowStar = true
		if (heroConfig.isVoidHero) {
			needShowStar = false
		} else {
		}


		//背景图
		if (this.grayEffect.enabled) {
			this.hero_iconBg.source = "handBook/ui/ui/yxpf_img_pfdk";
		}
		else {
			let color = heroConfig.color
			if (maxTransformLevel >= 30) {
				color = 7
			}
			this.hero_iconBg.source = "handBook/ui/ui/yxpf_img_pfdk" + color;
		}
		// this.hero_icon.node.color = (new cc.Color()).fromHEX(moduleColor)

		return {
			needShowStar: needShowStar
		}
	}


	onLoad() {

	}

	onTouch() {
		if (this._loader) {
			let worldPos = this.node.parent.convertToWorldSpaceAR(this.node.position);
			this._loader.showDetails(EntityActionType.Detial, new cc.Vec4(worldPos.x, worldPos.y, this.node.width, this.node.height));
		}
	}

	onEnable() {
		this.node.on(cc.Node.EventType.TOUCH_END, this.onTouch, this);
		// this.gameBtn.addListener(BtnEventType.OnTouchEnd, this._onClick, this);
		// this.btnGet.addListener(BtnEventType.OnTouchTap, this.btnGetTap, this)
	}

	onDisable() {
		this.node.off(cc.Node.EventType.TOUCH_END, this.onTouch, this);
		// this.gameBtn.removeListener(BtnEventType.OnTouchEnd, this._onClick, this);
		// this.btnGet.removeListener(BtnEventType.OnTouchTap, this.btnGetTap, this)
		this.removeAllEvent()
		// this.redPoint.opacity = 0
	}

	/**移除监听 */
	removeAllEvent() {

	}

	btnGetTap() {

	}



	private _onClick() {
		// if (this._data.type == EEntityType_Common_Enum.EEntityTypeHero) {
		// 	UIMgr.Ins.open(HandBookHeroDetailView, UILayerType.View, { code: this._data.code })
		// }
	}
}


