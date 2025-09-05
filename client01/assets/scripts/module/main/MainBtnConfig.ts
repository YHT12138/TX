
import { ACTIVITY_ENTRANCE, ACTIVITY_ENTRANCE_MODULE, PerformType } from "../../core/constant/ClientEnum";
import { JumpMgr } from "../../core/manager/JumpMgr";
import { TimerManager } from "../../core/manager/TimerManager";
import { UIMgr } from "../../core/manager/UIMgr";
import { ResPathUtils } from "../../core/utils/ResPathUtils";
import { SDKMgr } from "../../core/utils/SDKMgr";
import { CmdType } from "../../core/utils/sdks/SdkInterface";
import { UnlockMgr } from "../../core/utils/UnlockMgr";
import { UILayerType } from "../../extension/view/types/UILayerType";
import { EActivityType_Activity_Enum } from "../../proxy/proto/ActivityProto";
import { MODULE_Common_Enum } from "../../proxy/proto/CommonProto";
import { ShopType_Shop_Enum } from "../../proxy/proto/ShopProto";
import { ActEntranceView } from "../activity/ActEntranceView";
import { ActivityModule } from "../activity/ActivityModule";
import { Act10ConfigType, Act10DataType, Act334DataType, Act341ConfigType, Act341DataType } from "../activity/types/ActivityClientEnum";
import { ActViewZCM } from "../activity/view/ActViewZCM";
import { DragonFestivalEntrance } from "../activity/view/dragonBoatFestival/DragonFestivalEntrance";
import { ActLanternEntrance } from "../activity/view/lantern/ActLanternEntrance";
import { ActMidAutumnEntrance } from "../activity/view/midAutumn/ActMidAutumnEntrance";
import { ChannelModule } from "../channel/ChannelModule";
import { GameClub4399Entrance } from "../communityWelfare/gameClub4399/GameClub4399Entrance";
import { CommunityCaoHuaGameClub } from "../communityWelfare/view/CommunityCaoHuaGameClub";
import { CommunityWelfareEntrance } from "../communityWelfare/view/CommunityWelfareEntrance";
import { ToutiaoAddShortcutPanel } from "../communityWelfare/view/ToutiaoAddShortcutPanel";
import { WelfareMall } from "../communityWelfare/view/WelfareMall";
import { FishingModule } from "../fishing/FishingModule";
import { FriendView } from "../friend/FriendView";
import { FriendPetMainPanel } from "../friendPet/FriendPetMainPanel";
import { GameHallMainView } from "../GameHall/GameHallMainView";
import { GashaponMainView } from "../gasha/GashaponMainView";
import { GashaponSoulJadeView } from "../gasha/GashaponSoulJadeView";
import { GuildApplicationView } from "../guild/GuildApplicationView";
import { GuildMainView } from "../guild/GuildMainView";
import { GuildModule } from "../guild/GuildModule";
import { MailMainPanel } from "../mail/view/MailMainPanel";
import { MinGameFull } from "../min_game/MinGameFull";
import { NoticeMgr } from "../notice/NoticeMgr";
import { NoticeType } from "../notice/NoticeType";
import { PlayerModule } from "../player/PlayerModule";
import { CommonRankAndRewardPanel } from "../rank/view/CommonRankAndRewardPanel";
import { RechargeMgr } from "../recharge/RechargeMgr";
import { ShopMgr } from "../shop/ShopMgr";
import { TaskView } from "../task/TaskView";
import { ToyMakerView } from "../toyMaker/ToyMakerView";


//不要改变枚举的序号，策划通过配置btnid的序号控制入口
export enum BTN_ID {
	NONE = 0, // 占位
	CYCLE_ACTIVITY = 1, // 限时活动
	FIX_ACTIVITY = 2, // 精彩活动
	MONTH_CARD = 3, // 月卡
	FIRST_RECHARGE = 4, // 首充
	ACTIVITY_USER_NAME_RECHARGE = 5, // 绑定手机活动
	MAIL = 6, // 邮件
	FRIEND = 7, // 好友
	TASK = 8, // 任务
	CHAT = 9, // 聊天
	RANK = 10, // 排行榜
	Activity27 = 11, //限时挑战临时入口
	Activity90 = 12, //触发礼包入口
	WATER_WORLD = 13, // 水世界
	Activity68 = 14, // 7日登陆
	Activity303 = 15, //荣耀令
	Shop = 16, // 黑市
	Gacha = 17, // 招募
	Guild = 18, // 蝶屋
	ToyMaker = 19, //风物志机
	Activity2 = 20, //活动期间生涯礼包入口
	Activity334 = 21, //通关礼包入口
	Activity32 = 22, //一块钱礼包
	Activity345 = 23, // 新首充活动
	ActView3016 = 24, //端午节礼包
	Activity12 = 25, //七日签到入口
	Activity5 = 26, //冒险战令
	FriendPet = 27, //仆从
	GameHall = 28,//游戏厅
	GameClub4399 = 29,//4399特殊游戏圈

	GameClubCaoHua = 30,//草花特殊游戏圈

	CommunityWelfare = 31, //社区福利
	CommunityWelfareCopy = 32, //社区福利复制
	AppToDesk = 33, //添加桌面
	MinGame = 34, //微信小游戏用的小游戏
	FISH = 35, //钓鱼

	KEFU = 36, //客服


	ActivityMidAutumn = 37, //中秋活动-改成万圣节活动
	ActivityLantern = 38, //元宵活动-改成圣诞节活动
	DragonFestival = 39, //端午活动


	Activity341 = 40, //小额礼包活动

	AddShortcut = 41, //添加桌面

	WelfareMallQQ = 42,//QQ专属的福利商城

	MinProgramJump = 43,//小程序跳转

	GachaSoulJade = 44, // 魂匣

