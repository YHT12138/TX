/*
 * @Author: yg
 * @Date: 2022/08/30
 * @Description: 主公升级子界面
 */

import { ListView } from "../../../component/ui/list/ListView";
import { ConstLO } from "../../../config/ConstLO";
import { SummonerUpGradeLO } from "../../../config/SummonerUpGradeLO";
import { SummonerUpSectionLO } from "../../../config/SummonerUpSectionLO";
import { UnlockLO } from "../../../config/UnlockLO";
import { BTN_COLOR } from "../../../core/constant/ClientEnum";
import { UIMgr } from "../../../core/manager/UIMgr";
import { PopMgr } from "../../../core/popMessage/PopMgr";
import { UnlockMgr } from "../../../core/utils/UnlockMgr";
import { BaseView } from "../../../core/view/compoment/BaseView";
import { Dictionary } from "../../../extension/basecore/Dictionary";
import { RefClass } from "../../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../../extension/components/GameBtn/BtnEventType";
import { GameSpine } from "../../../extension/game/GameSpine";
import { GameSprite } from "../../../extension/game/GameSprite";
import { MathLabel } from "../../../extension/game/MathLabel";
import { ROLE_ACTION } from "../../../extension/game/RoleSpine";
import { UILayerType } from "../../../extension/view/types/UILayerType";
import { MODULE_Common_Enum, UnlockType_Common_Enum } from "../../../proxy/proto/CommonProto";
import { UpGradeSummonerR_Summoner_S2C } from "../../../proxy/proto/SummonerProto";
import { SummonerProxy } from "../../../proxy/proxy/SummonerProxy";
import { ColorCostBtnComponent } from "../../common/component/ColorCostBtnComponent";
import { CommonButtonComponent } from "../../common/component/CommonButtonComponent";
import { HeroAttrItemComponent, IHeroAttrItemComponentData } from "../../common/component/HeroAttrItemComponent";
import { EntityDataLoader } from "../../common/entites/EntityDataLoader";
import { CommonEffectUtils } from "../../common/utils/CommonEffectUtils";
import { HangUpModule } from "../../hangup/HangUpModule";
import { HeroAltarModule } from "../../heroAltar/HeroAltarModule";
import { HorseEventType } from "../../horse/comp/HorseEventType";
import { HorseSummonerItemComp } from "../../horse/comp/HorseSummonerItemComp";
import { HorseModule } from "../../horse/HorseModule";
import { HorseView } from "../../horse/HorseView";
import { NoticeMgr } from "../../notice/NoticeMgr";
import { NoticeType } from "../../notice/NoticeType";
import { PopAttrMgr } from "../../popAttr/PopAttrMgr";
import { SummonerSkillSetComponent } from "../components/SummonerSkillSetComponent";
import { SummonerModule, SummonerUpLevelLimitHeroNum } from "../SummonerModule";
import { SummonerModuleEventType } from "../types/SummonerModuleEventType";
import { SummonerUtils } from "../utils/SummonerUtils";
import { SummonerBattleSkillSetPanel } from "../views/SummonerBattleSkillSetPanel";
import { SummonerUpSectionPanel } from "../views/SummonerUpSectionPanel";
import { SummonerSkinSubView } from "./SummonerSkinSubView";
import { SummonerTitleView } from "./SummonerTitleView";

export interface ISummonerUpLevelSubViewData {

}

@RefClass
export class SummonerUpLevelSubView extends BaseView {
	private _horseSummonerItem: HorseSummonerItemComp;

	private _summonerLevel: cc.Label;
	private _normalAttrList: ListView;
	private _upLevelBtn: ColorCostBtnComponent;
	private _maxLevelTips: cc.Label;
	private _sectionGroup: cc.Node;
	private _summonerSection: cc.Label;
	private _damageNum: cc.Label;
	private _skillSetGroup: cc.Node;
	private _specialattrList: ListView;
	private _summonerSkillSetComponent: SummonerSkillSetComponent;
	private _skillSetBtn: CommonButtonComponent;
	private _titleBtn: CommonButtonComponent;
	private _horseBtn: CommonButtonComponent;
	private _damageBg: GameSprite;

