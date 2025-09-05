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
import { HeroModule } from "../../hero/HeroModule";
import { EHeroEventType } from "../../hero/types/EHeroEventType";
import { HeroUtils } from "../../hero/utils/HeroUtils";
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
import { HandBookHeroDetailView } from "../HandBookHeroDetailView";
import { HandBookMagicalDetailView, HandBookMagicalDetailViewData } from "../HandBookMagicDetailView";
import { HandBookItemState } from "../HandBookMainView";
import { HandBookSkinDetailView, HandBookSkinDetailViewData } from "../HandBookSkinDetailView";
import { HandBookStarComp } from "../HandBookStarComp";
import { HandBookSummonerSkinDetailView, HandBookSummonerSkinDetailViewData } from "../HandBookSummonerSkinDetailView";

export interface HandBookItemData {
	type: number;
	code: number;
	subType: number;
	get: boolean;
	// handBookConfig?: HeroHandbookLO
	color: number,
	handBookState: any,
	heroExt?: {
		transformSection: number
	}
}

const { ccclass, property } = cc._decorator;
@ccclass
export class HandBookItemComp extends BaseComponent implements IListItem {
	index: number;
	isSelect?: boolean;

	@property(GameSprite)
	hero_icon: GameSprite = undefined;

	@property(GameSprite)
	hero_iconBg: GameSprite = undefined;

	@property(cc.Label)
	lb_name: cc.Label = undefined;

	@property(GameButton)
	btnGet: GameButton = undefined;

	@property(cc.Label)
	lb_num: cc.Label = undefined;

	@property(GrayEffect)
	private grayEffect: GrayEffect = undefined;

	@property(GrayEffect)
	private btnGrayEffect: GrayEffect = undefined;

	@property(HandBookStarComp)
	heroStarNew: HandBookStarComp = undefined;

	@property(GameSprite)
	professionalIcon: GameSprite = undefined;

	@property(cc.Node)
	animStartPos: cc.Node = undefined;

	@property(cc.Node)
	redPoint: cc.Node = undefined;

	@property(CommonButtonComponent)
	public btn_hasActive: CommonButtonComponent = undefined;

	private _canGetReward = false

	/**武器星级 */
	private _magicStarLevel: number = undefined
	private gameBtn: GameButton = undefined;

	private _data: HandBookItemData = undefined;
	set data(data: HandBookItemData) {
		this._data = data;
		this.removeAllEvent()
		this.updateData()
	}
	get data(): HandBookItemData {
		return this._data;
	}

	public updateData() {
		if (!this.data) return;

		let data = this._data;
		let type = data.type;

		this.redPoint.opacity = 0
		this.heroStarNew.stopTween()
		this.btnGrayEffect.enabled = true

		let needShowStar = true

		this._canGetReward = false

		if (type == EEntityType_Common_Enum.EEntityTypeHero) {
			let ret = this.updateHeroItem();
			this.professionalIcon.node.opacity = 255
			needShowStar = ret.needShowStar
		}
		else if (type == EEntityType_Common_Enum.EEntityTypeHeroArtifact) {
			this.updateToyItem();
			this.professionalIcon.node.opacity = 0
		}
		else if (type == EEntityType_Common_Enum.EEntityTypeMagical) {
			this.updateMagic()
			this.professionalIcon.node.opacity = 0
			if (this._data.color < 6) {
				needShowStar = false
			}
		}
		else if (type == EEntityType_Common_Enum.EEntityTypeDerma) {
			this.updateSkin()
			needShowStar = false
			this.professionalIcon.node.opacity = 0
		}
		else if (type == EEntityType_Common_Enum.EEntityTypeSummonerDerma) {
			this.updateSumoner()
			needShowStar = false
			this.professionalIcon.node.opacity = 0
		}
		this.heroStarNew.node.active = needShowStar
	}