	ActViewZCM = 45,//招财猫

	ActThousandDraws = 46,//千抽活动


	CollectHeroNew = 389,	// 阵容推荐活动
	PopTimeLimitGift = 391,	// 弹出限购礼包，新typeCode，服务端复制6, TimeLimitGift

	Activity16 = 1000000, //创角天数触发礼包 此id到id+1000范围内为该活动动态添加的 其他业务勿用

	ActView381 = 2000000, //新弹出礼包( 此id到id+1000范围内为该活动动态添加的 其他业务勿用)


	DynamicActivity = 3000000, //动态添加入口( 其他业务勿用)


	ActView2044 = 4000000, //新弹出礼包( 此id到id+1000范围内为该活动动态添加的 其他业务勿用)


}

export enum BUTTON_TYPE {
	NONE, // 占位
	ICON_WITH_TIME, // 一般用做活动等各种入口，会放到上下左右各种地方
	ICON, // 这种一般作为固定功能入口，且一般只在左边
	BANNER, // 特殊活动比较大的banner入口，一般在右下角
	LEFT_BOTTOM, //左下角入口
	ICON_NONE_BOTTOM, // 没有底的
}

export interface IMainBtnConfig {
	buttonType?: BUTTON_TYPE; // 不填默认为@BUTTON_TYPE.ICON_WITH_TIME
	name: string; //节点名称
	label?: string; // BUTTON_TYPE为ICON类型才有效
	isNotBg?: boolean; // 是否有背景
	// 以下属性二选一来实现即可
	icon?: string; // 按钮的主icon
	iconFunc?: () => string; // 按钮的主icon，如果有动态切换需求也在这里实现，会定时调用
	labelFunc?: () => string; // 按钮的label，如果有动态切换需求也在这里实现，会定时调用

	// 以下属性二选一来实现即可
	noticeType?: number;
	noticeTypeFunc?: () => number; // 红点type

	effect?: string; // 特效
	effectOffset?: []; // 特效offset

	// 判断逻辑(isShowWhenModuleLock || unlockModule) && isOpenFunc()
	unlockModule?: number;
	isShowWhenModuleLock?: boolean; // 绑定模块未开启时是否要显示
	isOpenFunc: () => boolean;

	clickFunc: () => void;
	timerFunc?: () => number; // 如果有实现就会显示时间
	onShowFunc?: (node: Node) => void; // 方便对节点进行操作，当节点在界面中显示会调用一次
	onHideFunc?: (node: Node) => void; // 方便对节点进行操作，当节点在界面中隐藏会调用一次
}

export class MainBtnConfig {

	public static BTN_PREFAB_BY_TYPE: { [key: number]: string } = {
		// 美术出图大小都是 92*92，基于对齐的考虑，这里都使用同一种预制
		[BUTTON_TYPE.ICON_WITH_TIME]: "hangup/prefabs/view/mainButton2",
		[BUTTON_TYPE.ICON]: "hangup/prefabs/view/mainButton",
		[BUTTON_TYPE.LEFT_BOTTOM]: "hangup/prefabs/view/mainButton",
		[BUTTON_TYPE.ICON_NONE_BOTTOM]: "hangup/prefabs/view/mainButton",
		// [BUTTON_TYPE.BANNER]: "prefabs/main/entranceBannerButton",
	};
	

