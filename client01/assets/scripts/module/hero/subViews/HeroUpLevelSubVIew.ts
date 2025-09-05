/*
 * @Author: yg
 * @Date: 2022/04/20
 * @Description: 英雄升级子界面
 */

import { ListView } from "../../../component/ui/list/ListView";
import { HeroAwakeLO } from "../../../config/HeroAwakeLO";
import { HeroLO } from "../../../config/HeroLO";
import { BTN_COLOR, PROFESSION_CONFIG, SKILL_CODE } from "../../../core/constant/ClientEnum";
import { UIMgr } from "../../../core/manager/UIMgr";
import { PopMgr } from "../../../core/popMessage/PopMgr";
import { NumberFormatUtils } from "../../../core/utils/NumberFormatUtils";
import { BaseView } from "../../../core/view/compoment/BaseView";
import { RefClass } from "../../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../../extension/components/GameBtn/BtnEventType";
import { GameSprite } from "../../../extension/game/GameSprite";
import { ObjectUtils } from "../../../extension/utils/ObjectUtils";
import { UILayerType } from "../../../extension/view/types/UILayerType";
import { Hero_GameDef_S2C } from "../../../proxy/proto/GameDefProto";
import { HeroUpGradeR_Hero_S2C } from "../../../proxy/proto/HeroProto";
import { HeroProxy } from "../../../proxy/proxy/HeroProxy";
import { BattleFormationModule } from "../../battleFormation/BattleFormationModule";
import { ColorCostBtnComponent } from "../../common/component/ColorCostBtnComponent";
import { CommonButtonComponent } from "../../common/component/CommonButtonComponent";
import { HeroAttrItemComponent, IHeroAttrItemComponentData } from "../../common/component/HeroAttrItemComponent";
import { EntityDataLoader } from "../../common/entites/EntityDataLoader";
import { CommonEffectUtils } from "../../common/utils/CommonEffectUtils";
import { HeroAltarConfig } from "../../heroAltar/HeroAltarConfig";
import { HeroAltarModule } from "../../heroAltar/HeroAltarModule";
import { HeroDermaModule } from "../../hero_derma/HeroDermaModule";
import { HeroDermaModuleEventType } from "../../hero_derma/types/HeroDermaModuleEventType";
import { HeroDermaUtil } from "../../hero_derma/utils/HeroDermaUtil";
import { HeroSkinPanel, IHeroSkinPanelData } from "../../hero_derma/views/HeroSkinPanel";
import { NoticeMgr } from "../../notice/NoticeMgr";
import { PopAttrMgr } from "../../popAttr/PopAttrMgr";
import { HeroAttrDetailView, IHeroAttrDetailViewData } from "../HeroAttrDetailView";
import { HeroModule } from "../HeroModule";
import { HeroSkillAwakeComp, IHeroAwakeSkillItemData } from "../HeroSkillAwakeComp";
import { HeroUpSectionView, IHeroUpSectionViewData } from "../HeroUpSectionView";
import { HeroVoidBindPanel } from "../heroVoid/HeroVoidBindPanel";
import { EHeroEventType } from "../types/EHeroEventType";
import { HeroUtils } from "../utils/HeroUtils";
import { HeroRollbackPreviewR_Hero_S2C, HeroRollbackType_Hero_Enum,HeroRollbackR_Hero_S2C } from "../../../proxy/proto/HeroProto";
import { IEntityData } from "../../common/entites/base/IEntityData";
import { EntityDataParser } from "../../../module/common/entites/EntityDataParser";

export interface IHeroUpLevelSubVIewData {
	/**队伍id，多队伍英雄培养用 */
	teamId?: number;
	/**英雄uuid，使用该字段标识是玩家自己的英雄，可操作 */
	myHeroUuid?: string;
	/**完整英雄数据，传递该字段表示仅展示该英雄，不可操作 */
	hero?: Hero_GameDef_S2C;
}
export interface IHeroRebornPutDownPanelItemData {
	itemData: IEntityData;
}

@RefClass
export class HeroUpLevelSubView extends BaseView {
	private _heroAttrs: ListView;
	private _heroSkills: ListView;
	private _heroAllAttrBtn: CommonButtonComponent;
	private _upLevelBtn: ColorCostBtnComponent;
	private _maxLevelTips: cc.Label;
	private _professionIcon: GameSprite;
	private _heroName: cc.Label;
	private _heroLevel: cc.Label;
	private _skinBtn: CommonButtonComponent;
	private _oneKeyRebornBtn: CommonButtonComponent;