	//英雄
	updateHeroItem() {
		let heroConfig: HeroLO = HeroLO.get(this._data.code)
		this.heroStarNew.data = { starLevel: heroConfig.initStar, forHero: true, isTransform: false };
		let ava = AvatarLO.get(heroConfig.avatarCode)
		this.hero_icon.source = ResPathUtils.getShuzhiPath(ava.avatarFull)
		this.lb_name.string = ava.name;
		this.professionalIcon.source = HANDBOOK_CONFIG[heroConfig.profession].icon
		this.lb_num.string = '+' + (heroConfig.starPoint)

		let maxTransformLevel = HeroModule.Ins.getHeroMaxTransformLevelBySubtype(heroConfig.subType)
		if (maxTransformLevel > 0) {
			let gotLevel = HeroModule.Ins.getHeroTransformMaxGotLevel(heroConfig.subType)
			let section = HeroTransformUtil.getTransformSectionByLevel(gotLevel)
			this.heroStarNew.data = { starLevel: section, forHero: true, isTransform: true, isCanUpStar: false };
		}

		//重新写一下红点
		let moduleColor = ''
		if (!this._data.get) {
			//1.未获得灰置
			moduleColor = '#000000'
			this.grayEffect.enabled = true
		} else {
			///2.获得不灰置
			moduleColor = '#ffffff'
			this.grayEffect.enabled = false
			HeroModule.Ins.addListener(EHeroEventType.HeroStarHandBookPoint, this.updateHeroPointCallBack, this)
			let hasRedPoint = HeroModule.Ins.checkHeroHasPoint(this._data.code)
			let heroConfig = HeroLO.get(this._data.code)
			let hasTransformRedPoint = HeroModule.Ins.checkHandBookTransformReward(heroConfig.subType)
			if (hasRedPoint) {
				//有红点
				//第一次获得,背景灰置
				this.btnGrayEffect.enabled = false

				//可信赖数据(主页面有判断)
				let isFirst = undefined
				if (this._data.handBookState == HandBookItemState.canActive) {
					isFirst = true
				}
				else {
					isFirst = HeroModule.Ins.checkOneHeroIsFirstGetPoint(this._data.code)
				}
				this.redPoint.opacity = 255

				//第一次获得灰置
				if (isFirst) {
					this.grayEffect.enabled = true;
					moduleColor = '#000000'
				} else {
					let maxSatrLevel = heroConfig.initStar - 1
					//比如我找到4星之前领取过，那么，星星显示4到5闪烁
					this.heroStarNew.data = { starLevel: maxSatrLevel, forHero: true, isTransform: false, isCanUpStar: true };
				}
				this._canGetReward = true
			} else if (hasTransformRedPoint > 0) {
				this.btnGrayEffect.enabled = false
				this.redPoint.opacity = 255
				let section = HeroTransformUtil.getTransformSectionByLevel(hasTransformRedPoint)
				this.heroStarNew.data = { starLevel: section - 1, forHero: true, isTransform: true, isCanUpStar: true };
				this._canGetReward = true
			} else {
				//无红点
				//按钮灰置，背景不灰置
				this.btnGrayEffect.enabled = true
			}
		}

		let needShowStar = true
		if (heroConfig.isVoidHero) {
			needShowStar = false
			if (this.btn_hasActive) {
				this.btn_hasActive.node.active = !HeroModule.Ins.checkHeroHasPoint(this._data.code)
			}
		} else {
			if (this.btn_hasActive) {
				this.btn_hasActive.node.active = false
			}
		}


		//背景图
		if (this.grayEffect.enabled) {
			this.hero_iconBg.source = "handBook/ui/ui/yxpf_img_pfdk";///////////////////////灰置
		}
		else {
			let color = heroConfig.color
			if (maxTransformLevel >= 30) {
				color = 7
			}
			this.hero_iconBg.source = "handBook/ui/ui/yxpf_img_pfdk" + color;
		}
		this.hero_icon.node.color = (new cc.Color()).fromHEX(moduleColor)////////////////////////灰置

		return {
			needShowStar: needShowStar
		}
	}
	//风物志
	updateToyItem() {

		let config: HeroArtifactLO = HeroArtifactLO.get(this._data.code);
		this.heroStarNew.data = { starLevel: config.sectionLevel, forHero: true, isTransform: false };
		this.hero_icon.source = ResPathUtils.getShuzhiPath(config.iconBig);
		this.lb_name.string = config.name;
		let moduleColor = ''
		this.lb_num.string = '+' + (config.starPoint)
		if (!this._data.get) {
			moduleColor = '#000000'
			this.grayEffect.enabled = true
		}
		else {
			this.grayEffect.enabled = false
			moduleColor = '#ffffff'

			HeroArtifactModule.Ins.addListener(HeroArtifactEventType.ArtifactStarPoint, this.updateHeroArtifactPointCallBack, this)
			let hasArtifactRedPoint = HeroArtifactModule.Ins.checkArtifactHasPoint(this._data.code);
			if (hasArtifactRedPoint) {
				//第一次获得,背景灰置
				this.btnGrayEffect.enabled = false
				let isFirst = HeroArtifactModule.Ins.checkOneArtifactIsFirstGetPoint(config.subType);
				this.redPoint.opacity = 255

				if (isFirst) {
					this.grayEffect.enabled = true
					moduleColor = '#000000'
				}
				else {
					let maxSatrLevel = config.sectionLevel - 1
					//比如我找到4星之前领取过，那么，星星显示4到5闪烁
					this.heroStarNew.data = { starLevel: maxSatrLevel, forHero: true, isTransform: false, isCanUpStar: true };
				}
			}
			else {
				this.btnGrayEffect.enabled = true
			}
		}

		if (this.grayEffect.enabled) {
			this.hero_iconBg.source = "handBook/ui/ui/yxpf_img_pfdk";
		}
		else {
			let color = config.color
			this.hero_iconBg.source = "handBook/ui/ui/yxpf_img_pfdk" + color;
		}
		//风物志图片颜色
		this.hero_icon.node.color = (new cc.Color()).fromHEX(moduleColor)

	}
	//武器
	updateMagic() {
		let config: MagicalLO = MagicalLO.get(this._data.code);
		this.heroStarNew.data = { starLevel: 0, forHero: true, isTransform: false };
		this._magicStarLevel = 0
		this.hero_icon.source = ResPathUtils.getShuzhiPath(config.icon3);
		this.lb_name.string = config.name;
		let moduleColor = ''
		this.lb_num.string = '+' + config.starPoint
		if (!this._data.get) {
			moduleColor = '#000000'
			this.grayEffect.enabled = true

		}
		else {
			MagicalModule.Ins.addListener(MagicalModuleEventType.MagicStarHandBookPoint, this.updateMagicPointCallBacl, this)
			this.grayEffect.enabled = false
			moduleColor = '#ffffff'
			let hasMagicRedPoint = MagicalModule.Ins.checkMagicHasCanReceive(this._data.code)
			let unUseStar = hasMagicRedPoint[0];
			let showMaxStar = hasMagicRedPoint[1];

			if (unUseStar != 10000) {
				this._magicStarLevel = unUseStar
				//说明有可以领取的
				this.redPoint.opacity = 255
				this.btnGrayEffect.enabled = false
				let isFirst = MagicalModule.Ins.checkMagicIsFirstReceive(this._data.code)
				if (!isFirst) {
					this.grayEffect.enabled = true
					moduleColor = '#000000'
				}
				else {

					//比如我找到4星之前领取过，那么，星星显示4到5闪烁
					if (unUseStar != 0) {
						this.heroStarNew.data = { starLevel: unUseStar - 1, forHero: true, isTransform: false, isCanUpStar: true };
					}
				}
			}
			else {
				this._magicStarLevel = showMaxStar
				this.btnGrayEffect.enabled = true
				this.heroStarNew.data = { starLevel: showMaxStar, forHero: true, isTransform: false };
			}
		}



		if (this.grayEffect.enabled) {
			this.hero_iconBg.source = "handBook/ui/ui/yxpf_img_pfdk";
		}
		else {
			let color = config.color
			this.hero_iconBg.source = "handBook/ui/ui/yxpf_img_pfdk" + color;
		}

		this.hero_icon.node.color = (new cc.Color()).fromHEX(moduleColor)
	}

