/*
 * @Author: yg
 * @Date: 2022/04/19
 * @Description: 英雄主界面item
 */

import { BaseItem } from "../../../component/ui/item/BaseItem";
import { IListItem } from "../../../component/ui/list/ListView";
import { ConstLO } from "../../../config/ConstLO";
import { HeroLO } from "../../../config/HeroLO";
import { HeroUpgradeCostsLO } from "../../../config/HeroUpgradeCostsLO";
import { SummonerUpGradeLO } from "../../../config/SummonerUpGradeLO";
import { SummonerUpSectionLO } from "../../../config/SummonerUpSectionLO";
import { BaseItemType, BTN_COLOR } from "../../../core/constant/ClientEnum";
import { UIMgr } from "../../../core/manager/UIMgr";
import { PopMgr } from "../../../core/popMessage/PopMgr";
import { MsgUtils } from "../../../core/utils/MsgUtils";
import { NumberFormatUtils } from "../../../core/utils/NumberFormatUtils";
import { UnlockMgr } from "../../../core/utils/UnlockMgr";
import { Dictionary } from "../../../extension/basecore/Dictionary";
import { BaseComponent } from "../../../extension/components/BaseComponent";
import { BtnEventType } from "../../../extension/components/GameBtn/BtnEventType";
import { GameButton } from "../../../extension/game/GameButton";
import { GameSpine } from "../../../extension/game/GameSpine";
import { GameSprite } from "../../../extension/game/GameSprite";
import { MathLabel } from "../../../extension/game/MathLabel";
import { RoleSpine, ROLE_ACTION } from "../../../extension/game/RoleSpine";
import { ColorUtils } from "../../../extension/utils/ColorUtils";
import { EaseType } from "../../../extension/view/types/EaseType";
import { UILayerType } from "../../../extension/view/types/UILayerType";
import { EaseUtils } from "../../../extension/view/utils/EaseUtils";
import { EEntityType_Common_Enum, MODULE_Common_Enum } from "../../../proxy/proto/CommonProto";
import { Hero_GameDef_S2C } from "../../../proxy/proto/GameDefProto";
import { HeroUpGradeR_Hero_S2C } from "../../../proxy/proto/HeroProto";
import { UpGradeSummonerR_Summoner_S2C } from "../../../proxy/proto/SummonerProto";
import { HeroProxy } from "../../../proxy/proxy/HeroProxy";
import { SummonerProxy } from "../../../proxy/proxy/SummonerProxy";
import { BagModule } from "../../bag/BagModule";
import { BagModuleEventType } from "../../bag/types/BagModuleEventType";
import { ColorCostBtnComponent } from "../../common/component/ColorCostBtnComponent";
import { EntityDataLoader } from "../../common/entites/EntityDataLoader";
import { HeroDataLoader } from "../../common/entites/loader/HeroDataLoader";
import { CommonEffectUtils } from "../../common/utils/CommonEffectUtils";
import { HeroAltarConfig } from "../../heroAltar/HeroAltarConfig";
import { HeroAltarModule } from "../../heroAltar/HeroAltarModule";
import { HeroTransformModule } from "../../heroTransform/HeroTransformModule";
import { HeroTransformEventType } from "../../heroTransform/types/HeroTransformEventType";
import { HeroArtifactModule } from "../../hero_artifact/HeroArtifactModule";
import { HeroDermaModule } from "../../hero_derma/HeroDermaModule";
import { HorseModule } from "../../horse/HorseModule";
import { HorseEventType } from "../../horse/comp/HorseEventType";
import { MagicalModule } from "../../magical/MagicalModule";
import { PopAttrMgr } from "../../popAttr/PopAttrMgr";
import { RuneModule } from "../../rune/RuneModule";
import { RuneModuleEventType } from "../../rune/types/RuneModuleEventType";
import { SummonerModelHelpComp } from "../../summoner/SummonerModelHelpComp";
import { SummonerModule, SummonerUpLevelLimitHeroNum } from "../../summoner/SummonerModule";
import { SummonerSkinModule } from "../../summoner/SummonerSkinModule";
import { SummonerTittleModule } from "../../summoner/SummonerTittleModule";
import { SummonerUtils } from "../../summoner/utils/SummonerUtils";
import { SummonerMainPanel } from "../../summoner/views/SummonerMainPanel";
import { SummonerUpSectionPanel } from "../../summoner/views/SummonerUpSectionPanel";
import { HeroModule } from "../HeroModule";
import { HeroQuickTrainView } from "../HeroQuickTrainView";
import { HeroStarComponent } from "../HeroStarComponent";
import { HeroUpSectionView, IHeroUpSectionViewData } from "../HeroUpSectionView";
import { EHeroEventType } from "../types/EHeroEventType";
import { PlayerModule } from "../../player/PlayerModule";
import { HeroUtils } from "../utils/HeroUtils";
import { FrameItemComp } from "../../player/FrameItemComp";
import { PlayerHeadDataComponent,PlayerHeadInfo } from "../../player/PlayerHeadDataComponent";