	private _btn_void: CommonButtonComponent;
	private _img_voidHeroNotice: GameSprite;
	private _curHero: Hero_GameDef_S2C;
	private _curUpLevelNum: number;
	private _curUpLevelCost: number[][];

	private _isUpgradeLevelRequesting: boolean = false;
	private _isMyHero: boolean = false;
	private _params: IHeroUpLevelSubVIewData;

	public constructor() {
		super();
		this.skinName = "hero/prefabs/subviews/heroUpLevelSubView";
	}

	public init(root: cc.Node): void {
		super.init(root, false);
		this._heroAttrs = this.ResBase.getComponent("heroAttrs", ListView);
		this._heroAttrs.setItemComponent(HeroAttrItemComponent);
		this._heroSkills = this.ResBase.getComponent("heroSkills", ListView);
		this._heroSkills.setItemComponent(HeroSkillAwakeComp);
		this._heroAllAttrBtn = this.ResBase.getComponent("heroAllAttrBtn", CommonButtonComponent);
		this._upLevelBtn = this.ResBase.getComponent("upLevelBtn", ColorCostBtnComponent);
		this._maxLevelTips = this.ResBase.getComponent("maxLevelTips", cc.Label);
		this._professionIcon = this.ResBase.getComponent("professionIcon", GameSprite);
		this._heroName = this.ResBase.getComponent("heroName", cc.Label);
		this._heroLevel = this.ResBase.getComponent("heroLevel", cc.Label);
		this._skinBtn = this.ResBase.getComponent("skinBtn", CommonButtonComponent);
		this._oneKeyRebornBtn = this.ResBase.getComponent("oneKeyRebornBtn", CommonButtonComponent);
		this._btn_void = this.ResBase.getComponent("btn_void", CommonButtonComponent);
		this._img_voidHeroNotice = this.ResBase.getComponent("img_voidHeroNotice", GameSprite);

		// 2024年7月16日 屏蔽皮肤
		this._skinBtn.node.active = false
	}

	public initRunData(): void {
		super.initRunData();
	}

	protected addEvents(): void {
		super.addEvents();
		this._heroAllAttrBtn.addListener(BtnEventType.OnTouchTap, this._onHeroAllAttrBtnClick, this);
		this._upLevelBtn.addListener(BtnEventType.OnTouchTap, this._onUpLevelBtnClick, this);
		this._skinBtn.addListener(BtnEventType.OnTouchTap, this._onSkinBtnClick, this);
		this._btn_void.addListener(BtnEventType.OnTouchTap, this._onBtnVoidTap, this);
		this._oneKeyRebornBtn.addListener(BtnEventType.OnTouchTap, this._onClickOneKeyRebornBtn, this);

		HeroModule.Ins.addListener(EHeroEventType.HeroListUpdate, this._onHeroInfoUpdate, this);
		HeroDermaModule.Ins.addListener(HeroDermaModuleEventType.DermaInfoUpdate, this._updateSkinRed, this);
	}

	protected removeEvents(): void {
		super.removeEvents();
		this._heroAllAttrBtn.removeListener(BtnEventType.OnTouchTap, this._onHeroAllAttrBtnClick, this);
		this._upLevelBtn.removeListener(BtnEventType.OnTouchTap, this._onUpLevelBtnClick, this);
		this._skinBtn.removeListener(BtnEventType.OnTouchTap, this._onSkinBtnClick, this);
		this._btn_void.removeListener(BtnEventType.OnTouchTap, this._onBtnVoidTap, this);
		this._oneKeyRebornBtn.removeListener(BtnEventType.OnTouchTap, this._onClickOneKeyRebornBtn, this);

		HeroModule.Ins.removeListener(EHeroEventType.HeroListUpdate, this._onHeroInfoUpdate, this);
		HeroDermaModule.Ins.removeListener(HeroDermaModuleEventType.DermaInfoUpdate, this._updateSkinRed, this);
	}

	public updateView(arg?: IHeroUpLevelSubVIewData): void {
		super.updateView(arg);
		this._params = arg;
		this._isMyHero = !this._params.hero;
		// 父界面会拉取英雄最新信息，接口返回时可能 HeroListUpdate 事件还没开始监听导致界面显示异常，所以这里手动拿一下最新的信息
		this._updateCurHero();
		this._updateHeroShowInfo();
		this._updateUpLevelBtnState();
		this._updateSkinRed();
	}

