import { LanguageType } from "../../extension/language/LanguageType";
import { LoginStageType } from "../../module/login/types/LoginStageType";
import { EAttrType_Battle_Enum } from "../../proxy/proto/BattleProto";
import { EChatChannelType_Chat_Enum } from "../../proxy/proto/ChatProto";
import { EColorType_Common_Enum, MODULE_Common_Enum } from "../../proxy/proto/CommonProto";
import { EFishType_Fishing_Enum } from "../../proxy/proto/FishingProto";
import { HeroProfessionType_Hero_Enum, HeroRaceType_Hero_Enum } from "../../proxy/proto/HeroProto";
import { TaskSubType_Task_Enum } from "../../proxy/proto/TaskProto";
import { ResPathUtils } from "../utils/ResPathUtils";

export const HERO_Race_SORT_ORDER = {
	[HeroRaceType_Hero_Enum.None]: 5,
	[HeroRaceType_Hero_Enum.Fire]: 4,
	[HeroRaceType_Hero_Enum.Water]: 3,
	[HeroRaceType_Hero_Enum.Soil]: 2,
	[HeroRaceType_Hero_Enum.Wind]: 1,
};


export const ITEM_COLOR_2_FRAME = {
	"0": "",
	"1": ResPathUtils.getCommonTexturePath("item_frame/common_img_wppzk_8"),
	"2": ResPathUtils.getCommonTexturePath("item_frame/common_img_wppzk_1"),
	"3": ResPathUtils.getCommonTexturePath("item_frame/common_img_wppzk_2"),
	"4": ResPathUtils.getCommonTexturePath("item_frame/common_img_wppzk_3"),
	"5": ResPathUtils.getCommonTexturePath("item_frame/common_img_wppzk_4"),
	"6": ResPathUtils.getCommonTexturePath("item_frame/common_img_wppzk_5"),
	"7": ResPathUtils.getCommonTexturePath("item_frame/common_img_wppzk_6"),
	"8": ResPathUtils.getCommonTexturePath("item_frame/common_img_wppzk_7"),
};


export const SoulJade_COLOR_2_FRAME = {
	"0": "",
	"1": ResPathUtils.getCommonTexturePath("soul_frame/common_soul_1"),
	"2": ResPathUtils.getCommonTexturePath("soul_frame/common_soul_2"),
	"3": ResPathUtils.getCommonTexturePath("soul_frame/common_soul_3"),
	"4": ResPathUtils.getCommonTexturePath("soul_frame/common_soul_4"),
	"5": ResPathUtils.getCommonTexturePath("soul_frame/common_soul_5"),
	"6": ResPathUtils.getCommonTexturePath("soul_frame/common_soul_6"),
	"7": ResPathUtils.getCommonTexturePath("soul_frame/common_soul_7"),
	"8": ResPathUtils.getCommonTexturePath("soul_frame/common_soul_8"),
};

export const HERO_RUNE_LEVEL = {
	"1": "Ⅰ",
	"2": "Ⅱ",
	"3": "Ⅲ",
	"4": "Ⅳ",
	"5": "Ⅴ",
	"6": "Ⅵ",
};

export const ITEM_COLOR_2_FRAME_PLUS = {
	"0": "",
	"1": ResPathUtils.getCommonTexturePath("item_frame/common_img_newpinzhikuang_8"),
	"2": ResPathUtils.getCommonTexturePath("item_frame/common_img_newpinzhikuang_1"),
	"3": ResPathUtils.getCommonTexturePath("item_frame/common_img_newpinzhikuang_2"),
	"4": ResPathUtils.getCommonTexturePath("item_frame/common_img_newpinzhikuang_3"),
	"5": ResPathUtils.getCommonTexturePath("item_frame/common_img_newpinzhikuang_4"),
	"6": ResPathUtils.getCommonTexturePath("item_frame/common_img_newpinzhikuang_5"),
	"7": ResPathUtils.getCommonTexturePath("item_frame/common_img_newpinzhikuang_6"),
	"8": ResPathUtils.getCommonTexturePath("item_frame/common_img_newpinzhikuang_7"),
};

export const ITEM_COLOR_2_SUMM_PLUS = {
	"0": "",
	"1": ResPathUtils.getCommonTexturePath("item_frame/common_img_newpinzhikuang_8"),
	"2": ResPathUtils.getCommonTexturePath("item_frame/common_img_newpinzhikuang_1"),
	"3": ResPathUtils.getCommonTexturePath("item_frame/common_img_newpinzhikuang_2"),
	"4": ResPathUtils.getCommonTexturePath("item_frame/common_img_summoner_3"),
	"5": ResPathUtils.getCommonTexturePath("item_frame/common_img_summoner_4"),
	"6": ResPathUtils.getCommonTexturePath("item_frame/common_img_summoner_5"),
	"7": ResPathUtils.getCommonTexturePath("item_frame/common_img_summoner_6"),
	"8": ResPathUtils.getCommonTexturePath("item_frame/common_img_summoner_7"),
};

export const COLOR_2_RATE_NAME_IMAGE = {
	"0": "",
	"1": "",
	"2": "resources/ui/new_reward/hdxwj_img_yiban",
	"3": "resources/ui/new_reward/wj_icon_putong",
	"4": "resources/ui/new_reward/hdxwj_img_xiyou",
	"5": "resources/ui/new_reward/hdxwj_img_jingying",
	"6": "resources/ui/new_reward/hdxwj_img_chuanshuo",
	"7": "resources/ui/new_reward/wj_icon_chuanqi",
	"8": "",
};

export const SPRITE_COLOR_2_FRAME = {
	"0": "",
	"1": "shuzhi/common_img_touxiangkuang15",
	"2": "shuzhi/common_img_touxiangkuang14",
	"3": "shuzhi/common_img_touxiangkuang13",
	"4": "shuzhi/common_img_touxiangkuang13",
	"5": "shuzhi/common_img_touxiangkuang13",
	"6": "shuzhi/common_img_touxiangkuang13",
	"7": "shuzhi/common_img_touxiangkuang13",
};

export const COLOR_2_FONT_COLOR = {//背包字体颜色
	"0": "#ffffff", //白色
	"1": "#ffffff", //白色
	"2": "#a2c636", //绿色
	"3": "#6f9ad4", //蓝色
	"4": "#ae00c3", //紫色
	"5": "#ad4f00", //橙色
	"6": "#fe5757", //红色
	"7": "#fff498", //金色
	"8": "#e7ec74", //暗金
};

export const COLOR_CONFIG: { [color: number]: { name: string, qualityName: string } } = {
	[EColorType_Common_Enum.EColorTypeWhite]: {
		name: "白色",
		qualityName: '',
	},
	[EColorType_Common_Enum.EColorTypeGreen]: {
		name: "绿色",
		qualityName: '一般',
	},
	[EColorType_Common_Enum.EColorTypeBlue]: {
		name: "蓝色",
		qualityName: '普通',
	},
	[EColorType_Common_Enum.EColorTypePurple]: {
		name: "紫色",
		qualityName: '稀有',
	},
	[EColorType_Common_Enum.EColorTypeOrange]: {
		name: "橙色",
		qualityName: '精英',
	},
	[EColorType_Common_Enum.EColorTypeRed]: {
		name: "红色",
		qualityName: '传说',
	},
	[EColorType_Common_Enum.EColorTypeLegend]: {
		name: "金色",
		qualityName: '传奇',
	},
	[EColorType_Common_Enum.EColorTypeDarkGold]: {
		name: "暗金",
		qualityName: '',
	},
};

export const HERO_RACE_CONFIG: { [key: number]: { name: string; raceIcon: string; raceIconBig: string; bgSrc: string; baseSrc: string; haloIcon: string } } = {
	[0]: {
		name: "",
		raceIcon: "",
		raceIconBig: "",
		bgSrc: "ui/hero_new/yingxiong_bg_1",
		baseSrc: "ui/hero/yingxiong_dizuo_3",
		haloIcon: "shuzhi/halo_01",
	},
	[HeroRaceType_Hero_Enum.Fire]: {
		name: "火流派",
		raceIcon: "resources/ui/common/border/common_icon_zhongzu_1",
		raceIconBig: "resources/ui/common/btn/common_btn_zhongzu_1",
		bgSrc: "ui/hero_new/yingxiong_bg_1",
		baseSrc: "ui/hero/yingxiong_dizuo_3",
		haloIcon: "shuzhi/halo_01",
	},
	[HeroRaceType_Hero_Enum.Water]: {
		name: "水流派",
		raceIcon: "resources/ui/common/border/common_icon_zhongzu_2",
		raceIconBig: "resources/ui/common/btn/common_btn_zhongzu_2",
		bgSrc: "ui/hero_new/yingxiong_bg_1",
		baseSrc: "ui/hero/yingxiong_dizuo_4",
		haloIcon: "shuzhi/halo_02",
	},
	[HeroRaceType_Hero_Enum.Soil]: {
		name: "土流派",
		raceIcon: "resources/ui/common/border/common_icon_zhongzu_4",
		raceIconBig: "resources/ui/common/btn/common_btn_zhongzu_4",
		bgSrc: "ui/hero_new/yingxiong_bg_1",
		baseSrc: "ui/hero/yingxiong_dizuo_2",
		haloIcon: "shuzhi/halo_04",
	},
	[HeroRaceType_Hero_Enum.Wind]: {
		name: "风流派",
		raceIcon: "resources/ui/common/border/common_icon_zhongzu_3",
		raceIconBig: "resources/ui/common/btn/common_btn_zhongzu_3",
		bgSrc: "ui/hero_new/yingxiong_bg_1",
		baseSrc: "ui/hero/yingxiong_dizuo_1",
		haloIcon: "shuzhi/halo_0_3",
	},
	[HeroRaceType_Hero_Enum.None]: {
		name: "无卡流",
		raceIcon: "resources/ui/common/border/common_icon_zhongzu_5",
		raceIconBig: "resources/ui/common/btn/common_btn_zhongzu_5",
		bgSrc: "ui/hero_new/yingxiong_bg_1",
		baseSrc: "ui/hero/yingxiong_dizuo_6",
		haloIcon: "shuzhi/halo_06",
	},
	[HeroRaceType_Hero_Enum.Pet]: {
		name: "宠物",
		raceIcon: "resources/ui/common/hero_ar/common_icon_zhiyexiaotubiao_2",
		raceIconBig: "resources/ui/common/hero_ar/common_icon_zhongzu_2",
		bgSrc: "ui/hero_new/yingxiong_bg_1",
		baseSrc: "ui/hero/yingxiong_dizuo_2",
		haloIcon: "shuzhi/halo_02",
	},
};

export const HERO_TIER_IMG_TAG = ["resources/ui/common/hero_ar/common_img_chuanshuo", "resources/ui/common/hero_ar/common_img_jingying", "resources/ui/common/hero_ar/common_img_xiyou"];

