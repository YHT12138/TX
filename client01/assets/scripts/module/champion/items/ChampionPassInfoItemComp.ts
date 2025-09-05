/*
 * @Author: yg
 * @Date: 2022/05/10
 * @Description: 爬塔背景item
 */

import { BaseComponent } from "../../../extension/components/BaseComponent";
import { IListItem } from "../../../component/ui/list/ListView";
import { UIMgr } from "../../../core/manager/UIMgr";
import { NumberFormatUtils } from "../../../core/utils/NumberFormatUtils";
import { List } from "../../../extension/basecore/List";
import { BtnEventType } from "../../../extension/components/GameBtn/BtnEventType";
import { GameSprite } from "../../../extension/game/GameSprite";
import { UILayerType } from "../../../extension/view/types/UILayerType";
import { EBattleSide_Battle_Enum, SBattleResultP_Battle_S2C } from "../../../proxy/proto/BattleProto";
import { PassInfo_Champion_S2C } from "../../../proxy/proto/ChampionProto";
import { BaseInfo_GameDef_S2C, Equip_GameDef_S2C, HeroArtifact_GameDef_S2C, Hero_GameDef_S2C, Rune_GameDef_S2C } from "../../../proxy/proto/GameDefProto";
import { BattleUtils } from "../../battle/utils/BattleUtils";
import { BattleStatisticsView, IBattleStatisticsViewData } from "../../battle/view/BattleStatisticsView";
import { BattleStatisticsItemVo } from "../../battle/vos/BattleStatisticsItemVo";
import { BattleVo } from "../../battle/vos/BattleVo";
import { CommonButtonComponent } from "../../common/component/CommonButtonComponent";
import { CommonHeroInfoDetailView, ICommonHeroInfoDetailViewData } from "../../common/view/CommonHeroInfoDetailView";
import { PlayerHeadDataComponent } from "../../player/PlayerHeadDataComponent";
import { ChampionPassInfoView } from "../ChampionPassInfoView";

const { ccclass, property } = cc._decorator;
const rankMap2Img = {
	[1]: "rank/ui/rank/phb_img_diyiming",
	[2]: "rank/ui/rank/phb_img_dierming",
	[3]: "rank/ui/rank/phb_img_disanming",
};

export interface IChampionPassInfoItemCompData {
	passInfo: PassInfo_Champion_S2C;
	rank: number;
}

@ccclass
export class ChampionPassInfoItemComp extends BaseComponent implements IListItem {
	@property(cc.Label)
	public nameLb: cc.Label = undefined;
	@property(cc.Node)
	public playerHead_node: cc.Node = undefined;
	@property(cc.Label)
	public fightCapLb: cc.Label = undefined;
	@property(CommonButtonComponent)
	public statistics_btn: CommonButtonComponent = undefined;
	@property(GameSprite)
	public rank_img: GameSprite = undefined;
	@property(cc.Label)
	public rank_lb: cc.Label = undefined;

	public index: number;
	private _data: IChampionPassInfoItemCompData;
	private _dirty: boolean;
	private playerHead: PlayerHeadDataComponent = undefined;

	public get data(): IChampionPassInfoItemCompData {
		return this._data;
	}
	public set data(data: IChampionPassInfoItemCompData) {
		this._data = data;
		this._dirty = true;
	}

	onLoad() {
		this.playerHead = this.playerHead_node.getComponent(PlayerHeadDataComponent);
	}

	onEnable() {
		this.statistics_btn.addListener(BtnEventType.OnTouchEnd, this._onStatisticsBtnTouchEndHandler, this);
	}

	update() {
		if (this._dirty) {
			this._dirty = false;
			let baseInfo = this._data.passInfo.battleRecord.teams.get(0).baseInfo;
			this.nameLb.string = baseInfo.name;
			this.playerHead.data = baseInfo;
			this.fightCapLb.string = i18n`战力：${NumberFormatUtils.formatNumStyle1(baseInfo.fightCap)}`;

			if (this._data.rank > 3) {
				this.rank_img.node.active = false;
				this.rank_lb.node.active = true;
				this.rank_lb.string = this._data.rank + "";
			} else {
				this.rank_img.node.active = true;
				this.rank_lb.node.active = false;
				this.rank_img.source = rankMap2Img[this._data.rank];
			}
		}
	}

	onDisable() {
		this.statistics_btn.removeListener(BtnEventType.OnTouchEnd, this._onStatisticsBtnTouchEndHandler, this);
	}

	onDestroy() {
		this.playerHead = undefined;
	}

	private _onStatisticsBtnTouchEndHandler() {
		let s2c: SBattleResultP_Battle_S2C = {
			teams: this._data.passInfo.battleRecord.teams,
			entityResults: this._data.passInfo.battleRecord.entityResults,
			normalRewards: undefined,
			extRewards: undefined,
			battleType: this._data.passInfo.battleRecord.battleType,
			result: this._data.passInfo.battleRecord.result,
		};

		let battleVo: BattleVo = new BattleVo(s2c);
		let data: IChampionPassInfoItemCompData = this._data;

		let viewData: IBattleStatisticsViewData = {
			battleVo: battleVo,
			clickItemCb: (battleVo: BattleVo, itemVo: BattleStatisticsItemVo) => {
				let entityId = itemVo.entityId;
				let camp = EBattleSide_Battle_Enum.EBattleSideAttack;
				if (entityId >= 1000) {
					camp = BattleUtils.GetCampByID(itemVo.entityId);
				} else {
					// 兼顾老战报
					camp = Math.floor(entityId / 100);
				}

				if (camp != EBattleSide_Battle_Enum.EBattleSideAttack) {
					// 不是自己
					return;
				}

				let passInfo = data.passInfo;
				let heroList: List<Hero_GameDef_S2C> = passInfo.heroList;
				if (!heroList) {
					return;
				}

				// 找到英雄
				let hero = null;
				for (let i = 0, len = heroList.length; i < len; i++) {
					let heroTmp = heroList.get(i);
					if (heroTmp.code == itemVo.heroCode) {
						hero = heroTmp;
						break;
					}
				}

				if (!hero) {
					return;
				}

				// 找到英雄装备
				let equipList: List<Equip_GameDef_S2C> = new List<Equip_GameDef_S2C>();
				passInfo.equipList?.forEach((equipTmp: Equip_GameDef_S2C) => {
					if (equipTmp.heroUuid == hero.uuid) {
						equipList.add(equipTmp);
					}
				});

				// 找到符石
				let runeList: List<Rune_GameDef_S2C> = new List<Rune_GameDef_S2C>();
				passInfo.runeList?.forEach((runeTmp: Rune_GameDef_S2C) => {
					if (runeTmp.heroUuid == hero.uuid) {
						runeList.add(runeTmp);
					}
				});

				// 找到风物志
				let heroArtifactList: List<HeroArtifact_GameDef_S2C> = new List<HeroArtifact_GameDef_S2C>();
				passInfo.heroArtifactList?.forEach((heroArtifactTmp: HeroArtifact_GameDef_S2C) => {
					if (heroArtifactTmp.heroUuid == hero.uuid) {
						heroArtifactList.add(heroArtifactTmp);
					}
				});

				let viewData: ICommonHeroInfoDetailViewData = {
					hero: hero,
					equipList: equipList,
					runeList: runeList,
					heroArtifactList: heroArtifactList,
				};

				UIMgr.Ins.open(CommonHeroInfoDetailView, UILayerType.View, viewData);
			},
		};

		UIMgr.Ins.open(BattleStatisticsView, UILayerType.View, viewData);
	}
}
