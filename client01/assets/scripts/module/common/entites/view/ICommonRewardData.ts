/*
 * @Descripttion:
 * @version:
 * @Author: Jopix
 * @Date: 2021-06-21 17:01:57
 * @LastEditors: yf
 * @LastEditTime: 2022-12-20 18:19:43
 */
import { RewardList } from "../base/RewardList";
import { ServerRewardList } from "../base/ServerRewardList";
import { IEntityDataLoader } from "../loader/IEntityDataLoader";

export interface ICommonRewardData {
	// 数据列表
	entityList: RewardList;
	tip?: string;
	// 自动关闭配置（默认不自动关闭）
	autoCloseConfig?: {
		// 是否开启自动关闭（默认不开启）
		autoClose: boolean;
		// 自动关闭倒计时（默认3秒）
		countdownTime: number;
	};
	/**传递该值会在关闭时结算奖励 */
	serverReward?: ServerRewardList;
	// // 是否是使用魂火时打开的奖励界面
	// isUseCrystal?: boolean;
	// 魂火code
	// crystalCode?: number;
	//再次打开魂火奖励回调
	// crystalOpenAgainCallback?: (rewards: RewardList) => void;
	//是否是招募界面
	// isGashaponView?: boolean;
	//否是风物志界面
	// isToyMakerView?: boolean;
	//风物志抓取类型 1代表低级抓取，2代表高级抓取
	ToyMakerType?: number;

	mulConfig?: {
		toggleTag: string;
		toggleChangedCallBakc?: (isChecked: boolean) => void;
		getCost1?: () => IEntityDataLoader;
		getCost2?: () => IEntityDataLoader;
		confirmHandle: (num: number) => void;
		// tip1?: string;
		// tip2?: string;
		getTip1: () => string;
		getTip2: () => string;
		getResourceBarData?: () => any[][];
	};

	// 倍数
	critTimes?: number[];
	// 扫荡提示
	sweepTip?: string;

	//奖励提示与预览
	rewardTip?: string;
	//预览
	entityListShow?: RewardList;

	/**强制不展示风物志获得界面 */
	noShowToyGetView?: boolean


	/**特殊的展示层级 */
	specialLayer?: number
}