export const PROFESSION_CONFIG: { [key: number]: { name: string; icon: string; smallIcon: string; tabIcon: string } } = {
	[0]: {
		name: "",
		icon: "",
		smallIcon: "",
		tabIcon: "",
	},
	[HeroProfessionType_Hero_Enum.Warrior]: {
		name: "战士",
		icon: ResPathUtils.getCommonTexturePath("profession/jspy_icon_zhanshi"),
		smallIcon: ResPathUtils.getCommonTexturePath("profession/bz_img_zhanshi"),
		tabIcon: ResPathUtils.getCommonTexturePath("tab/common_btn_zhanshi"),
	},
	[HeroProfessionType_Hero_Enum.Enchanter]: {
		name: "坦克",
		icon: ResPathUtils.getCommonTexturePath("profession/jspy_icon_tanke"),
		smallIcon: ResPathUtils.getCommonTexturePath("profession/bz_img_tanke"),
		tabIcon: ResPathUtils.getCommonTexturePath("tab/common_btn_tanke"),
	},
	[HeroProfessionType_Hero_Enum.Assassinator]: {
		name: "刺客",
		icon: ResPathUtils.getCommonTexturePath("profession/jspy_icon_cike"),
		smallIcon: ResPathUtils.getCommonTexturePath("profession/bz_img_cike"),
		tabIcon: ResPathUtils.getCommonTexturePath("tab/common_btn_cike"),
	},
	[HeroProfessionType_Hero_Enum.Pastor]: {
		name: "法师",
		icon: ResPathUtils.getCommonTexturePath("profession/jspy_icon_fashi"),
		smallIcon: ResPathUtils.getCommonTexturePath("profession/bz_img_fashi"),
		tabIcon: ResPathUtils.getCommonTexturePath("tab/common_btn_fashi"),
	},
	[HeroProfessionType_Hero_Enum.Assistor]: {
		name: "辅助",
		icon: ResPathUtils.getCommonTexturePath("profession/jspy_icon_fuzhu"),
		smallIcon: ResPathUtils.getCommonTexturePath("profession/bz_img_fuzhu"),
		tabIcon: ResPathUtils.getCommonTexturePath("tab/common_btn_fuzhu"),
	},
	[HeroProfessionType_Hero_Enum.Shooter]: {
		name: "射手",
		icon: ResPathUtils.getCommonTexturePath("profession/jspy_icon_sheshou"),
		smallIcon: ResPathUtils.getCommonTexturePath("profession/bz_img_sheshou"),
		tabIcon: ResPathUtils.getCommonTexturePath("tab/common_btn_sheshou"),
	},
};

export const HANDBOOK_CONFIG: { [key: number]: { name: string; icon: string;} } = {
	[0]: {
		name: "",
		icon: "",
	},
	[HeroProfessionType_Hero_Enum.Warrior]: {
		name: "战士",
		icon: ResPathUtils.getCommonTexturePath("profession/jspy_icon_zhanshi1"),
	},
	[HeroProfessionType_Hero_Enum.Enchanter]: {
		name: "坦克",
		icon: ResPathUtils.getCommonTexturePath("profession/jspy_icon_tanke1"),
	},
	[HeroProfessionType_Hero_Enum.Assassinator]: {
		name: "刺客",
		icon: ResPathUtils.getCommonTexturePath("profession/jspy_icon_cike1"),
	},
	[HeroProfessionType_Hero_Enum.Pastor]: {
		name: "法师",
		icon: ResPathUtils.getCommonTexturePath("profession/jspy_icon_fashi1"),
	},
	[HeroProfessionType_Hero_Enum.Assistor]: {
		name: "辅助",
		icon: ResPathUtils.getCommonTexturePath("profession/jspy_icon_fuzhu1"),
	},
	[HeroProfessionType_Hero_Enum.Shooter]: {
		name: "射手",
		icon: ResPathUtils.getCommonTexturePath("profession/jspy_icon_sheshou1"),
	},
};