	private _updateCurHero(): void {
		if (this._params.hero) {
			this._curHero = this._params.hero;
			let config = HeroLO.get(this._curHero.code)
			if (this._isMyHero && HeroModule.Ins.getHero(this._curHero.uuid)) {
				//自己的
				this._btn_void.node.active = !!config.isVoidHero
			} else {
				this._btn_void.node.active = false
			}
		} else {
			if (this._params.teamId) {
				this._curHero = BattleFormationModule.Ins.getTeamHero(this._params.teamId, this._params.myHeroUuid);
				this._btn_void.node.active = false
			} else {
				this._curHero = HeroModule.Ins.getHero(this._params.myHeroUuid);
				let config = HeroLO.get(this._curHero.code)
				this._btn_void.node.active = !!config.isVoidHero
			}
		}
	}

	private _updateHeroShowInfo(): void {
		if (!this._curHero) return;

		let heroCfg = HeroLO.get(this._curHero.code);

		//基础信息
		let profession = this._curHero?.profession;
		if (!profession) {
			profession = heroCfg.profession
			if (heroCfg.isVoidHero && this._curHero.boundHeroUuid) {
				let bindHero = HeroModule.Ins.getHero(this._curHero.boundHeroUuid)
				if (bindHero) {
					profession = HeroLO.get(bindHero.code).profession
				}
			}
		}

		let professionConfig = PROFESSION_CONFIG[profession];

		this._professionIcon.source = professionConfig.icon;
		this._heroName.string = i18n(professionConfig.name);
		this._heroLevel.string = "Lv." + this._curHero.level;

		// 属性
		let attr = this._curHero.attr;
		let attrListData: IHeroAttrItemComponentData[] = [];
		for (let i = 1; i <= 4; i++) {
			if (!attr?.getValue(i)) continue;
			attrListData.push({ type: i, value: attr.getValue(i), showBackgroung: i % 2 == 0, formatValue: true });
		}
		this._heroAttrs.dataProvider = attrListData;

		// 技能
		let skillUnlock = JSON.parse(heroCfg.skillUnlock);
		let skillListData: IHeroAwakeSkillItemData[] = [];
		let reallyConfig: any = heroCfg;
		if (this._isAwakeView()) {
			let curLevel_Awake = this._curHero.awakeLevel;
			let store = HeroAwakeLO.store;
			for (let i = 0; i < store.length; i++) {
				let info = store[i];
				if (info.subType == heroCfg.subType && info.awakeLevel == curLevel_Awake) {
					reallyConfig = info;
					break;
				}
			}
		}
		let heroCurAwakedLevel = this._curHero.awakeLevel ? this._curHero.awakeLevel : 0;
		for (let i = 1; i <= 4; i++) {
			let name = SKILL_CODE[i];
			let code = reallyConfig[name];
			if (code) {
				let unlock = this._curHero?.skillList?.some((skillInfo) => skillInfo.code === code) ?? false;
				let unlockTips = "";
				if (!unlock) {
					unlockTips = i18n`升至第${skillUnlock[i]}阶可解锁该技能`;
				}
				skillListData.push({
					code: code,
					unlock: unlock,
					unlockTips: unlockTips,
					heroCurAwakedLevel: heroCurAwakedLevel,
					skillAwakeLevel: i,
				});
			}
		}
		this._heroSkills.dataProvider = skillListData;

		let config = HeroLO.get(this._curHero.code)
		if (config.isVoidHero) {
			this._img_voidHeroNotice.node.active = !this._curHero.boundHeroUuid
		}
	}

	private _isAwakeView() {
		return this._curHero?.awakeLevel;
	}
	
	private _updateRewrdList(s2c: HeroRollbackPreviewR_Hero_S2C): void {
        if (s2c?.rewardPreview?.rewards?.length) {
            let listData: IHeroRebornPutDownPanelItemData[] = [];
            s2c.rewardPreview.rewards.forEach((reward) => {
                listData.push({ itemData: { type: reward.type, code: reward.code, num: reward.num } });
            })
            // this._rewardList.dataProvider = listData;
        }
    }