	private _cantOperateTipsGroup: cc.Node;
	private _cantOperateTips: cc.RichText;

	private _skinBtn: CommonButtonComponent;


	private _curUpLevelNum: number;
	private _curUpLevelCost: number[][];

	public constructor() {
		super();
		this.skinName = "summoner/prefabs/subViews/summonerUpLevelSubView";
	}

	public init(root: cc.Node): void {
		super.init(root, false);
		this._horseSummonerItem = this.ResBase.getComponent("horseSummonerItem", HorseSummonerItemComp);

		this._summonerLevel = this.ResBase.getComponent("summonerLevel", cc.Label);
		this._normalAttrList = this.ResBase.getComponent("normalAttrList", ListView);
		this._normalAttrList.setItemComponent(HeroAttrItemComponent);
		this._upLevelBtn = this.ResBase.getComponent("upLevelBtn", ColorCostBtnComponent);
		this._maxLevelTips = this.ResBase.getComponent("maxLevelTips", cc.Label);
		this._sectionGroup = this.ResBase.getNode("sectionGroup");
		this._summonerSection = this.ResBase.getComponent("summonerSection", cc.Label);
		this._damageNum = this.ResBase.getComponent("damageNum", cc.Label);
		this._skillSetGroup = this.ResBase.getNode("skillSetGroup");
		this._specialattrList = this.ResBase.getComponent("specialattrList", ListView);
		this._specialattrList.setItemComponent(HeroAttrItemComponent);
		this._summonerSkillSetComponent = this.ResBase.getComponent("summonerSkillSetComponent", SummonerSkillSetComponent);
		this._summonerSkillSetComponent.canSelectSkill = false;
		this._skillSetBtn = this.ResBase.getComponent("skillSetBtn", CommonButtonComponent);
		this._skinBtn = this.ResBase.getComponent("skinBtn", CommonButtonComponent);
		this._cantOperateTipsGroup = this.ResBase.getNode("cantOperateTipsGroup");
		this._cantOperateTips = this.ResBase.getComponent("cantOperateTips", cc.RichText);
		this._titleBtn = this.ResBase.getComponent("titleBtn", CommonButtonComponent);
		this._horseBtn = this.ResBase.getComponent("horseBtn", CommonButtonComponent);
		this._damageBg = this.ResBase.getComponent("damageBg", GameSprite);

		this.updateModel()
	}

	protected addEvents(): void {
		super.addEvents();
		this._upLevelBtn.addListener(BtnEventType.OnTouchTap, this._onUpLevelBtnClick, this);
		this._skillSetBtn.addListener(BtnEventType.OnTouchTap, this._onSkillSetBtnClick, this);
		this._skinBtn.addListener(BtnEventType.OnTouchTap, this.openSkinView, this)
		NoticeMgr.Ins.addNoticeListener(NoticeType.Summoner_Skin, this._skinBtn.node)
		SummonerModule.Ins.addListener(SummonerModuleEventType.SummonerInfoUpdate, this._onSummonerInfoUpdate, this);
		this._titleBtn.addListener(BtnEventType.OnTouchEnd, this.openTitleView, this);
		this._horseBtn.addListener(BtnEventType.OnTouchEnd, this._openHorseView, this);
		HorseModule.Ins.addListener(HorseEventType.horseUpdate, this._updateHorseBtnRed, this);
		HorseModule.Ins.addListener(HorseEventType.summonerWear, this._horseWear, this);


		NoticeMgr.Ins.addNoticeListener(NoticeType.Summoner_Tittle, this._titleBtn.node)
	}