export const ATTR_CONFIG: { [key: number]: { name: string; icon: string; icon2: string; icon3: string; specialIcon?: string } } = {
	// +500：百分比属性，+1000：全体属性，+1500：全体百分比属性。+600/+1600 是特殊规则，前端暂时只需要保持和+500/+1000配置一致即可
	[EAttrType_Battle_Enum.Atk]: {
		name: "攻击",
		icon: ResPathUtils.getCommonTexturePath("attr/jspy_icon_gongji"),
		icon2: ResPathUtils.getCommonTexturePath("attr/jspy_icon_gongji2"),
		icon3: ResPathUtils.getCommonTexturePath("attr/jspy_icon_gongji_3"),
		specialIcon: "ui/hero_inherit/cck_img_gongji",
	},
	[EAttrType_Battle_Enum.Atk + 500]: {
		name: "攻击",
		icon: ResPathUtils.getCommonTexturePath("attr/jspy_icon_gongji"),
		icon2: ResPathUtils.getCommonTexturePath("attr/jspy_icon_gongji2"),
		icon3: ResPathUtils.getCommonTexturePath("attr/jspy_icon_gongji_3"),
		specialIcon: "ui/hero_inherit/cck_img_gongji",
	},
	[EAttrType_Battle_Enum.Atk + 600]: {
		name: "攻击",
		icon: ResPathUtils.getCommonTexturePath("attr/jspy_icon_gongji"),
		icon2: ResPathUtils.getCommonTexturePath("attr/jspy_icon_gongji2"),
		icon3: ResPathUtils.getCommonTexturePath("attr/jspy_icon_gongji_3"),
		specialIcon: "ui/hero_inherit/cck_img_gongji",
	},
	[EAttrType_Battle_Enum.Atk + 1000]: {
		name: "攻击",//全体
		icon: ResPathUtils.getCommonTexturePath("attr/jspy_icon_gongji"),
		icon2: ResPathUtils.getCommonTexturePath("attr/jspy_icon_gongji2"),
		icon3: ResPathUtils.getCommonTexturePath("attr/jspy_icon_gongji_3"),
		specialIcon: "ui/hero_inherit/cck_img_gongji",
	},
	[EAttrType_Battle_Enum.Atk + 1500]: {
		name: "攻击",//全体
		icon: ResPathUtils.getCommonTexturePath("attr/jspy_icon_gongji"),
		icon2: ResPathUtils.getCommonTexturePath("attr/jspy_icon_gongji2"),
		icon3: ResPathUtils.getCommonTexturePath("attr/jspy_icon_gongji_3"),
		specialIcon: "ui/hero_inherit/cck_img_gongji",
	},
	[EAttrType_Battle_Enum.Atk + 1600]: {
		name: "攻击",//全体
		icon: ResPathUtils.getCommonTexturePath("attr/jspy_icon_gongji"),
		icon2: ResPathUtils.getCommonTexturePath("attr/jspy_icon_gongji2"),
		icon3: ResPathUtils.getCommonTexturePath("attr/jspy_icon_gongji_3"),
		specialIcon: "ui/hero_inherit/cck_img_gongji",
	},
	[EAttrType_Battle_Enum.Life]: {
		name: "生命",
		icon: ResPathUtils.getCommonTexturePath("attr/jspy_icon_xueliang"),
		icon2: ResPathUtils.getCommonTexturePath("attr/jspy_icon_xueliang2"),
		icon3: ResPathUtils.getCommonTexturePath("attr/jspy_icon_xueliang_3"),
		specialIcon: "ui/hero_inherit/cck_img_shengming",
	},
	[EAttrType_Battle_Enum.Life + 500]: {
		name: "生命",
		icon: ResPathUtils.getCommonTexturePath("attr/jspy_icon_xueliang"),
		icon2: ResPathUtils.getCommonTexturePath("attr/jspy_icon_xueliang2"),
		icon3: ResPathUtils.getCommonTexturePath("attr/jspy_icon_xueliang_3"),
		specialIcon: "ui/hero_inherit/cck_img_shengming",
	},
	[EAttrType_Battle_Enum.Life + 600]: {
		name: "生命",
		icon: ResPathUtils.getCommonTexturePath("attr/jspy_icon_xueliang"),
		icon2: ResPathUtils.getCommonTexturePath("attr/jspy_icon_xueliang2"),
		icon3: ResPathUtils.getCommonTexturePath("attr/jspy_icon_xueliang_3"),
		specialIcon: "ui/hero_inherit/cck_img_shengming",
	},
	[EAttrType_Battle_Enum.Life + 1000]: {
		name: "生命",//全体
		icon: ResPathUtils.getCommonTexturePath("attr/jspy_icon_xueliang"),
		icon2: ResPathUtils.getCommonTexturePath("attr/jspy_icon_xueliang2"),
		icon3: ResPathUtils.getCommonTexturePath("attr/jspy_icon_xueliang_3"),
		specialIcon: "ui/hero_inherit/cck_img_shengming",
	},
	[EAttrType_Battle_Enum.Life + 1500]: {
		name: "生命",//全体
		icon: ResPathUtils.getCommonTexturePath("attr/jspy_icon_xueliang"),
		icon2: ResPathUtils.getCommonTexturePath("attr/jspy_icon_xueliang2"),
		icon3: ResPathUtils.getCommonTexturePath("attr/jspy_icon_xueliang_3"),
		specialIcon: "ui/hero_inherit/cck_img_shengming",
	},
	[EAttrType_Battle_Enum.Life + 1600]: {
		name: "生命",//全体
		icon: ResPathUtils.getCommonTexturePath("attr/jspy_icon_xueliang"),
		icon2: ResPathUtils.getCommonTexturePath("attr/jspy_icon_xueliang2"),
		icon3: ResPathUtils.getCommonTexturePath("attr/jspy_icon_xueliang_3"),
		specialIcon: "ui/hero_inherit/cck_img_shengming",
	},
	[EAttrType_Battle_Enum.Defence]: {
		name: "防御",
		icon: ResPathUtils.getCommonTexturePath("attr/jspy_icon_fangyu"),
		icon2: ResPathUtils.getCommonTexturePath("attr/jspy_icon_fangyu2"),
		icon3: ResPathUtils.getCommonTexturePath("attr/jspy_icon_fangyu_3"),
	},
	[EAttrType_Battle_Enum.Defence + 500]: {
		name: "防御",
		icon: ResPathUtils.getCommonTexturePath("attr/jspy_icon_fangyu"),
		icon2: ResPathUtils.getCommonTexturePath("attr/jspy_icon_fangyu2"),
		icon3: ResPathUtils.getCommonTexturePath("attr/jspy_icon_fangyu_3"),
	},
	[EAttrType_Battle_Enum.Defence + 600]: {
		name: "防御",
		icon: ResPathUtils.getCommonTexturePath("attr/jspy_icon_fangyu"),
		icon2: ResPathUtils.getCommonTexturePath("attr/jspy_icon_fangyu2"),
		icon3: ResPathUtils.getCommonTexturePath("attr/jspy_icon_fangyu_3"),
	},
	[EAttrType_Battle_Enum.Defence + 1000]: {
		name: "防御",//全体
		icon: ResPathUtils.getCommonTexturePath("attr/jspy_icon_fangyu"),
		icon2: ResPathUtils.getCommonTexturePath("attr/jspy_icon_fangyu2"),
		icon3: ResPathUtils.getCommonTexturePath("attr/jspy_icon_fangyu_3"),
	},
	[EAttrType_Battle_Enum.Defence + 1500]: {
		name: "防御",//全体
		icon: ResPathUtils.getCommonTexturePath("attr/jspy_icon_fangyu"),
		icon2: ResPathUtils.getCommonTexturePath("attr/jspy_icon_fangyu2"),
		icon3: ResPathUtils.getCommonTexturePath("attr/jspy_icon_fangyu_3"),
	},
	[EAttrType_Battle_Enum.Defence + 1600]: {
		name: "防御",//全体
		icon: ResPathUtils.getCommonTexturePath("attr/jspy_icon_fangyu"),
		icon2: ResPathUtils.getCommonTexturePath("attr/jspy_icon_fangyu2"),
		icon3: ResPathUtils.getCommonTexturePath("attr/jspy_icon_fangyu_3"),
	},
	[EAttrType_Battle_Enum.Speed]: {
		name: "速度",
		icon: ResPathUtils.getCommonTexturePath("attr/jspy_icon_sudu"),
		icon2: ResPathUtils.getCommonTexturePath("attr/jspy_icon_sudu2"),
		icon3: ResPathUtils.getCommonTexturePath("attr/jspy_icon_sudu_3"),
	},
	[EAttrType_Battle_Enum.Speed + 500]: {
		name: "速度",
		icon: ResPathUtils.getCommonTexturePath("attr/jspy_icon_sudu"),
		icon2: ResPathUtils.getCommonTexturePath("attr/jspy_icon_sudu2"),
		icon3: ResPathUtils.getCommonTexturePath("attr/jspy_icon_sudu_3"),
	},
	[EAttrType_Battle_Enum.Speed + 600]: {
		name: "速度",
		icon: ResPathUtils.getCommonTexturePath("attr/jspy_icon_sudu"),
		icon2: ResPathUtils.getCommonTexturePath("attr/jspy_icon_sudu2"),
		icon3: ResPathUtils.getCommonTexturePath("attr/jspy_icon_sudu_3"),
	},
	[EAttrType_Battle_Enum.Speed + 1000]: {
		name: "速度",//全体
		icon: ResPathUtils.getCommonTexturePath("attr/jspy_icon_sudu"),
		icon2: ResPathUtils.getCommonTexturePath("attr/jspy_icon_sudu2"),
		icon3: ResPathUtils.getCommonTexturePath("attr/jspy_icon_sudu_3"),
	},
	[EAttrType_Battle_Enum.Speed + 1500]: {
		name: "速度",//全体
		icon: ResPathUtils.getCommonTexturePath("attr/jspy_icon_sudu"),
		icon2: ResPathUtils.getCommonTexturePath("attr/jspy_icon_sudu2"),
		icon3: ResPathUtils.getCommonTexturePath("attr/jspy_icon_sudu_3"),
	},
	[EAttrType_Battle_Enum.Speed + 1600]: {
		name: "速度",//全体
		icon: ResPathUtils.getCommonTexturePath("attr/jspy_icon_sudu"),
		icon2: ResPathUtils.getCommonTexturePath("attr/jspy_icon_sudu2"),
		icon3: ResPathUtils.getCommonTexturePath("attr/jspy_icon_sudu_3"),
	},
	[EAttrType_Battle_Enum.Anger]: {
		name: "怒气",
		icon: "",
		icon2: "",
		icon3: "",
	},
	[EAttrType_Battle_Enum.Anger + 500]: {
		name: "怒气",
		icon: "",
		icon2: "",
		icon3: "",
	},
	[EAttrType_Battle_Enum.Anger + 1000]: {
		name: "怒气",//全体
		icon: "",
		icon2: "",
		icon3: "",
	},
	[EAttrType_Battle_Enum.Anger + 1500]: {
		name: "怒气",//全体
		icon: "",
		icon2: "",
		icon3: "",
	},
	[EAttrType_Battle_Enum.Crit]: {
		name: "暴击率",
		icon: ResPathUtils.getCommonTexturePath("attr/Tips_icon_bj"),
		icon2: ResPathUtils.getCommonTexturePath("attr/Tips_icon_bj"),
		icon3: ResPathUtils.getCommonTexturePath("attr/Tips_icon_bj_3"),
	},
	[EAttrType_Battle_Enum.Crit + 500]: {
		name: "暴击率",
		icon: ResPathUtils.getCommonTexturePath("attr/Tips_icon_bj"),
		icon2: ResPathUtils.getCommonTexturePath("attr/Tips_icon_bj"),
		icon3: ResPathUtils.getCommonTexturePath("attr/Tips_icon_bj_3"),
	},
	[EAttrType_Battle_Enum.Crit + 1000]: {
		name: "暴击率",//全体
		icon: ResPathUtils.getCommonTexturePath("attr/Tips_icon_bj"),
		icon2: ResPathUtils.getCommonTexturePath("attr/Tips_icon_bj"),
		icon3: ResPathUtils.getCommonTexturePath("attr/Tips_icon_bj_3"),
	},
	[EAttrType_Battle_Enum.Crit + 1500]: {
		name: "暴击率",//全体
		icon: ResPathUtils.getCommonTexturePath("attr/Tips_icon_bj"),
		icon2: ResPathUtils.getCommonTexturePath("attr/Tips_icon_bj"),
		icon3: ResPathUtils.getCommonTexturePath("attr/Tips_icon_bj_3"),
	},
	[EAttrType_Battle_Enum.CritHurt]: {
		name: "暴击伤害",
		icon: "resources/ui/common/attr/Tips_icon_bjsh",
		icon2: "resources/ui/common/attr/Tips_icon_bjsh",
		icon3: "resources/ui/common/attr/Tips_icon_bjsh_3",
	},
	[EAttrType_Battle_Enum.CritHurt + 500]: {
		name: "暴击伤害",
		icon: "resources/ui/common/attr/Tips_icon_bjsh",
		icon2: "resources/ui/common/attr/Tips_icon_bjsh",
		icon3: "resources/ui/common/attr/Tips_icon_bjsh_3",
	},
	[EAttrType_Battle_Enum.CritHurt + 1000]: {
		name: "暴击伤害",//全体
		icon: "resources/ui/common/attr/Tips_icon_bjsh",
		icon2: "resources/ui/common/attr/Tips_icon_bjsh",
		icon3: "resources/ui/common/attr/Tips_icon_bjsh_3",
	},
	[EAttrType_Battle_Enum.CritHurt + 1500]: {
		name: "暴击伤害",//全体
		icon: "resources/ui/common/attr/Tips_icon_bjsh",
		icon2: "resources/ui/common/attr/Tips_icon_bjsh",
		icon3: "resources/ui/common/attr/Tips_icon_bjsh_3",
	},
	[EAttrType_Battle_Enum.Toughness]: {
		name: "抗暴率",
		icon: ResPathUtils.getCommonTexturePath("attr/Tips_icon_dkbj"),
		icon2: ResPathUtils.getCommonTexturePath("attr/Tips_icon_dkbj"),
		icon3: ResPathUtils.getCommonTexturePath("attr/Tips_icon_dkbj_3"),
	},
	[EAttrType_Battle_Enum.Toughness + 500]: {
		name: "抗暴率",
		icon: ResPathUtils.getCommonTexturePath("attr/Tips_icon_dkbj"),
		icon2: ResPathUtils.getCommonTexturePath("attr/Tips_icon_dkbj"),
		icon3: ResPathUtils.getCommonTexturePath("attr/Tips_icon_dkbj_3"),
	},
	[EAttrType_Battle_Enum.Toughness + 1000]: {
		name: "抗暴率",//全体
		icon: ResPathUtils.getCommonTexturePath("attr/Tips_icon_dkbj"),
		icon2: ResPathUtils.getCommonTexturePath("attr/Tips_icon_dkbj"),
		icon3: ResPathUtils.getCommonTexturePath("attr/Tips_icon_dkbj_3"),
	},
	[EAttrType_Battle_Enum.Toughness + 1500]: {
		name: "抗暴率",//全体
		icon: ResPathUtils.getCommonTexturePath("attr/Tips_icon_dkbj"),
		icon2: ResPathUtils.getCommonTexturePath("attr/Tips_icon_dkbj"),
		icon3: ResPathUtils.getCommonTexturePath("attr/Tips_icon_dkbj_3"),
	},
	[EAttrType_Battle_Enum.Hit]: {
		name: "命中率",
		icon: "resources/ui/common/attr/yingxiong_icon_shuxing_mzl",
		icon2: "resources/ui/common/attr/yingxiong_icon_shuxing_mzl",
		icon3: "resources/ui/common/attr/yingxiong_icon_shuxing_mzl_3",
	},
	[EAttrType_Battle_Enum.Hit + 500]: {
		name: "命中率",
		icon: "resources/ui/common/attr/yingxiong_icon_shuxing_mzl",
		icon2: "resources/ui/common/attr/yingxiong_icon_shuxing_mzl",
		icon3: "resources/ui/common/attr/yingxiong_icon_shuxing_mzl_3",
	},
	[EAttrType_Battle_Enum.Hit + 1000]: {
		name: "命中率",//全体
		icon: "resources/ui/common/attr/yingxiong_icon_shuxing_mzl",
		icon2: "resources/ui/common/attr/yingxiong_icon_shuxing_mzl",
		icon3: "resources/ui/common/attr/yingxiong_icon_shuxing_mzl_3",
	},
	[EAttrType_Battle_Enum.Hit + 1500]: {
		name: "命中率",//全体
		icon: "resources/ui/common/attr/yingxiong_icon_shuxing_mzl",
		icon2: "resources/ui/common/attr/yingxiong_icon_shuxing_mzl",
		icon3: "resources/ui/common/attr/yingxiong_icon_shuxing_mzl_3",
	},
	[EAttrType_Battle_Enum.Miss]: {
		name: "闪避率",
		icon: "resources/ui/common/attr/Tips_icon_sbl",
		icon2: "resources/ui/common/attr/Tips_icon_sbl",
		icon3: "resources/ui/common/attr/Tips_icon_sbl_3",
	},
	[EAttrType_Battle_Enum.Miss + 500]: {
		name: "闪避率",
		icon: "resources/ui/common/attr/Tips_icon_sbl",
		icon2: "resources/ui/common/attr/Tips_icon_sbl",
		icon3: "resources/ui/common/attr/Tips_icon_sbl_3",
	},
	[EAttrType_Battle_Enum.Miss + 1000]: {
		name: "闪避率",//全体
		icon: "resources/ui/common/attr/yingxiong_icon_shuxing_sbl",
		icon2: "resources/ui/common/attr/yingxiong_icon_shuxing_sbl",
		icon3: "resources/ui/common/attr3/kxt_icon_shuxing_sbl_3",
	},
	[EAttrType_Battle_Enum.Miss + 1500]: {
		name: "闪避率",//全体
		icon: "resources/ui/common/attr/yingxiong_icon_shuxing_sbl",
		icon2: "resources/ui/common/attr/yingxiong_icon_shuxing_sbl",
		icon3: "resources/ui/common/attr3/kxt_icon_shuxing_sbl_3",
	},
	[EAttrType_Battle_Enum.HurtRate]: {
		name: "增伤",
		icon: "resources/ui/common/attr/Tips_icon_zs",
		icon2: "resources/ui/common/attr/Tips_icon_zs",
		icon3: "resources/ui/common/attr/Tips_icon_zs_3",
	},
	[EAttrType_Battle_Enum.HurtRate + 500]: {
		name: "增伤",
		icon: "resources/ui/common/attr/Tips_icon_zs",
		icon2: "resources/ui/common/attr/Tips_icon_zs",
		icon3: "resources/ui/common/attr/Tips_icon_zs_3",
	},
	[EAttrType_Battle_Enum.HurtRate + 1000]: {
		name: "增伤",//全体
		icon: "resources/ui/common/attr/Tips_icon_zs",
		icon2: "resources/ui/common/attr/Tips_icon_zs",
		icon3: "resources/ui/common/attr/Tips_icon_zs_3",
	},
	[EAttrType_Battle_Enum.HurtRate + 1500]: {
		name: "增伤",//全体
		icon: "resources/ui/common/attr/Tips_icon_zs",
		icon2: "resources/ui/common/attr/Tips_icon_zs",
		icon3: "resources/ui/common/attr/Tips_icon_zs_3",
	},
	[EAttrType_Battle_Enum.FreeHurtRate]: {
		name: "免伤",
		icon: "resources/ui/common/attr/Tips_icon_ms",
		icon2: "resources/ui/common/attr/Tips_icon_ms",
		icon3: "resources/ui/common/attr/Tips_icon_ms_3",
	},
	[EAttrType_Battle_Enum.FreeHurtRate + 500]: {
		name: "免伤",
		icon: "resources/ui/common/attr/Tips_icon_ms",
		icon2: "resources/ui/common/attr/Tips_icon_ms",
		icon3: "resources/ui/common/attr/Tips_icon_ms_3",
	},
	[EAttrType_Battle_Enum.FreeHurtRate + 1000]: {
		name: "免伤",//全体
		icon: "resources/ui/common/attr/Tips_icon_ms",
		icon2: "resources/ui/common/attr/Tips_icon_ms",
		icon3: "resources/ui/common/attr/Tips_icon_ms_3",
	},
	[EAttrType_Battle_Enum.FreeHurtRate + 1500]: {
		name: "免伤",//全体
		icon: "resources/ui/common/attr/Tips_icon_ms",
		icon2: "resources/ui/common/attr/Tips_icon_ms",
		icon3: "resources/ui/common/attr/Tips_icon_ms_3",
	},
	[EAttrType_Battle_Enum.Precise]: {
		name: "精准率",
		icon: ResPathUtils.getCommonTexturePath("attr/Tips_icon_jz"),
		icon2: ResPathUtils.getCommonTexturePath("attr/Tips_icon_jz"),
		icon3: ResPathUtils.getCommonTexturePath("attr/Tips_icon_jz_3"),
	},
	[EAttrType_Battle_Enum.Precise + 500]: {
		name: "精准率",
		icon: ResPathUtils.getCommonTexturePath("attr/Tips_icon_jz"),
		icon2: ResPathUtils.getCommonTexturePath("attr/Tips_icon_jz"),
		icon3: ResPathUtils.getCommonTexturePath("attr/Tips_icon_jz_3"),
	},
	[EAttrType_Battle_Enum.Precise + 1000]: {
		name: "精准率",//全体
		icon: ResPathUtils.getCommonTexturePath("attr/Tips_icon_jz"),
		icon2: ResPathUtils.getCommonTexturePath("attr/Tips_icon_jz"),
		icon3: ResPathUtils.getCommonTexturePath("attr/Tips_icon_jz_3"),
	},
	[EAttrType_Battle_Enum.Precise + 1500]: {
		name: "精准率",//全体
		icon: ResPathUtils.getCommonTexturePath("attr/Tips_icon_jz"),
		icon2: ResPathUtils.getCommonTexturePath("attr/Tips_icon_jz"),
		icon3: ResPathUtils.getCommonTexturePath("attr/Tips_icon_jz_3"),
	},
	[EAttrType_Battle_Enum.Parry]: {
		name: "格挡率",
		icon: ResPathUtils.getCommonTexturePath("attr/Tips_icon_gd"),
		icon2: ResPathUtils.getCommonTexturePath("attr/Tips_icon_gd"),
		icon3: ResPathUtils.getCommonTexturePath("attr/Tips_icon_gd_3"),
	},
	[EAttrType_Battle_Enum.Parry + 500]: {
		name: "格挡率",
		icon: ResPathUtils.getCommonTexturePath("attr/Tips_icon_gd"),
		icon2: ResPathUtils.getCommonTexturePath("attr/Tips_icon_gd"),
		icon3: ResPathUtils.getCommonTexturePath("attr/Tips_icon_gd_3"),
	},
	[EAttrType_Battle_Enum.Parry + 1000]: {
		name: "格挡率",//全体
		icon: ResPathUtils.getCommonTexturePath("attr/Tips_icon_gd"),
		icon2: ResPathUtils.getCommonTexturePath("attr/Tips_icon_gd"),
		icon3: ResPathUtils.getCommonTexturePath("attr/Tips_icon_gd_3"),
	},
	[EAttrType_Battle_Enum.Parry + 1500]: {
		name: "格挡率",//全体
		icon: ResPathUtils.getCommonTexturePath("attr/Tips_icon_gd"),
		icon2: ResPathUtils.getCommonTexturePath("attr/Tips_icon_gd"),
		icon3: ResPathUtils.getCommonTexturePath("attr/Tips_icon_gd_3"),
	},
	[EAttrType_Battle_Enum.ParryCoff]: {
		name: "格挡强度",
		icon: "resources/ui/common/attr/yingxiong_icon_shuxing_gdqd",
		icon2: "resources/ui/common/attr/yingxiong_icon_shuxing_gdqd",
		icon3: "resources/ui/common/attr/yingxiong_icon_shuxing_gdqd_3",
	},
	[EAttrType_Battle_Enum.ParryCoff + 500]: {
		name: "格挡强度",
		icon: "resources/ui/common/attr/yingxiong_icon_shuxing_gdqd",
		icon2: "resources/ui/common/attr/yingxiong_icon_shuxing_gdqd",
		icon3: "resources/ui/common/attr/yingxiong_icon_shuxing_gdqd_3",
	},
	[EAttrType_Battle_Enum.ParryCoff + 1000]: {
		name: "格挡强度",//全体
		icon: "resources/ui/common/attr/yingxiong_icon_shuxing_gdqd",
		icon2: "resources/ui/common/attr/yingxiong_icon_shuxing_gdqd",
		icon3: "resources/ui/common/attr/yingxiong_icon_shuxing_gdqd_3",
	},
	[EAttrType_Battle_Enum.ParryCoff + 1500]: {
		name: "格挡强度",//全体
		icon: "resources/ui/common/attr/yingxiong_icon_shuxing_gdqd",
		icon2: "resources/ui/common/attr/yingxiong_icon_shuxing_gdqd",
		icon3: "resources/ui/common/attr/yingxiong_icon_shuxing_gdqd_3",
	},
	[EAttrType_Battle_Enum.FreeControl]: {
		name: "免控率",
		icon: "resources/ui/common/attr/Tips_icon_mzl",
		icon2: "resources/ui/common/attr/Tips_icon_mzl",
		icon3: "resources/ui/common/attr/Tips_icon_mzl_3",
	},
	[EAttrType_Battle_Enum.FreeControl + 500]: {
		name: "免控率",
		icon: "resources/ui/common/attr/Tips_icon_mzl",
		icon2: "resources/ui/common/attr/Tips_icon_mzl",
		icon3: "resources/ui/common/attr/Tips_icon_mzl_3",
	},
	[EAttrType_Battle_Enum.FreeControl + 1000]: {
		name: "免控率",//全体
		icon: "resources/ui/common/attr/Tips_icon_mzl",
		icon2: "resources/ui/common/attr/Tips_icon_mzl",
		icon3: "resources/ui/common/attr/Tips_icon_mzl_3",
	},
	[EAttrType_Battle_Enum.FreeControl + 1500]: {
		name: "免控率",//全体
		icon: "resources/ui/common/attr/Tips_icon_mzl",
		icon2: "resources/ui/common/attr/Tips_icon_mzl",
		icon3: "resources/ui/common/attr/Tips_icon_mzl_3",
	},
	[EAttrType_Battle_Enum.ArmorBreak]: {
		name: "破甲",
		icon: "resources/ui/common/attr/Tips_icon_pj",
		icon2: "resources/ui/common/attr/Tips_icon_pj",
		icon3: "resources/ui/common/attr/Tips_icon_pj_3",
	},
	[EAttrType_Battle_Enum.ArmorBreak + 500]: {
		name: "破甲",
		icon: "resources/ui/common/attr/Tips_icon_pj",
		icon2: "resources/ui/common/attr/Tips_icon_pj",
		icon3: "resources/ui/common/attr/Tips_icon_pj_3",
	},
	[EAttrType_Battle_Enum.ArmorBreak + 1000]: {
		name: "破甲",//全体
		icon: "resources/ui/common/attr/yingxiong_icon_shuxing_pj",
		icon2: "resources/ui/common/attr/yingxiong_icon_shuxing_pj",
		icon3: "resources/ui/common/attr/kxt_icon_shuxing_pj_3",
	},
	[EAttrType_Battle_Enum.ArmorBreak + 1500]: {
		name: "破甲",//全体
		icon: "resources/ui/common/attr/yingxiong_icon_shuxing_pj",
		icon2: "resources/ui/common/attr/yingxiong_icon_shuxing_pj",
		icon3: "resources/ui/common/attr/kxt_icon_shuxing_pj_3",
	},
	[EAttrType_Battle_Enum.SockBlood]: {
		name: "吸血",
		icon: "resources/ui/common/attr/yingxiong_icon_shuxing_xx",
		icon2: "resources/ui/common/attr/yingxiong_icon_shuxing_xx",
		icon3: "resources/ui/common/attr/yingxiong_icon_shuxing_xx_3",
	},
	[EAttrType_Battle_Enum.SockBlood + 500]: {
		name: "吸血",
		icon: "resources/ui/common/attr/yingxiong_icon_shuxing_xx",
		icon2: "resources/ui/common/attr/yingxiong_icon_shuxing_xx",
		icon3: "resources/ui/common/attr/yingxiong_icon_shuxing_xx_3",
	},
	[EAttrType_Battle_Enum.SockBlood + 1000]: {
		name: "吸血",//全体
		icon: "resources/ui/common/attr/yingxiong_icon_shuxing_xx",
		icon2: "resources/ui/common/attr/yingxiong_icon_shuxing_xx",
		icon3: "resources/ui/common/attr/yingxiong_icon_shuxing_xx_3",
	},
	[EAttrType_Battle_Enum.SockBlood + 1500]: {
		name: "吸血",//全体
		icon: "resources/ui/common/attr/yingxiong_icon_shuxing_xx",
		icon2: "resources/ui/common/attr/yingxiong_icon_shuxing_xx",
		icon3: "resources/ui/common/attr/yingxiong_icon_shuxing_xx_3",
	},
	[EAttrType_Battle_Enum.AntiInjury]: {
		name: "反伤",
		icon: "resources/ui/common/attr/yingxiong_icon_shuxing_fs",
		icon2: "resources/ui/common/attr/yingxiong_icon_shuxing_fs",
		icon3: "resources/ui/common/attr/yingxiong_icon_shuxing_fs_3",
	},
	[EAttrType_Battle_Enum.AntiInjury + 500]: {
		name: "反伤",
		icon: "resources/ui/common/attr/yingxiong_icon_shuxing_fs",
		icon2: "resources/ui/common/attr/yingxiong_icon_shuxing_fs",
		icon3: "resources/ui/common/attr/yingxiong_icon_shuxing_fs_3",
	},
	[EAttrType_Battle_Enum.AntiInjury + 1000]: {
		name: "反伤",//全体
		icon: "resources/ui/common/attr/yingxiong_icon_shuxing_fs",
		icon2: "resources/ui/common/attr/yingxiong_icon_shuxing_fs",
		icon3: "resources/ui/common/attr/yingxiong_icon_shuxing_fs_3",
	},
	[EAttrType_Battle_Enum.AntiInjury + 1500]: {
		name: "反伤",//全体
		icon: "resources/ui/common/attr/yingxiong_icon_shuxing_fs",
		icon2: "resources/ui/common/attr/yingxiong_icon_shuxing_fs",
		icon3: "resources/ui/common/attr/yingxiong_icon_shuxing_fs_3",
	},
	[EAttrType_Battle_Enum.Crue]: {
		name: "治疗效果",
		icon: "resources/ui/common/attr/yingxiong_icon_shuxing_zl",
		icon2: "resources/ui/common/attr/yingxiong_icon_shuxing_zl",
		icon3: "resources/ui/common/attr/yingxiong_icon_shuxing_zl_3",
	},
	[EAttrType_Battle_Enum.Crue + 500]: {
		name: "治疗效果",
		icon: "resources/ui/common/attr/yingxiong_icon_shuxing_zl",
		icon2: "resources/ui/common/attr/yingxiong_icon_shuxing_zl",
		icon3: "resources/ui/common/attr/yingxiong_icon_shuxing_zl_3",
	},
	[EAttrType_Battle_Enum.Crue + 1000]: {
		name: "治疗效果",//全体
		icon: "resources/ui/common/attr/yingxiong_icon_shuxing_zl",
		icon2: "resources/ui/common/attr/yingxiong_icon_shuxing_zl",
		icon3: "resources/ui/common/attr/yingxiong_icon_shuxing_zl_3",
	},
	[EAttrType_Battle_Enum.Crue + 1500]: {
		name: "治疗效果",//全体
		icon: "resources/ui/common/attr/yingxiong_icon_shuxing_zl",
		icon2: "resources/ui/common/attr/yingxiong_icon_shuxing_zl",
		icon3: "resources/ui/common/attr/yingxiong_icon_shuxing_zl_3",
	},
	[EAttrType_Battle_Enum.BeCrue]: {
		name: "被治疗效果",
		icon: "resources/ui/common/attr/yingxiong_icon_shuxing_sl",
		icon2: "resources/ui/common/attr/yingxiong_icon_shuxing_sl",
		icon3: "resources/ui/common/attr/yingxiong_icon_shuxing_sl_3",
	},
	[EAttrType_Battle_Enum.BeCrue + 500]: {
		name: "被治疗效果",
		icon: "resources/ui/common/attr/yingxiong_icon_shuxing_sl",
		icon2: "resources/ui/common/attr/yingxiong_icon_shuxing_sl",
		icon3: "resources/ui/common/attr/yingxiong_icon_shuxing_sl_3",
	},
	[EAttrType_Battle_Enum.BeCrue + 1000]: {
		name: "被治疗效果",//全体
		icon: "resources/ui/common/attr/yingxiong_icon_shuxing_sl",
		icon2: "resources/ui/common/attr/yingxiong_icon_shuxing_sl",
		icon3: "resources/ui/common/attr/yingxiong_icon_shuxing_sl_3",
	},
	[EAttrType_Battle_Enum.BeCrue + 1500]: {
		name: "被治疗效果",//全体
		icon: "resources/ui/common/attr/yingxiong_icon_shuxing_sl",
		icon2: "resources/ui/common/attr/yingxiong_icon_shuxing_sl",
		icon3: "resources/ui/common/attr/yingxiong_icon_shuxing_sl_3",
	},
	[EAttrType_Battle_Enum.SkillHurt]: {
		name: "技能系数加成",
		icon: "",
		icon2: "",
		icon3: "",
	},
	[EAttrType_Battle_Enum.SkillHurt + 500]: {
		name: "技能系数加成",
		icon: "",
		icon2: "",
		icon3: "",
	},
	[EAttrType_Battle_Enum.SkillHurt + 1000]: {
		name: "全体技能系数加成",
		icon: "",
		icon2: "",
		icon3: "",
	},
	[EAttrType_Battle_Enum.SkillHurt + 1500]: {
		name: "全体技能系数加成",
		icon: "",
		icon2: "",
		icon3: "",
	},
	[EAttrType_Battle_Enum.BeSkillHurt]: {
		name: "受伤技能系数",
		icon: "",
		icon2: "",
		icon3: "",
	},
	[EAttrType_Battle_Enum.BeSkillHurt + 500]: {
		name: "受伤技能系数",
		icon: "",
		icon2: "",
		icon3: "",
	},
	[EAttrType_Battle_Enum.BeSkillHurt + 1000]: {
		name: "全体受伤技能系数",
		icon: "",
		icon2: "",
		icon3: "",
	},
	[EAttrType_Battle_Enum.BeSkillHurt + 1500]: {
		name: "全体受伤技能系数",
		icon: "",
		icon2: "",
		icon3: "",
	},
	[EAttrType_Battle_Enum.SkillHurtAdd]: {
		name: "技能增伤",
		icon: "resources/ui/common/attr/Tips_icon_jnzs",
		icon2: "resources/ui/common/attr/Tips_icon_jnzs",
		icon3: "resources/ui/common/attr/Tips_icon_jnzs_3",
	},
	[EAttrType_Battle_Enum.SkillHurtAdd + 500]: {
		name: "技能增伤",
		icon: "resources/ui/common/attr/Tips_icon_jnzs",
		icon2: "resources/ui/common/attr/Tips_icon_jnzs",
		icon3: "resources/ui/common/attr/Tips_icon_jnzs_3",
	},
	[EAttrType_Battle_Enum.SkillHurtAdd + 1000]: {
		name: "全体技能增伤",
		icon: "resources/ui/common/attr/Tips_icon_jnzs",
		icon2: "resources/ui/common/attr/Tips_icon_jnzs",
		icon3: "resources/ui/common/attr/Tips_icon_jnzs_3",
	},
	[EAttrType_Battle_Enum.SkillHurtAdd + 1500]: {
		name: "全体技能增伤",
		icon: "resources/ui/common/attr/Tips_icon_jnzs",
		icon2: "resources/ui/common/attr/Tips_icon_jnzs",
		icon3: "resources/ui/common/attr/Tips_icon_jnzs_3",
	},
	[EAttrType_Battle_Enum.SkillHurtFree]: {
		name: "技能免伤",
		icon: "resources/ui/common/attr/Tips_icon_jnms",
		icon2: "resources/ui/common/attr/Tips_icon_jnms",
		icon3: "resources/ui/common/attr/Tips_icon_jnms_3",
	},
	[EAttrType_Battle_Enum.SkillHurtFree + 500]: {
		name: "技能免伤",
		icon: "resources/ui/common/attr/Tips_icon_jnms",
		icon2: "resources/ui/common/attr/Tips_icon_jnms",
		icon3: "resources/ui/common/attr/Tips_icon_jnms_3",
	},
	[EAttrType_Battle_Enum.SkillHurtFree + 1000]: {
		name: "全体技能免伤",
		icon: "resources/ui/common/attr/Tips_icon_jnms",
		icon2: "resources/ui/common/attr/Tips_icon_jnms",
		icon3: "resources/ui/common/attr/Tips_icon_jnms_3",
	},
	[EAttrType_Battle_Enum.SkillHurtFree + 1500]: {
		name: "全体技能免伤",
		icon: "resources/ui/common/attr/Tips_icon_jnms",
		icon2: "resources/ui/common/attr/Tips_icon_jnms",
		icon3: "resources/ui/common/attr/Tips_icon_jnms_3",
	},
	[EAttrType_Battle_Enum.BuffControl]: {
		name: "控制率",
		icon: "resources/ui/common/attr/Tips_icon_kzl",
		icon2: "resources/ui/common/attr/Tips_icon_kzl",
		icon3: "resources/ui/common/attr/Tips_icon_kzl_3",
	},
	[EAttrType_Battle_Enum.BuffControl + 500]: {
		name: "控制率",
		icon: "resources/ui/common/attr/Tips_icon_kzl",
		icon2: "resources/ui/common/attr/Tips_icon_kzl",
		icon3: "resources/ui/common/attr/Tips_icon_kzl_3",
	},
	[EAttrType_Battle_Enum.BuffControl + 1000]: {
		name: "全体控制率",
		icon: "resources/ui/common/attr/Tips_icon_kzl",
		icon2: "resources/ui/common/attr/Tips_icon_kzl",
		icon3: "resources/ui/common/attr/Tips_icon_kzl_3",
	},
	[EAttrType_Battle_Enum.BuffControl + 1500]: {
		name: "全体控制率",
		icon: "resources/ui/common/attr/Tips_icon_kzl",
		icon2: "resources/ui/common/attr/Tips_icon_kzl",
		icon3: "resources/ui/common/attr/Tips_icon_kzl_3",
	},
	[EAttrType_Battle_Enum.FreeHurtRate2]: {
		name: "最终免伤",
		icon: "resources/ui/common/attr/yingxiong_icon_shuxing_zzms",
		icon2: "resources/ui/common/attr/yingxiong_icon_shuxing_zzms",
		icon3: "resources/ui/common/attr/yingxiong_icon_shuxing_zzms_3",
	},
	[EAttrType_Battle_Enum.FreeHurtRate2 + 500]: {
		name: "最终免伤",
		icon: "resources/ui/common/attr/yingxiong_icon_shuxing_zzms",
		icon2: "resources/ui/common/attr/yingxiong_icon_shuxing_zzms",
		icon3: "resources/ui/common/attr/yingxiong_icon_shuxing_zzms_3",
	},
	[EAttrType_Battle_Enum.Tenacity]: {
		name: "破甲抵抗",
		icon: "resources/ui/common/attr/Tips_icon_pjdk",
		icon2: "resources/ui/common/attr/Tips_icon_pjdk",
		icon3: "resources/ui/common/attr/Tips_icon_pjdk_3",
	},
	[EAttrType_Battle_Enum.Tenacity + 500]: {
		name: "破甲抵抗",
		icon: "resources/ui/common/attr/Tips_icon_pjdk",
		icon2: "resources/ui/common/attr/Tips_icon_pjdk",
		icon3: "resources/ui/common/attr/Tips_icon_pjdk_3",
	},
	[EAttrType_Battle_Enum.Tenacity + 1000]: {
		name: "全体破甲抵抗",
		icon: "resources/ui/common/attr/yingxiong_icon_shuxing_rx",
		icon2: "resources/ui/common/attr/yingxiong_icon_shuxing_rx",
		icon3: "resources/ui/common/attr/yingxiong_icon_shuxing_rx_3",
	},
	[EAttrType_Battle_Enum.Tenacity + 1500]: {
		name: "全体破甲抵抗",
		icon: "resources/ui/common/attr/yingxiong_icon_shuxing_rx",
		icon2: "resources/ui/common/attr/yingxiong_icon_shuxing_rx",
		icon3: "resources/ui/common/attr/yingxiong_icon_shuxing_rx_3",
	},
	[EAttrType_Battle_Enum.CritHurtFree]: {
		name: "暴伤抵抗",
		icon: "resources/ui/common/attr/zj_img_kbdk",
		icon2: "resources/ui/common/attr/zj_img_kbdk",
		icon3: "resources/ui/common/attr/zj_img_kbdk_3",
	},
	[EAttrType_Battle_Enum.CritHurtFree + 500]: {
		name: "暴伤抵抗",
		icon: "resources/ui/common/attr/zj_img_kbdk",
		icon2: "resources/ui/common/attr/zj_img_kbdk",
		icon3: "resources/ui/common/attr/zj_img_kbdk_3",
	},
	[EAttrType_Battle_Enum.CritHurtFree + 1000]: {
		name: "全体暴伤抵抗",
		icon: "resources/ui/common/attr/zj_img_kbdk",
		icon2: "resources/ui/common/attr/zj_img_kbdk",
		icon3: "resources/ui/common/attr/zj_img_kbdk_3",
	},
	[EAttrType_Battle_Enum.CritHurtFree + 1500]: {
		name: "全体暴伤抵抗",
		icon: "resources/ui/common/attr/zj_img_kbdk",
		icon2: "resources/ui/common/attr/zj_img_kbdk",
		icon3: "resources/ui/common/attr/zj_img_kbdk_3",
	},
	[EAttrType_Battle_Enum.SockBloodFree]: {
		name: "流血抵抗",
		icon: ResPathUtils.getCommonTexturePath("attr/Tips_icon_lxdl"),
		icon2: "",
		icon3: "",
	},
	[EAttrType_Battle_Enum.SockBloodFree + 500]: {
		name: "流血抵抗",
		icon: ResPathUtils.getCommonTexturePath("attr/Tips_icon_lxdl"),
		icon2: "",
		icon3: "",
	},
	[EAttrType_Battle_Enum.SockBloodFree + 1000]: {
		name: "全体流血抵抗",
		icon: ResPathUtils.getCommonTexturePath("attr/Tips_icon_lxdl"),
		icon2: "",
		icon3: "",
	},
	[EAttrType_Battle_Enum.SockBloodFree + 1500]: {
		name: "全体流血抵抗",
		icon: ResPathUtils.getCommonTexturePath("attr/Tips_icon_lxdl"),
		icon2: "",
		icon3: "",
	},
	[EAttrType_Battle_Enum.FiringFree]: {
		name: "灼烧抵抗",
		icon: ResPathUtils.getCommonTexturePath("attr/Tips_icon_zsdk"),
		icon2: "",
		icon3: "",
	},
	[EAttrType_Battle_Enum.FiringFree + 500]: {
		name: "灼烧抵抗",
		icon: ResPathUtils.getCommonTexturePath("attr/Tips_icon_zsdk"),
		icon2: "",
		icon3: "",
	},
	[EAttrType_Battle_Enum.FiringFree + 1000]: {
		name: "全体灼烧抵抗",
		icon: ResPathUtils.getCommonTexturePath("attr/Tips_icon_zsdk"),
		icon2: "",
		icon3: "",
	},
	[EAttrType_Battle_Enum.FiringFree + 1500]: {
		name: "全体灼烧抵抗",
		icon: ResPathUtils.getCommonTexturePath("attr/Tips_icon_zsdk"),
		icon2: "",
		icon3: "",
	},
	[EAttrType_Battle_Enum.FrozenFree]: {
		name: "冰冻抵抗",
		icon: ResPathUtils.getCommonTexturePath("attr/Tips_icon_bddk"),
		icon2: "",
		icon3: "",
	},
	[EAttrType_Battle_Enum.FrozenFree + 500]: {
		name: "冰冻抵抗",
		icon: ResPathUtils.getCommonTexturePath("attr/Tips_icon_bddk"),
		icon2: "",
		icon3: "",
	},
	[EAttrType_Battle_Enum.FrozenFree + 1000]: {
		name: "全体冰冻抵抗",
		icon: ResPathUtils.getCommonTexturePath("attr/Tips_icon_bddk"),
		icon2: "",
		icon3: "",
	},
	[EAttrType_Battle_Enum.FrozenFree + 1500]: {
		name: "全体冰冻抵抗",
		icon: ResPathUtils.getCommonTexturePath("attr/Tips_icon_bddk"),
		icon2: "",
		icon3: "",
	},
	[EAttrType_Battle_Enum.BenumbFree]: {
		name: "眩晕抵抗",
		icon: ResPathUtils.getCommonTexturePath("attr/Tips_icon_xydl"),
		icon2: "",
		icon3: "",
	},
	[EAttrType_Battle_Enum.BenumbFree + 500]: {
		name: "眩晕抵抗",
		icon: ResPathUtils.getCommonTexturePath("attr/Tips_icon_xydl"),
		icon2: "",
		icon3: "",
	},
	[EAttrType_Battle_Enum.BenumbFree + 1000]: {
		name: "全体眩晕抵抗",
		icon: ResPathUtils.getCommonTexturePath("attr/Tips_icon_xydl"),
		icon2: "",
		icon3: "",
	},
	[EAttrType_Battle_Enum.BenumbFree + 1500]: {
		name: "全体眩晕抵抗",
		icon: ResPathUtils.getCommonTexturePath("attr/Tips_icon_xydl"),
		icon2: "",
		icon3: "",
	},
	[EAttrType_Battle_Enum.SkillHurtFreeWarrior + 500]: {
		name: "对战士技能免伤",
		icon: "",
		icon2: "",
		icon3: "",
	},
	[EAttrType_Battle_Enum.SkillHurtFreeEnchanter + 500]: {
		name: "对坦克技能免伤",
		icon: "",
		icon2: "",
		icon3: "",
	},
	[EAttrType_Battle_Enum.SkillHurtFreeAssassinator + 500]: {
		name: "对刺客技能免伤",
		icon: "",
		icon2: "",
		icon3: "",
	},
	[EAttrType_Battle_Enum.SkillHurtFreePastor + 500]: {
		name: "对法师技能免伤",
		icon: "",
		icon2: "",
		icon3: "",
	},
	[EAttrType_Battle_Enum.SkillHurtFreeAssistor + 500]: {
		name: "对辅助技能免伤",
		icon: "",
		icon2: "",
		icon3: "",
	},
	[EAttrType_Battle_Enum.SkillHurtFreeShooter + 500]: {
		name: "对射手技能免伤",
		icon: "",
		icon2: "",
		icon3: "",
	},
	[EAttrType_Battle_Enum.FrozenAdd + 1500]: {
		name: "全体冰冻",
		icon: "resources/ui/common/attr/Tips_icon_bd",
		icon2: "",
		icon3: "resources/ui/common/attr/Tips_icon_bd_3",
	},
	[EAttrType_Battle_Enum.FrozenAdd + 1000]: {
		name: "全体冰冻",
		icon: "resources/ui/common/attr/Tips_icon_bd",
		icon2: "",
		icon3: "resources/ui/common/attr/Tips_icon_bd_3",
	},
	[EAttrType_Battle_Enum.FrozenAdd + 500]: {
		name: "全体冰冻",
		icon: "resources/ui/common/attr/Tips_icon_bd",
		icon2: "",
		icon3: "resources/ui/common/attr/Tips_icon_bd_3",
	},
	[EAttrType_Battle_Enum.FrozenAdd]: {
		name: "全体冰冻",
		icon: "resources/ui/common/attr/Tips_icon_bd",
		icon2: "",
		icon3: "resources/ui/common/attr/Tips_icon_bd_3",
	},
	[EAttrType_Battle_Enum.BenumbAdd + 1500]: {
		name: "全体眩晕",
		icon: "resources/ui/common/attr/Tips_icon_xy",
		icon2: "",
		icon3: "resources/ui/common/attr/Tips_icon_xy_3",
	},
	[EAttrType_Battle_Enum.BenumbAdd + 1000]: {
		name: "全体眩晕",
		icon: "resources/ui/common/attr/Tips_icon_xy",
		icon2: "",
		icon3: "resources/ui/common/attr/Tips_icon_xy_3",
	},
	[EAttrType_Battle_Enum.BenumbAdd + 500]: {
		name: "全体眩晕",
		icon: "resources/ui/common/attr/Tips_icon_xy",
		icon2: "",
		icon3: "resources/ui/common/attr/Tips_icon_xy_3",
	},
	[EAttrType_Battle_Enum.BenumbAdd]: {
		name: "全体眩晕",
		icon: "resources/ui/common/attr/Tips_icon_xy",
		icon2: "",
		icon3: "resources/ui/common/attr/Tips_icon_xy_3",
	},


	[EAttrType_Battle_Enum.HurtRatePVP]: {
		name: "pvp增伤率",
		icon: '',
		icon2: "",
		icon3: "",
	},
	[EAttrType_Battle_Enum.HurtRatePVP + 500]: {
		name: "pvp增伤率",
		icon: '',
		icon2: "",
		icon3: "",
	},
	[EAttrType_Battle_Enum.HurtRatePVP + 1000]: {
		name: "pvp增伤率",
		icon: '',
		icon2: "",
		icon3: "",
	},
	[EAttrType_Battle_Enum.HurtRatePVP + 1500]: {
		name: "pvp增伤率",
		icon: '',
		icon2: "",
		icon3: "",
	},
	[EAttrType_Battle_Enum.FreeHurtRatePVP]: {
		name: "pvp免伤率",
		icon: '',
		icon2: "",
		icon3: "",
	},
	[EAttrType_Battle_Enum.FreeHurtRatePVP + 500]: {
		name: "pvp免伤率",
		icon: '',
		icon2: "",
		icon3: "",
	},
	[EAttrType_Battle_Enum.FreeHurtRatePVP + 1000]: {
		name: "pvp免伤率",
		icon: '',
		icon2: "",
		icon3: "",
	},
	[EAttrType_Battle_Enum.FreeHurtRatePVP + 1500]: {
		name: "pvp免伤率",
		icon: '',
		icon2: "",
		icon3: "",
	},

	[EAttrType_Battle_Enum.FinalHurtAdd]: {
		name: "最终增伤",
		icon: 'resources/ui/common/attr/zj_img_zzzs',
		icon2: 'resources/ui/common/attr/zj_img_zzzs',
		icon3: 'resources/ui/common/attr/zj_img_zzzs_3',
	},
	[EAttrType_Battle_Enum.FinalHurtAdd + 500]: {
		name: "最终增伤",
		icon: 'resources/ui/common/attr/zj_img_zzzs',
		icon2: 'resources/ui/common/attr/zj_img_zzzs',
		icon3: 'resources/ui/common/attr/zj_img_zzzs_3',
	},
	[EAttrType_Battle_Enum.FinalHurtAdd + 1000]: {
		name: "最终增伤",
		icon: 'resources/ui/common/attr/zj_img_zzzs',
		icon2: 'resources/ui/common/attr/zj_img_zzzs',
		icon3: 'resources/ui/common/attr/zj_img_zzzs_3',
	},
	[EAttrType_Battle_Enum.FinalHurtAdd + 1500]: {
		name: "最终增伤",
		icon: 'resources/ui/common/attr/zj_img_zzzs',
		icon2: 'resources/ui/common/attr/zj_img_zzzs',
		icon3: 'resources/ui/common/attr/zj_img_zzzs_3',
	},

	[EAttrType_Battle_Enum.FinalFreeHurt]: {
		name: "最终免伤",
		icon: 'resources/ui/common/attr/zj_img_zzms',
		icon2: "resources/ui/common/attr/zj_img_zzms",
		icon3: "resources/ui/common/attr/zj_img_zzms_3",
	},
	[EAttrType_Battle_Enum.FinalFreeHurt + 500]: {
		name: "最终免伤",
		icon: 'resources/ui/common/attr/zj_img_zzms',
		icon2: "resources/ui/common/attr/zj_img_zzms",
		icon3: "resources/ui/common/attr/zj_img_zzms_3",
	},
	[EAttrType_Battle_Enum.FinalFreeHurt + 1000]: {
		name: "最终免伤",
		icon: 'resources/ui/common/attr/zj_img_zzms',
		icon2: "resources/ui/common/attr/zj_img_zzms",
		icon3: "resources/ui/common/attr/zj_img_zzms_3",
	},
	[EAttrType_Battle_Enum.FinalFreeHurt + 1500]: {
		name: "最终免伤",
		icon: 'resources/ui/common/attr/zj_img_zzms',
		icon2: "resources/ui/common/attr/zj_img_zzms",
		icon3: "resources/ui/common/attr/zj_img_zzms_3",
	},

};