	//皮肤
	updateSkin() {
		let config = HeroDermaLO.get(this._data.code)
		let ava = AvatarLO.get(this._data.code)
		this.hero_icon.source = ResPathUtils.getShuzhiPath(ava.avatarFull)
		this.lb_name.string = ava.name;
		this.hero_icon.source = ResPathUtils.getShuzhiPath(ava.avatarFull);

		let moduleColor = ''
		this.lb_num.string = '+' + config.starPoint

		if (!this._data.get) {
			moduleColor = '#000000'
			this.grayEffect.enabled = true
		}
		else {
			this.grayEffect.enabled = false
			moduleColor = '#ffffff'
			HeroDermaModule.Ins.addListener(HeroDermaModuleEventType.SkinStarHandBookPoint, this.updateSkinPointCallBack, this)
			let hasArtifactRedPoint = !HeroDermaModule.Ins.checkSkinHasReceive(this._data.code);
			if (hasArtifactRedPoint) {
				//第一次获得,背景灰置
				this.btnGrayEffect.enabled = false
				this.grayEffect.enabled = true
				moduleColor = '#000000'
				this.redPoint.opacity = 255
			}
			else {
				this.btnGrayEffect.enabled = true
			}
		}


		if (this.grayEffect.enabled) {
			this.hero_iconBg.source = "handBook/ui/ui/yxpf_img_pfdk";
		}
		else {
			let color = config.color
			this.hero_iconBg.source = "handBook/ui/ui/yxpf_img_pfdk" + color;
		}
		this.hero_icon.node.color = (new cc.Color()).fromHEX(moduleColor)
	}