const { ccclass, property } = cc._decorator;

const COLORSCR = {
    1 : "hero/ui/mainView/common_img_jskuang",
    2 : "hero/ui/mainView/common_img_jskuang2",
    3 : "hero/ui/mainView/common_img_jskuang3",
    4 : "hero/ui/mainView/common_img_jskuang4",
    5 : "hero/ui/mainView/common_img_jskuang5",
    6 : "hero/ui/mainView/common_img_jskuang6",
    7 : "hero/ui/mainView/common_img_jskuang7",
};

const COLOR = {
	"2": "#e7ec74", //绿色
	"3": "#84cbe9", //蓝色
	"4": "#f788f0", //紫色
	"5": "#f47a5e", //橙色
	"6": "#ff6f77", //红色
	"7": "#fde963",
};

export interface IHeroMainViewItemData {
	heroInfo?: Hero_GameDef_S2C;
	showBg: boolean;
	lock: boolean;
	isSelf?: boolean;
}

@ccclass
export class HeroMainViewItem extends BaseComponent implements IListItem {
	@property(cc.Node)
	public baseItemNode: cc.Node = undefined;
	@property(cc.Label)
	public heroName: cc.Label = undefined;
	@property(cc.Node)
	public levelBar: cc.Node = undefined;
	@property(MathLabel)
	public levelNum: MathLabel = undefined;
	@property(cc.Label)
	public levelNum2: cc.Label = undefined;
	@property(MathLabel)
	public fightNum: MathLabel = undefined;
	@property(ColorCostBtnComponent)
	public upLevelBtn: ColorCostBtnComponent = undefined;
	@property(GameSprite)
	public itemBg: GameSprite = undefined;
	@property(GameSpine)
	public upSectionEffect: GameSpine = undefined;
	@property(cc.Node)
	public upLevelRed: cc.Node = undefined;
	@property(cc.Node)
	public upStarRed: cc.Node = undefined;
	@property(HeroStarComponent)
	heroStart: HeroStarComponent = undefined;

	// @property(RoleSpine)
	// hero_icon: RoleSpine = undefined;

	@property(GameSprite)
	hero_icon2: GameSprite = undefined;

	@property(cc.Label)
	curLevel_Lb: cc.Label = undefined;

	@property(cc.Label)
	curLevel_Lb_p: cc.Label = undefined;

	@property(cc.Label)
	self_lb: cc.Label = undefined;

	@property(BaseItem)
	top_icon: BaseItem = undefined;

	@property(cc.Node)
	player_head: cc.Node = undefined;

	// @property(cc.Node)
	// public some_bg: cc.Node = undefined;

	@property(GameSprite)
	public img_altar: GameSprite = undefined;

	@property(GameSpine)
	horseLow: GameSpine = null;


	@property(GameSpine)
	horseHight: GameSpine = null;

	private _curUpLevel: number;
	private _curUpCost: number[][];
	private _curSummonerUpLevel: number;

	public index: number;
	private _data: IHeroMainViewItemData;

	// private _baseItem: BaseItem;

	private _levelTween: cc.Tween;
	private _lastLevel: number = null;
	private _lastMaxLevel: number = 0;
	private static readonly BarSize: number = 209;

	public get data(): IHeroMainViewItemData {
		return this._data;
	}

	public set data(data: IHeroMainViewItemData) {
		this.setData(data);
	}