export const SKILL_CODE: { [key: number]: string } = {
	"0": "normalSkill",
	"1": "actSkill",
	"2": "posSkill1",
	"3": "posSkill2",
	"4": "posSkill3",
	"5": "posSkill4",
};

export const SHOP_NOT_ALLOW_TIPS = {
	"0": "无锁",
	"1": "人物等级不足",
	"2": "VIP等级不足",
	"3": "竞技场排名不足",
	"4": "蝶屋等级不足",
	"5": "未通关指定关卡",
	"6": "未通关指定关卡",
	"7": "探险时长不足",
	"8": "未通关该道馆",
	"9": "未达到该段位",
	"10": "未满足通关层数",
	"11": "累计挑战次数不足",
	"12": "累计扭蛋次数不足",
};
export const TaskStatus = {
	UNDONE: 0,
	DONE: 1,
	RECEIVE: 2,
};

export const enum REWARD_STATUS {
	AVAILABLE = 1, // 可领
	FADE_AVAILABLE = 2, // 看起来可领实际上不可以
	CANBUY = 3, //可兑换
	GO_RECHARGE = 4, // 不可领
	UNAVAILABLE_BUY = 5, // 不可领
	UNAVAILABLE = 6, // 不可领
	NEED_JUMP = 7, // 不可领
	RECEIVED = 8, // 已领
	HASBUY = 9, //已兑换
	NEXT_REWARD = 1000, //领取下一个小游戏礼包
}

