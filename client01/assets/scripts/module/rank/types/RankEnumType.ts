/*
 * @Author: your name
 * @Date: 2021-08-02 14:42:01
 * @LastEditTime: 2022-03-28 15:08:26
 * @LastEditors: yf
 * @Description: In User Settings Edit
 * @FilePath: /client_v2_4/assets/scripts/module/rank/types/RankEnumType.ts
 */

import { ITabBarItemData } from "../../../component/ui/tabbar/TabBarComponent";
import { ResPathUtils } from "../../../core/utils/ResPathUtils";
import { View } from "../../../extension/view/compoment/View";
import { CommonRankItem_GameDef_S2C } from "../../../proxy/proto/GameDefProto";
import { GetCommonRankR_Ranking_S2C, RankingSubType_Ranking_Enum, RankingType_Ranking_Enum } from "../../../proxy/proto/RankingProto";
import { PlayerHeadInfo } from "../../player/PlayerHeadDataComponent";
import { RankRewardDataInfo } from "../components/RankRewardDataComponent";
import { RankShowRewardDataInfo } from "../components/RankShowRewardDataComponent";
import { CommonRankRewardAndTopRewardView } from "../view/CommonRankRewardAndTopRewardView";
import { CommonRankRewardSubView } from "../view/CommonRankRewardSubView";
import { CommonRankShowRewardView } from "../view/CommonRankShowRewardView";
import { CommonRankSubView } from "../view/CommonRankSubView";

export enum CommonRankAndRewardPanelViewType {
	/**排行界面 */
	RANK = 1,
	/**奖励界面 */
	REWARD = 2,
	/**纯展示奖励界面 */
	SHOW_REWARD = 3,
	/**顶部还有奖励展示的奖励界面 */
	TOP_REWARD = 4,
}

export var ViewTypeToTabbar: { [key: number]: ITabBarItemData } = {
	[CommonRankAndRewardPanelViewType.RANK]: {
		text: "排行",
		background: ResPathUtils.getCommonTexturePath("common/common_img_weixuan"),
		backgroundSelected: ResPathUtils.getCommonTexturePath("common/common_img_xuanzhong"),
	},
	[CommonRankAndRewardPanelViewType.REWARD]: {
		text: "奖励",
		background: ResPathUtils.getCommonTexturePath("common/common_img_weixuan"),
		backgroundSelected: ResPathUtils.getCommonTexturePath("common/common_img_xuanzhong"),
	},
	[CommonRankAndRewardPanelViewType.SHOW_REWARD]: {
		text: "成就",
		background: ResPathUtils.getCommonTexturePath("common/common_img_weixuan"),
		backgroundSelected: ResPathUtils.getCommonTexturePath("common/common_img_xuanzhong"),
	},
	[CommonRankAndRewardPanelViewType.TOP_REWARD]: {
		text: "奖励",
		background: ResPathUtils.getCommonTexturePath("common/common_img_weixuan"),
		backgroundSelected: ResPathUtils.getCommonTexturePath("common/common_img_xuanzhong"),
	},
};

export var viewTypeToView: { [key: number]: new () => View } = {
	[CommonRankAndRewardPanelViewType.RANK]: CommonRankSubView,
	[CommonRankAndRewardPanelViewType.REWARD]: CommonRankRewardSubView,
	[CommonRankAndRewardPanelViewType.SHOW_REWARD]: CommonRankShowRewardView,
	[CommonRankAndRewardPanelViewType.TOP_REWARD]: CommonRankRewardAndTopRewardView,
};

export var RankTypeToKeyName: { [key: number]: string } = {
	[RankingType_Ranking_Enum.RankingTypeLevel]: "等级",
	[RankingType_Ranking_Enum.RankingTypeFightCap]: "战力",
	[RankingType_Ranking_Enum.RankingTypeGuild]: "等级",
	[RankingType_Ranking_Enum.RankingTypeChampion]: "关卡数",
	[RankingType_Ranking_Enum.RankingTypeArena]: "战力",
	[RankingType_Ranking_Enum.RankingTypeEliteArena]: "积分",
	[RankingType_Ranking_Enum.RankingTypeHeroChallenge]: "关卡数",
	[RankingType_Ranking_Enum.RankingTypeTrialBossHurt]: "伤害",
	[RankingType_Ranking_Enum.RankingTypeHangUpSection]: "关卡数",
};