	protected removeEvents(): void {
		super.removeEvents();
		this._upLevelBtn.removeListener(BtnEventType.OnTouchTap, this._onUpLevelBtnClick, this);
		this._skillSetBtn.removeListener(BtnEventType.OnTouchTap, this._onSkillSetBtnClick, this);
		this._skinBtn.removeListener(BtnEventType.OnTouchTap, this.openSkinView, this)
		NoticeMgr.Ins.removeNoticeListener(NoticeType.Summoner_Skin)
		this._titleBtn.removeListener(BtnEventType.OnTouchEnd, this.openTitleView, this);
		this._horseBtn.removeListener(BtnEventType.OnTouchEnd, this._openHorseView, this);
		HorseModule.Ins.removeListener(HorseEventType.horseUpdate, this._updateHorseBtnRed, this);
		HorseModule.Ins.removeListener(HorseEventType.summonerWear, this._horseWear, this);
		NoticeMgr.Ins.removeNoticeListener(NoticeType.Summoner_Tittle)

		SummonerModule.Ins.removeListener(SummonerModuleEventType.SummonerInfoUpdate, this._onSummonerInfoUpdate, this);
	}

	private _updateHorseBtn() {
		if (UnlockMgr.Ins.checkPass(MODULE_Common_Enum.Vehicle, false).allow) {
			this._horseBtn.node.active = true;
			this._updateHorseBtnRed();
		}
		else {
			this._horseBtn.node.active = false;
		}
	}

	private _horseWear() {
		this._updateHorseBtnRed();
		this.updateModel();
	}

	private _updateHorseBtnRed() {
		if (HorseModule.Ins.summonerHaveRed()) {
			NoticeMgr.Ins.addNoticeImg(this._horseBtn.node);
		}
		else {
			NoticeMgr.Ins.removeNoticeImg(this._horseBtn.node);
		}

	}
	private _openHorseView() {
		UIMgr.Ins.open(HorseView, UILayerType.View, { isSummoner: true })
	}

	private openTitleView() {
		if (UnlockMgr.Ins.checkPass(MODULE_Common_Enum.Title).allow) {
			UIMgr.Ins.open(SummonerTitleView, UILayerType.View)
		}
	}

	/**更新模型 */
	private updateModel() {
		let code = HorseModule.Ins.getSummonerHorseCode();
		this._horseSummonerItem.setData(code);
		this._horseSummonerItem.node.scale = 0.8;
		this._horseSummonerItem.node.y = 30;

	}

	public updateView(arg?: ISummonerUpLevelSubViewData): void {
		super.updateView(arg);
		this._summonerSkillSetComponent.refresh();
		this._updateSummonerInfo();
		this._updateSkillSetGroup();
		this._updateUpLevelBtnState();
		// 2024年8月13日 屏蔽称号按钮
		//this._titleBtn.node.active = UnlockMgr.Ins.checkPass(MODULE_Common_Enum.Title, false).allow;
		this._titleBtn.node.active = false;
		
		this._updateHorseBtn();
	}

	private _updateSummonerInfo(): void {
		let summonerInfo = SummonerModule.Ins.info;
		let section = summonerInfo.sectionLevel ?? 0;
		let curLevel = summonerInfo.level ?? 0;
		this._summonerLevel.string = `${curLevel}`;
		this._sectionGroup.active = !!section;
		if (this._sectionGroup.active) {
			this._summonerSection.string = `+${section}`;
		}
		this._damageNum.string = i18n`${SummonerModule.Ins.clickAttack}`;
		// 属性，从升级表和进阶表读
		let attrListData: IHeroAttrItemComponentData[] = [];
		let allAttrs: number[][] = [].concat(JSON.parse(SummonerUpGradeLO.get(curLevel).attr)).concat(JSON.parse(SummonerUpSectionLO.get(section).attr));
		allAttrs.forEach((attr) => {
			let [type, value] = attr;
			attrListData.push({ type: type, value: value, showBackgroung: attrListData.length % 2 == 1 });//, valuePrefix: "+"
		});
		if (this._isDestinyShow()) {
			this._damageBg.source = "summoner/ui/auto/attrbg_sp.png";
			this._normalAttrList.node.active = false;
			this._specialattrList.dataProvider = attrListData;
		} else {
			this._damageBg.source = "summoner/ui/auto/attrbg_normal.png";
			this._normalAttrList.node.active = true;
			this._normalAttrList.dataProvider = attrListData;
		}
	}