export const PerformType = cc.Enum({
	LogOpen: 1000, // 开启log

	/**-------------------多渠道------------------- */
	BlockRecharge: 10000, // 是否关闭充值，真值表示关闭充值
	isShenhe: 10001, //审核服
	CheckTextValid: 10002, //渠道内容检查
	AdvEventBlock: 10003, //客户端屏蔽冒险的某些事件（服务端任然存在 所有进度不能100%）
	HideChatSend: 10004, // 屏蔽聊天输入
	BlockModules: 10005, // 屏蔽的模块 数组格式
	isShenheShield: 10006, //审核功能
	publishInfo0: 10007, //出版信息
	publishInfo1: 10008, //出版信息
	publishInfo2: 10009, //出版信息
	publishInfo3: 10010, //出版信息
	publishInfo4: 10011, //出版信息
	publishInfo5: 10012, //出版信息
	publishInfo6: 10013, //出版信息
	publishInfo7: 10014, //出版信息
	UserAndPrivacy: 10015, //用户协议和隐私政策
	KefuInfoSwitch: 10016, //客服开关
	KefuInfo0: 10017, //客服信息0
	KefuInfo1: 10018, //客服信息1
	LogoImg: 10019, //加载页logo

	VipWx: 10020, //vip客服微信号
	LoginBg: 10021, //登录页面背景
	LoginFontArgs: 10022, //登录字体颜色

	KefuInfoSwitch2: 10023, //客服开关2 走sdk的
	KefuInfoImage: 10024, //大R客服图片
	BindPhoneBySdk: 10025, // 手机绑定 走sdk的
	isiOSShenhe: 10026, //
	AdvFunction: 10027, //广告功能

	ConnectService: 10028, //联系在线客服

	CustomLoginSequence: 10029, //登录页特殊序列帧动画（@4399）格式 图片根路径|图片数量|每帧播放数量
	GameName: 10030, //游戏名称
	WelfareGameTitleImg: 10031, //公众号 格式 图片根路径|游戏圈图|公众号图|视频号图
	WelfareGameDescClub: 10032, //游戏圈 格式 |行1|行2|行3|行4   最前面的 | 是有意义的
	WelfareGameDescPublic: 10033, //公众号 格式 |行1|行2|行3|行4  最前面的 | 是有意义的
	WelfareGameDescVideo: 10034, //视频号 格式 |行1|行2|行3|行4  最前面的 | 是有意义的
	WelfareGameCodeImg: 10035, //二维码 格式 图片根路径|公众号图|视频号图|玩家群
	WelfareGamePublicCodeDesc: 10036, //
	WelfareGameVideoCodeDesc: 10037, //

	SubPlatformConfig: 10038, // 子渠道checkConfig
	SubPlatformCchidMap: 10039, // 子渠道映射
	BindPhoneKefu: 10040, //绑定客服QQ号
	RSVNVerLimit: 10041, //最小资源版本号，小于该值则终止登录


	ExitBtn: 10042, //退出（但是要叫注销）按钮
	KefuInHangup: 10043, //客服按钮 但是在挂机界面

	isOpenMiniGameAdvertisement: 10044,//小游戏视频
	isIndependentGameClub: 10045,//是否独立游戏圈

	LiveSteamDesc: 10046, // 直播界面描述
	LiveSteamImg: 10047, // 直播界面标题图

	is4399xyx: 10048, // 专门给4399用的 其他渠道最好不要用

	kefuImgCover: 10049, // 不要显示QQ了 直接显示图
	RPay: 10050, // 微信R支付

	KefuInfoSwitch3: 10051, //客服开关3  走微信原生接口

	WelfareGameVideoJump: 10052, //跳转视频号
	GameClubBtnOnFightResult: 10053, //战斗结束界面游戏圈按钮

	GameBBSUrl: 10054, // 游戏社区地址
	RechargeThirdOpen: 10055, // 充值三方支付开关

	IsPreRegOpen: 10056, // 预注册公告弹窗
	CloseOfficialPay: 10057, // 关闭官方支付

	/**-------------------系统-------------------*/
	CloseGuide: 20000, //关闭新手
	CloseMonthCard: 20001, //
	OpenGM: 20002, //开启GM
	OneToOneShare: 20003, //单对单分享
	CustomPayAction: 20004, //特殊的下单action
	OpenWorldChat: 200005,
	CloseSocketSign: 200006,
	OpenGM2: 20007, //开启GM2

	/**-------------------外挂------------------- */
	AddResQuickly: 30000, // 快捷添加资源
	CloseAutoLogin: 30001, // 关闭快速登录
	DebugOpen: 30002, // 开启debug
	BattleLabFunction: 30003, //战斗实验功能

	/**-------------------功能------------------- */
	Coupon: 40000, //代金券
	ForUseWxAvatar: 40001, //默认使用微信头像
	UserProtocol: 40002, //用户协议
	CheckSpeed: 40003, //加速检测
	StopDynamicAssetCache: 40004, // 报错预防，关闭资源管理器动态资源缓存
	StopGC: 40005, // 报错预防，关闭资源管理器gc
	StopHomeReport: 40006, // 停止自家打点数据上报
	SubscribeMessage: 40007, // 微信消息订阅
	BindPhone: 40008, // 手机绑定
	CommunityWelfareEntrance: 40009, // 社区福利  开关的同时是入口的文字显示

	CommunityWelfarePublic: 40010, // 社区福利-公众号
	CommunityWelfareVideo: 40011, // 社区福利-视频号
	HangupFriendAdd: 40012, //好友助力
	CloseAnnouncement: 40013, //关闭公告
	LiveSteam: 40014, // 直播
	SceneRecord: 40015, // 录制屏幕
	MinGame: 40016, //小游戏入口
	IosUrlRecharge: 40017, // ios用URL充值
	ChatDetect: 40018, // 聊天监控
	QQCollect: 40019, // QQ收藏
	TouTiao: 40020, // 头条
	FakeGame: 40021, //马甲游戏
	XYXUIFit: 40022, //UI适配
	ForceUserProtocol: 40024, //无视缓存弹用户协议
	CBKefu: 40025, // 创博ios包客服
	HideCDKExchange: 40026, // CDK兑换功能（即兑换码）
	CBiOSLogout: 40027, // 创博ios包注销
	TouTiaoCollect: 40028, // 头条关注
	SwitchAccount: 40029, // 切换账号
	CommunityWelfareSign: 40030, // 社区福利-签到
	CommunityWelfareTask: 40031, // 社区福利-任务
	HideKefuBtn: 40032, // 隐藏个人界面中的客服按钮
	SplashScreenAdvice: 40033, // 游戏忠告闪屏界面

	CommunityWelfareSPlayerGroup: 40034, // 社区福利-玩家群

	IsGameHallAdvPass: 40035, // 游戏厅广告直接不用看

	CommunityWelfareSignAndTask: 40036, // 社区福利-签到任务合1
	CommunityWelfarePublicCover: 40037, // 社区福利-公众号样式2
	CommunityWelfareCollectGuide: 40038, // 社区福利-收藏指引
	CommunityWelfareKefu: 40040, // 社区福利-客服

	PlayAdsFailTimes: 40039, // 失败了这么多次就看广告直接成功

	CommunityWelfareCenterImg: 40041, // 社区福利-福利中心 二维码
	CommunityWelfareCenterUrl: 40042, // 社区福利-福利中心 跳转链接
	CommunityWelfareDouyinImg: 40043, // 社区福利-抖音 二维码
	CommunityWelfareDouyinUrl: 40044, // 社区福利-抖音 跳转链接
	CommunityWelfareEntranceCopy: 40045, // 社区福利入口2

	LiveSteamEntranceNeedNotice: 40046, // 直播预约没开也不开直播活动
	LiveSteamOfficeImgUrl: 40047, // 直播预约图片
	LiveSteamCloseTask: 40048, // 关闭直播任务
	CommunityWelfareGameClub: 40049, // 游戏圈

	CommunityCaoHuaGameClub: 40050, //草花独立游戏圈

	CheckBindPhoneBySdk: 40051, //绑定开关由sdk控制


	LoginCustomBar: 40052, // 目录 | 底框 | 进度条 | 额外的图
	CommunityWelfareSidebar: 40053, // 社区福利-抖音专属 加侧边栏

	AddShortcut: 40054, // 添加桌面

	WelfareMall: 40055, // QQ福利商城


	MinProgramJump: 40056, // 小程序跳转

	HideUserAndPrivacyEntrance: 40057, // 隐藏设置里的入口
	ActivityWhiteList: 40058, // 活动白名单 开了这个就意味着不在名单中的关闭


	/**-------------------资源------------------- */
	ResChange: 50000, // 是否进行资源替换
	/**-------------------设备------------------- */

	FrameRate: 60000, // 默认帧率
	PowerSaveTime: 60001, // 多久未操作黑屏


});


