/*
 * @Author: your name
 * @Date: 2021-08-02 14:16:50
 * @LastEditTime: 2023-09-07 15:02:49
 * @LastEditors: yf
 * @Description: In User Settings Edit
 * @FilePath: /client_v2_4/assets/scripts/module/rank/RankConfig.ts
 */

import { UIMgr } from "../../core/manager/UIMgr";
import { NumberFormatUtils } from "../../core/utils/NumberFormatUtils";
import { ResPathUtils } from "../../core/utils/ResPathUtils";
import { UILayerType } from "../../extension/view/types/UILayerType";
import { EActivityType_Activity_Enum, GetCommonDetailInfoR_Activity_S2C } from "../../proxy/proto/ActivityProto";
import { ServerArenaType_Common_Enum } from "../../proxy/proto/CommonProto";
import { CommonRankItem_GameDef_S2C } from "../../proxy/proto/GameDefProto";
import { GuildWarRiseType_Guild_Enum, GuildWarType_Guild_Enum } from "../../proxy/proto/GuildProto";
import { RankingType_Ranking_Enum } from "../../proxy/proto/RankingProto";
import { ActivityProxy } from "../../proxy/proxy/ActivityProxy";
import { AbattoirModule } from "../abattoir/AbattoirModule";
import { ActivityModule } from "../activity/ActivityModule";
import { ActView23GuildRankView } from "../activity/view/ActView23GuildRankView";
import { ActView23GuildRankViewVo } from "../activity/view/ActView23GuildRankView";
import { GuildFortressModule } from "../guildFortress/GuildFortressModule";
import { GuildWarModule } from "../guild_war/GuildWarModule";
import { PlayerHeadInfo } from "../player/PlayerHeadDataComponent";
import { QaulifyingRankView } from "../qualifying/views/QaulifyingRankView";
import { ServerArenaModule } from "../serverArena/ServerArenaModule";
import { ServerBossModule } from "../server_boss/ServerBossModule";
import { TrialBossModule } from "../trial_boss/TrialBossModule";
import { CommonRankAndRewardPanelViewType, RankAndRewardConfig, RankItemShowType, RankRewardConfig, RankShowRewardConfig } from "./types/RankEnumType";

