import { BaseComponent } from "../../../extension/components/BaseComponent";
import { IListItem } from "../../../component/ui/list/ListView";
import { BtnEventType } from "../../../extension/components/GameBtn/BtnEventType";
import { CommonButtonComponent } from "../../common/component/CommonButtonComponent";
import { GuildTranscriptBossInfoItemVo } from "../vos/GuildTranscriptBossInfoItemVo";
import { RoleSpine } from "../../../extension/game/RoleSpine";
import { CreepLO } from "../../../config/CreepLO";
import { HeroLO } from "../../../config/HeroLO";
import { GuildTranscriptBossInfo_GuildTranscript_S2C, GuildTranscriptKillInfo_GuildTranscript_S2C } from "../../../proxy/proto/GuildTranscriptProto";
import { GuildModule } from "../GuildModule";
import { HeroDataLoader } from "../../common/entites/loader/HeroDataLoader";
import { EntityDataLoader } from "../../common/entites/EntityDataLoader";
import { EEntityType_Common_Enum } from "../../../proxy/proto/CommonProto";
import { GameSprite } from "../../../extension/game/GameSprite";
import { CommonRankAndRewardPanelViewType, RankAndRewardConfig, RankItemShowType } from "../../rank/types/RankEnumType";
import { GetCommonRankR_Ranking_S2C } from "../../../proxy/proto/RankingProto";
import { CommonRankItem_GameDef_S2C } from "../../../proxy/proto/GameDefProto";
import { PlayerModule } from "../../player/PlayerModule";
import { List } from "../../../extension/basecore/List";
import { UIMgr } from "../../../core/manager/UIMgr";
import { CommonRankAndRewardPanel } from "../../rank/view/CommonRankAndRewardPanel";
import { UILayerType } from "../../../extension/view/types/UILayerType";
import { NumberFormatUtils } from "../../../core/utils/NumberFormatUtils";
import { ColorUtils } from "../../../extension/utils/ColorUtils";
import { HeroModule } from "../../hero/HeroModule";

const { ccclass, property } = cc._decorator;
@ccclass
export class GuildTranscriptBossInfoItem extends BaseComponent implements IListItem {
	index: number;
	isSelect?: boolean;

	@property(CommonButtonComponent)
	rank_btn: CommonButtonComponent = undefined;

	@property(RoleSpine)
	model: RoleSpine = undefined;

	@property(cc.Node)
	death_img: cc.Node = undefined;

	@property(cc.Label)
	level_lb: cc.Label = undefined;

	@property(cc.Label)
	boss_name_lb: cc.Label = undefined;

	@property(GameSprite)
	root_bg_img: GameSprite = undefined;

	// 脏数据标志
	private _dirty: boolean;
	// 数据
	private _data: GuildTranscriptBossInfoItemVo;
	public get data(): GuildTranscriptBossInfoItemVo {
		return this._data;
	}
	public set data(data: GuildTranscriptBossInfoItemVo) {
		this._data = data;
		this._dirty = true;
	}

	onLoad() {}

	onEnable() {
		this.rank_btn.addListener(BtnEventType.OnTouchEnd, this._onRankBtnTouchEndHandle, this);
	}

	update() {
		if (this._dirty) {
			this._dirty = false;
			let heroCfg: HeroLO = null;
			for (let i = 1; i < 7; i++) {
				let creepStr = this.data.cfg["creep" + i];
				if (creepStr) {
					creepStr = JSON.parse(creepStr);
					if (CreepLO.get(creepStr[0])) {
						heroCfg = HeroLO.get(CreepLO.get(creepStr[0]).heroId);
					}
				}
			}

			if (heroCfg) {
				let heroDataLoader = EntityDataLoader.Ins.getDataLoaderByTypeCode(EEntityType_Common_Enum.EEntityTypeHero, heroCfg.code) as HeroDataLoader;
				this.model.source = heroDataLoader.model;
			}

			this.level_lb.string = this.data.cfg.id + "";

			this.death_img.active = false;
			this.boss_name_lb.string = HeroModule.Ins.getHeroNameFromLo(heroCfg);
			this.root_bg_img.source = "guild/ui/sl_img_juesekuang2";
			this.rank_btn.node.active = false;
			this.model.node.color = ColorUtils.hexToCCColor(0xffffff);
			this.model.paused = true;

			if (GuildModule.Ins.guildTranscriptInfo.killedId + 1 == this.data.cfg.id) {
				// 目前可以攻打的关卡
				this.rank_btn.node.active = true;
				this.model.paused = false;
			} else if (this.data.cfg.id > GuildModule.Ins.guildTranscriptInfo.killedId + 1) {
				// 还没解锁的关卡
				this.boss_name_lb.string = "? ? ? ? ? ?";
				this.root_bg_img.source = "guild/ui/sl_img_juesekuang3";
				this.model.node.color = ColorUtils.hexToCCColor(0x000000);
			} else {
				// 所有被杀死的关卡
				this.death_img.active = true;
				this.root_bg_img.source = "guild/ui/sl_img_juesekuang1";
				this.rank_btn.node.active = true;
				// this.model.node.color = ColorUtils.hexToCCColor(0x000000);
			}
		}
	}