	public setData(data: IHeroMainViewItemData): void {
		if (!data) return;
		this._data = data;
		this.levelNum2.spacingX = 0;

		let heroInfo = data.heroInfo;
		this.hero_icon2.node.active = false;
		if (data.isSelf) {
			// console.log("this.player_head ", this.player_head);
			this.player_head.active = true;
			this.top_icon.node.active = false;
			let curUseFrame = Number(PlayerModule.Ins.playerInfo.frame);
			this.player_head.getChildByName("frameItem").getComponent(FrameItemComp).code = curUseFrame;
			// this.player_head.on(cc.Node.EventType.TOUCH_END, this.onClickHero, this);
			this.player_head.getComponent(PlayerHeadDataComponent).data = {
				baseInfo: PlayerModule.Ins.playerInfo,
				heroList: undefined,
				useAutoCB: (data: PlayerHeadInfo) => {
					this.onClickHero();
				}
			};
			// this.hero_icon2.source = 'hero/ui/mainView/juese_img_wnm'
			//this.itemBg.node.color = new cc.Color().fromHEX("#EBB263");
			this.itemBg.node.getComponent(GameSprite).source = COLORSCR[5];
			//this.itemBg.getMaterial(0).setProperty("brightness", 0.7);

			this.curLevel_Lb_p.node.active = true;
			this.curLevel_Lb.node.active = true;
			// this.hero_icon.node.scale = 0.3;

			this.levelBar.parent.active = true;
			this.upLevelBtn.node.active = true;
			this.heroStart.node.active = false;
			// this.hero_icon.node.active = true;



			// this.hero_icon.qualityLevel = SummonerUtils.getSummonerModelQuality();
			// this.hero_icon.play(ROLE_ACTION.DJ, true);
			// this.hero_icon.source = SummonerUtils.getSummonerSkinPath();
			// HorseModule.Ins.hideSummonerShadow(this.hero_icon, 0, true);

			//this.levelNum2.node.parent.y = -130;
			this.levelNum2.fontSize = 18;
			this.levelNum.node.color = cc.Color.WHITE;
			// this.levelNum2.node.color = (new cc.Color()).fromHEX("#9b9191")
			// this.levelNum2.getComponent(cc.LabelOutline).enabled = true
			this.levelNum.node.active = true;

			// this.upSectionEffect.node.active = false

			let summonerInfo = SummonerModule.Ins.info;
			let section = summonerInfo?.sectionLevel ?? 0;
			let level = summonerInfo?.level ?? 0;

			let maxLevel = SummonerUtils.getSectionMaxLevel(section);
			maxLevel = Math.min(maxLevel, HeroAltarModule.Ins.info.levelMax)

			let damage = SummonerModule.Ins.clickAttack;
			this.heroName.string = i18n`主公${section ? "+" + section : ""}`;
			this.levelNum2.string = `/${maxLevel}`;
			this.levelNum.string = String(level);
			this.curLevel_Lb.string = "Lv."+String(level);
			// this.heroName.node.color = cc.color().fromHEX("#fde963");

			this.self_lb.node.active = true;
			this.self_lb.string = i18n`点击伤害:${damage}`;

			let baseLevel = SummonerUtils.getSectionMaxLevel(section - 1);

			if (this._lastLevel == null) {
				this._lastLevel = level;
				this.levelBar.width = ((level - baseLevel) / (maxLevel - baseLevel)) * HeroMainViewItem.BarSize;
			} else {
				if (this._lastLevel != level || this._lastMaxLevel != maxLevel) {
					//动画
					this._lastLevel = level;
					this._lastMaxLevel = maxLevel;
					this.doLevelTween(level, maxLevel, baseLevel);
				}
			}
			// this.some_bg.active = true;

			this.upSectionEffect.node.active = SummonerUtils.isUpSectionLevel();

			// if (this.upSectionEffect.node.active) {
			//     //满
			//     this.levelNum.node.color = (new cc.Color()).fromHEX("#58f4e7")
			//     this.levelNum2.node.color = (new cc.Color()).fromHEX("#58f4e7")
			// } else {
			//     this.levelNum.node.color = cc.Color.WHITE;
			//     this.levelNum2.node.color = (new cc.Color()).fromHEX("#9b9191")

			// }

			this.updateBtnState();
			this.img_altar.node.active = false
		} else {
			if (heroInfo) {
				this.node.getChildByName("levelBg").active=true;
				this.top_icon.node.active = true;
				this.player_head.active = false;
				this.top_icon.node.on(cc.Node.EventType.TOUCH_END, this.onClickHero, this);
				// this.some_bg.active = true;`
				let loader = EntityDataLoader.Ins.getDataLoader({ type: EEntityType_Common_Enum.EEntityTypeHero, code: heroInfo.code, uuid: heroInfo.uuid, originData: heroInfo });
            	this.top_icon.loader = loader;
				this.top_icon.level.node.active = false;
				console.log("heroInfo  ", heroInfo);
				console.log("heroInfo  loader", loader);

				this.heroStart.node.active = true;
				this.levelBar.parent.active = true;
				this.upLevelBtn.node.active = true;
				// this.hero_icon.node.active = true;
				// this.hero_icon.node.scale = 0.3;
				this.hero_icon2.source = "";
				let heroLoader = EntityDataLoader.Ins.getDataLoader({ type: EEntityType_Common_Enum.EEntityTypeHero, code: heroInfo.code, uuid: heroInfo.uuid }) as HeroDataLoader;
				let renderData = heroLoader.getItemRenderData(BaseItemType.Plus);
				this.heroStart.data = renderData.starInfo;
				this.heroStart.setGap(renderData.starInfo.gap);

				let heroCfg = HeroLO.get(heroInfo.code);
				this.heroName.string = heroLoader.name + HeroUtils.getHeroNameSuffix(heroInfo);
				// this.heroName.node.color = cc.color().fromHEX(COLOR[heroCfg.color] ?? "#ffffff");
				let curLevel = heroInfo.level ?? 0;
				let maxLevel = HeroUtils.getHeroMaxLevel(heroInfo);
				maxLevel = Math.min(maxLevel, HeroAltarModule.Ins.info.levelMax)

				// this.hero_icon.source = heroLoader.model;
				let color = heroLoader.color;
				//this.itemBg.node.color = new cc.Color().fromHEX(HeroUtils.getHeroBgByColor(color));
				this.itemBg.node.getComponent(GameSprite).source = COLORSCR[color];

				let baseLevel = HeroUtils.getMaxLevelBySecLevel(heroInfo.sectionLevel - 1);
				if (this._lastLevel == null) {
					this._lastLevel = curLevel;
					this.levelBar.width = ((curLevel - baseLevel) / (maxLevel - baseLevel)) * HeroMainViewItem.BarSize;
				} else {
					if (this._lastLevel != curLevel || this._lastMaxLevel != maxLevel) {
						//动画
						this._lastLevel = curLevel;
						this._lastMaxLevel = maxLevel;
						this.doLevelTween(curLevel, maxLevel, baseLevel);
					}
				}
				//this.levelNum2.node.parent.y = -130;
				// this.levelNum2.getComponent(cc.LabelOutline).enabled = true
				this.levelNum.node.active = true;
				this.levelNum.value = curLevel;
				this.levelNum.suffix = ``;
				this.levelNum2.fontSize = 18;
				this.levelNum2.string = `/${maxLevel}`;
				this.upSectionEffect.node.active = HeroUtils.isUpSectionLevel(heroInfo);
				this.curLevel_Lb_p.node.active = true;
				this.curLevel_Lb.node.active = true;
				this.curLevel_Lb.string = "Lv."+String(curLevel);

				this.self_lb.node.active = true;
				this.self_lb.string = i18n`战力:${NumberFormatUtils.formatNumStyle1(heroInfo.fightCap)}`;

				// if (this.upSectionEffect.node.active) {
				//     //满
				//     this.levelNum.node.color = (new cc.Color()).fromHEX("#58f4e7")
				//     this.levelNum2.node.color = (new cc.Color()).fromHEX("#58f4e7")
				// } else {
				//     this.levelNum.node.color = cc.Color.WHITE;
				//     this.levelNum2.node.color = (new cc.Color()).fromHEX("#9b9191")

				// }
				// this.fightNum.string = '战力值：' + heroInfo.fightCap;
				NumberFormatUtils.formatNumStyleToMathValue(heroInfo.fightCap, this.fightNum, i18n("战力："));
				this.updateBtnState();
			} else {
				this.upSectionEffect.node.active = false;
				// this.some_bg.active = false;
				this.heroStart.node.active = false;
				this.levelBar.parent.active = false;
				this.upLevelBtn.node.active = false;
				// this.levelNum2.node.parent.y = -65;
				this.heroName.string = "";
				this.levelNum2.fontSize = 24;
				// this.hero_icon.node.active = false;
				// this.levelNum2.node.color = new cc.Color().fromHEX("#2b2e3d");
				this.levelNum2.getComponent(cc.LabelOutline).enabled = false;
				if (data.lock) {
					this.levelNum2.string = i18n("敬请期待");
					this.hero_icon2.source = "hero/ui/mainView/juese_img_wkf"; //灰
				} else {
					this.levelNum2.string = "";
					this.hero_icon2.source = "hero/ui/mainView/juese_img_konwei"; //灰
				}
				//this.itemBg.node.color = new cc.Color().fromHEX("#828282");
				this.itemBg.node.getComponent(GameSprite).source = COLORSCR[1];
				this.player_head.active = false;
				this.top_icon.node.active = false;
				this.levelNum.node.active = false;
				this.curLevel_Lb_p.node.active = false;
				this.curLevel_Lb.node.active = false;
				this.self_lb.node.active = false;
				this.node.getChildByName("levelBg").active=false;
			}

			//this.itemBg.getMaterial(0).setProperty("brightness", 0.5);

			if (this.data.heroInfo) {
				let isAltar = HeroAltarModule.Ins.isAltarHero(this.data.heroInfo.uuid)
				this.img_altar.node.active = isAltar
				this.curLevel_Lb.node.color = isAltar ? ColorUtils.hexToCCColor(0x69ef9b) : cc.Color.WHITE;
			} else {
				this.img_altar.node.active = false
			}
		}
		this.updateRed();
		this._updateHorse();
	}