	private _onClickOneKeyRebornBtn(): void {
		if (this._curHero.level<=1){
			PopMgr.Ins.show(i18n('等级已重置'));
			return
		}
		//------------------------添加重置按钮逻辑 参考装备重置 或者 阵容中的重生下阵------------------------
		// EntityDataParser.Ins.handleClientRewardAndCost(s2c.clientReward, s2c.clientCost, true);//获取奖励
		// HeroModule.Ins.dispatchEvent(EHeroEventType.HeroListUpdate);
		// HeroProxy.HeroUpGradeRResponse
		HeroProxy.Ins.HeroRollbackRequest({ uuid: this._curHero.uuid, type: HeroRollbackType_Hero_Enum.Level,code:0 }, [
		(s2c: HeroRollbackR_Hero_S2C) => {
				this._isUpgradeLevelRequesting = false;
				HeroModule.Ins.dispatchEvent(EHeroEventType.HeroListUpdate);
				EntityDataParser.Ins.handleClientRewardAndCost(s2c.clientReward, s2c.clientCost, true);
				// console.log("ressss ", s2c.rewardPreview);
			},
		]);
	}

	private _updateUpLevelBtnState(): void {
		if (!this._isMyHero) {
			this._upLevelBtn.node.active = false;
			this._maxLevelTips.node.active = false;
			this._skinBtn.node.active = false;
			return;
		}

		if (!this._curHero) return;

		let curLevel = this._curHero.level;
		this._upLevelBtn.node.active = true;
		this._maxLevelTips.node.active = false;
		this._skinBtn.node.active = !!HeroDermaUtil.getHeroSkinCfgsByCode(this._curHero.code)?.length;
		if (HeroUtils.isUpSectionLevel(this._curHero)) {
			this._upLevelBtn.string = i18n("进阶");
			this._upLevelBtn.color = BTN_COLOR.YELLOW;
			this._curUpLevelCost = HeroUtils.getHeroUpSectionCost(this._curHero.sectionLevel);
			// 根据所需道具数量情况改变按钮状态
			let loader = EntityDataLoader.Ins.getDataLoaderByTypeCode(this._curUpLevelCost[0][0], this._curUpLevelCost[0][1]);
			if (loader.hasNum < this._curUpLevelCost[0][2])
				this._upLevelBtn.color = BTN_COLOR.HERO_BLUE;
			else
				this._upLevelBtn.color = BTN_COLOR.YELLOW;

			this._updateUpLevelCost();
		} else {
			let maxLevel = HeroUtils.getHeroMaxLevel(this._curHero);
			if (curLevel < maxLevel) {
				let costInfo = HeroUtils.getCanUpLevelAndCostInfo(this._curHero.level, HeroUtils.getHeroMaxLevelWithMaster(this._curHero));
				this._curUpLevelNum = costInfo.upLevel;
				this._curUpLevelCost = costInfo.cost;
				this._upLevelBtn.string = i18n`升${this._curUpLevelNum > 1 ? this._curUpLevelNum : ""}级`;
				let enough = EntityDataLoader.Ins.checkEnough(this._curUpLevelCost, false);
				this._upLevelBtn.color = enough ? BTN_COLOR.YELLOW : BTN_COLOR.HERO_BLUE;
				this._updateUpLevelCost();
			} else {
				let theoryMaxLevel = HeroAltarConfig.Ins.theoryMaxLevel
				if (curLevel < theoryMaxLevel) {
					let costInfo = HeroUtils.getCanUpLevelAndCostInfo(this._curHero.level, theoryMaxLevel);
					this._curUpLevelNum = costInfo.upLevel;
					this._curUpLevelCost = costInfo.cost;
					this._upLevelBtn.string = i18n`升${this._curUpLevelNum > 1 ? this._curUpLevelNum : ""}级`;
					let enough = EntityDataLoader.Ins.checkEnough(this._curUpLevelCost, false);
					this._upLevelBtn.color = enough ? BTN_COLOR.YELLOW : BTN_COLOR.HERO_BLUE;
					this._updateUpLevelCost();
				} else {
					this._upLevelBtn.node.active = false;
					this._maxLevelTips.node.active = true;
				}
			}
		}

		if (this._params.teamId) {
			this._upLevelBtn.node.active = false;
			this._skinBtn.node.active = false;
		}
		// 2024年6月18日 发行要求初版屏蔽时装功能
		this._skinBtn.node.active = false;
	}