	private _updateSkillSetGroup(): void {
		if (this._isDestinyShow()) {
			this._skillSetGroup.active = true;
			let canOperate = SummonerUtils.isCanOperateBattleSkill();
			this._cantOperateTipsGroup.active = !canOperate;
			let unlockCfg = UnlockLO.get(MODULE_Common_Enum.SummonerDestiny);
			let condition: number[] = JSON.parse(unlockCfg.condition);
			if (condition[0] == UnlockType_Common_Enum.HangUpSection) {
				let unlockId = condition[1];
				this._cantOperateTips.string = i18n`通关<color=#F22C2C>${unlockId}关</c>，激活<color=#30CED0>集训手册</c>技能后解锁`;
			}
			this._skillSetBtn.node.active = canOperate;
		} else {
			this._skillSetGroup.active = false;
			this._skillSetBtn.node.active = false;
		}
	}

	private _updateUpLevelBtnState(): void {
		let summonerInfo = SummonerModule.Ins.info;
		let section = summonerInfo.sectionLevel ?? 0;
		let curLevel = summonerInfo.level ?? 0;
		this._upLevelBtn.node.active = true;
		this._maxLevelTips.node.active = false;
		if (SummonerUtils.isUpSectionLevel()) {
			this._upLevelBtn.string = i18n("进阶");
			this._curUpLevelCost = SummonerUtils.getSummonerUpSectionCost(section);
			let enough = EntityDataLoader.Ins.checkEnough(this._curUpLevelCost, false);
			this._upLevelBtn.color = enough ? BTN_COLOR.HERO_YELLOW : BTN_COLOR.HERO_BLUE;
			this.updateUpLevelCost();
		} else {
			let maxLevel = SummonerUtils.getSectionMaxLevel(section);
			let InitialMaxLevel = HeroAltarModule.Ins.InitialMaxLevel
			if (curLevel < maxLevel) {
				if (curLevel >= InitialMaxLevel) {
					if (UnlockMgr.Ins.checkPass(MODULE_Common_Enum.HeroAltar, false).allow) {
						let trueMaxLevel = SummonerUtils.getTrueMaxLevel(maxLevel).maxLevel;
						let costInfo = SummonerUtils.getCanUpLevelAndCostInfo(curLevel, trueMaxLevel);
						this._curUpLevelNum = costInfo.upLevel;
						this._curUpLevelCost = costInfo.cost;
						this._upLevelBtn.string = i18n`升${this._curUpLevelNum > 1 ? this._curUpLevelNum : ""}级`;
						let enough = EntityDataLoader.Ins.checkEnough(this._curUpLevelCost, false);
						this._upLevelBtn.color = enough && curLevel < trueMaxLevel ? BTN_COLOR.YELLOW : BTN_COLOR.HERO_BLUE;
						this.updateUpLevelCost();
					} else {
						this._upLevelBtn.node.active = false;
						this._maxLevelTips.node.active = true;
					}
				} else {
					let trueMaxLevel = SummonerUtils.getTrueMaxLevel(maxLevel).maxLevel;
					let costInfo = SummonerUtils.getCanUpLevelAndCostInfo(curLevel, trueMaxLevel);
					this._curUpLevelNum = costInfo.upLevel;
					this._curUpLevelCost = costInfo.cost;
					this._upLevelBtn.string = i18n`升${this._curUpLevelNum > 1 ? this._curUpLevelNum : ""}级`;
					let enough = EntityDataLoader.Ins.checkEnough(this._curUpLevelCost, false);
					this._upLevelBtn.color = enough && curLevel < trueMaxLevel ? BTN_COLOR.YELLOW : BTN_COLOR.HERO_BLUE;
					this.updateUpLevelCost();
				}
			} else {
				this._upLevelBtn.node.active = false;
				this._maxLevelTips.node.active = true;
			}
		}
	}