	private _updateHorse() {
		// let horseCode = HorseModule.Ins.getSummonerHorseCode();
		// if (!this._data.isSelf) {
		// 	horseCode = 0;
		// }
		// else {
		// 	this.horseLow.node.x = this.hero_icon.node.x;
		// 	this.horseLow.node.y = this.hero_icon.node.y;
		// 	this.horseLow.node.scale = this.hero_icon.node.scale;
		// 	this.horseHight.node.x = this.hero_icon.node.x;
		// 	this.horseHight.node.y = this.hero_icon.node.y;
		// 	this.horseHight.node.scale = this.hero_icon.node.scale;
		// }
		HorseModule.Ins.updateHorseModuleByCode(0, this.horseLow, this.horseHight);
	}


	private doLevelTween(level: number, maxLevel: number, baseLevel: number) {
		if (this._levelTween != null) {
			this._levelTween.stop();
			this._levelTween = null;
		}

		// this.levelBar.progress = curLevel / maxLevel;

		let toProgress = ((level - baseLevel) / (maxLevel - baseLevel)) * HeroMainViewItem.BarSize;
		this._levelTween = cc.tween(this.levelBar);
		this._levelTween.to(0.3, { width: toProgress }, EaseUtils.GetEaseData(EaseType.OutCirc));
		this._levelTween.start();
	}