export const BTN_COLOR = cc.Enum({
	NONE: 0,
	GREEN: -1,
	YELLOW: -1,
	GRAY: -1,
	PURPLE: -1,
	BLUE: -1,
	SMALL_BROWN: -1,
	SMALL_GREY: -1,
	SMALL_GREEN: -1,
	SMALL_RED: -1,
	RED: -1,
	SMALL_YELLOW: -1,
	BAG_YELLOW: -1,
	BAG_BLUE: -1,
	BAG_YELLOW2: -1,
	HERO_YELLOW: -1,
	HERO_BLUE: -1,
	HERO_YELLOW2: -1,
	HERO_YELLOW_2: -1,
	HERO_BLUE_2: -1,
	HERO_GRAY_2: -1,
	TASK_DAILY: -1,
	TASK_DAILY2: -1,
	SHOP_DAILY1: -1,
	SHOP_DAILY2: -1,
	ACTIVITY1: -1,
});



export const ChannelToText = {
	[EChatChannelType_Chat_Enum.EChatChannelTypeWorld]: "世界",
	[EChatChannelType_Chat_Enum.SameServer]: "同服",
	[EChatChannelType_Chat_Enum.EChatChannelTypePrivate]: "私聊",
	[EChatChannelType_Chat_Enum.EChatChannelTypeGuild]: "蝶屋",
};