export var RankConfig: { [key: string]: (RankAndRewardConfig | RankShowRewardConfig | RankRewardConfig)[] } = {
	GuajiRankView: [
		{
			viewType: CommonRankAndRewardPanelViewType.RANK,
			rankType: RankingType_Ranking_Enum.RankingTypeHangUpSection,
			tabTxt: "关卡",
			rankTypeTxt: "关卡",
			showServerNum: true,
			decorateValueFunc: (key, showTyep) => {
				if (showTyep == RankItemShowType.Top3) {
					return i18n`第${key}关`;
				} else {
					return i18n`${key}关`;
				}
			},
		},
		{
			viewType: CommonRankAndRewardPanelViewType.RANK,
			rankType: RankingType_Ranking_Enum.RankingTypeFightCap,
			tabTxt: "战力",
			rankTypeTxt: "战力",
			showServerNum: true,
			decorateValueFunc: (key, showTyep) => {
				if (showTyep == RankItemShowType.Top3) {
					return i18n`战力：${NumberFormatUtils.formatNumStyle1(key)}`;
				} else {
					return NumberFormatUtils.formatNumStyle1(key);
				}
			},
		},
		{
			viewType: CommonRankAndRewardPanelViewType.RANK,
			rankType: RankingType_Ranking_Enum.RankingTypeGuild,
			tabTxt: "联盟",
			rankTypeTxt: "战力",
			showServerNum: true,
			decorateValueFunc: (key, showTyep) => {
				if (showTyep == RankItemShowType.Top3) {
					return i18n`战力：${NumberFormatUtils.formatNumStyle1(key)}`;
				} else {
					return NumberFormatUtils.formatNumStyle1(key);
				}
			},
		},
	],
	ChampionRank: [
		{
			viewType: CommonRankAndRewardPanelViewType.RANK,
			rankType: RankingType_Ranking_Enum.RankingTypeChampion,
			rankTypeTxt: "层数",
			showServerNum: true,
		},
	],

	EndlessTower: [
		{
			viewType: CommonRankAndRewardPanelViewType.RANK,
			rankType: RankingType_Ranking_Enum.RankingTypeEndlessTower,
			rankTypeTxt: "层数",
			showServerNum: true,
		},
	],

	RankingTypeActivity23: [
		{
			viewType: CommonRankAndRewardPanelViewType.RANK,
			rankType: RankingType_Ranking_Enum.RankingTypeActivity23Player,
			rankTypeTxt: "里程",
			rankSubType: 23,
			titleStr: "里程榜",
			tabbarData: {
				text: "里程榜",
				backgroundSelected: `${ResPathUtils.getCommonTexturePath("common/common_img_xuanzhong")}`,
				background: `${ResPathUtils.getCommonTexturePath("common/common_img_weixuan")}`,
			},
			showServerNum: true,
		},
		{
			viewType: CommonRankAndRewardPanelViewType.RANK,
			rankType: RankingType_Ranking_Enum.RankingTypeActivity23Guild,
			rankTypeTxt: "荣耀",
			rankSubType: 23,
			titleStr: "荣耀榜",
			tabbarData: {
				text: "荣耀榜",
				backgroundSelected: `${ResPathUtils.getCommonTexturePath("common/common_img_xuanzhong")}`,
				background: `${ResPathUtils.getCommonTexturePath("common/common_img_weixuan")}`,
			},
			showServerNum: true,
			showCheckFunc: () => {
				ActivityProxy.Ins.GetCommonDetailInfoRequest({ code: 23 }, [
					(s2c: GetCommonDetailInfoR_Activity_S2C) => {
						let a = JSON.parse(s2c.info);
						let vo: ActView23GuildRankViewVo = {
							info: a,
							titleName: "玩家名",
							titleValue: "荣耀值"
						};
						UIMgr.Ins.open(ActView23GuildRankView, UILayerType.View, vo);
					},
				]);
			},
		},
	],

	RankingTypeActivity368: [
		{
			viewType: CommonRankAndRewardPanelViewType.RANK,
			rankType: RankingType_Ranking_Enum.RankingTypeSailDraw,
			rankTypeTxt: "里程",
			rankSubType: 368,
			titleStr: "里程榜",
			tabbarData: {
				text: "里程榜",
				backgroundSelected: `${ResPathUtils.getCommonTexturePath("common/common_img_xuanzhong")}`,
				background: `${ResPathUtils.getCommonTexturePath("common/common_img_weixuan")}`,
			},
			showServerNum: true,
		},
	],

	RankingTypeActivity10: [
		{
			viewType: CommonRankAndRewardPanelViewType.RANK,
			rankType: RankingType_Ranking_Enum.RankingTypeMergeServerJarPlayer,
			rankTypeTxt: "积分",
			titleStr: "个人榜",
			tabbarData: {
				text: "个人榜",
				backgroundSelected: `${ResPathUtils.getCommonTexturePath("common/common_img_xuanzhong")}`,
				background: `${ResPathUtils.getCommonTexturePath("common/common_img_weixuan")}`,
			},
			showServerNum: true,
		},
		// {
		// 	viewType: CommonRankAndRewardPanelViewType.RANK,
		// 	rankType: RankingType_Ranking_Enum.RankingTypeMergeServerJarGuild,
		// 	rankTypeTxt: "积分",
		// 	titleStr: "蝶屋榜",
		// 	tabbarData: {
		// 		text: "蝶屋榜",
		// 		backgroundSelected: `${ResPathUtils.getCommonTexturePath("common/common_img_xuanzhong")}`,
		// 		background: `${ResPathUtils.getCommonTexturePath("common/common_img_weixuan")}`,
		// 	},
		// 	showServerNum: true,
		// 	showCheckFunc: () => {
		// 		ActivityProxy.Ins.GetCommonDetailInfoRequest({ code: 376 }, [
		// 			(s2c: GetCommonDetailInfoR_Activity_S2C) => {
		// 				let a = JSON.parse(s2c.info);
		// 				let vo: ActView23GuildRankViewVo = {
		// 					info: a,
		// 					titleName: "玩家名",
		// 					titleValue: "合服积分值"
		// 				};
		// 				UIMgr.Ins.open(ActView23GuildRankView, UILayerType.View, vo);
		// 			},
		// 		]);
		// 	},
		// 	noShowSelfFunc: (info) => {
		// 		return !info.selfRank.guildBaseInfo;
		// 	}
		// },
	],
	RankingTypeActivity10_Rew: [

		{
			viewType: CommonRankAndRewardPanelViewType.REWARD,
			rankType: RankingType_Ranking_Enum.RankingTypeMergeServerJarPlayer,
			titleStr: "个人奖励",
			tabbarData: {
				text: "个人奖励",
				backgroundSelected: `${ResPathUtils.getCommonTexturePath("common/common_img_xuanzhong")}`,
				background: `${ResPathUtils.getCommonTexturePath("common/common_img_weixuan")}`,
			},
		},

		// {
		// 	viewType: CommonRankAndRewardPanelViewType.REWARD,
		// 	rankType: RankingType_Ranking_Enum.RankingTypeMergeServerJarGuild,
		// 	titleStr: "蝶屋奖励",
		// 	tabbarData: {
		// 		text: "蝶屋奖励",
		// 		backgroundSelected: `${ResPathUtils.getCommonTexturePath("common/common_img_xuanzhong")}`,
		// 		background: `${ResPathUtils.getCommonTexturePath("common/common_img_weixuan")}`,
		// 	},
		// },
	],

	RankingTypeActivity1023: [
		{
			viewType: CommonRankAndRewardPanelViewType.RANK,
			rankType: RankingType_Ranking_Enum.RankingTypeActivity23Player,
			rankTypeTxt: "烤鸡",
			rankSubType: 1023,
			titleStr: "烤鸡榜",
			tabbarData: {
				text: "烤鸡榜",
				backgroundSelected: `${ResPathUtils.getCommonTexturePath("common/common_img_xuanzhong")}`,
				background: `${ResPathUtils.getCommonTexturePath("common/common_img_weixuan")}`,
			},
			showServerNum: true,
		},
		{
			viewType: CommonRankAndRewardPanelViewType.RANK,
			rankType: RankingType_Ranking_Enum.RankingTypeActivity23Guild,
			rankTypeTxt: "荣耀",
			rankSubType: 1023,
			titleStr: "荣耀榜",
			tabbarData: {
				text: "荣耀榜",
				backgroundSelected: `${ResPathUtils.getCommonTexturePath("common/common_img_xuanzhong")}`,
				background: `${ResPathUtils.getCommonTexturePath("common/common_img_weixuan")}`,
			},
			showServerNum: true,
			showCheckFunc: () => {
				ActivityProxy.Ins.GetCommonDetailInfoRequest({ code: 1023 }, [
					(s2c: GetCommonDetailInfoR_Activity_S2C) => {
						let a = JSON.parse(s2c.info);
						let vo: ActView23GuildRankViewVo = {
							info: a,
							titleName: "玩家名",
							titleValue: "荣耀值"
						};
						UIMgr.Ins.open(ActView23GuildRankView, UILayerType.View, vo);
					},
				]);
			},
		},
	],

	SeasonArenaReward: [
		{
			viewType: CommonRankAndRewardPanelViewType.REWARD,
			rankType: RankingType_Ranking_Enum.RankingTypeSeasonArenaDaily,
			titleStr: "每日结算",
			tabbarData: {
				text: "每日结算",
				backgroundSelected: `${ResPathUtils.getCommonTexturePath("common/common_img_xuanzhong")}`,
				background: `${ResPathUtils.getCommonTexturePath("common/common_img_weixuan")}`,
			},
		},

		{
			viewType: CommonRankAndRewardPanelViewType.REWARD,
			rankType: RankingType_Ranking_Enum.RankingTypeSeasonArenaWeek,
			titleStr: "每周结算",
			tabbarData: {
				text: "每周结算",
				backgroundSelected: `${ResPathUtils.getCommonTexturePath("common/common_img_xuanzhong")}`,
				background: `${ResPathUtils.getCommonTexturePath("common/common_img_weixuan")}`,
			},
		},
	],

	SeasonArenaRank: [
		{
			viewType: CommonRankAndRewardPanelViewType.RANK,
			rankType: RankingType_Ranking_Enum.RankingTypeSeasonArenaDaily,
			rankTypeTxt: "积分",
			showServerNum: true,
		},
	],
	TrialBossRank: [
		{
			viewType: CommonRankAndRewardPanelViewType.RANK,
			rankType: RankingType_Ranking_Enum.RankingTypeTrialBossHurt,
			rankTypeTxt: "伤害",
			showServerNum: true,
		},
	],
	TrialBossReward: [
		{
			/**界面类型*/
			viewType: CommonRankAndRewardPanelViewType.SHOW_REWARD,
			/**tabbar数据 */
			// tabbarData: {
			// 	icon: "ui/common/btn_yq/common_yq_guaji0",
			// 	iconSelect: "ui/common/btn_yq/common_yq_guaji1",
			// 	background: "ui/common/btn_yq/common_yq_0",
			// 	backgroundSelected: "ui/common/btn_yq/common_yq_1",
			// },
			// 标题栏描述
			titleBar: { title_01: "伤害", title_02: "奖励" },
			titleStr: "奖励详情",
			// 获取奖励数据
			getRewardList: () => {
				return TrialBossModule.Ins.getShowRewardList();
			},
		},
	],
	FrightChallengeRewards_27: [
		{
			/**界面类型 */
			viewType: CommonRankAndRewardPanelViewType.SHOW_REWARD,
			/**标题栏描述 */
			titleBar: { title_01: "关卡", title_02: "奖励" },
			titleStr: "奖励详情",
			/**获得奖励数据 */
			getRewardList(...args) {
				return ActivityModule.Ins.getShowRewardList(EActivityType_Activity_Enum.ExtremeBattle);
			},
		},
	],
	FrightChallengeRewards_7027: [
		{
			/**界面类型 */
			viewType: CommonRankAndRewardPanelViewType.SHOW_REWARD,
			/**标题栏描述 */
			titleBar: { title_01: "关卡", title_02: "奖励" },
			titleStr: "奖励详情",
			/**获得奖励数据 */
			getRewardList(...args) {
				return ActivityModule.Ins.getShowRewardList(EActivityType_Activity_Enum.HalloweenBattle);
			},
		},
	],
	FrightChallengeRewards_8027: [
		{
			/**界面类型 */
			viewType: CommonRankAndRewardPanelViewType.SHOW_REWARD,
			/**标题栏描述 */
			titleBar: { title_01: "关卡", title_02: "奖励" },
			titleStr: "奖励详情",
			/**获得奖励数据 */
			getRewardList(...args) {
				return ActivityModule.Ins.getShowRewardList(EActivityType_Activity_Enum.LanternExtremeBattle);
			},
		},
	],
	FrightChallengeRewards_10027: [
		{
			/**界面类型 */
			viewType: CommonRankAndRewardPanelViewType.SHOW_REWARD,
			/**标题栏描述 */
			titleBar: { title_01: "关卡", title_02: "奖励" },
			titleStr: "奖励详情",
			/**获得奖励数据 */
			getRewardList(...args) {
				return ActivityModule.Ins.getShowRewardList(EActivityType_Activity_Enum.SchoolStartExtremeBattle);
			},
		},
	],
	FrightChallengeRewards_11027: [
		{
			/**界面类型 */
			viewType: CommonRankAndRewardPanelViewType.SHOW_REWARD,
			/**标题栏描述 */
			titleBar: { title_01: "关卡", title_02: "奖励" },
			titleStr: "奖励详情",
			/**获得奖励数据 */
			getRewardList(...args) {
				return ActivityModule.Ins.getShowRewardList(11027);
			},
		},
	],
	// Act343RoundRewards: [
	// 	{
	// 		/**界面类型 */
	// 		viewType: CommonRankAndRewardPanelViewType.SHOW_REWARD,
	// 		/**标题栏描述 */
	// 		titleBar: { title_01: "圈数", title_02: "奖励" },
	// 		titleStr: "奖励详情",
	// 		/**获得奖励数据 */
	// 		getRewardList(...args) {
	// 			let dataList: Array<RankShowRewardDataInfo> = [];

	// 			let data: { round: number; id: number; stepList: number[]; targeted: any } = ActivityModule.Ins.getData(EActivityType_Activity_Enum.Monopoly);
	// 			let info = ActivityModule.Ins.getInfo(EActivityType_Activity_Enum.Monopoly);

	// 			let targeted = data.targeted ?? [];
	// 			if (!Array.isArray(targeted)) {
	// 				targeted = [];
	// 			}
	// 			let curGetedNum = targeted.length || 1;
	// 			curGetedNum = curGetedNum % info.config[5] == 0 ? curGetedNum + 1 : curGetedNum;
	// 			let showNum = Math.ceil(curGetedNum / info.config[5]) * info.config[5];

	// 			let config = info.config[3];
	// 			for (let i = 0, len = config?.length || 0; i < len; i++) {
	// 				if (i >= showNum) {
	// 					break;
	// 				}

	// 				let item = config[i];
	// 				let rewards: Array<{ code: number; type: number; num: number }> = [];
	// 				item[1].forEach((reward: number[]) => {
	// 					let rewardTemp: { code: number; type: number; num: number } = { code: reward[1], type: reward[0], num: reward[2] };
	// 					rewards.push(rewardTemp);
	// 				});
	// 				let data: RankShowRewardDataInfo = {
	// 					targetDesc: i18n`第${item[0]}圈`,
	// 					rewards: rewards,
	// 					additionData: { id: item[0] },
	// 					isReceive: false,
	// 				};
	// 				dataList.push(data);
	// 			}

	// 			dataList.sort((itemA, itemB) => {
	// 				return itemA.additionData.id - itemB.additionData.id;
	// 			});
	// 			return dataList;
	// 		},
	// 	},
	// ],
	// Act10343RoundRewards: [
	// 	{
	// 		/**界面类型 */
	// 		viewType: CommonRankAndRewardPanelViewType.SHOW_REWARD,
	// 		/**标题栏描述 */
	// 		titleBar: { title_01: "圈数", title_02: "奖励" },
	// 		titleStr: "奖励详情",
	// 		/**获得奖励数据 */
	// 		getRewardList(...args) {
	// 			let dataList: Array<RankShowRewardDataInfo> = [];

	// 			let data: { round: number; id: number; stepList: number[]; targeted: any } = ActivityModule.Ins.getData(10343);
	// 			let info = ActivityModule.Ins.getInfo(10343);

	// 			let targeted = data.targeted ?? [];
	// 			if (!Array.isArray(targeted)) {
	// 				targeted = [];
	// 			}
	// 			let curGetedNum = targeted.length || 1;
	// 			curGetedNum = curGetedNum % info.config[5] == 0 ? curGetedNum + 1 : curGetedNum;
	// 			let showNum = Math.ceil(curGetedNum / info.config[5]) * info.config[5];

	// 			let config = info.config[3];
	// 			for (let i = 0, len = config?.length || 0; i < len; i++) {
	// 				if (i >= showNum) {
	// 					break;
	// 				}

	// 				let item = config[i];
	// 				let rewards: Array<{ code: number; type: number; num: number }> = [];
	// 				item[1].forEach((reward: number[]) => {
	// 					let rewardTemp: { code: number; type: number; num: number } = { code: reward[1], type: reward[0], num: reward[2] };
	// 					rewards.push(rewardTemp);
	// 				});
	// 				let data: RankShowRewardDataInfo = {
	// 					targetDesc: i18n`第${item[0]}圈`,
	// 					rewards: rewards,
	// 					additionData: { id: item[0] },
	// 					isReceive: false,
	// 				};
	// 				dataList.push(data);
	// 			}

	// 			dataList.sort((itemA, itemB) => {
	// 				return itemA.additionData.id - itemB.additionData.id;
	// 			});
	// 			return dataList;
	// 		},
	// 	},
	// ],
	CanyonRank: [
		{
			viewType: CommonRankAndRewardPanelViewType.RANK,
			rankType: RankingType_Ranking_Enum.RankingTypeCanyon,
			// tabTxt: "关卡",
			rankTypeTxt: "波数",
			showServerNum: true,
			cacheTime: 0,
			decorateValueFunc: (key, showTyep) => {
				if (showTyep == RankItemShowType.Top3) {
					return i18n`第${key}波`;
				} else {
					return key + i18n("波数");
				}
			},
		},
	],
	GuildWarRank: [
		{
			viewType: CommonRankAndRewardPanelViewType.RANK,
			rankType: RankingType_Ranking_Enum.RankingTypeGuildWarScore,
			tabTxt: "蝶屋排行",
			rankTypeTxt: "积分",
			decorateRichTextFunc: (data) => {
				// let nums = JSON.parse(data.additionInfo || "[0,0,0,0,0]");
				// let str = ` <outline color=black width=2><color=#ffac5b><size=20>${nums[0]}胜${nums[1]}平${nums[2]}负</size><br/><size=18><color=#60ffa3>破塔</color>${nums[3]}<color=#5bfff5> 失塔</color>${nums[4]}</size> </color></outline>`;
				let str = i18n`<color=542E2E>【${data.guildBaseInfo?.serverName || ""}】\n  战力：${NumberFormatUtils.formatNumStyle1(data.guildBaseInfo?.fightCap) || 0}</color>`;
				return str;
			},
			decorateRankTitleStr: () => {
				if (GuildWarModule.Ins.zoneInfo.warType == GuildWarType_Guild_Enum.Master || GuildWarModule.Ins.zoneInfo.warType == GuildWarType_Guild_Enum.Peak) {
					let warType = GuildWarModule.Ins.zoneInfo.warType ?? GuildWarType_Guild_Enum.Normal;
					switch (warType) {
						case GuildWarType_Guild_Enum.Normal:
							return i18n("排行榜");
						case GuildWarType_Guild_Enum.Master:
							return i18n("星耀排行榜");
						case GuildWarType_Guild_Enum.Peak:
							return i18n("巅峰排行榜");
						default:
							return i18n("排行榜");
					}
				} else {
					return i18n("排行榜");
				}
			},
			decorateRankTitleImg: () => {
				if (GuildWarModule.Ins.zoneInfo.warType == GuildWarType_Guild_Enum.Peak) {
					return "rank/ui/rank/phb_img_dianfeng1";
				} else if (GuildWarModule.Ins.zoneInfo.warType == GuildWarType_Guild_Enum.Master) {
					return "rank/ui/rank/phb_img_xingyao1";
				} else {
					return "rank/ui/rank/phb_img_paihang";
				}
			},
			decorateRiseFunc: (data: CommonRankItem_GameDef_S2C) => {
				if (!data.additionInfo || Number.isNaN(data.additionInfo)) {
					return "";
				}

				let res = "";
				let RiseType: GuildWarRiseType_Guild_Enum = Number(data.additionInfo);
				switch (RiseType) {
					case GuildWarRiseType_Guild_Enum.Demotion: {
						res = "rank/ui/rank/gj_img_taotai";
						break;
					}
					case GuildWarRiseType_Guild_Enum.None: {
						res = "";
						break;
					}
					case GuildWarRiseType_Guild_Enum.Rise: {
						res = "rank/ui/rank/gj_img_jinji";
						break;
					}
				}

				return res;
			},
		},
		{
			viewType: CommonRankAndRewardPanelViewType.RANK,
			rankType: RankingType_Ranking_Enum.RankingTypeGuildWarPlayer,
			tabTxt: "个人排行",
			rankTypeTxt: "破敌数",
			decorateValueFunc: (key, showTyep) => {
				if (showTyep == RankItemShowType.Top3) {
					return key + "";
				} else {
					return key + "";
				}
			},
			decorateRankTitleStr: () => {
				if (GuildWarModule.Ins.zoneInfo.warType == GuildWarType_Guild_Enum.Master || GuildWarModule.Ins.zoneInfo.warType == GuildWarType_Guild_Enum.Peak) {
					let warType = GuildWarModule.Ins.zoneInfo.warType ?? GuildWarType_Guild_Enum.Normal;
					switch (warType) {
						case GuildWarType_Guild_Enum.Normal:
							return i18n("排行榜");
						case GuildWarType_Guild_Enum.Master:
							return i18n("星耀排行榜");
						case GuildWarType_Guild_Enum.Peak:
							return i18n("巅峰排行榜");
						default:
							return i18n("排行榜");
					}
				} else {
					return i18n("排行榜");
				}
			},
			decorateRankTitleImg: () => {
				if (GuildWarModule.Ins.zoneInfo.warType == GuildWarType_Guild_Enum.Peak) {
					return "rank/ui/rank/phb_img_dianfeng1";
				} else if (GuildWarModule.Ins.zoneInfo.warType == GuildWarType_Guild_Enum.Master) {
					return "rank/ui/rank/phb_img_xingyao1";
				} else {
					return "rank/ui/rank/phb_img_paihang";
				}
			},
		},
		{
			viewType: CommonRankAndRewardPanelViewType.REWARD,
			rankType: RankingType_Ranking_Enum.RankingTypeGuildWarScore,
			tabTxt: "蝶屋奖励",
			titleStr: "蝶屋结算",
		},

		{
			viewType: CommonRankAndRewardPanelViewType.REWARD,
			rankType: RankingType_Ranking_Enum.RankingTypeGuildWarPlayer,
			tabTxt: "个人奖励",
			titleStr: "个人结算",
		},
	],
	GuildWarRankPeak: [
		{
			viewType: CommonRankAndRewardPanelViewType.RANK,
			rankType: RankingType_Ranking_Enum.RankingTypeGuildWarScore,
			tabTxt: "蝶屋排行",
			rankTypeTxt: "积分",
			decorateRichTextFunc: (data) => {
				// let nums = JSON.parse(data.additionInfo || "[0,0,0,0,0]");
				// let str = ` <outline color=black width=2><color=#ffac5b><size=20>${nums[0]}胜${nums[1]}平${nums[2]}负</size><br/><size=18><color=#60ffa3>破塔</color>${nums[3]}<color=#5bfff5> 失塔</color>${nums[4]}</size> </color></outline>`;
				let str = i18n`<color=542E2E>【${data.guildBaseInfo?.serverName || ""}】\n  战力：${NumberFormatUtils.formatNumStyle1(data.guildBaseInfo?.fightCap) || 0}</color>`;
				return str;
			},
			decorateRankTitleStr: () => {
				if (GuildWarModule.Ins.zoneInfo.warType == GuildWarType_Guild_Enum.Master || GuildWarModule.Ins.zoneInfo.warType == GuildWarType_Guild_Enum.Peak) {
					let warType = GuildWarModule.Ins.zoneInfo.warType ?? GuildWarType_Guild_Enum.Normal;
					switch (warType) {
						case GuildWarType_Guild_Enum.Normal:
							return i18n("排行榜");
						case GuildWarType_Guild_Enum.Master:
							return i18n("星耀排行榜");
						case GuildWarType_Guild_Enum.Peak:
							return i18n("巅峰排行榜");
						default:
							return i18n("排行榜");
					}
				} else {
					return i18n("排行榜");
				}
			},
			decorateRankTitleImg: () => {
				if (GuildWarModule.Ins.zoneInfo.warType == GuildWarType_Guild_Enum.Peak) {
					return "rank/ui/rank/phb_img_dianfeng1";
				} else if (GuildWarModule.Ins.zoneInfo.warType == GuildWarType_Guild_Enum.Master) {
					return "rank/ui/rank/phb_img_xingyao1";
				} else {
					return "rank/ui/rank/phb_img_paihang";
				}
			},
			decorateRiseFunc: (data: CommonRankItem_GameDef_S2C) => {
				if (!data.additionInfo || Number.isNaN(data.additionInfo)) {
					return "";
				}

				let res = "";
				let RiseType: GuildWarRiseType_Guild_Enum = Number(data.additionInfo);
				switch (RiseType) {
					case GuildWarRiseType_Guild_Enum.Demotion: {
						res = "rank/ui/rank/gj_img_taotai";
						break;
					}
					case GuildWarRiseType_Guild_Enum.None: {
						res = "";
						break;
					}
					case GuildWarRiseType_Guild_Enum.Rise: {
						res = "rank/ui/rank/gj_img_jinji";
						break;
					}
				}

				return res;
			},
		},

		{
			viewType: CommonRankAndRewardPanelViewType.RANK,
			rankType: RankingType_Ranking_Enum.RankingTypeGuildWarPlayer,
			tabTxt: "个人排行",
			rankTypeTxt: "破敌数",
			decorateValueFunc: (key, showTyep) => {
				if (showTyep == RankItemShowType.Top3) {
					return key + "";
				} else {
					return key + "";
				}
			},
			decorateRankTitleStr: () => {
				if (GuildWarModule.Ins.zoneInfo.warType == GuildWarType_Guild_Enum.Master || GuildWarModule.Ins.zoneInfo.warType == GuildWarType_Guild_Enum.Peak) {
					let warType = GuildWarModule.Ins.zoneInfo.warType ?? GuildWarType_Guild_Enum.Normal;
					switch (warType) {
						case GuildWarType_Guild_Enum.Normal:
							return i18n("排行榜");
						case GuildWarType_Guild_Enum.Master:
							return i18n("星耀排行榜");
						case GuildWarType_Guild_Enum.Peak:
							return i18n("巅峰排行榜");
						default:
							return i18n("排行榜");
					}
				} else {
					return i18n("排行榜");
				}
			},
			decorateRankTitleImg: () => {
				if (GuildWarModule.Ins.zoneInfo.warType == GuildWarType_Guild_Enum.Peak) {
					return "rank/ui/rank/phb_img_dianfeng1";
				} else if (GuildWarModule.Ins.zoneInfo.warType == GuildWarType_Guild_Enum.Master) {
					return "rank/ui/rank/phb_img_xingyao1";
				} else {
					return "rank/ui/rank/phb_img_paihang";
				}
			},
		},
		{
			viewType: CommonRankAndRewardPanelViewType.REWARD,
			rankType: RankingType_Ranking_Enum.RankingTypeGuildWarScorePeak,
			tabTxt: "蝶屋奖励",
			titleStr: "蝶屋结算",
		},

		{
			viewType: CommonRankAndRewardPanelViewType.REWARD,
			rankType: RankingType_Ranking_Enum.RankingTypeGuildWarPlayerPeak,
			tabTxt: "个人奖励",
			titleStr: "个人结算",
		},
	],
	ServerBossRank: [
		{
			viewType: CommonRankAndRewardPanelViewType.RANK,
			rankType: RankingType_Ranking_Enum.RankingTypePlayerServerBossHurt,
			tabTxt: "个人伤害",
			rankTypeTxt: "伤害",
		},
		{
			viewType: CommonRankAndRewardPanelViewType.RANK,
			rankType: RankingType_Ranking_Enum.RankingTypeGuildServerBossHurt,
			tabTxt: "蝶屋伤害 ",
			rankTypeTxt: "伤害",
		},

		{
			viewType: CommonRankAndRewardPanelViewType.REWARD,
			rankType: RankingType_Ranking_Enum.RankingTypePlayerServerBossHurt,
			tabTxt: "个人奖励",
			titleStr: "个人结算",
		},
		{
			viewType: CommonRankAndRewardPanelViewType.REWARD,
			rankType: RankingType_Ranking_Enum.RankingTypeGuildServerBossHurt,
			tabTxt: "蝶屋奖励",
			titleStr: "蝶屋结算",
		},
	],
	ServerBossReward: [
		{
			/**界面类型*/
			viewType: CommonRankAndRewardPanelViewType.SHOW_REWARD,
			/**tabbar数据 */
			// tabbarData: {
			// 	icon: "ui/common/btn_yq/common_yq_guaji0",
			// 	iconSelect: "ui/common/btn_yq/common_yq_guaji1",
			// 	background: "ui/common/btn_yq/common_yq_0",
			// 	backgroundSelected: "ui/common/btn_yq/common_yq_1",
			// },
			// 标题栏描述
			titleBar: { title_01: "伤害", title_02: "奖励" },
			titleStr: "奖励详情",
			// 获取奖励数据
			getRewardList: () => {
				return ServerBossModule.Ins.getShowRewardList();
			},
		},
	],
	ServerArenaRank: [
		{
			viewType: CommonRankAndRewardPanelViewType.RANK,
			rankType: RankingType_Ranking_Enum.RankingTypeServerArena,
			rankTypeTxt: "积分",
			decorateRankTitleStr: () => {
				let warType = ServerArenaModule.Ins.warType ?? ServerArenaType_Common_Enum.Normal;
				switch (warType) {
					case ServerArenaType_Common_Enum.Normal:
						return i18n("钻石排行榜");
					case ServerArenaType_Common_Enum.Master:
						return i18n("星耀排行榜");
					case ServerArenaType_Common_Enum.Peak:
						return i18n("巅峰排行榜");
					default:
						return i18n("排行榜");
				}
			},
			decorateRankTitleImg: () => {
				let warType = ServerArenaModule.Ins.warType ?? ServerArenaType_Common_Enum.Normal;
				if (warType == ServerArenaType_Common_Enum.Peak) {
					return "rank/ui/rank/phb_img_dianfeng1";
				} else if (warType == ServerArenaType_Common_Enum.Master) {
					return "rank/ui/rank/phb_img_xingyao1";
				} else {
					return "rank/ui/rank/phb_img_paihang";
				}
			},
			getDynamicCacheTime: () => {
				let warType = ServerArenaModule.Ins.warType ?? ServerArenaType_Common_Enum.Normal;
				if (warType == ServerArenaType_Common_Enum.Peak) {
					return 0;
				}
				return undefined;
			},
		},
	],
	ServerArenaRewardNormal: [
		{
			viewType: CommonRankAndRewardPanelViewType.REWARD,
			rankType: RankingType_Ranking_Enum.RankingTypeServerArena,
			titleStr: "赛季结算",
			tabbarData: {
				text: "赛季结算",
				backgroundSelected: `${ResPathUtils.getCommonTexturePath("common/common_img_xuanzhong")}`,
				background: `${ResPathUtils.getCommonTexturePath("common/common_img_weixuan")}`,
			},
		},
	],
	ServerArenaRewardPeak: [
		{
			viewType: CommonRankAndRewardPanelViewType.REWARD,
			rankType: RankingType_Ranking_Enum.RankingTypeServerArenaPeak,
			titleStr: "赛季结算",
			tabbarData: {
				text: "赛季结算",
				backgroundSelected: `${ResPathUtils.getCommonTexturePath("common/common_img_xuanzhong")}`,
				background: `${ResPathUtils.getCommonTexturePath("common/common_img_weixuan")}`,
			},
		},
	],
	QualifyingRank: [
		{
			viewType: CommonRankAndRewardPanelViewType.RANK,
			rankType: RankingType_Ranking_Enum.RankingTypeServerQualifying,
			tabTxt: "个人排行",
			rankTypeTxt: "积分",
			viewClass: QaulifyingRankView,
		},
	],
	SnowManRank: [
		{
			viewType: CommonRankAndRewardPanelViewType.RANK,
			rankType: RankingType_Ranking_Enum.RankingTypeNewZoneBeachRank,
			tabTxt: "积分排行",
			rankTypeTxt: "积分",
			showServerNum: true,
			showCheckFunc: () => {
				ActivityProxy.Ins.GetCommonDetailInfoRequest({ code: EActivityType_Activity_Enum.BeachDiaoBao }, [
					(s2c: GetCommonDetailInfoR_Activity_S2C) => {
						let a = JSON.parse(s2c.info);
						let vo: ActView23GuildRankViewVo = {
							info: a,
							titleName: "玩家名",
							titleValue: "积分"
						};
						UIMgr.Ins.open(ActView23GuildRankView, UILayerType.View, vo);
					},
				]);
			},
		},
		{
			viewType: CommonRankAndRewardPanelViewType.REWARD,
			rankType: RankingType_Ranking_Enum.RankingTypeNewZoneBeachRank,
			tabTxt: "积分奖励",
			titleStr: "积分奖励",
		},
	],
	Act363Rank: [
		{
			viewType: CommonRankAndRewardPanelViewType.RANK,
			rankType: RankingType_Ranking_Enum.RankingTypeGuildCultivate,
			tabTxt: "成长排行",
			rankTypeTxt: "成长",
			showServerNum: true,
			showCheckFunc: () => {
				ActivityProxy.Ins.GetCommonDetailInfoRequest({ code: EActivityType_Activity_Enum.GuildCultivate }, [
					(s2c: GetCommonDetailInfoR_Activity_S2C) => {
						let a = JSON.parse(s2c.info);
						let vo: ActView23GuildRankViewVo = {
							info: a,
							titleName: "玩家名",
							titleValue: "成长值"
						};
						UIMgr.Ins.open(ActView23GuildRankView, UILayerType.View, vo);
					},
				]);
			},
			noShowSelfFunc: (info) => {
				return !info.selfRank.guildBaseInfo;
			}
		},
		{
			viewType: CommonRankAndRewardPanelViewType.REWARD,
			rankType: RankingType_Ranking_Enum.RankingTypeGuildCultivate,
			tabTxt: "成长奖励",
			titleStr: "成长奖励",
		},
	],
	Act4363Rank: [
		{
			viewType: CommonRankAndRewardPanelViewType.RANK,
			rankType: RankingType_Ranking_Enum.RankingTypeGuildCultivate,
			tabTxt: "成长排行",
			rankTypeTxt: "成长",
			showServerNum: true,
			showCheckFunc: () => {
				ActivityProxy.Ins.GetCommonDetailInfoRequest({ code: 4363 }, [
					(s2c: GetCommonDetailInfoR_Activity_S2C) => {
						let a = JSON.parse(s2c.info);
						let vo: ActView23GuildRankViewVo = {
							info: a,
							titleName: "玩家名",
							titleValue: "成长值"
						};
						UIMgr.Ins.open(ActView23GuildRankView, UILayerType.View, vo);
					},
				]);
			},
			noShowSelfFunc: (info) => {
				return !info.selfRank.guildBaseInfo;
			}
		},
		{
			viewType: CommonRankAndRewardPanelViewType.REWARD,
			rankType: RankingType_Ranking_Enum.RankingTypeGuildCultivate,
			tabTxt: "成长奖励",
			titleStr: "成长奖励",
		},
	],
	Act1363Rank: [
		{
			viewType: CommonRankAndRewardPanelViewType.RANK,
			rankType: RankingType_Ranking_Enum.RankingTypeGuildCultivate,
			tabTxt: "建设排行",
			rankTypeTxt: "建设",
			showServerNum: true,
			showCheckFunc: () => {
				ActivityProxy.Ins.GetCommonDetailInfoRequest({ code: 1363 }, [
					(s2c: GetCommonDetailInfoR_Activity_S2C) => {
						let a = JSON.parse(s2c.info);
						let vo: ActView23GuildRankViewVo = {
							info: a,
							titleName: "玩家名",
							titleValue: "成长值"
						};
						UIMgr.Ins.open(ActView23GuildRankView, UILayerType.View, vo);
					},
				]);
			},
			noShowSelfFunc: (info) => {
				return !info.selfRank.guildBaseInfo;
			}
		},
		{
			viewType: CommonRankAndRewardPanelViewType.REWARD,
			rankType: RankingType_Ranking_Enum.RankingTypeGuildCultivate,
			tabTxt: "排行奖励",
			titleStr: "排行奖励",
		},
	],
	Act2363Rank: [
		{
			viewType: CommonRankAndRewardPanelViewType.RANK,
			rankType: RankingType_Ranking_Enum.RankingTypeGuildCultivate,
			tabTxt: "成长排行",
			rankTypeTxt: "成长",
			showServerNum: true,
			showCheckFunc: () => {
				ActivityProxy.Ins.GetCommonDetailInfoRequest({ code: 2363 }, [
					(s2c: GetCommonDetailInfoR_Activity_S2C) => {
						let a = JSON.parse(s2c.info);
						let vo: ActView23GuildRankViewVo = {
							info: a,
							titleName: "玩家名",
							titleValue: "成长值"
						};
						UIMgr.Ins.open(ActView23GuildRankView, UILayerType.View, vo);
					},
				]);
			},
			noShowSelfFunc: (info) => {
				return !info.selfRank.guildBaseInfo;
			}
		},
		{
			viewType: CommonRankAndRewardPanelViewType.REWARD,
			rankType: RankingType_Ranking_Enum.RankingTypeGuildCultivate,
			tabTxt: "排行奖励",
			titleStr: "排行奖励",
		},
	],
	

	Act3363Rank: [
		{
			viewType: CommonRankAndRewardPanelViewType.RANK,
			rankType: RankingType_Ranking_Enum.RankingTypeGuildCultivate,
			tabTxt: "成长排行",
			rankTypeTxt: "成长",
			showServerNum: true,
			showCheckFunc: () => {
				ActivityProxy.Ins.GetCommonDetailInfoRequest({ code: 3363 }, [
					(s2c: GetCommonDetailInfoR_Activity_S2C) => {
						let a = JSON.parse(s2c.info);
						let vo: ActView23GuildRankViewVo = {
							info: a,
							titleName: "玩家名",
							titleValue: "成长值"
						};
						UIMgr.Ins.open(ActView23GuildRankView, UILayerType.View, vo);
					},
				]);
			},
			noShowSelfFunc: (info) => {
				return !info.selfRank.guildBaseInfo;
			}
		},
		{
			viewType: CommonRankAndRewardPanelViewType.REWARD,
			rankType: RankingType_Ranking_Enum.RankingTypeGuildCultivate,
			tabTxt: "排行奖励",
			titleStr: "排行奖励",
		},
	],
	Act5363Rank: [
		{
			viewType: CommonRankAndRewardPanelViewType.RANK,
			rankType: RankingType_Ranking_Enum.RankingTypeGuildCultivate,
			tabTxt: "成长排行",
			rankTypeTxt: "成长",
			showServerNum: true,
			showCheckFunc: () => {
				ActivityProxy.Ins.GetCommonDetailInfoRequest({ code: 5363 }, [
					(s2c: GetCommonDetailInfoR_Activity_S2C) => {
						let a = JSON.parse(s2c.info);
						let vo: ActView23GuildRankViewVo = {
							info: a,
							titleName: "玩家名",
							titleValue: "成长值"
						};
						UIMgr.Ins.open(ActView23GuildRankView, UILayerType.View, vo);
					},
				]);
			},
			noShowSelfFunc: (info) => {
				return !info.selfRank.guildBaseInfo;
			}
		},
		{
			viewType: CommonRankAndRewardPanelViewType.REWARD,
			rankType: RankingType_Ranking_Enum.RankingTypeGuildCultivate,
			tabTxt: "排行奖励",
			titleStr: "排行奖励",
		},
	],

	GuildFortressRankReward1: [
		{
			viewType: CommonRankAndRewardPanelViewType.SHOW_REWARD,
			titleBar: { title_01: "排行", title_02: "奖励" },
			tabTxt: "王者蝶屋",
			titleStr: "王者赛区奖励",
			getRewardList(...args) {
				return GuildFortressModule.Ins.getRankReward(RankingType_Ranking_Enum.RankingTypeGuildFortressGuild);
			},
		},
		{
			viewType: CommonRankAndRewardPanelViewType.SHOW_REWARD,
			titleBar: { title_01: "排行", title_02: "奖励" },
			tabTxt: "王者个人",
			titleStr: "王者赛区奖励",
			getRewardList(...args) {
				return GuildFortressModule.Ins.getRankReward(RankingType_Ranking_Enum.RankingTypeGuildFortressPersonal);
			},
		},
		{
			viewType: CommonRankAndRewardPanelViewType.SHOW_REWARD,
			titleBar: { title_01: "排行", title_02: "奖励" },
			tabTxt: "星耀蝶屋",
			titleStr: "星耀赛区奖励",
			getRewardList(...args) {
				return GuildFortressModule.Ins.getRankReward(RankingType_Ranking_Enum.RankingTypeGuildFortressGuild2);
			},
		},
		{
			viewType: CommonRankAndRewardPanelViewType.SHOW_REWARD,
			titleBar: { title_01: "排行", title_02: "奖励" },
			tabTxt: "星耀个人",
			titleStr: "星耀赛区奖励",
			getRewardList(...args) {
				return GuildFortressModule.Ins.getRankReward(RankingType_Ranking_Enum.RankingTypeGuildFortressPersonal2);
			},
		},
	],
	GuildFortressRankReward2: [
		{
			viewType: CommonRankAndRewardPanelViewType.SHOW_REWARD,
			titleBar: { title_01: "排行", title_02: "奖励" },
			tabTxt: "蝶屋奖励",
			titleStr: "蝶屋奖励",
			getRewardList(...args) {
				return GuildFortressModule.Ins.getRankReward(RankingType_Ranking_Enum.RankingTypeGuildFortressGuild2);
			},
		},
		{
			viewType: CommonRankAndRewardPanelViewType.SHOW_REWARD,
			titleBar: { title_01: "排行", title_02: "奖励" },
			tabTxt: "个人奖励",
			titleStr: "个人奖励",
			getRewardList(...args) {
				return GuildFortressModule.Ins.getRankReward(RankingType_Ranking_Enum.RankingTypeGuildFortressPersonal2);
			},
		},
	],
	GuildFortressMonthRankReward: [
		{
			viewType: CommonRankAndRewardPanelViewType.SHOW_REWARD,
			titleBar: { title_01: "排行", title_02: "奖励" },
			tabTxt: "蝶屋奖励",
			titleStr: "蝶屋奖励",
			getRewardList(...args) {
				return GuildFortressModule.Ins.getRankReward(RankingType_Ranking_Enum.RankingTypeGuildFortressMonthGuild);
			},
		},
		{
			viewType: CommonRankAndRewardPanelViewType.SHOW_REWARD,
			titleBar: { title_01: "排行", title_02: "奖励" },
			tabTxt: "个人奖励",
			titleStr: "个人奖励",
			getRewardList(...args) {
				return GuildFortressModule.Ins.getRankReward(RankingType_Ranking_Enum.RankingTypeGuildFortressMonthPersonal);
			},
		},
	],
	ProfBossRank: [
		{
			viewType: CommonRankAndRewardPanelViewType.RANK,
			rankType: RankingType_Ranking_Enum.RankingTypeProfBossDayRank,
			tabTxt: "个人伤害",
			rankTypeTxt: "伤害",
		},
		{
			viewType: CommonRankAndRewardPanelViewType.RANK,
			rankType: RankingType_Ranking_Enum.RankingTypeProfBossWeekRank,
			tabTxt: "个人积分",
			rankTypeTxt: "积分",
			decorateRichTextFunc: (data) => {
				let additionInfo = JSON.parse(data.additionInfo || "");
				let fightCap = additionInfo && additionInfo.maxFightCap || 0
				let str = i18n`最高战力: ${NumberFormatUtils.formatNumStyle1(fightCap)}`;
				return str;
			},
		},

		{
			viewType: CommonRankAndRewardPanelViewType.REWARD,
			rankType: RankingType_Ranking_Enum.RankingTypeProfBossDayRank,
			tabTxt: "伤害奖励",
			titleStr: "伤害奖励",
			bottomTipTxt: '伤害奖励每天22点结算',
		},
		{
			viewType: CommonRankAndRewardPanelViewType.REWARD,
			rankType: RankingType_Ranking_Enum.RankingTypeProfBossWeekRank,
			tabTxt: "积分奖励",
			titleStr: "积分奖励",
			bottomTipTxt: '积分奖励每周一0点结算',
		},
	],
	ProfTowerRank1: [
		{
			viewType: CommonRankAndRewardPanelViewType.RANK,
			rankType: RankingType_Ranking_Enum.RankingTypeProfPagodaTeam1,
			rankTypeTxt: "层数",
			showServerNum: true,
		},
	],
	ProfTowerRank2: [
		{
			viewType: CommonRankAndRewardPanelViewType.RANK,
			rankType: RankingType_Ranking_Enum.RankingTypeProfPagodaTeam2,
			rankTypeTxt: "层数",
			showServerNum: true,
		},
	],
	ProfTowerRank3: [
		{
			viewType: CommonRankAndRewardPanelViewType.RANK,
			rankType: RankingType_Ranking_Enum.RankingTypeProfPagodaTeam3,
			rankTypeTxt: "层数",
			showServerNum: true,
		},
	],
	Act404Ranking: [
		{
			viewType: CommonRankAndRewardPanelViewType.REWARD,
			rankType: RankingType_Ranking_Enum.RankingTypeRecruit7Day,
			rankTypeTxt: "次数",
			rankSubType: EActivityType_Activity_Enum.LimitTimeRanking,
			titleStr: "选拔冲榜",
			cacheTime: 2,
			tabTxt: "选拔",
		},
		{
			viewType: CommonRankAndRewardPanelViewType.REWARD,
			rankType: RankingType_Ranking_Enum.RankingTypeColour7Day,
			rankTypeTxt: "积分",
			rankSubType: EActivityType_Activity_Enum.LimitTimeRanking,
			titleStr: "魂火冲榜",
			cacheTime: 2,
			tabTxt: "魂火",
		}
	],
	Act392Ranking: [
		{
			viewType: CommonRankAndRewardPanelViewType.REWARD,
			rankType: RankingType_Ranking_Enum.RankingTypeHangUpSection,
			rankTypeTxt: "关卡",
			rankSubType: EActivityType_Activity_Enum.NewLimitTimeRanking,
			titleStr: "关卡冲榜",
			cacheTime: 2,
			tabTxt: "关卡",
		},
	],
	AbattoirRank: [
		{
			viewType: CommonRankAndRewardPanelViewType.RANK,
			rankType: RankingType_Ranking_Enum.RankingTypeAbattoir,
			rankSubType: EActivityType_Activity_Enum.Abattoir,
			rankTypeTxt: "积分",
			showServerNum: true,
			tabTxt: "个人排名",
		},
		{
			viewType: CommonRankAndRewardPanelViewType.REWARD,
			rankType: RankingType_Ranking_Enum.RankingTypeAbattoir,
			rankSubType: EActivityType_Activity_Enum.Abattoir,
			rankTypeTxt: "奖励",
			titleStr: "排名奖励",
			tabTxt: "排名奖励",
		},
	],
	AbattoirRewardPreview: [
		{
			viewType: CommonRankAndRewardPanelViewType.SHOW_REWARD,
			titleBar: { title_01: "胜利场次", title_02: "奖励" },
			titleStr: "奖励预览",
			getRewardList: () => {
				return AbattoirModule.Ins.getShowRewardList();
			},
		},
	],
	TournamentRank: [
		{
			viewType: CommonRankAndRewardPanelViewType.RANK,
			rankType: RankingType_Ranking_Enum.RankingTypeHangUpCompetition,
			tabTxt: "关卡",
			rankTypeTxt: "关卡",
			showServerNum: false,
			tabbarData: {
				text: "关卡",
				background: ResPathUtils.getCommonTexturePath("tab/common_bth_cwanniu_04"),
				backgroundSelected: ResPathUtils.getCommonTexturePath("tab/common_bth_cwanniu_03"),
				foreground: ResPathUtils.getCommonTexturePath("tab/common_bth_jiantou_01"),
			},
			decorateValueFunc: (key, showTyep) => {
				if (showTyep == RankItemShowType.Top3) {
					return i18n`第${key}关`;
				} else {
					return i18n`${key}关`;
				}
			},
			useHeadCB: (data: PlayerHeadInfo) => {

			}
			// blockArrest: true,
			// blockArrestTips: "巅峰赛事内无法抓捕仆从",
		},
	],
	TournamentReward: [
		{
			viewType: CommonRankAndRewardPanelViewType.REWARD,
			rankType: RankingType_Ranking_Enum.RankingTypeHangUpCompetition,
			titleStr: "排行奖励",
			tabbarData: {
				text: "排行奖励",
				backgroundSelected: `${ResPathUtils.getCommonTexturePath("tab/common_bth_cwanniu_01")}`,
				background: `${ResPathUtils.getCommonTexturePath("tab/common_bth_cwanniu_02")}`,
				foreground: `${ResPathUtils.getCommonTexturePath("tab/common_bth_jiantou")}`,
			},
		},
	],
};