	/**主角皮肤 */
	updateSumoner() {
		let config = SummonerDermaLO.get(this._data.code)
		let ava = AvatarLO.get(config.code)
		this.hero_icon.source = ResPathUtils.getShuzhiPath(ava.avatarFull)
		this.lb_name.string = ava.name;
		this.hero_icon.source = ResPathUtils.getShuzhiPath(ava.avatarFull);

		let moduleColor = ''
		this.lb_num.string = '+' + config.starPoint

		if (!this._data.get) {
			moduleColor = '#000000'
			this.grayEffect.enabled = true
		}
		else {
			this.grayEffect.enabled = false
			moduleColor = '#ffffff'
			SummonerSkinModule.Ins.addListener(SummonerModuleEventType.SkinStarHandBookPoint, this.updateSkinPointCallBack_summoner, this)
			let hasArtifactRedPoint = !SummonerSkinModule.Ins.checkSkinHasReceive(this._data.code);
			if (hasArtifactRedPoint) {
				//第一次获得,背景灰置
				this.btnGrayEffect.enabled = false
				this.grayEffect.enabled = true
				moduleColor = '#000000'
				this.redPoint.opacity = 255
			}
			else {
				this.btnGrayEffect.enabled = true
			}
		}


		if (this.grayEffect.enabled) {
			this.hero_iconBg.source = "handBook/ui/ui/yxpf_img_pfdk";
		}
		else {
			let color = config.color
			this.hero_iconBg.source = "handBook/ui/ui/yxpf_img_pfdk" + color;
		}
		this.hero_icon.node.color = (new cc.Color()).fromHEX(moduleColor)

	}


	/**
	 * 图鉴积分领取回调（英雄版）
	 */
	updateHeroPointCallBack(args1, args2) {
		if (!args2 || !args2[0] || !args2[0][0]) {
			return
		}
		let preCode = args2[0][0]
		//避免大范围的更新,我们只更新那一只被我们领取的
		if (this._data.code != preCode) return
		let preData = this._data


		let findCode = HeroModule.Ins.checkOneHeroCanReceivePointCode(preCode)
		let newCode = findCode > 0 ? findCode : preCode

		preData.code = newCode
		//将状态改成以及激活(只要不是可激活就行)
		preData.handBookState = HandBookItemState.actived
		this.data = preData
	}