export const ACTIVITY_ENTRANCE = {
	FIX: 1, // 常规活动入口
	CYCLE: 2, //限时活动(单周)
	HEFU: 3, //限时活动（月度）
	COUNTDOWNACT: 5, //拥有倒计时的活动，用于活动内部的tabbar活动

	//////动态生成
	COMMON: 4, //通用节日活动
	COMMON2: 6, //通用节日活动2
	COMMON3: 7, //通用节日活动3
	COMMON4: 8, //通用节日活动4
	COMMON5: 9, //通用节日活动5
	COMMON6: 10, //通用节日活动6
	COMMON7: 11, //通用节日活动6
	COMMON8: 12, //通用节日活动6
	COMMON9: 13, //通用节日活动6
	COMMON10: 14, //通用节日活动6
	COMMON11: 15, //通用节日活动6
	COMMON12: 16, //通用节日活动6
	COMMON13: 17, //通用节日活动6
	COMMON14: 18, //通用节日活动6
	COMMON15: 19, //通用节日活动6
	COMMON16: 20, //通用节日活动6
	COMMON17: 21, //通用节日活动6






};

export const ACTIVITY_ENTRANCE_MODULE = {
	[ACTIVITY_ENTRANCE.FIX]: MODULE_Common_Enum.WonderfulActivity,
	[ACTIVITY_ENTRANCE.CYCLE]: MODULE_Common_Enum.TimeLimitActivity,
	[ACTIVITY_ENTRANCE.COMMON]: MODULE_Common_Enum.NormalWonderfulActivity,
	[ACTIVITY_ENTRANCE.COMMON2]: MODULE_Common_Enum.SpecWonderfulActivity,
	[ACTIVITY_ENTRANCE.COMMON3]: MODULE_Common_Enum.SpecWonderfulActivity2,
	[ACTIVITY_ENTRANCE.COMMON4]: MODULE_Common_Enum.SpecWonderfulActivity3,
	[ACTIVITY_ENTRANCE.COMMON5]: MODULE_Common_Enum.SpecWonderfulActivity4,
	[ACTIVITY_ENTRANCE.COMMON6]: MODULE_Common_Enum.SpecWonderfulActivity,

	[ACTIVITY_ENTRANCE.COMMON7]: MODULE_Common_Enum.SpecWonderfulActivity5,
	[ACTIVITY_ENTRANCE.COMMON8]: MODULE_Common_Enum.SpecWonderfulActivity6,
	[ACTIVITY_ENTRANCE.COMMON9]: MODULE_Common_Enum.SpecWonderfulActivity7,
	[ACTIVITY_ENTRANCE.COMMON10]: MODULE_Common_Enum.SpecWonderfulActivity8,
	[ACTIVITY_ENTRANCE.COMMON11]: MODULE_Common_Enum.SpecWonderfulActivity9,
	[ACTIVITY_ENTRANCE.COMMON12]: MODULE_Common_Enum.SpecWonderfulActivity10,
	[ACTIVITY_ENTRANCE.COMMON13]: MODULE_Common_Enum.SpecWonderfulActivity11,
	[ACTIVITY_ENTRANCE.COMMON14]: MODULE_Common_Enum.SpecWonderfulActivity12,
	[ACTIVITY_ENTRANCE.COMMON15]: MODULE_Common_Enum.SpecWonderfulActivity13,
	[ACTIVITY_ENTRANCE.COMMON16]: MODULE_Common_Enum.SpecWonderfulActivity14,
	[ACTIVITY_ENTRANCE.COMMON17]: MODULE_Common_Enum.SpecWonderfulActivity15,





};


export const CHAT_CHANNEL = cc.Enum({
	Zero: 0, //填充0
	EChatChannelTypeWorld: 1, //世界频道
	EChatChannelTypeGuild: 2, //蝶屋频道
	EChatChannelTypeSystem: 3, //系统频道
	EChatChannelTypePrivate: 4, //私聊频道
	SameServer: 5, //同服频道(转为综合频道)
	EChatChannelTypeZone: 6, //战区频道,与世界频道区分
	EChatChannelNewZone: 7, //新战区频道
	EChatChannelTeam: 8, //小队频道
	EChatChannelEliteArena: 9, //精英赛频道
});


export const CLIENT_TYPE = cc.Enum({
	H5: 0, //html
	Native: 1, //原生 没用了
	Xyx: 2, //微信小游戏及其他小游戏
	Qqzone: 3, //qq空间
	iOS: 4,
	Android: 5,
});