	private updateSummonerUpLevelCost(): void {
		this.upLevelBtn.cost = { type: this._curUpCost[0][0], code: this._curUpCost[0][1], num: this._curUpCost[0][2] };
	}

	private updateBtnState(): void {
		let heroInfo = this.data.heroInfo;
		let yNum = -12.8;
		if (this.data.isSelf) {
			let summonerInfo = SummonerModule.Ins.info;
			let section = summonerInfo?.sectionLevel ?? 0;
			let level = summonerInfo?.level ?? 0;
			if (SummonerUtils.isUpSectionLevel()) {
				this.upLevelBtn.string = i18n("进 阶");
				this._curUpCost = SummonerUtils.getSummonerUpSectionCost(section);
				let enough = EntityDataLoader.Ins.checkEnough(this._curUpCost, false);
				this.upLevelBtn.color = enough ? BTN_COLOR.HERO_YELLOW_2 : BTN_COLOR.HERO_GRAY_2;
				this.updateSummonerUpLevelCost();
			} else {
				let maxLevel = SummonerUtils.getSectionMaxLevel(section);
				let altarMaxLevel = HeroAltarModule.Ins.info.levelMax
				let InitialMaxLevel = HeroAltarModule.Ins.InitialMaxLevel
				if (level >= InitialMaxLevel && !UnlockMgr.Ins.checkPass(MODULE_Common_Enum.HeroAltar, false).allow) {
					this.upLevelBtn.cost = undefined;
					this.upLevelBtn.string = i18n("已满级");
					yNum = 0;
				} else if (level < maxLevel) {
					let trueMaxLevel = SummonerUtils.getTrueMaxLevel(maxLevel).maxLevel;
					let costInfo = SummonerUtils.getCanUpLevelAndCostInfo(level, trueMaxLevel);
					this._curSummonerUpLevel = costInfo.upLevel;
					this._curUpCost = costInfo.cost;
					this.upLevelBtn.string = this._curSummonerUpLevel > 1 ? i18n`升级${this._curSummonerUpLevel}次` : i18n`升级`;
					let enough = EntityDataLoader.Ins.checkEnough(this._curUpCost, false);
					this.upLevelBtn.color = enough && level < trueMaxLevel ? BTN_COLOR.HERO_BLUE_2 : BTN_COLOR.HERO_GRAY_2;
					this.updateSummonerUpLevelCost();
				} else {
					let c = SummonerUpGradeLO.get(level + 1);
					if (!c) {
						this.upLevelBtn.cost = undefined;
						this.upLevelBtn.string = i18n("已满级");
						yNum = 0;
					} else {
						let costInfo = SummonerUtils.getCanUpLevelAndCostInfo(level, altarMaxLevel);
						this._curSummonerUpLevel = costInfo.upLevel;
						this._curUpCost = costInfo.cost;
						this.upLevelBtn.string = this._curSummonerUpLevel > 1 ? i18n`升级${this._curSummonerUpLevel}次` : i18n`升级`;
						let enough = EntityDataLoader.Ins.checkEnough(this._curUpCost, false);
						this.upLevelBtn.color = enough && level < altarMaxLevel ? BTN_COLOR.HERO_BLUE_2 : BTN_COLOR.HERO_GRAY_2;
						this.updateSummonerUpLevelCost();
					}
				}
			}
		} else {
			if (HeroUtils.isUpSectionLevel(heroInfo)) {
				this.upLevelBtn.string = i18n("进 阶");
				this._curUpCost = HeroUtils.getHeroUpSectionCost(heroInfo.sectionLevel);
				let enough = EntityDataLoader.Ins.checkEnough(this._curUpCost, false);
				this.upLevelBtn.color = enough ? BTN_COLOR.HERO_YELLOW_2 : BTN_COLOR.HERO_GRAY_2;
				this.updateCostList();
			} else {
				let maxLevel = HeroUtils.getHeroMaxLevel(heroInfo);
				let InitialMaxLevel = HeroAltarModule.Ins.InitialMaxLevel
				if (heroInfo.level >= InitialMaxLevel && !UnlockMgr.Ins.checkPass(MODULE_Common_Enum.HeroAltar, false).allow) {
					this.upLevelBtn.cost = undefined;
					this.upLevelBtn.string = i18n("已满级");
					yNum = 3;
					this.upLevelBtn.color = BTN_COLOR.HERO_BLUE_2;
				} else if (heroInfo.level < maxLevel) {
					let costInfo = HeroUtils.getCanUpLevelAndCostInfo(heroInfo.level, HeroUtils.getHeroMaxLevelWithMaster(heroInfo));
					this._curUpLevel = costInfo.upLevel;
					this._curUpCost = costInfo.cost;
					this.upLevelBtn.string = this._curUpLevel > 1 ? i18n`升级${this._curUpLevel}次` : i18n`升级`;
					let enough = EntityDataLoader.Ins.checkEnough(this._curUpCost, false);
					this.upLevelBtn.color = enough ? BTN_COLOR.HERO_BLUE_2 : BTN_COLOR.HERO_GRAY_2;
					this.updateCostList();
				} else {
					let theoryMaxLevel = HeroAltarConfig.Ins.theoryMaxLevel
					let c = HeroUpgradeCostsLO.get(heroInfo.level);
					if (c && heroInfo.level < theoryMaxLevel) {
						//祭坛突破
						let costInfo = HeroUtils.getCanUpLevelAndCostInfo(heroInfo.level, theoryMaxLevel);
						this._curUpLevel = costInfo.upLevel;
						this._curUpCost = costInfo.cost;
						this.upLevelBtn.string = this._curUpLevel > 1 ? i18n`升级${this._curUpLevel}次` : i18n`升级`;
						let enough = EntityDataLoader.Ins.checkEnough(this._curUpCost, false);
						this.upLevelBtn.color = enough ? BTN_COLOR.HERO_BLUE_2 : BTN_COLOR.HERO_GRAY_2;
						this.updateCostList();
					} else {
						this.upLevelBtn.cost = undefined;
						this.upLevelBtn.string = i18n("已满级");
						yNum = 3;
						this.upLevelBtn.color = BTN_COLOR.HERO_BLUE_2;
					}
				}
			}
		}
		// this.upLevelBtn.label.node.y = yNum;
	}