	/**
	 * 图鉴积分领取回调（卡械版）
	 */
	updateHeroArtifactPointCallBack(args1, args2) {
		if (!args2) {
			return
		}
		let preCode = args2[0][0]
		//避免大范围的更新,我们只更新那一只被我们领取的
		if (this._data.code != preCode) return
		let preData = this._data

		let findCode = HeroArtifactModule.Ins.checkOneArtifactCanReceivePointCode(preCode)

		let newCode = null
		if (findCode) {
			newCode = findCode
		}
		else {
			//没找到的话，显示最大的那个
			let maxSatrLevel = -100
			let preConfig = HeroArtifactLO.get(preCode)
			HeroArtifactModule.Ins.commonInfo.starReceivedList.forEach((value, index) => {
				let reConfig = HeroArtifactLO.get(value);
				if (reConfig.subType == preConfig.subType) {
					//找到之前的，肯定会找到之前的，记录最大星级
					if (reConfig.sectionLevel > maxSatrLevel) {
						maxSatrLevel = reConfig.sectionLevel
						newCode = reConfig.code
					}
				}
			})


		}


		preData.code = newCode
		this.data = preData
	}

	/**图鉴积分领取回调（皮肤版） */
	updateSkinPointCallBack(args1, args2) {
		if (!args2) {
			return
		}

		let preCode = args2[0][0]
		//避免大范围的更新,我们只更新那一只被我们领取的
		if (this._data.code != preCode) return
		let preData = this._data
		this.data = preData
	}

	/**图鉴积分领取回调（皮肤版_主角） */
	updateSkinPointCallBack_summoner(args1, args2) {
		if (!args2) {
			return
		}

		let preCode = args2[0][0]
		//避免大范围的更新,我们只更新那一只被我们领取的
		if (this._data.code != preCode) return
		let preData = this._data
		this.data = preData
	}

	/**图鉴积分领取回调（武器版） */
	updateMagicPointCallBacl(args1, args2) {
		if (!args2) {
			return
		}
		let preCode = args2[0][0]
		//避免大范围的更新,我们只更新那一只被我们领取的
		if (this._data.code != preCode) return
		let preData = this._data
		this.data = preData
	}



	onLoad() {
		this.gameBtn = this.node.getComponent(GameButton);
	}



	onEnable() {
		this.gameBtn.addListener(BtnEventType.OnTouchEnd, this._onClick, this);
		this.btnGet.addListener(BtnEventType.OnTouchTap, this.btnGetTap, this)
	}

	onDisable() {
		this.gameBtn.removeListener(BtnEventType.OnTouchEnd, this._onClick, this);
		this.btnGet.removeListener(BtnEventType.OnTouchTap, this.btnGetTap, this)
		this.removeAllEvent()
		this.redPoint.opacity = 0
	}

	/**移除监听 */
	removeAllEvent() {
		HeroModule.Ins.removeListener(EHeroEventType.HeroStarHandBookPoint, this.updateHeroPointCallBack, this)
		HeroArtifactModule.Ins.removeListener(HeroArtifactEventType.ArtifactStarPoint, this.updateHeroArtifactPointCallBack, this)
		HeroDermaModule.Ins.removeListener(HeroDermaModuleEventType.SkinStarHandBookPoint, this.updateSkinPointCallBack, this)
		MagicalModule.Ins.removeListener(MagicalModuleEventType.MagicStarHandBookPoint, this.updateMagicPointCallBacl, this)
		SummonerSkinModule.Ins.removeListener(SummonerModuleEventType.SkinStarHandBookPoint, this.updateSkinPointCallBack_summoner, this)
	}

