import { JumpMgr } from "../../core/manager/JumpMgr";
import { UIMgr } from "../../core/manager/UIMgr";
import { UILayerType } from "../../extension/view/types/UILayerType";
import { MODULE_Common_Enum } from "../../proxy/proto/CommonProto";
import { ShopType_Shop_Enum } from "../../proxy/proto/ShopProto";
import { CommonEntranceView } from "../entrance/CommonEntranceView";
import { EntranceToConfig } from "../entrance/config/EntranceToConfig";
import { NoticeType } from "../notice/NoticeType";
import { ShopMgr } from "../shop/ShopMgr";

export interface ICityBtnConfig {
	nodeName: string; // 对应是哪个node的
	module: number; // 用于控制解锁
	effect?: string; // 主特效
	actionName?: string; // 主特效的action
	effectPos?: number[]; // 主特效位置
	staticPic?: string; // 没有主特效用静态图片
	title: string; // 标题文字图片
	titlePos?: number[]; // 标题文字位置
	noticeType?: number; // 红点
	enable: boolean; //是否开启
	clickFunc: () => void;
}

export class CityBtnConfig {
	public static CENTER_BTN_CONFIG: ICityBtnConfig[] = [
		// 英雄招募
		{
			enable: true,
			nodeName: "building_gacha", // 对应是哪个node的
			module: 0, // 用于控制解锁
			effect: "common_lingyang", // 主特效
			actionName: undefined, // 主特效的action
			effectPos: [], // 主特效位置
			staticPic: undefined, // 没有主特效用静态图片
			title: "zhujiemian_txt_yxzh", // 标题文字图片
			titlePos: [], // 标题文字位置
			noticeType: undefined, // 红点
			clickFunc: function () {
				JumpMgr.Ins.jumpTo(MODULE_Common_Enum.HeroGaCha);
			},
		},
		{
			enable: true,
			nodeName: "building_shop", // 对应是哪个node的
			module: MODULE_Common_Enum.ShopMystical, // 用于控制解锁
			effect: "zhujiemian_hssr", // 主特效
			actionName: undefined, // 主特效的action
			effectPos: [], // 主特效位置
			staticPic: undefined, // 没有主特效用静态图片
			title: "zhujiemian_txt_hssr", // 标题文字图片
			titlePos: [], // 标题文字位置
			noticeType: NoticeType.SHOP_ShopTypeRefresh, // 红点
			clickFunc: function () {
				// JumpMgr.Ins.jumpTo(MODULE_Common_Enum.ShopMystical)
				ShopMgr.Ins.openByType({ shopType: ShopType_Shop_Enum.ShopTypeRefresh });
			},
		},
		// 家园
		{
			enable: true,
			nodeName: "building_magical", // 对应是哪个node的
			module: MODULE_Common_Enum.Magical, // 用于控制解锁
			effect: undefined, // 主特效
			actionName: undefined, // 主特效的action
			effectPos: [], // 主特效位置
			staticPic: "", // 没有主特效用静态图片
			title: "", // 标题文字图片
			titlePos: [], // 标题文字位置
			noticeType: undefined, // 红点
			clickFunc: function () {
				
			},
		},
		// pve玩法
		{
			enable: true,
			nodeName: "building_fbtz", // 对应是哪个node的
			module: MODULE_Common_Enum.PVEPlay, // 用于控制解锁
			effect: "", // 主特效
			actionName: undefined, // 主特效的action
			effectPos: [], // 主特效位置
			staticPic: "", // 没有主特效用静态图片
			title: "", // 标题文字图片
			titlePos: [], // 标题文字位置
			noticeType: NoticeType.PVE_Play, // 红点
			clickFunc: function () {
				UIMgr.Ins.open(CommonEntranceView, UILayerType.View, EntranceToConfig.Pve);
			},
		},
	];
}