	private updateUpLevelCost(): void {
		this._upLevelBtn.cost = { type: this._curUpLevelCost[0][0], code: this._curUpLevelCost[0][1], num: this._curUpLevelCost[0][2] };
	}

	private _isDestinyShow(): boolean {
		let unlockId = +ConstLO.get('DestinyShowUnlock').constValue;
		let curId = HangUpModule.Ins.challengeInfo?.sectionId ?? 0;
		return curId > unlockId;
	}

	private _onSummonerInfoUpdate(): void {
		this._updateSummonerInfo();
		this._updateSkillSetGroup();
		this._updateUpLevelBtnState();
		this.updateModel();
	}

	private _onUpLevelBtnClick(): void {
		if (SummonerUtils.isUpSectionLevel()) {
			UIMgr.Ins.open(SummonerUpSectionPanel, UILayerType.View);
		} else {
			let summonerLevel = SummonerModule.Ins.info?.level ?? 0;
			if (summonerLevel < SummonerUtils.summonerMaxLevel) {
				let section = SummonerModule.Ins.info?.sectionLevel ?? 0;
				let secMaxLevel = SummonerUtils.getSectionMaxLevel(section);
				let InitialMaxLevel = HeroAltarModule.Ins.InitialMaxLevel
				let { maxLevel: trueMaxLevel, limit } = SummonerUtils.getTrueMaxLevel(secMaxLevel);

				if (summonerLevel >= InitialMaxLevel && !UnlockMgr.Ins.checkPass(MODULE_Common_Enum.HeroAltar, false).allow) {
					PopMgr.Ins.show(i18n("已满级"));
					return
				}
				if (summonerLevel < trueMaxLevel) {
					if (EntityDataLoader.Ins.checkEnough(this._curUpLevelCost, true)) {
						let upLevel = this._curUpLevelNum;
						let showCost = this._curUpLevelCost[0];
						let btn = this._upLevelBtn.costNum as MathLabel;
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

									let pos = this._upLevelBtn.node.convertToWorldSpaceAR(cc.Vec3.ZERO)
									PopAttrMgr.Ins.showCostTips(showCost, suffix, pos);

									let summonerInfo = SummonerModule.Ins.info;
									let section = summonerInfo.sectionLevel ?? 0;
									let curLevel = summonerInfo.level ?? 0;
									let curAllAttrs: number[][] = [].concat(JSON.parse(SummonerUpGradeLO.get(curLevel).attr)).concat(JSON.parse(SummonerUpSectionLO.get(section).attr));
									curAllAttrs.forEach((attr: [number, number], index: number) => {
										if (!originAllAttrs.contains(attr[0]) || (originAllAttrs.contains(attr[0]) && attr[1] - originAllAttrs.getValue(attr[0]) > 0)) {
											PopAttrMgr.Ins.showAttrTips(attr[0], attr[1] - originAllAttrs.getValue(attr[0]), pos);
										}
									});
								}
							},
						]);
					}
				} else {
					if (summonerLevel >= HeroAltarModule.Ins.info.levelMax) {
						let AltarHeroHeroMaxLevel = JSON.parse(ConstLO.get(`AltarHeroHeroMaxLevel`).constValue)
						PopMgr.Ins.show(i18n(`每个5改的队士可以提升50级${AltarHeroHeroMaxLevel}等级上限，请提升队员特训等级`));
					} else {
						PopMgr.Ins.show(i18n`需要背包中${SummonerUpLevelLimitHeroNum}个队士达到${limit}级`);
					}
				}
			} else {
				PopMgr.Ins.show(i18n("已满级"));
			}
		}
	}

	private _onSkillSetBtnClick(): void {
		UIMgr.Ins.open(SummonerBattleSkillSetPanel, UILayerType.View);
	}

	openSkinView() {
		UIMgr.Ins.open(SummonerSkinSubView, UILayerType.View);
	}
}