	public static BTN_CONFIG: { [key: number]: IMainBtnConfig } = 
	{

		[BTN_ID.CYCLE_ACTIVITY]: {
			name: "CYCLE_ACTIVITY",
			// icon: "ext_ui/activity/entranceIcon/common_icon_xshd",
			icon: ResPathUtils.getShuzhiPath('common_icon_xshd'),//"hangup/ui/common_icon_xshd",
			buttonType: BUTTON_TYPE.ICON_WITH_TIME,
			label: '限时活动',
			//noticeType: NoticeType.ACTIVITY_ERANCE[ACTIVITY_ENTRANCE.CYCLE],
			noticeType: NoticeType.Limit_Activities,
			isOpenFunc: (): boolean => {
				if (!UnlockMgr.Ins.checkPass(ACTIVITY_ENTRANCE_MODULE[ACTIVITY_ENTRANCE.CYCLE], false).allow) return false;
				return ActivityModule.Ins.getActivityImgByEntrance_open(ACTIVITY_ENTRANCE.CYCLE);
			},
			clickFunc: (): void => {
				UIMgr.Ins.open(ActEntranceView, UILayerType.View, { entrance: ACTIVITY_ENTRANCE.CYCLE });
			},
			// timerFunc: (): number => {
			// 	let endDt = ActivityModule.Ins.getEntranceEndDt(ACTIVITY_ENTRANCE.CYCLE);
			// 	let serverTime = TimerManager.Ins.getServerTime();
			// 	return endDt - serverTime;
			// },
			// label: "限时活动",
		},
		[BTN_ID.ACTIVITY_USER_NAME_RECHARGE]: {
			name: "ACTIVITY_USER_NAME_RECHARGE",
			// icon: "ext_ui/activity/entranceIcon/common_icon_xshd",
			icon: ResPathUtils.getShuzhiPath('common_icon_zgfw'),//"hangup/ui/common_icon_zgfw",
			buttonType: BUTTON_TYPE.ICON_WITH_TIME,
			noticeType: NoticeType.makeActivityType(EActivityType_Activity_Enum.UserNameRecharge),
			isOpenFunc: (): boolean => {
				if (ActivityModule.Ins.isOpen(EActivityType_Activity_Enum.UserNameRecharge)) {
					let info = ActivityModule.Ins.getInfo(EActivityType_Activity_Enum.UserNameRecharge);
					let data = ActivityModule.Ins.getData(EActivityType_Activity_Enum.UserNameRecharge);
					if (!data || !info) return false;

					let targeted = data.targeted || [];
					if (targeted.length <= 0) {
						if ((SDKMgr.Ins.getPerformConfig(PerformType.CheckBindPhoneBySdk, 0))) {
							return ChannelModule.Ins.openBindPhone
						} else if ((SDKMgr.Ins.getPerformConfig(PerformType.BindPhone, 0) || SDKMgr.Ins.getPerformConfig(PerformType.BindPhoneBySdk, 0))) {
							let config1 = JSON.parse(info.content)[0];
							let num = data.amount || 0;
							let count = PlayerModule.Ins.playerVip.rechargeInfo.count
							if (num >= config1[1] && count >= config1[3]) {
								return true;
							} else {
								return false;
							}
						} else {
							return false;
						}
					} else {
						return false;
					}
				} else {
					return false;
				}
			},
			label: "尊享活动",
			clickFunc: (): void => {
				ActivityModule.Ins.openViewByCode(EActivityType_Activity_Enum.UserNameRecharge);
			},
		},
		// [BTN_ID.MONTH_CARD]: {
		// 	// 月卡外部入口
		// 	name: "MONTH_CARD",
		// 	icon: "ui/activity/entrance/maoxian_icon_thjk",
		// 	isOpenFunc: (): boolean => {
		// 		return true;
		// 	},
		// 	clickFunc: (): void => {
		// 		PopMgr.Ins.show("敬请期待！");
		// 	},
		// },
		// [BTN_ID.FIRST_RECHARGE]: {
		// 	name: "FIRST_RECHARGE",
		// 	icon: ResPathUtils.getShuzhiPath('common_icon_sccz'),//"hangup/ui/common_icon_sccz",

		// 	buttonType: BUTTON_TYPE.ICON_WITH_TIME,
		// 	noticeType: NoticeType.makeActivityType(EActivityType_Activity_Enum.FirstRecharge),
		// 	effect: "",
		// 	isOpenFunc: (): boolean => {
		// 		if (ActivityModule.Ins.isOpen(EActivityType_Activity_Enum.FirstRecharge)) {
		// 			let info = ActivityModule.Ins.getInfo(EActivityType_Activity_Enum.FirstRecharge);
		// 			let data = ActivityModule.Ins.getData(EActivityType_Activity_Enum.FirstRecharge);
		// 			let config = info.config;
		// 			//已经领取的东西
		// 			let rewardTargeted = JSON.parse(data.rewardTargeted);
		// 			if (rewardTargeted.length >= config.length) {
		// 				return false;
		// 			} else {
		// 				return true; //ActivityModule.Ins.isOpen(EActivityType_Activity_Enum.FirstRecharge);
		// 			}
		// 		} else {
		// 			return false;
		// 		}
		// 	},
		// 	clickFunc: (): void => {
		// 		ActivityModule.Ins.openViewByCode(EActivityType_Activity_Enum.FirstRecharge, { activityCode: EActivityType_Activity_Enum.FirstRecharge });
		// 	},
		// },
		[BTN_ID.MAIL]: {
			name: "MAIL",
			buttonType: BUTTON_TYPE.LEFT_BOTTOM,
			isNotBg: true,
			// label: "邮件",
			// icon: ResPathUtils.getCommonTexturePath("entry_icon/common_icon_youjian"),
			icon: "hangup/ui/common_icon_youjian",
			noticeType: NoticeType.MailMain,
			unlockModule: MODULE_Common_Enum.Mail,
			isOpenFunc: (): boolean => {
				return true;
			},
			isShowWhenModuleLock: false,
			clickFunc: (): void => {
				UIMgr.Ins.open(MailMainPanel, UILayerType.View);
			},
		},
		[BTN_ID.FRIEND]: {
			name: "FRIEND",
			buttonType: BUTTON_TYPE.LEFT_BOTTOM,
			// label: "好友",
			isNotBg: true,
			noticeType: NoticeType.Friend,
			// icon: ResPathUtils.getCommonTexturePath("entry_icon/common_icon_haoyou"),
			icon: "hangup/ui/common_icon_haoyou",
			isOpenFunc: (): boolean => {
				return UnlockMgr.Ins.checkPass(MODULE_Common_Enum.Friend, false).allow;
			},
			isShowWhenModuleLock: true,
			clickFunc: (): void => {
				UIMgr.Ins.open(FriendView, UILayerType.View);
			},
		},
		[BTN_ID.TASK]: {
			name: "TASK",
			buttonType: BUTTON_TYPE.ICON,
			noticeType: NoticeType.Task_Main,
			// label: "任务",
			isNotBg: true,
			// icon: ResPathUtils.getCommonTexturePath("entry_icon/common_icon_renwu"),
			icon: "hangup/ui/common_icon_renwu",
			isOpenFunc: (): boolean => {
				if (SDKMgr.Ins.isModuleBlock(MODULE_Common_Enum.Task)) {
					return false;
				}

				return UnlockMgr.Ins.checkPass(MODULE_Common_Enum.Task, false).allow;
			},
			isShowWhenModuleLock: true,
			clickFunc: (): void => {
				UIMgr.Ins.open(TaskView, UILayerType.View);
			},
		},
		[BTN_ID.RANK]: {
			name: "RANK",
			buttonType: BUTTON_TYPE.LEFT_BOTTOM,
			// label: "排行榜",
			isNotBg: true,
			// icon: ResPathUtils.getCommonTexturePath("entry_icon/common_icon_paihang"),
			icon: "hangup/ui/common_icon_paihang",
			unlockModule: MODULE_Common_Enum.Ranking,
			isOpenFunc: (): boolean => {
				return true;
			},
			isShowWhenModuleLock: false,
			clickFunc: (): void => {
				JumpMgr.Ins.jumpTo(CommonRankAndRewardPanel, { configName: "GuajiRankView" });
			},
		},
		//风物志机
		[BTN_ID.ToyMaker]: {
			name: "ToyMaker",
			buttonType: BUTTON_TYPE.LEFT_BOTTOM,
			label: "风物志机",
			// icon: ResPathUtils.getCommonTexturePath("entry_icon/common_icon_wanju"),
			icon: "hangup/ui/common_icon_wanju",
			noticeType: NoticeType.LivingRoomMenu,
			isOpenFunc: (): boolean => {
				if (UnlockMgr.Ins.checkPass(MODULE_Common_Enum.ToyMaker, false).allow) return true;
				return false;
			},
			isShowWhenModuleLock: true,
			clickFunc: (): void => {
				UIMgr.Ins.open(ToyMakerView, UILayerType.View);
			},
		},

		[BTN_ID.Shop]: {
			name: "Shop",
			buttonType: BUTTON_TYPE.LEFT_BOTTOM,
			// label: "鬼市",
			isNotBg: true,
			noticeType: NoticeType.SHOP_ShopTypeRefresh,
			// icon: ResPathUtils.getCommonTexturePath("entry_icon/common_icon_heishi"),
			icon: "hangup/ui/common_icon_heishi",
			isOpenFunc: (): boolean => {
				return UnlockMgr.Ins.checkPass(MODULE_Common_Enum.ShopMystical, false).allow;
			},
			isShowWhenModuleLock: false,
			clickFunc: (): void => {
				ShopMgr.Ins.openByType({ shopType: ShopType_Shop_Enum.ShopTypeRefresh });
			},
		},


		[BTN_ID.Gacha]: {
			name: "Gacha",
			buttonType: BUTTON_TYPE.LEFT_BOTTOM,
			// label: "召唤",
			isNotBg: true,
			noticeType: NoticeType.GashaponAndTormaker,
			// icon: ResPathUtils.getCommonTexturePath("entry_icon/common_icon_zhaomu"),
			icon: "hangup/ui/common_icon_zhaomu",
			isOpenFunc: (): boolean => {
				if (!SDKMgr.Ins.isModuleBlock(MODULE_Common_Enum.HeroGaCha)) {
					return UnlockMgr.Ins.checkPass(MODULE_Common_Enum.HeroGaCha, false).allow;
				} else {
					return false;
				}
			},
			isShowWhenModuleLock: false,
			clickFunc: (): void => {
				UIMgr.Ins.open(GashaponMainView, UILayerType.View)
			},
		},

		[BTN_ID.GachaSoulJade]: {
			name: "GachaSoulJade",
			buttonType: BUTTON_TYPE.LEFT_BOTTOM,
			label: "魂匣",
			// noticeType: NoticeType.SHOP_ShopTypeRefresh,
			// icon: ResPathUtils.getCommonTexturePath("entry_icon/common_icon_heishi"),
			icon: "hangup/ui/common_icon_hunxia",
			isOpenFunc: (): boolean => {
				if (!SDKMgr.Ins.isModuleBlock(MODULE_Common_Enum.SoulJadeDraw)) {
					return UnlockMgr.Ins.checkPass(MODULE_Common_Enum.SoulJadeDraw, false).allow;
				} else {
					return false;
				}
			},
			isShowWhenModuleLock: false,
			clickFunc: (): void => {
				UIMgr.Ins.open(GashaponSoulJadeView, UILayerType.View)
			},
		},


		[BTN_ID.Guild]: {
			name: "Guild",
			buttonType: BUTTON_TYPE.LEFT_BOTTOM,
			// label: "蝶屋",
			isNotBg: true,
			noticeType: NoticeType.GuildMain,
			// icon: ResPathUtils.getCommonTexturePath("entry_icon/common_icon_gonghui"),
			icon: "hangup/ui/common_icon_gonghui",
			isOpenFunc: (): boolean => {
				return UnlockMgr.Ins.checkPass(MODULE_Common_Enum.Guild, false).allow;
			},
			isShowWhenModuleLock: false,
			clickFunc: (): void => {
				if (GuildModule.Ins.isJoinGuild()) {
					if (UIMgr.Ins.isOpen(GuildMainView)) {
						return;
					}

					UIMgr.Ins.open(GuildMainView, UILayerType.View);
				} else {
					if (UIMgr.Ins.isOpen(GuildApplicationView)) {
						return;
					}

					UIMgr.Ins.open(GuildApplicationView, UILayerType.View);
				}

				// ActivityModule.Ins.openViewByCode(EActivityType_Activity_Enum.Monopoly);
			},
		},
		[BTN_ID.FISH]: {
			name: "Fish",
			buttonType: BUTTON_TYPE.LEFT_BOTTOM,
			// label: "面具坊",
			isNotBg: true,
			icon: "hangup/ui/common_icon_diaoyu",
			noticeType: NoticeType.Fishing_Entrance,
			isOpenFunc: (): boolean => {
				if (UnlockMgr.Ins.checkPass(MODULE_Common_Enum.Fishing, false).allow) return true;
				return false;
			},
			// isShowWhenModuleLock: true,
			clickFunc: (): void => {
				FishingModule.Ins.openModuleView();
			},
		},
		[BTN_ID.ActView3016]: {
			name: "ActView3016",
			buttonType: BUTTON_TYPE.ICON_WITH_TIME,
			label: "端午礼盒",
			icon: ResPathUtils.getShuzhiPath('common_icon_dwlh'),//'hangup/ui/common_icon_dwlh',
			noticeType: NoticeType.ALL_ACTIVITY[3016],
			isOpenFunc: (): boolean => {
				return false
			},
			clickFunc: (): void => {
				//@ts-ignore
				ActivityModule.Ins.openViewByCode(3016)
			},
		},

		[BTN_ID.Activity2]: {
			name: "Activity2",
			// icon: ResPathUtils.getActivityEntranceIconPath("common_icon_sccz"),
			icon: ResPathUtils.getShuzhiPath('common_icon_sccz'),
			label: '首充特惠',
			buttonType: BUTTON_TYPE.ICON_WITH_TIME,
			isOpenFunc: (): boolean => {
				let data = ActivityModule.Ins.getData(EActivityType_Activity_Enum.Newfirstrecharge);
				let info = ActivityModule.Ins.getInfo(EActivityType_Activity_Enum.Newfirstrecharge);
				if (!data || !info) return false;
				let buyDt = data.lDt;
				if (!buyDt) return false
				return ActivityModule.Ins.isOpen(EActivityType_Activity_Enum.CareerGift);
			},
			clickFunc: (): void => {
				ActivityModule.Ins.openViewByCode(EActivityType_Activity_Enum.CareerGift);
			},
		},
		[BTN_ID.Activity345]: {
			name: "Activity345",
			icon: ResPathUtils.getShuzhiPath('common_icon_scrk'),
			label: "首次充值",
			noticeType: NoticeType.makeActivityType(EActivityType_Activity_Enum.Newfirstrecharge),
			buttonType: BUTTON_TYPE.ICON_WITH_TIME,
			isOpenFunc: (): boolean => {
				let data = ActivityModule.Ins.getData(EActivityType_Activity_Enum.Newfirstrecharge);
				let info = ActivityModule.Ins.getInfo(EActivityType_Activity_Enum.Newfirstrecharge);
				if (!data || !info) return false;
				let allReceiveFlag: boolean = !!data.oneisget && !!data.twoisget && !!data.threeisget;
				if (allReceiveFlag) return false
				return ActivityModule.Ins.isOpen(EActivityType_Activity_Enum.Newfirstrecharge);
			},
			clickFunc: (): void => {
				ActivityModule.Ins.openViewByCode(EActivityType_Activity_Enum.Newfirstrecharge);
			},
		},
		[BTN_ID.Activity334]: {
			name: "Activity334",
			// icon: ResPathUtils.getActivityEntranceIconPath("common_icon_xslh"),
			icon: ResPathUtils.getShuzhiPath('common_icon_xslh'),// "hangup/ui/common_icon_xslh",
			buttonType: BUTTON_TYPE.ICON_WITH_TIME,
			label: '限时乐惠',
			isOpenFunc: (): boolean => {
				let code = EActivityType_Activity_Enum.PassGift;
				if (ActivityModule.Ins.isOpen(code)) {
					let data: Act334DataType = ActivityModule.Ins.getData(code);
					if (!data) return false;
					let targeted = data.targeted || [];
					let giftsInfo = data.timeLimit || {};
					let serverTime = TimerManager.Ins.getServerTime();
					for (const giftCode in giftsInfo) {
						if (targeted.indexOf(+giftCode) !== -1) continue;
						if (giftsInfo[giftCode].endDt < serverTime) continue;
						return true;
					}
				}
				return false;
			},
			clickFunc: (): void => {
				ActivityModule.Ins.openViewByCode(EActivityType_Activity_Enum.PassGift);
			},
			timerFunc: (): number => {
				let endDt = ActivityModule.Ins.getActivityEndDt(EActivityType_Activity_Enum.PassGift);
				let serverTime = TimerManager.Ins.getServerTime();
				return endDt - serverTime;
			},
		},
		[BTN_ID.PopTimeLimitGift]: {
			name: "Activity391",
			// icon: ResPathUtils.getActivityEntranceIconPath("common_icon_xslh"),
			icon: ResPathUtils.getShuzhiPath('common_icon_xslh'),// "hangup/ui/common_icon_xslh",
			buttonType: BUTTON_TYPE.ICON_WITH_TIME,
			label: '限时乐惠',
			isOpenFunc: (): boolean => {
				return ActivityModule.Ins.isOpen(EActivityType_Activity_Enum.PopTimeLimitGift);
			},
			clickFunc: (): void => {
				ActivityModule.Ins.openViewByCode(EActivityType_Activity_Enum.PopTimeLimitGift);
			},
			timerFunc: (): number => {
				let endDt = ActivityModule.Ins.getActivityEndDt(EActivityType_Activity_Enum.PopTimeLimitGift);
				let serverTime = TimerManager.Ins.getServerTime();
				return endDt - serverTime;
			},
		},
		[BTN_ID.Activity32]: {
			name: "Activity32",
			// icon: ResPathUtils.getActivityEntranceIconPath("common_icon_xslh"),
			icon: ResPathUtils.getShuzhiPath('common_icon_xylb'),//"hangup/ui/common_icon_xylb",
			buttonType: BUTTON_TYPE.ICON_WITH_TIME,
			label: '幸运礼包',
			isOpenFunc: (): boolean => {
				let code = 32
				return ActivityModule.Ins.isOpen(code);
			},
			clickFunc: (): void => {
				ActivityModule.Ins.openViewByCode(32);
			},
			timerFunc: (): number => {
				let code = 32
				if (ActivityModule.Ins.isOpen(code)) {
					let data = ActivityModule.Ins.getData(code)
					let endDt = data.giftL[0].dt
					let serverTime = TimerManager.Ins.getServerTime()
					return endDt - serverTime
				}
			},
		},
		[BTN_ID.Activity12]: {
			name: "Activity12",
			// icon: ResPathUtils.getActivityEntranceIconPath("common_icon_qrqd"),
			icon: ResPathUtils.getShuzhiPath('common_icon_qrqd'),
			buttonType: BUTTON_TYPE.ICON_WITH_TIME,
			label: '七日签到',
			noticeType: NoticeType.makeActivityType(EActivityType_Activity_Enum.SevenLoginDay),
			isOpenFunc: (): boolean => {
				let code = EActivityType_Activity_Enum.SevenLoginDay;
				if (ActivityModule.Ins.isOpen(code)) {
					let data: Act10DataType = ActivityModule.Ins.getData(code);
					let config: Act10ConfigType = ActivityModule.Ins.getInfo(code)?.config;
					if (!data || !config) return false;
					let tasks = data.tasks || [];
					if (Object.keys(tasks).length === 0) {
						tasks = [];
					}
					let cfgs = config[1];
					for (let cfg of cfgs) {
						let id = cfg[0];
						if (tasks.findIndex((task) => task.code == id && !task.targeted) !== -1) {
							return true;
						}
					}
				}
				return false;
			},
			clickFunc: (): void => {
				ActivityModule.Ins.openViewByCode(EActivityType_Activity_Enum.SevenLoginDay);
			},
		},
		[BTN_ID.Activity5]: {
			name: "Activity5",
			// icon: ResPathUtils.getActivityEntranceIconPath("common_icon_tgzl"),
			icon: ResPathUtils.getShuzhiPath('common_icon_tgzl'),//"hangup/ui/common_icon_tgzl",
			buttonType: BUTTON_TYPE.ICON_WITH_TIME,
			label: '通关战令',
			noticeType: NoticeType.Act5_Entrance,
			isOpenFunc: (): boolean => {
				return ActivityModule.Ins.isOpen(EActivityType_Activity_Enum.HangUpSystemWarOrder);
			},
			clickFunc: (): void => {
				ActivityModule.Ins.openViewByCode(EActivityType_Activity_Enum.HangUpSystemWarOrder);
			},
			timerFunc: (): number => {
				let endDt = ActivityModule.Ins.getActivityEndDt(EActivityType_Activity_Enum.HangUpSystemWarOrder);
				let serverTime = TimerManager.Ins.getServerTime();
				return endDt - serverTime;
			},
		},
		[BTN_ID.ActivityMidAutumn]: {
			name: "ActivityMidAutumn",
			// icon: ResPathUtils.getActivityEntranceIconPath("common_icon_tgzl"),
			icon: ResPathUtils.getShuzhiPath('common_icon_zqjj'),// "hangup/ui/common_icon_zqjj",
			label: "万圣惊魂",
			buttonType: BUTTON_TYPE.ICON_WITH_TIME,
			noticeType: NoticeType.ACT_MIDAUTUMN_ENTRANCE,
			isOpenFunc: (): boolean => {
				if (!UnlockMgr.Ins.checkPass(MODULE_Common_Enum.Activity, false).allow) return false;
				return ActivityModule.Ins.isOpen(EActivityType_Activity_Enum.CutDownTrees);
			},
			clickFunc: (): void => {
				UIMgr.Ins.open(ActMidAutumnEntrance, UILayerType.View);
			},
			timerFunc: (): number => {
				let endDt = ActivityModule.Ins.getActivityEndDt(EActivityType_Activity_Enum.CutDownTrees);
				let serverTime = TimerManager.Ins.getServerTime();
				return endDt - serverTime;
			},
		},
		[BTN_ID.ActivityLantern]: {
			name: "ActivityLantern",
			// icon: ResPathUtils.getActivityEntranceIconPath("common_icon_tgzl"),
			icon: ResPathUtils.getShuzhiPath('common_icon_yxhd'),//"hangup/ui/common_icon_yxhd",
			label: "圣诞庆典",
			buttonType: BUTTON_TYPE.ICON_WITH_TIME,
			noticeType: NoticeType.ACT_LANTERN_ENTRANCE,
			isOpenFunc: (): boolean => {
				if (!UnlockMgr.Ins.checkPass(MODULE_Common_Enum.Activity, false).allow) return false;
				return ActivityModule.Ins.isOpen(EActivityType_Activity_Enum.LanternPray);
			},
			clickFunc: (): void => {
				UIMgr.Ins.open(ActLanternEntrance, UILayerType.View);
			},
			timerFunc: (): number => {
				let endDt = ActivityModule.Ins.getActivityEndDt(EActivityType_Activity_Enum.LanternPray);
				let serverTime = TimerManager.Ins.getServerTime();
				return endDt - serverTime;
			},
		},
		[BTN_ID.DragonFestival]: {
			name: "DragonFestival",
			// icon: ResPathUtils.getActivityEntranceIconPath("common_icon_tgzl"),
			icon: ResPathUtils.getShuzhiPath('hd_icon_zxjj'),//'hangup/ui/hd_icon_zxjj',
			label: "粽香佳节",
			buttonType: BUTTON_TYPE.ICON_WITH_TIME,
			noticeType: NoticeType.DRAGONFESTIVAL,
			isOpenFunc: (): boolean => {
				if (!UnlockMgr.Ins.checkPass(MODULE_Common_Enum.Activity, false).allow) return false;
				return ActivityModule.Ins.isOpen(EActivityType_Activity_Enum.SweetAndSalty);
			},
			clickFunc: (): void => {
				UIMgr.Ins.open(DragonFestivalEntrance, UILayerType.View);
			},
			timerFunc: (): number => {
				let endDt = ActivityModule.Ins.getActivityEndDt(EActivityType_Activity_Enum.SweetAndSalty);
				let serverTime = TimerManager.Ins.getServerTime();
				return endDt - serverTime;
			},
		},






		[BTN_ID.FriendPet]: {
			name: "FriendPet",
			buttonType: BUTTON_TYPE.LEFT_BOTTOM,
			label: "仆从",
			icon: "hangup/ui/common_icon_mengchong",
			noticeType: NoticeType.FriendPet,
			isOpenFunc: (): boolean => {
				return true;
			},
			unlockModule: MODULE_Common_Enum.FriendPet,
			clickFunc: (): void => {
				UIMgr.Ins.open(FriendPetMainPanel, UILayerType.View);
			},
		},

		[BTN_ID.Activity341]: {
			name: "Activity341",
			icon: "hangup/ui/common_icon_mrth",
			label: "每日特惠",
			buttonType: BUTTON_TYPE.ICON_WITH_TIME,
			isOpenFunc: (): boolean => {
				if (!UnlockMgr.Ins.checkPass(MODULE_Common_Enum.Activity, false).allow) return false;

				let code = EActivityType_Activity_Enum.SmallGift;
				if (ActivityModule.Ins.isOpen(code)) {
					let data: Act341DataType = ActivityModule.Ins.getData(code);
					let cfgs: Act341ConfigType = ActivityModule.Ins.getInfo(code)?.config;
					if (!data || !cfgs) return false;
					let targeted = data.targeted || [];
					for (let cfg of cfgs) {
						let code = cfg[0];
						if (targeted.indexOf(code) == -1) {
							return true;
						}
					}
				}
				return false;
			},
			clickFunc: (): void => {
				ActivityModule.Ins.openViewByCode(EActivityType_Activity_Enum.SmallGift);
			},
			timerFunc: (): number => {
				let endDt = ActivityModule.Ins.getActivityEndDt(EActivityType_Activity_Enum.SmallGift);
				let serverTime = TimerManager.Ins.getServerTime();
				return endDt - serverTime;
			},
		},

		[BTN_ID.CommunityWelfare]: {
			name: "CommunityWelfare",
			icon: "hangup/ui/common_icon_shequfuli",
			label: "社区福利",
			labelFunc: () => {
				return SDKMgr.Ins.getPerformConfig(PerformType.CommunityWelfareEntrance, "社区福利");
			},
			buttonType: BUTTON_TYPE.ICON,
			noticeType: NoticeType.COMMUNITY_WELFARE_ENTRANCE,
			isOpenFunc: (): boolean => {
				return SDKMgr.Ins.getPerformConfig(PerformType.CommunityWelfareEntrance, false);
			},
			clickFunc: (): void => {
				UIMgr.Ins.open(CommunityWelfareEntrance, UILayerType.View);
			},
		},
		[BTN_ID.CommunityWelfareCopy]: {
			name: "CommunityWelfare",
			icon: ResPathUtils.getShuzhiPath('common_icon_shequfuli2'),//"hangup/ui/common_icon_shequfuli2",
			label: "社区福利",
			buttonType: BUTTON_TYPE.NONE,
			noticeType: NoticeType.COMMUNITY_WELFARE_ENTRANCE,
			isOpenFunc: (): boolean => {
				return SDKMgr.Ins.getPerformConfig(PerformType.CommunityWelfareEntranceCopy, false);
			},
			clickFunc: (): void => {
				UIMgr.Ins.open(CommunityWelfareEntrance, UILayerType.View);
			},
		},

		[BTN_ID.FIX_ACTIVITY]: {
			name: "FIX_ACTIVITY",
			// icon: "ext_ui/activity/entranceIcon/common_icon_thhd",
			icon: ResPathUtils.getShuzhiPath('common_icon_thhd'),//"hangup/ui/common_icon_thhd",
			buttonType: BUTTON_TYPE.ICON_WITH_TIME,
			label: '精彩福利',
			noticeType: NoticeType.makeActivityEntranceType(ACTIVITY_ENTRANCE.FIX),
			isOpenFunc: (): boolean => {
				if (!UnlockMgr.Ins.checkPass(ACTIVITY_ENTRANCE_MODULE[ACTIVITY_ENTRANCE.FIX], false).allow) return false;
				return ActivityModule.Ins.getActivityImgByEntrance_open(ACTIVITY_ENTRANCE.FIX);

			},
			clickFunc: (): void => {
				UIMgr.Ins.open(ActEntranceView, UILayerType.View, { entrance: ACTIVITY_ENTRANCE.FIX });
			},
			// label: "限时活动",
			// timerFunc: (): number => {
			// 	let endDt = ActivityModule.Ins.getEntranceEndDt(ACTIVITY_ENTRANCE.FIX);
			// 	let serverTime = TimerManager.Ins.getServerTime();
			// 	return endDt - serverTime;
			// },
		},

		[BTN_ID.GameClub4399]: {
			name: "GameClub4399",
			icon: "hangup/ui/common_icon_youxiquan",
			label: "游戏圈",
			buttonType: BUTTON_TYPE.ICON,
			noticeType: NoticeType.COMMUNITY_GameClub4399,
			isOpenFunc: (): boolean => {
				return SDKMgr.Ins.getPerformConfig(PerformType.isIndependentGameClub, false);
			},
			clickFunc: (): void => {
				UIMgr.Ins.open(GameClub4399Entrance, UILayerType.View)
			},
		},


		[BTN_ID.GameClubCaoHua]: {
			name: "GameClubCaoHua",
			icon: "hangup/ui/common_icon_youxiquan",
			label: "游戏圈",
			buttonType: BUTTON_TYPE.ICON,
			noticeType: NoticeType.COMMUNITY_CaoHuaEntrance,
			isOpenFunc: (): boolean => {
				return SDKMgr.Ins.getPerformConfig(PerformType.CommunityCaoHuaGameClub, false);
			},
			clickFunc: (): void => {
				UIMgr.Ins.open(CommunityCaoHuaGameClub, UILayerType.View)
			},
		},

		// 2024年7月8日 屏蔽游戏厅
		// [BTN_ID.GameHall]: {
		// 	name: "GameHall",
		// 	icon: 'hangup/ui/common_icon_youxiji',
		// 	label: "游戏厅",
		// 	buttonType: BUTTON_TYPE.ICON,
		// 	noticeType: NoticeType.GameHallEntrance,
		// 	isOpenFunc: (): boolean => {

		// 		return UnlockMgr.Ins.checkPass(MODULE_Common_Enum.MiniGameMgr, false).allow
		// 	},
		// 	clickFunc: (): void => {
		// 		UIMgr.Ins.open(GameHallMainView, UILayerType.View)
		// 	},
		// },

		[BTN_ID.MinGame]: {
			name: "MinGame",
			buttonType: BUTTON_TYPE.ICON_WITH_TIME,
			label: "嫦娥蹦迪",
			icon: "hangup/ui/common_icon_xkzt",
			// unlockModule: MODULE_Common_Enum.Ranking,
			isOpenFunc: (): boolean => {
				//@ts-ignore
				let blockGuideGame = window.urlKV && window.urlKV.blockGuideGame
				if (SDKMgr.Ins.getPerformConfig(PerformType.MinGame, "") != "" && !blockGuideGame) {
					if (UnlockMgr.Ins.checkPass(MODULE_Common_Enum.Nihility, false).allow) {
						return true;
					} else {
						return false;
					}
				} else {
					return false;
				}
			},
			clickFunc: (): void => {
				UIMgr.Ins.open(MinGameFull, UILayerType.ExtGame)
			},
		},

		[BTN_ID.KEFU]: {
			name: "客服",
			buttonType: BUTTON_TYPE.ICON,
			label: "",
			icon: ResPathUtils.getShuzhiPath('common_img_kefu'), //"hangup/ui/common_img_kefu",
			noticeType: NoticeType.KefuInHangup,
			isOpenFunc: (): boolean => {
				if (SDKMgr.Ins.getPerformConfig(PerformType.KefuInHangup, "") != "") {
					return true;
				} else {
					return false;
				}
			},
			clickFunc: (): void => {
				SDKMgr.Ins.sdk.cmd({
					type: CmdType.ConnectService,
				})
				ChannelModule.Ins.kefuInHangupNotice = false
				NoticeMgr.Ins.updateNotice(NoticeType.KefuInHangup)
			},
		},

		[BTN_ID.AddShortcut]: {
			name: "添加桌面",
			buttonType: BUTTON_TYPE.ICON,
			label: "添加桌面",
			icon: ResPathUtils.getShuzhiPath('common_icon_tianjia'),
			isOpenFunc: (): boolean => {
				if (SDKMgr.Ins.getPerformConfig(PerformType.AddShortcut, "") != "") {
					return true;
				} else {
					return false;
				}
			},
			clickFunc: (): void => {
				UIMgr.Ins.open(ToutiaoAddShortcutPanel, UILayerType.View)
			},
		},

		[BTN_ID.WelfareMallQQ]: {
			name: "福利商城",
			buttonType: BUTTON_TYPE.ICON,
			label: "福利商城",
			icon: ResPathUtils.getShuzhiPath('hd_icon_flsc'),
			isOpenFunc: (): boolean => {
				return RechargeMgr.Ins.isOpenWelfareMallQQ();
			},
			clickFunc: (): void => {
				UIMgr.Ins.open(WelfareMall, UILayerType.View)
			},
		},

		[BTN_ID.MinProgramJump]: {
			name: "小程序跳转",
			buttonType: BUTTON_TYPE.ICON,
			label: "小程序跳转",
			icon: ResPathUtils.getShuzhiPath('common_icon_baozouyingdi'),
			labelFunc: () => {
				return SDKMgr.Ins.getPerformConfig(PerformType.MinProgramJump, "");
			},
			isOpenFunc: (): boolean => {
				if (SDKMgr.Ins.getPerformConfig(PerformType.MinProgramJump, "") != "") {
					return true;
				} else {
					return false;
				}
			},
			clickFunc: (): void => {
				SDKMgr.Ins.sdk.cmd({
					type: "MinProgramJump"
				})
			},
		},

		[BTN_ID.ActViewZCM]: {
			name: "ActViewZCM",
			icon: ResPathUtils.getShuzhiPath('common_icon_zcm'),
			label: "招财猫",
			noticeType: NoticeType.makeActivityType(EActivityType_Activity_Enum.LuckyCat),
			buttonType: BUTTON_TYPE.ICON_WITH_TIME,
			isOpenFunc: (): boolean => {
				return ActivityModule.Ins.isOpen(EActivityType_Activity_Enum.LuckyCat);
			},
			clickFunc: (): void => {
				ActivityModule.Ins.openViewByCode(EActivityType_Activity_Enum.LuckyCat);
			},
		},
		[BTN_ID.CollectHeroNew]: {
			name: "CollectHeroNew",
			icon: ResPathUtils.getShuzhiPath('common_icon_collectHero'),
			label: "阵容推荐",
			noticeType: NoticeType.makeActivityType(EActivityType_Activity_Enum.CollectHeroNew),
			buttonType: BUTTON_TYPE.ICON_WITH_TIME,
			isOpenFunc: (): boolean => {
				return ActivityModule.Ins.isOpen(EActivityType_Activity_Enum.CollectHeroNew);
			},
			clickFunc: (): void => {
				ActivityModule.Ins.openViewByCode(EActivityType_Activity_Enum.CollectHeroNew);
			}
		},
		[BTN_ID.ActThousandDraws]: {
			name: "ActThousandDraws",
			icon: ResPathUtils.getShuzhiPath('common_icon_qyqc'),
			label: "祈愿千抽",
			noticeType: NoticeType.makeActivityType(EActivityType_Activity_Enum.ThousandDraws),
			buttonType: BUTTON_TYPE.ICON_WITH_TIME,
			isOpenFunc: (): boolean => {
				return ActivityModule.Ins.isOpen(EActivityType_Activity_Enum.ThousandDraws);
			},
			clickFunc: (): void => {
				ActivityModule.Ins.openViewByCode(EActivityType_Activity_Enum.ThousandDraws);
			}
		},

	};
}