export interface RankAndRewardConfig extends IRankCommonConfig {
	/**排行榜类型 */
	rankType: RankingType_Ranking_Enum;
	/**排行榜子类型 */
	rankSubType?: RankingSubType_Ranking_Enum;
	/**旧排行数据缓存时间 */
	cacheTime?: number;

	/**转换value值，可不传，默认直接显示对应值 */
	decorateValueFunc?: (key: number, showTyep: RankItemShowType) => string;
	/**item排行类型文本 */
	rankTypeTxt?: string;

	// 自定义数据内容
	getCustomInfo?: (infoHandler: (info: GetCommonRankR_Ranking_S2C) => void) => void;

	decorateRichTextFunc?: (rankData: CommonRankItem_GameDef_S2C) => string;

	// 晋级/淘汰图标
	decorateRiseFunc?: (rankData: CommonRankItem_GameDef_S2C) => string;

	/**显示所在服 */
	showServerNum?: boolean;

	showCheckFunc?: () => void;

	// 排行榜标题文字
	decorateRankTitleStr?: () => string | null;

	// 排行榜标题背景图片
	decorateRankTitleImg?: () => string | null;

	/**排行榜数据动态缓存时间，优先级在cacheTime之上 */
	getDynamicCacheTime?: () => number;

	/**是否不展示自己的排名项 */
	noShowSelfFunc?: (info: GetCommonRankR_Ranking_S2C) => boolean;

	/**头像点击自定义函数 */
	useHeadCB?: (data: PlayerHeadInfo) => void;
}

export interface RankRewardConfig extends IRankCommonConfig {
	/**排行榜类型 */
	rankType: RankingType_Ranking_Enum;
	/**排行榜子类型 */
	rankSubType?: RankingSubType_Ranking_Enum | number;
	/**旧排行数据缓存时间 */
	cacheTime?: number;

	/**获取自定义排名，获取数据后需要调用下回调 */
	getCustomRank?: (rankType: RankingType_Ranking_Enum, rankSubType: RankingSubType_Ranking_Enum, doneCb: (info: { selfRank: { rank: number } }) => void) => any;

	// 自定义数据内容
	getCustomInfo?: () => { curSelfRank: number; rewardData: RankRewardDataInfo[] };
	// 顶部描述
	topTipTxt?: string;
	// 顶部奖励
	getTopRerward?: () => { type: number; code: number; num: number }[];
	/**底部描述 */
	bottomTipTxt?: string;
}

export interface RankShowRewardConfig extends IRankCommonConfig {
	// 标题栏描述
	titleBar?: { title_01?: string; title_02?: string };
	// 获取奖励数据
	getRewardList: (...args: any) => Array<RankShowRewardDataInfo>;
}

export interface IRankCommonConfig {
	/**具体界面，未定义时默认使用 viewType 指定的界面 */
	viewClass?: new () => View;
	/**界面类型，不使用viewClass时必须传递改参数 */
	viewType?: CommonRankAndRewardPanelViewType;
	/**tabbar数据 */
	tabbarData?: ITabBarItemData;
	/**tabbar文本 */
	tabTxt?: string;
	/**顶部标题 */
	titleStr?: string;

	rankTypeTxt?: string

	showServerNum?: boolean
}

export interface CommonRankAndRewardPanelData {
	/**排行或奖励界面需要的配置, 单个直接显示对应界面，多个则显示tabBar */
	configName?: string;
	/**当前tabBar选中下标，与配置数组下标对应 */
	selectIndex?: number;
	// 界面配置
	viewConfig?: (RankAndRewardConfig | RankShowRewardConfig)[];
}

export enum RankItemShowType {
	/**前3 */
	Top3,
	/**其他 */
	Oteher,
	/**自己 */
	Self,
}
