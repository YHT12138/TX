/*
 * @Descripttion:各式各样渠道的奇奇怪怪需求
 * @version:
 * @Author: yf
 * @Date: 2023-04-10 11:25:45
 * @LastEditors: yf
 * @LastEditTime: 2023-10-11 15:35:01
 */
import { AgentMgr } from "../../core/agent/AgentMgr";
import { PerformType } from "../../core/constant/ClientEnum";
import { TimerManager } from "../../core/manager/TimerManager";
import { SDKMgr } from "../../core/utils/SDKMgr";
import { MVCRegister } from "../../extension/basecore/MVCRegister";
import { RefClass } from "../../extension/basecore/RefDecorator";
import { BaseModule } from "../../extension/module/BaseModule";
import { GetBindPhoneCheckInfoR_PlayerInfo_S2C } from "../../proxy/proto/PlayerInfoProto";
import { PlayerInfoProxy } from "../../proxy/proxy/PlayerInfoProxy";
import { HangUpModule } from "../hangup/HangUpModule";
import { HangUpModuleEventType } from "../hangup/HangUpModuleEventType";
import { NoticeMgr } from "../notice/NoticeMgr";
import { NoticeType } from "../notice/NoticeType";
import { PlayerModule } from "../player/PlayerModule";
import { PlayerModuleEventType } from "../player/types/PlayerModuleEventType";
import { ChannelModuleEventType } from "./ChannelModuleEventType";

@MVCRegister
@RefClass
export class ChannelModule extends BaseModule<ChannelModuleEventType> {
	onLoad(): void { }

	private static m_Ins: ChannelModule;
	public static get Ins(): ChannelModule {
		if (!this.m_Ins) {
			this.m_Ins = new ChannelModule();
		}
		return this.m_Ins;
	}

	public kefuInHangupNotice = true
	public openBindPhone = false

	private constructor() {
		super();
	}


	onEnterGame() {

		this.openBindPhone = false

		NoticeMgr.Ins.registerCB(NoticeType.KefuInHangup, this._iskefuInHangupNotice, this)
		NoticeMgr.Ins.updateNotice(NoticeType.KefuInHangup)

		if (SDKMgr.Ins.getPerformConfig(PerformType.CheckBindPhoneBySdk, false)) {
			this._checkBindPhoneOpen()
			PlayerModule.Ins.addListener(PlayerModuleEventType.VipExpUpdate, this._checkBindPhoneOpen, this)
			PlayerModule.Ins.addListener(PlayerModuleEventType.GetBindPhoneCheckInfoRResponse, this.onGetBindPhoneCheckInfoRResponse, this)
		}

	}

	onExitGame() {
		NoticeMgr.Ins.removeCB(NoticeType.KefuInHangup)
		if (SDKMgr.Ins.getPerformConfig(PerformType.CheckBindPhoneBySdk, false)) {
			PlayerModule.Ins.removeListener(PlayerModuleEventType.VipExpUpdate, this._checkBindPhoneOpen, this)
			PlayerModule.Ins.removeListener(PlayerModuleEventType.GetBindPhoneCheckInfoRResponse, this.onGetBindPhoneCheckInfoRResponse, this)
		}
	}




	private _checkBindPhoneOpen() {
		if (PlayerModule.Ins.playerInfo.bindPhoneNum) {
			this.openBindPhone = true
			return
		}

		PlayerInfoProxy.Ins.GetBindPhoneCheckInfoRequest({ maxCheckRechargeDay: 0 })
	}

	private _iskefuInHangupNotice() {
		return this.kefuInHangupNotice
	}

	onUpdateData() {
		this._checkBindPhoneOpen()
	}


	public onGetBindPhoneCheckInfoRResponse(source: PlayerModule, args: any) {
		if (PlayerModule.Ins.playerInfo.bindPhoneNum) {
			this.openBindPhone = true
			return
		}

		let s2c = args[0] as GetBindPhoneCheckInfoR_PlayerInfo_S2C
		let continueRechargeDay = s2c.continueRechargeDay
		let create_day = s2c.createRoleDay

		SDKMgr.Ins.sdk.cmd({
			type: "checkBindPhoneBySdk",
			data: {
				server_id: AgentMgr.Ins.selectServer?.area,
				role_id: PlayerModule.Ins.playerInfo.playerId,
				role_name: PlayerModule.Ins.playerInfo.name,
				create_day: create_day,
				continue_login_day: s2c.continueLoginDay,
				total_charge_sum: s2c.tRechargeMoney,
				total_charge_count: s2c.tRechargeN,
				continue_charge_day: continueRechargeDay
			}
		}, (ret: { isOpen: boolean }) => {
			this.openBindPhone = ret && ret.isOpen || false
			HangUpModule.Ins.dispatchEvent(HangUpModuleEventType.UpdateBtns)
		})
	}

}