	private updateCostList(): void {
		this.upLevelBtn.cost = { type: this._curUpCost[0][0], code: this._curUpCost[0][1], num: this._curUpCost[0][2] };
	}

	public onEnable(): void {
		this.upLevelBtn.addListener(BtnEventType.OnTouchTap, this.onUpLevelBtnClick, this);
		this.baseItemNode.getComponent(GameButton).addListener(BtnEventType.OnTouchTap, this.onClickHero, this);

		this.itemBg.node.on(cc.Node.EventType.TOUCH_END, this.onClickHero, this);

		this.upLevelBtn.fixStyle = true;
		BagModule.Ins.addListener(BagModuleEventType.Update, this.updateRed, this);
		HeroModule.Ins.addListener(EHeroEventType.OnFormationHeroInfoUpdate, this.updateRed, this);
		RuneModule.Ins.addListener(RuneModuleEventType.RuneListUpdate, this.updateRed, this);
		RuneModule.Ins.addListener(RuneModuleEventType.RuneCombineSkipUpdate, this.updateRed, this);
		HeroTransformModule.Ins.addListener(HeroTransformEventType.UpdateTransformHeroInfo, this.updateRed, this);
		HorseModule.Ins.addListener(HorseEventType.horseUpdate, this.updateRed, this);
		HorseModule.Ins.addListener(HorseEventType.summonerWear, this._horseSummonerWaer, this);

		// if (this.hero_icon) {
			// let comp123 = this.hero_icon.getComponent(SummonerModelHelpComp) ?? this.hero_icon.addComponent(SummonerModelHelpComp);
		// }

	}

	public onDisable(): void {
		this.upLevelBtn.removeListener(BtnEventType.OnTouchTap, this.onUpLevelBtnClick, this);
		this.baseItemNode.getComponent(GameButton).removeListener(BtnEventType.OnTouchTap, this.onClickHero, this);
		this.itemBg.node.off(cc.Node.EventType.TOUCH_END, this.onClickHero, this);

		BagModule.Ins.removeListener(BagModuleEventType.Update, this.updateRed, this);
		HeroModule.Ins.removeListener(EHeroEventType.OnFormationHeroInfoUpdate, this.updateRed, this);
		RuneModule.Ins.removeListener(RuneModuleEventType.RuneListUpdate, this.updateRed, this);
		RuneModule.Ins.removeListener(RuneModuleEventType.RuneCombineSkipUpdate, this.updateRed, this);
		HeroTransformModule.Ins.removeListener(HeroTransformEventType.UpdateTransformHeroInfo, this.updateRed, this);
		HorseModule.Ins.removeListener(HorseEventType.horseUpdate, this.updateRed, this);
		HorseModule.Ins.removeListener(HorseEventType.summonerWear, this._horseSummonerWaer, this);


		if (this._levelTween != null) {
			this._levelTween.stop();
			this._levelTween = null;
		}
	}

