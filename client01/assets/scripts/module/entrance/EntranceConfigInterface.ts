import { EBattleType_Battle_Enum } from "../../proxy/proto/BattleProto";
import { MODULE_Common_Enum } from "../../proxy/proto/CommonProto";

export type OpenInfo = {
	// 是否开启了
	isOpen: boolean;
	// 开启条件提示或者是通关关卡提示（与 nextStageDt互斥）
	tip1?: string;
	tip1Color?: number;
	// 剩余时间（与 tip互斥）
	nextStageDt?: number;
	// 倒计时前缀文字
	nextStageDtPR?: string;
	// 第二个提示（排名等等...，支持富文本）注：未开启时不显示tip2
	tip2?: string;
	tip2Color?: number;
	// 是否强制开启
	isForceOpen?: boolean;

	/**第二行文字使用倒计时 */
	tips2Dt?: number;
	/**第二行文字倒计时前缀 */
	tipsPreStr?: string
	/**强制显示第二行 */
	forceShowTips2?: boolean

	/**起始时间，逐渐增加 */
	tips2DtType2?: number
	/**增加的最大值， */
	tips2DtMax?: number

};

export interface EntranceConfigInterface {
	// 玩法名
	playName: string;
	// 模块id
	moduleId: MODULE_Common_Enum;
	//战斗类型
	battleType?: EBattleType_Battle_Enum | EBattleType_Battle_Enum[];
	// 背景图
	bg: string;
	// 红点类型
	noticeType: number;
	getOpenInfo: () => OpenInfo;
	// 点击回调
	clickFun: Function;
	// 是否显示玩法入口
	isBlock?: () => boolean;
	// 未开启提示
	unlockTip: "";
	// 排序优先级
	priority: number;

	rotat?: number;
	//测试
	isTest?: boolean
}