	private _updateUpLevelCost(): void {
		this._upLevelBtn.cost = { type: this._curUpLevelCost[0][0], code: this._curUpLevelCost[0][1], num: this._curUpLevelCost[0][2] };
	}

	private _updateSkinRed(): void {
		if (!this._curHero) return;

		let red = this._isMyHero && !this._params.teamId && HeroDermaModule.Ins.isHeroCanActiveSkin(this._curHero.code);
		if (red) {
			NoticeMgr.Ins.addNoticeImg(this._skinBtn.node);
		} else {

			//判断英雄存在皮肤能不能强化
			red = this._isMyHero && !this._params.teamId && HeroDermaModule.Ins.isHeroHaveSkinCanUoLevel(this._curHero.code);
			if (red) {
				NoticeMgr.Ins.addNoticeImg(this._skinBtn.node);
			}
			else {
				NoticeMgr.Ins.removeNoticeImg(this._skinBtn.node);
			}
		}
	}

	private _onHeroInfoUpdate(): void {
		if (!this._isMyHero) {
			return;
		}

		this._updateCurHero();
		this._updateHeroShowInfo();
		this._updateUpLevelBtnState();
	}

	private _onHeroAllAttrBtnClick(): void {
		if (!this._curHero) return;

		let data: IHeroAttrDetailViewData = {
			heroPB: this._curHero,
		};
		UIMgr.Ins.open(HeroAttrDetailView, UILayerType.Tooltip, data);
	}

	private _onUpLevelBtnClick(): void {
		if (!this._curHero) return;
		if (HeroAltarModule.Ins.isAltarHero(this._curHero.uuid)) {
			PopMgr.Ins.show(i18n`共鸣队士不可升级`)
			return
		}

		if (HeroModule.Ins.isHeroInResetState(this._curHero.uuid)) {
			return;
		}

		if (HeroUtils.isUpSectionLevel(this._curHero)) {
			let data: IHeroUpSectionViewData = {
				heroPB: this._curHero,
			};
			UIMgr.Ins.open(HeroUpSectionView, UILayerType.View, [data]);
		} else {
			if (!this._isUpgradeLevelRequesting) {
				if (HeroUtils.checkCanUpLevelWithMaster(this._curHero)) {
					if (EntityDataLoader.Ins.checkEnough(this._curUpLevelCost, true)) {
						let upLevel = this._curUpLevelNum;

						let showCost = ObjectUtils.deepClone(this._curUpLevelCost[0]);
						let formatCost = NumberFormatUtils.formatNumStyle1(showCost[2]);

						let suffix = "";
						if (isNaN(Number(formatCost[formatCost.length - 1]))) {
							// 带前缀
							suffix = formatCost[formatCost.length - 1];
							showCost[2] = Number(formatCost.slice(0, formatCost.length - 1));
						}

						this._isUpgradeLevelRequesting = true;
						HeroProxy.Ins.HeroUpGradeRequest({ uuid: this._curHero.uuid, num: upLevel }, [
							(s2c: HeroUpGradeR_Hero_S2C) => {
								this._isUpgradeLevelRequesting = false;
								if (!s2c.err) {
									CommonEffectUtils.playLevelUpEffect(upLevel);

									let pos = this._upLevelBtn.node.convertToWorldSpaceAR(cc.Vec3.ZERO)
									PopAttrMgr.Ins.showCostTips(showCost, suffix, pos);

									let heroCfg = HeroLO.get(this._curHero.code);
									let curAllAttrs: number[][] = [].concat(JSON.parse(heroCfg.upAttr));
									curAllAttrs.forEach((attrCfg) => {
										let value = attrCfg[1] * upLevel;
										PopAttrMgr.Ins.showAttrTips(attrCfg[0], value, pos);
									});
								}
							},
						]);
					} else {
						this._isUpgradeLevelRequesting = false;
					}
				} else {
					PopMgr.Ins.show(i18n("队士等级不能高于主公等级"));
				}
			}
		}
	}

	private _onSkinBtnClick(): void {
		if (!this._curHero) return;

		let param: IHeroSkinPanelData = {
			heroUuid: this._curHero.uuid,
		};
		UIMgr.Ins.open(HeroSkinPanel, UILayerType.View, param);
	}


	private _onBtnVoidTap() {
		UIMgr.Ins.open(HeroVoidBindPanel, UILayerType.View, {
			voidUuid: this._curHero.uuid
		})
	}
}