	private _horseSummonerWaer() {
		this._updateHorse();
		this.updateRed();
	}

	private onUpLevelBtnClick(): void {
		if (this.data.isSelf) {
			this.onClickPlayerUpLevelBtn();
		} else {
			if (HeroAltarModule.Ins.isAltarHero(this.data.heroInfo.uuid)) {
				PopMgr.Ins.show(i18n`共鸣队士不可升级`)
				return
			}

			if (HeroModule.Ins.isHeroInResetState(this.data.heroInfo.uuid)) {
				return;
			}

			if (HeroUtils.isUpSectionLevel(this.data.heroInfo)) {
				let data: IHeroUpSectionViewData = {
					heroPB: this.data.heroInfo,
				};
				UIMgr.Ins.open(HeroUpSectionView, UILayerType.View, [data]);
			} else {
				let upFunc = () => {
					if (EntityDataLoader.Ins.checkEnough(this._curUpCost, true)) {
						let upLevel = this._curUpLevel;
						let showCost = this._curUpCost[0];
						let btn = this.upLevelBtn.costNum as MathLabel;
						showCost[2] = btn.value;
						let suffix = btn.suffix;
						HeroProxy.Ins.HeroUpGradeRequest({ uuid: this.data.heroInfo.uuid, num: upLevel }, [
							(s2c: HeroUpGradeR_Hero_S2C) => {
								if (!s2c.err) {
									CommonEffectUtils.playLevelUpEffect(upLevel);

									let pos = this.upLevelBtn.node.convertToWorldSpaceAR(cc.Vec3.ZERO);
									PopAttrMgr.Ins.showCostTips(showCost, suffix, pos);

									let heroCfg = HeroLO.get(this.data.heroInfo.code);
									let curAllAttrs: number[][] = [].concat(JSON.parse(heroCfg.upAttr));
									curAllAttrs.forEach((attrCfg) => {
										let attrValue = attrCfg[1] * upLevel;
										if (attrValue > 0) {
											PopAttrMgr.Ins.showAttrTips(attrCfg[0], attrValue, pos);
										}
									});
								}
							},
						]);
					}
				}
				if (this.data.heroInfo.level < HeroUtils.heroMaxLevel) {
					if (HeroUtils.checkCanUpLevelWithMaster(this.data.heroInfo)) {
						upFunc()
					} else {
						PopMgr.Ins.show(i18n("队士等级不能高于主公等级"));
					}
				} else {
					let summonerLevel = SummonerModule.Ins.info?.level ?? 0;
					if (this.data.heroInfo.level >= summonerLevel) {
						PopMgr.Ins.show(i18n("队士等级不能高于主公等级"));
					} else {
						upFunc()
					}
				}
			}
		}
	}

	private onClickPlayerUpLevelBtn(): void {
		let summonerLevel = SummonerModule.Ins.info?.level ?? 0;

		if (SummonerUtils.isUpSectionLevel()) {
			UIMgr.Ins.open(SummonerUpSectionPanel, UILayerType.View);
		} else {
			let upFunc = () => {
				if (EntityDataLoader.Ins.checkEnough(this._curUpCost, true)) {
					let upLevel = this._curSummonerUpLevel;
					let showCost = this._curUpCost[0];
					let btn = this.upLevelBtn.costNum as MathLabel;
					showCost[2] = btn.value;
					let suffix = btn.suffix;

					let summonerInfo = SummonerModule.Ins.info;
					let section = summonerInfo.sectionLevel ?? 0;
					let curLevel = summonerInfo.level ?? 0;
					let originAllAttrs: Dictionary<number, number> = new Dictionary<number, number>();

					(<number[][]>JSON.parse(SummonerUpGradeLO.get(curLevel).attr))?.forEach((attr: [number, number]) => {
						originAllAttrs.add(attr[0], attr[1]);
					});
					(<number[][]>JSON.parse(SummonerUpSectionLO.get(section).attr))?.forEach((attr: [number, number]) => {
						originAllAttrs.add(attr[0], attr[1]);
					});

					SummonerProxy.Ins.UpGradeSummonerRequest({ num: upLevel }, [
						(s2c: UpGradeSummonerR_Summoner_S2C) => {
							if (!s2c.err) {
								CommonEffectUtils.playLevelUpEffect(upLevel);

								let pos = this.upLevelBtn.node.convertToWorldSpaceAR(cc.Vec3.ZERO);
								PopAttrMgr.Ins.showCostTips(showCost, suffix, pos);

								let summonerInfo = SummonerModule.Ins.info;
								let section = summonerInfo.sectionLevel ?? 0;
								let curLevel = summonerInfo.level ?? 0;
								let curAllAttrs: number[][] = [].concat(JSON.parse(SummonerUpGradeLO.get(curLevel).attr)).concat(JSON.parse(SummonerUpSectionLO.get(section).attr));
								curAllAttrs.forEach((attr: [number, number], index: number) => {
									if (!originAllAttrs.contains(attr[0]) || (originAllAttrs.contains(attr[0]) && attr[1] - originAllAttrs.getValue(attr[0]) > 0)) {
										let attrValue = attr[1] - originAllAttrs.getValue(attr[0]);
										if (attrValue > 0) {
											PopAttrMgr.Ins.showAttrTips(attr[0], attrValue, pos);
										}
									}
								});
							}
						},
					]);
				}
			}
			if (summonerLevel < SummonerUtils.summonerMaxLevel) {
				let section = SummonerModule.Ins.info?.sectionLevel ?? 0;
				let secMaxLevel = SummonerUtils.getSectionMaxLevel(section);
				let { maxLevel: trueMaxLevel, limit } = SummonerUtils.getTrueMaxLevel(secMaxLevel);
				if (summonerLevel < trueMaxLevel) {
					upFunc()
				} else {
					if (summonerLevel >= HeroAltarModule.Ins.info.levelMax) {
						let AltarHeroHeroMaxLevel = JSON.parse(ConstLO.get(`AltarHeroHeroMaxLevel`).constValue)
						PopMgr.Ins.show(i18n(`每个5改的队士可以提升50级${AltarHeroHeroMaxLevel}等级上限，请提升队员特训等级`));
					} else {
						PopMgr.Ins.show(i18n`需要背包中${SummonerUpLevelLimitHeroNum}个队士达到${limit}级`);
					}
				}
			} else {
				PopMgr.Ins.show(i18n("主公已满级，无法继续升级"));
			}
		}
	}