	btnGetTap() {

		if (!this._data.get) {

			return
		}

		let playAnimCb = () => {
			let worldPos = this.animStartPos.parent.convertToWorldSpaceAR(this.animStartPos.position);
			let times = this.lb_num.string
			HeroModule.Ins.dispatchEvent(EHeroEventType.PlayHandBookRewardAnim, worldPos, times);
		};

		if (this._data.type == EEntityType_Common_Enum.EEntityTypeHero) {
			if (this._canGetReward) {
				let heroConfig = HeroLO.get(this._data.code)
				let hasTransformRedPoint = HeroModule.Ins.checkHandBookTransformReward(heroConfig.subType)
				let params: any = { code: this._data.code }
				if (hasTransformRedPoint > 0)
					params = { code: this._data.code, transformLevel: hasTransformRedPoint }
				HeroProxy.Ins.GetHeroStarHandBookPointRequest(params, [this._data.code, playAnimCb]);
			}
		}
		else if (this._data.type == EEntityType_Common_Enum.EEntityTypeHeroArtifact) {
			if (HeroArtifactModule.Ins.checkArtifactHasPoint(this._data.code)) {
				HeroArtifactProxy.Ins.GetHeroArtifactStarPointRequest({ code: this._data.code }, [this._data.code, playAnimCb]);
			}
		}
		else if (this._data.type == EEntityType_Common_Enum.EEntityTypeDerma) {
			if (!HeroDermaModule.Ins.checkSkinHasReceive(this._data.code)) {
				HeroDermaProxy.Ins.HeroDermaHandbookActivateRequest({ id: this._data.code }, [this._data.code, playAnimCb])
			}
		}
		else if (this._data.type == EEntityType_Common_Enum.EEntityTypeMagical) {
			if (MagicalModule.Ins.checkOneMagicHasRedPoint(this._data.code)) {
				MagicalProxy.Ins.ActivateMagicalHandbookRequest({ id: this._data.code, starLevel: this._magicStarLevel }, [this._data.code, playAnimCb])
			}
		}
		else if (this._data.type == EEntityType_Common_Enum.EEntityTypeSummonerDerma) {
			if (!SummonerSkinModule.Ins.checkSkinHasReceive(this._data.code)) {
				SummonerDermaProxy.Ins.ActivateSummonerDermaHandbookRequest({ id: this._data.code }, [this._data.code, playAnimCb])
			}
		}
	}



	private _onClick() {
		if (this._data.type == EEntityType_Common_Enum.EEntityTypeHero) {
			UIMgr.Ins.open(HandBookHeroDetailView, UILayerType.View, { code: this._data.code })
		}
		else if (this._data.type == EEntityType_Common_Enum.EEntityTypeHeroArtifact) {
			let curConfig = HeroArtifactLO.get(this._data.code);
			let maxLevel = curConfig.sectionLevel;
			let maxCode = this._data.code
			HeroArtifactLO.store.foreach((key, value) => {
				if (curConfig.subType == value.subType && value.sectionLevel > maxLevel) {
					maxLevel = value.sectionLevel
					maxCode = value.code
				}
			})
			let data: ToyItemData = {
				isHandBook: true,
				//这个code应该传，这个风物志的最大星级
				toyCode: maxCode,
				isUnShowBtn: true
			}
			UIMgr.Ins.open(ToyDetailView, UILayerType.View, data)
		}
		else if (this._data.type == EEntityType_Common_Enum.EEntityTypeDerma) {
			let data: HandBookSkinDetailViewData = {
				skinCode: this._data.code
			}
			UIMgr.Ins.open(HandBookSkinDetailView, UILayerType.View, data)
		}
		else if (this._data.type == EEntityType_Common_Enum.EEntityTypeMagical) {
			let data: HandBookMagicalDetailViewData = {
				magicalCode: this._data.code
			}
			UIMgr.Ins.open(HandBookMagicalDetailView, UILayerType.View, data)
		}
		else if (this._data.type == EEntityType_Common_Enum.EEntityTypeSummonerDerma) {
			let data: HandBookSummonerSkinDetailViewData = {
				skinCode: this._data.code
			}
			UIMgr.Ins.open(HandBookSummonerSkinDetailView, UILayerType.View, data)
		}
	}
}