	private _onRankBtnTouchEndHandle() {
		GuildModule.Ins.getGuildTranscriptBossInfoById(this.data.cfg.id, (bossInfo: GuildTranscriptBossInfo_GuildTranscript_S2C) => {
			let selfRankInfo: CommonRankItem_GameDef_S2C = {
				key: 0,
				playerBaseInfo: PlayerModule.Ins.playerInfo,
				rank: 0,
			};
			let ranksInfo: List<CommonRankItem_GameDef_S2C> = new List<CommonRankItem_GameDef_S2C>();

			bossInfo?.killInfo?.forEach((infoTmp: GuildTranscriptKillInfo_GuildTranscript_S2C, index: number) => {
				if (infoTmp.baseInfo.playerId == PlayerModule.Ins.playerInfo.playerId) {
					selfRankInfo = {
						key: infoTmp.num,
						playerBaseInfo: infoTmp.baseInfo,
						rank: index + 1,
					};
				}
				let rankInfoTmp: CommonRankItem_GameDef_S2C = {
					key: infoTmp.num,
					playerBaseInfo: infoTmp.baseInfo,
					rank: index + 1,
				};
				ranksInfo.add(rankInfoTmp);
			});

			let rankCfg: RankAndRewardConfig = {
				viewType: CommonRankAndRewardPanelViewType.RANK,
				rankType: undefined,
				rankTypeTxt: i18n("伤害"),
				decorateValueFunc: (key, showTyep) => {
					if (showTyep == RankItemShowType.Top3) {
						return i18n`伤害:${NumberFormatUtils.formatNumStyle1(key)}`;
					} else {
						return NumberFormatUtils.formatNumStyle1(key);
					}
				},
				getCustomInfo: (infoHandler: (info: GetCommonRankR_Ranking_S2C) => void) => {
					let info: GetCommonRankR_Ranking_S2C = {
						selfRank: selfRankInfo,
						ranks: ranksInfo,
					};

					infoHandler(info);
				},
			};

			UIMgr.Ins.open(CommonRankAndRewardPanel, UILayerType.View, { viewConfig: [rankCfg] });
		});
	}

	// private _onClick() {
	// 	if ((GuildModule.Ins.guildTranscriptInfo.killedId == 0 && this.data.cfg.id != 1) || (GuildModule.Ins.guildTranscriptInfo.killedId > 0 && this.data.cfg.id > GuildModule.Ins.guildTranscriptInfo.killedId + 1)) {
	// 		return;
	// 	}

	// 	if (GuildModule.Ins.guildTranscriptInfo.num == 0 && GuildModule.Ins.guildTranscriptInfo.purchasedNum > 0) {
	// 		PopMgr.Ins.show("挑战次数不足");
	// 		return;
	// 	}

	// 	// UIMgr.Ins.close(GuildTranscriptMainView);

	// 	// 发起挑战
	// 	let c2s: ChallengeGuildTranscript_GuildTranscript_C2S = new ChallengeGuildTranscript_GuildTranscript_C2S();
	// 	c2s.id = this.data.cfg.id;
	// 	GuildTranscriptProxy.Ins.ChallengeGuildTranscriptRequest(c2s, []);
	// }

	onDisable() {
		this.rank_btn.removeListener(BtnEventType.OnTouchEnd, this._onRankBtnTouchEndHandle, this);
	}

	onDestroy() {}
}