	private onClickHero(): void {
		if (this.data.isSelf) {
			UIMgr.Ins.open(SummonerMainPanel, UILayerType.View);
		} else {
			if (this.data.heroInfo) {
				UIMgr.Ins.open(HeroQuickTrainView, UILayerType.View, { hero: this.data.heroInfo });
			} else if (this.data.lock) {
				MsgUtils.Ins.addMidMsg(i18n("敬请期待更多位置"));
			} else {
				if (HeroModule.Ins.checkPutOnHero) {
					// UIMgr.Ins.open(HeroFormationView, UILayerType.View);
				} else {
					MsgUtils.Ins.addMidMsg(i18n("请去获取队士后再前来布阵"));
				}
			}
		}
	}

	private updateRed(): void {
		let heroInfo = this.data.heroInfo;
		if (this.data.isSelf) {
			this.upLevelRed.active = SummonerModule.Ins.checkCanUpLevelOrUpSection();
			if (SummonerModule.Ins.checkDestinyActive()
				|| SummonerSkinModule.Ins.skinCanActRedPoint()
				|| SummonerTittleModule.Ins.tittleCanActRedPoint()
				|| HorseModule.Ins.summonerHaveRed()) {
				this.upStarRed.active = true;
			}
			else {
				this.upStarRed.active = false;
			}
		} else {
			if (heroInfo) {
				this.upLevelRed.active = HeroModule.Ins.isHeroCanUpLevelOrUpSection(heroInfo);

				let config = HeroLO.get(this.data.heroInfo.code);
				let starRed = !config.isVoidHero && HeroModule.Ins.isHeroCanUpStar(heroInfo);
				if (!starRed) starRed = RuneModule.Ins.checkOneHeroHaveRuneCanUp(heroInfo.uuid);
				if (!starRed) starRed = HeroDermaModule.Ins.isHeroCanActiveSkin(heroInfo.code);
				if (!starRed) starRed = HeroDermaModule.Ins.isHeroHaveSkinCanUoLevel(heroInfo.code);

				if (!starRed) starRed = RuneModule.Ins.checkRuneCombineRed();
				if (!starRed) starRed = HeroTransformModule.Ins.isHeroCanChooseTalent(heroInfo.uuid);
				if (!starRed) starRed = config.isVoidHero && !this.data.heroInfo.boundHeroUuid;
				if (!starRed) {
					let ar = HeroArtifactModule.Ins.getHeroArtifact(heroInfo.uuid);
					if (ar) {
						starRed = HeroArtifactModule.Ins.checkToyCanBatizeUpLevel(ar.uuid);
					}
				}
				if (!starRed) {
					starRed = HorseModule.Ins.checkHeroEquipHorseHaveRed(heroInfo.uuid);
				}

				if (!starRed) {
					starRed = MagicalModule.Ins.isHeroWearMagiclCanAwake(heroInfo.uuid);
				}

				this.upStarRed.active = starRed;
			} else {
				this.upLevelRed.active = false;
				this.upStarRed.active = false;
			}
		}
	}
}
