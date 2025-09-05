import { JumpMgr } from "../../core/manager/JumpMgr";
import { UIMgr } from "../../core/manager/UIMgr";
import { UnlockMgr } from "../../core/utils/UnlockMgr";
import { List } from "../../extension/basecore/List";
import { MVCRegister } from "../../extension/basecore/MVCRegister";
import { BaseModule } from "../../extension/module/BaseModule";
import { UILayerType } from "../../extension/view/types/UILayerType";
import { MODULE_Common_Enum } from "../../proxy/proto/CommonProto";
import { SClientCost_GameDef_S2C, SClientReward_GameDef_S2C } from "../../proxy/proto/GameDefProto";
import { TouchGoldHandInfo_TouchGoldHand_S2C } from "../../proxy/proto/TouchGoldHandProto";
import { TouchGoldHandProxy } from "../../proxy/proxy/TouchGoldHandProxy";
import { CommonModule } from "../common/CommonModule";
import { IEntityData } from "../common/entites/base/IEntityData";
import { EntityDataLoader } from "../common/entites/EntityDataLoader";
import { EntityDataParser } from "../common/entites/EntityDataParser";
import { CommonRewardView } from "../common/entites/view/CommonRewardView";
import { ICommonRewardData } from "../common/entites/view/ICommonRewardData";
import { HangUpModule } from "../hangup/HangUpModule";
import { HangUpModuleEventType } from "../hangup/HangUpModuleEventType";
import { TouchGoldView } from "./touchGoldView";
import { touchGoldEventType } from "./types/touchGoldEventTypes";

@MVCRegister
export class touchGoldModule extends BaseModule<touchGoldEventType> {
	private static m_Ins: touchGoldModule;
	public static get Ins(): touchGoldModule {
		if (!this.m_Ins) {
			this.m_Ins = new touchGoldModule();
		}
		return this.m_Ins;
	}

	/**是否已请求过模块数据 */
	private _requiredModuleData: boolean;
	private _info: TouchGoldHandInfo_TouchGoldHand_S2C = null;

	get info() {
		return this._info;
	}

	onLoad(): void { }

	onEnterGame() {
		JumpMgr.Ins.addModuleJumpConfig(MODULE_Common_Enum.TouchGoldHand, this.jumpToTouchGoldView);

		this.challageInfo();
		HangUpModule.Ins.addListener(HangUpModuleEventType.ChallengeInfoUpdate, this.challageInfo, this);
	}

	onExitGame(): void {
		JumpMgr.Ins.remoModuleJumpConfig(MODULE_Common_Enum.TouchGoldHand, this.jumpToTouchGoldView);
		HangUpModule.Ins.removeListener(HangUpModuleEventType.ChallengeInfoUpdate, this.challageInfo, this);
		this._requiredModuleData = false;
		this._info = undefined
	}

	onUpdateData(): void {
		this._requiredModuleData = false;
		this.challageInfo();
	}

	private jumpToTouchGoldView() {
		if (UnlockMgr.Ins.checkPass(MODULE_Common_Enum.TouchGoldHand, true).allow) {
			CommonModule.Ins.switchMainState(MODULE_Common_Enum.Risk, true);
			UIMgr.Ins.open(TouchGoldView, UILayerType.View);
		}
	}

	updateInfo(data: TouchGoldHandInfo_TouchGoldHand_S2C, event: touchGoldEventType, clientReward?: SClientReward_GameDef_S2C, clientCost?: SClientCost_GameDef_S2C, showList?) {
		this._info = data;
		EntityDataParser.Ins.handleClientRewardAndCost(clientReward, clientCost, false);
		if (showList) {
			let showLisInfo: { critTimes: number; rewardShow: { type: number; code: number; num: number }[] }[] = JSON.parse(showList);

			let entityList: List<IEntityData> = new List<IEntityData>();
			let critTimes: number[] = [];

			showLisInfo.forEach((info) => {
				let critTime = info.critTimes;
				info.rewardShow.forEach((reward) => {
					entityList.add({
						type: reward.type,
						code: reward.code,
						num: reward.num,
					});
					critTimes.push(critTime);
				});
			});

			let rewardList = EntityDataLoader.Ins.getRewardList(entityList);
			let viewData: ICommonRewardData = {
				entityList: rewardList,
				critTimes: critTimes,
			};

			UIMgr.Ins.open(CommonRewardView, UILayerType.View, viewData);
		}
		this.dispatchEvent(event);
	}

	/**
	 * 关卡挑战解锁模块
	 */
	challageInfo() {
		if (!this._requiredModuleData && UnlockMgr.Ins.checkPass(MODULE_Common_Enum.TouchGoldHand, false).allow) {
			TouchGoldHandProxy.Ins.GetTouchGoldHandInfoRequest([]);
			this._requiredModuleData = true;
		}
	}
}