export enum BottomMenuEnum {
	CITY,
	HERO,
	ADVENTURE,
	BAG,
	GUILD,
}

export const BTN_ICON_NOTICE_POS = { x: 20, y: 20 };

export enum BaseItemType {
	Normal,
	Plus,
}

export const HERO_QUALITY_CONFIG: { [color: number]: { icon: string } } = {
	[4]: {
		icon: ResPathUtils.getCommonTexturePath("hero_quality/jspy_icon_chenhaoxy"),
	},
	[5]: {
		icon: ResPathUtils.getCommonTexturePath("hero_quality/jspy_icon_chenhaojy"),
	},
	[6]: {
		icon: ResPathUtils.getCommonTexturePath("hero_quality/jspy_icon_chenhaocs"),
	},
};

export const CAN_LEVEL_TO_MODULEID = {
	1: MODULE_Common_Enum.CaptureCan1,
	2: MODULE_Common_Enum.CaptureCan2,
	3: MODULE_Common_Enum.CaptureCan3,
	4: MODULE_Common_Enum.CaptureCan4,
	5: MODULE_Common_Enum.CaptureCan5,
};

export const SHOP_ITEM_BG_FRAME_COLOR = {
	[EColorType_Common_Enum.EColorTypeGreen]: "shop/ui/hssd_img_pzk1",
	[EColorType_Common_Enum.EColorTypeBlue]: "shop/ui/hssd_img_pzk2",
	[EColorType_Common_Enum.EColorTypePurple]: "shop/ui/hssd_img_pzk3",
	[EColorType_Common_Enum.EColorTypeOrange]: "shop/ui/hssd_img_pzk4",
	[EColorType_Common_Enum.EColorTypeRed]: "shop/ui/hssd_img_pzk5",
	[EColorType_Common_Enum.EColorTypeLegend]: "shop/ui/hssd_img_pzk6",
};

export const rankMapToImg = {
	[1]: "rank/ui/rank/phb_img_diyiming",
	[2]: "rank/ui/rank/phb_img_dierming",
	[3]: "rank/ui/rank/phb_img_disanming",
};

//涉及platfotm 数字不要随意更改
export const ON_SHOW_DATA_TYPE = cc.Enum({
	None: 0,
	AddFriend: 1, //好友添加
	Invite: 2, //邀请
	HangUpBind: 3, //冒险加时绑定
	QQGift: 4, //qq渠道春节奖励
});

export const LoadingProcessTips = {
	[LoginStageType.InitGame]: { tips: "正在初始化环境..." },
	[LoginStageType.LoadAgentConfigFaild]: { tips: "获取版本信息失败\n点击重试" },
	[LoginStageType.LoadPreLoadConfigFaild]: { tips: "加载前置配置失败\n点击重试" },
	[LoginStageType.LoadingSdkSucc]: { tips: "获取服务器信息..." },
	[LoginStageType.LoadingSdkFaild]: { tips: "SDK登录失败\n点击重试" },
	[LoginStageType.StartLogin]: { tips: "获取服务器信息..." },
	[LoginStageType.DoLoginFail]: { tips: "获取服务器失败\n点击重试" },
	[LoginStageType.CollectLoginServer]: { tips: "正在获取用户信息..." },
	[LoginStageType.CollectLoginServerFaild]: { tips: "获取用户信息失败\n点击重试" },
	[LoginStageType.CollectLoginSocketFaild]: { tips: "连接登录服socket失败\n点击重试" },
	[LoginStageType.CollectLoginSocketErr]: { tips: "连接登录服socket错误\n点击重试" },
	[LoginStageType.CollectLoginTimeout]: { tips: "连接登录服超时\n点击重试" },
	[LoginStageType.CollectGameServer]: { tips: "正在连接游戏服务器..." },
	[LoginStageType.CollectGameServerFaild]: { tips: "连接游戏服务器失败\n点击重试" },
	[LoginStageType.CollectGameSocketFaild]: { tips: "连接游戏服socket失败\n点击重试" },
	[LoginStageType.CollectGameSocketErr]: { tips: "连接游戏服socket错误\n点击重试" },
	[LoginStageType.CollectGameTimeout]: { tips: "连接游戏服超时\n点击重试" },
	[LoginStageType.PreLoadGameRes]: { tips: "正在加载游戏资源..." },
	[LoginStageType.PreLoadGameResFaild]: { tips: "加载游戏资源失败\n点击重试" },
	[LoginStageType.LoadConfig]: { tips: "正在加载配置..." },
	[LoginStageType.LoadConfigZip]: { tips: "正在解压配置..." },
	[LoginStageType.ConfigParsingInit]: { tips: "正在初始化配置..." },
	[LoginStageType.ConfigParsing]: { tips: "正在解析配置..." },
	[LoginStageType.LoadConfigFaild]: { tips: "加载配置失败\n点击重试" },
	[LoginStageType.GetGameData]: { tips: "正在登录.." },
	[LoginStageType.GetGameDataSocketFaild]: { tips: "登录游戏socket已断开\n点击重试" },
	[LoginStageType.GetGameDataFaild]: { tips: "登录失败\n点击重试" },
	[LoginStageType.GetGameDataTimeout]: { tips: "登录超时\n点击重试" },
	[LoginStageType.StartGame]: { tips: "进入游戏..." },
};

export const os2Id = {
	[cc.sys.OS_WINDOWS]: 1, //eg: PC端微信小程序
	[cc.sys.OS_OSX]: 2,
	[cc.sys.OS_LINUX]: 3,
	[cc.sys.OS_IOS]: 4,
	[cc.sys.OS_ANDROID]: 5,
	[cc.sys.OS_UNKNOWN]: 6,
};

export const RANKING_TASK: number[] = [TaskSubType_Task_Enum.ArenaChallengeRank, TaskSubType_Task_Enum.TeamArenaChallengeRank, TaskSubType_Task_Enum.HangUpSectionRank];


export const CMD_RESULT = {
	"Success": "success",
	"Fail": "fail",
}

// 聊天监控。聊天类型映射
export const ChatTypeMap = {
	// EChatChannelTypeWorld = 1,		//世界频道
	[EChatChannelType_Chat_Enum.EChatChannelTypeWorld]: 2,
	// EChatChannelTypeGuild = 2,		//公会频道
	[EChatChannelType_Chat_Enum.EChatChannelTypeGuild]: 3,
	// EChatChannelTypePrivate = 4,		//私聊频道
	[EChatChannelType_Chat_Enum.EChatChannelTypePrivate]: 1,
}

export const LanguageTypeMap2ConfigName = {
	[LanguageType.Default]: "lang_cn",
	[LanguageType.Chinese]: "lang_cn",
	[LanguageType.ChineseTraditional]: "lang_TW",
	[LanguageType.English]: "lang_en",
}

export const LangAbbrMap = {
	[LanguageType.Default]: "cn",
	[LanguageType.Chinese]: "cn",
	[LanguageType.ChineseTraditional]: "TW",
	[LanguageType.English]: "en",
}

export const ATTR_TYPE = {
	Player: 1,
	Fishing: 2
}

export const FISH_TYPE_NAME = {
	[EFishType_Fishing_Enum.Big]: '驱鬼面具',
	[EFishType_Fishing_Enum.Middle]: '除厄面具',
	[EFishType_Fishing_Enum.Small]: '消灾面具',
	[EFishType_Fishing_Enum.Biological]: '好运面具'
}

export const CHAT_JUBAO_TYPE = {
	Mail: "1",
	Chat: "2",
}

//sdk再要转义一次  不能随便改名字
export const ADV_FUNTION_NAME = {
	HangupReward: "HangupReward",
	ShopRefreshCount: "ShopRefreshCount",
	HeroTransformReward: "HeroTransformReward",
	SaveGoatGetTips: "SaveGoatGetTips",
	match3UseItem: "match3UseItem",
	HangUpTorchReward: "HangUpTorchReward",
	GameHall: "GameHall",
	TourName: "TourName"
}
export const ADV_FUNTION_NAME_TO_NUM = {
	HangupReward: 1,
	ShopRefreshCount: 2,
	HeroTransformReward: 3,
	SaveGoatGetTips: 4,
	match3UseItem: 5,
	HangUpTorchReward: 6,
	GameHall: 7,
	TourName: 8
}


export const LOGIN_ERROR_STATUS = {
	Error: 0, //未知错误
	Cancel: -1, //玩家取消登录
}


export const SPECIAL_SKILL = {
	ResetBehaviorTree: 1
}

// 审核图片替换
export const ShenHeReplaceImage = {
    "hangup/ui/common_img_zhanlidi_r.png" : "hangup/ui/common_img_zhanlidi_r_sh.png",
	"login/ui/common/scale/white_rect.jpg" : "login/ui/common/scale/white_rect_sh.jpg",
	"resources/ui/main/ui/common_icon_zhandou.png" : "resources/ui/main/ui/common_icon_zhandou_sh.png",
	"resources/ui/main/ui/common_icon_chongwu.png" : "resources/ui/main/ui/common_icon_chongwu_sh.png",
	"resources/ui/main/ui/common_icon_beibao.png" : "resources/ui/main/ui/common_icon_beibao_sh.png",
	"resources/ui/main/ui/common_btn_xiaoaniu1.png" : "resources/ui/main/ui/common_btn_xiaoaniu1_sh.png",
	"hangup/ui/common_icon_zhaomu" : "hangup/ui/common_icon_zhaomu_sh",
	//"battle/bg/common_img_zdbj2.jpg" : "battle/bg/common_img_zdbj2_sh.jpg",
	"battle/ui3/common_img_xljinduhong.png" : "battle/ui3/common_img_xljinduhong_sh.png",
	"hero/ui/juese_img_dise_1.png" : "hero/ui/juese_img_dise_1_sh.png",
	"resources/ui/common/entry_icon/common_btn_buzhen2.png" : "resources/ui/common/entry_icon/common_btn_buzhen2_sh.png",
	"bag/ui/common_btn_libao" : "bag/ui/common_btn_libao_sh",
	"bag/ui/common_btn_cailiao" : "bag/ui/common_btn_cailiao_sh",
	"bag/ui/common_btn_suipian" : "bag/ui/common_btn_suipian_sh",
	"handBook/ui/ui/common_btn_wanju" : "handBook/ui/ui/common_btn_wanju_sh",
	"handBook/ui/ui/common_btn_fuwen" : "handBook/ui/ui/common_btn_fuwen_sh",
	"handBook/ui/ui/common_btn_shenqi" : "handBook/ui/ui/common_btn_shenqi_sh",
	"bag/ui/common_btn_libao1" : " bag/ui/common_btn_xz_sh",
	"bag/ui/common_btn_cailiao1" : "bag/ui/common_btn_xz_sh",
	"bag/ui/common_btn_suipian1" : "bag/ui/common_btn_xz_sh",
	"handBook/ui/ui/common_btn_wanju1" : "bag/ui/common_btn_xz_sh",
	"handBook/ui/ui/common_btn_fuwen1" : "bag/ui/common_btn_xz_sh",
	"handBook/ui/ui/common_btn_shenqi1" : "bag/ui/common_btn_xz_sh",
	"resources/ui/common/common_frame/common_img_biaotidi3.png" : "resources/ui/common/common_frame/common_img_biaotidi3_sh.png",
	"resources/ui/common/common/phb_img_renwu.png" : "resources/ui/common/common/phb_img_renwu_sh.png",
	"gacha/ui/bg/bg_01.jpg" : "gacha/ui/bg/bg_01_sh.jpg",
	"gacha/ui/bg/bg_table.png" : "gacha/ui/bg/bg_table_sh.png",
	"gacha/ui/ui/zhaomu_btn_zh1.png" : "gacha/ui/ui/zhaomu_btn_zh1_sh.png",
	"gacha/ui/ui/zhaomu_btn_zh2.png" : "gacha/ui/ui/zhaomu_btn_zh2_sh.png",
	"shuzhi/avatar/head2_hero_701" : "shuzhi/avatar/head2_hero_701_sh",
	"player/ui/xf_img_xqk2.png" : "player/ui/xf_img_xqk2_sh.png",
}
