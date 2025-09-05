import { CMD_RESULT, PerformType } from "../../core/constant/ClientEnum";
import { TimerManager } from "../../core/manager/TimerManager";
import { PopMgr } from "../../core/popMessage/PopMgr";
import { UserCacheMgr } from "../../core/userCache/UserCacheMgr";
import { SDKMgr } from "../../core/utils/SDKMgr";
import { MVCRegister } from "../../extension/basecore/MVCRegister";
import { RefClass } from "../../extension/basecore/RefDecorator";
import { BaseModule } from "../../extension/module/BaseModule";
import { TimeMgr } from "../../extension/time/TimeMgr";
import { LoginGameProxy } from "../../proxy/proxy/LoginGameProxy";
import { NoticeMgr } from "../notice/NoticeMgr";
import { NoticeType } from "../notice/NoticeType";
import { CommunityWelfareModuleEventType } from "./type/CommunityWelfareModuleEventType";


@RefClass
@MVCRegister
export class CommunityWelfareModule extends BaseModule<CommunityWelfareModuleEventType> {

	private static _instance: CommunityWelfareModule;
	public static get Ins() {
		if (!CommunityWelfareModule._instance) {
			CommunityWelfareModule._instance = new CommunityWelfareModule();
		}
		return CommunityWelfareModule._instance;
	}
	public hasShowNotice = false

	private _timer = 0
	public noticeId = ""
	public noticeStatus = 0
	public startTime = 0

	private _canLiveSteam = false
	private _canLiveSteamErr = ""

	public get isSteaming(): number {
		//@ts-ignore
		if (window.isSteaming) {
			return 1
		}
		if (SDKMgr.Ins.getPerformConfig(PerformType.LiveSteam, false)) {
			let isSteaming = 0
			//这个是同步的
			SDKMgr.Ins.sdk.cmd({
				type: "getSteamState"
			}, (ret) => {
				if (ret && ret.isLive) {
					isSteaming = 1
				}
			})
			return isSteaming
		}
		return 0
	}




	public startGameLive() {
		if (this._canLiveSteam) {
			SDKMgr.Ins.sdk.cmd({
				type: "startGameLive"
			}, (ret) => {
				if (ret && ret.result == CMD_RESULT.Success) {
					//只是改变直播状态 不处理其他
					LoginGameProxy.Ins.PingRequest({
						liveState: 1
					});
					PopMgr.Ins.show(i18n`开播成功`)
				}
			})
		} else {
			PopMgr.Ins.show(this._canLiveSteamErr)
		}
	}

	public reserveChannelsLive() {
		SDKMgr.Ins.sdk.cmd({
			type: "reserveChannelsLive",
			noticeId: this.noticeId
		}, (ret) => {
			if (ret && ret.result == CMD_RESULT.Success) {
				let data = ret.data
				switch (data.state) {
					case 1:
						//state = 1，正在直播中，用户点击“取消”拒绝前往直播
						PopMgr.Ins.show(i18n`取消前往直播间`)
						break
					case 2:
						// state = 2，正在直播中，用户点击“允许”前往直播
						PopMgr.Ins.show(i18n`前往直播间`)
						break
					case 3:
						// state = 3，预告已取消
						PopMgr.Ins.show(i18n`直播已取消`)
						break
					case 4:
						// state = 4，直播已结束
						PopMgr.Ins.show(i18n`直播已结束`)
						break
					case 5:
						// state = 5，用户此前未预约，在弹窗中未预约直播直接收起弹窗
						break
					case 6:
						// state = 6，用户此前未预约，在弹窗中预约了直播
						PopMgr.Ins.show(i18n`预约成功`)
						this.noticeStatus = 2
						this.dispatchEvent(CommunityWelfareModuleEventType.LiveNoticeStatusUpdate)
						break
					case 7:
						// state = 7，用户此前已预约，在弹窗中取消了预约
						PopMgr.Ins.show(i18n`取消预约成功`)
						break
					case 8:
						// state = 8，用户此前已预约，直接收起弹窗
						break
					case 9:
						// state = 9，弹窗唤起前用户直接取消
						break
					case 10:
						// state = 10，
						PopMgr.Ins.show(i18n`直播预约已过期`)
						break


				}
			}
		})
	}

	onEnterGame() {
		this._updateData()
		if (SDKMgr.Ins.getPerformConfig(PerformType.LiveSteam, false))
			this._timer = TimeMgr.Ins.callInterval(60, this._updateNotice, this)

		NoticeMgr.Ins.setChildType(NoticeType.Entrance_Arrow_Left, [NoticeType.COMMUNITY_WELFARE_ENTRANCE, NoticeType.LIVE_STEAM_ENTRANCE])
		NoticeMgr.Ins.setChildType(NoticeType.LIVE_STEAM_ENTRANCE, [NoticeType.LIVE_STEAM_ONCE])


		if (SDKMgr.Ins.getPerformConfig(PerformType.CommunityWelfareKefu, false)) {
			NoticeMgr.Ins.setChildType(NoticeType.COMMUNITY_WELFARE_ENTRANCE, NoticeType.COMMUNITY_KeFu);
			NoticeMgr.Ins.registerCB(NoticeType.COMMUNITY_KeFu, this._redFunKeFu, this);
			NoticeMgr.Ins.updateNotice(NoticeType.COMMUNITY_KeFu);
		}


		if (SDKMgr.Ins.getPerformConfig(PerformType.CommunityCaoHuaGameClub, false)) {
			NoticeMgr.Ins.setChildType(NoticeType.COMMUNITY_CaoHuaEntrance, NoticeType.COMMUNITY_WELFARE_TASK);
		}



		NoticeMgr.Ins.registerCB(NoticeType.LIVE_STEAM_ONCE, this._needShowLiveSteam, this)

		if (SDKMgr.Ins.getPerformConfig(PerformType.LiveSteam, false)) {
			SDKMgr.Ins.sdk.cmd({
				type: "checkGameLiveEnabled"
			}, (ret: {
				result: string,
				data: any,
				code: number,
				msg: string,
			}) => {
				if (ret.result == CMD_RESULT.Success) {
					this._canLiveSteam = true
					this._canLiveSteamErr = ""
				} else {
					this._canLiveSteam = false
					this._canLiveSteamErr = ret.msg
				}
			})
		}
	}

	onExitGame() {
		this.noticeId = ""
		this.noticeStatus = 0
		if (this._timer) {
			TimeMgr.Ins.remove(this._timer)
			this._timer = 0
		}
		NoticeMgr.Ins.removeCB(NoticeType.LIVE_STEAM_ONCE)
	}

	/**草花客服红点 */
	private _redFunKeFu(): boolean {
		let save = UserCacheMgr.Ins.getTodayData('COMMUNITY_KeFu') as { open: boolean };
		if (save && save.open) {
			return false
		}
		return true;
	}


	private _updateData() {
		if (SDKMgr.Ins.getPerformConfig(PerformType.LiveSteam, false)) {
			SDKMgr.Ins.sdk.cmd({
				type: "getChannelsLiveNoticeInfo"
			}, (ret: {
				result: string,
				data: {
					noticeId: string,
					status: number,//	预告状态：0可用 1取消 2已用	
					startTime: string,
					headUrl: string,
					nickname: string,
					reservable: boolean,//	是否可预约	
					otherInfos: []//	除最近的一条预告信息外，其他的预告信息列表（注意：每次最多返回按时间戳增序排列的15个预告信息，其中时间最近的那个预告信息会在接口其他的返回参数中展示，其余的预告信息会在该字段中展示）。
				},
				code: number,
				msg: string,
			}) => {
				if (ret.result == CMD_RESULT.Success) {
					let data = ret.data
					this.noticeId = data.noticeId
					this.noticeStatus = data.status
					this.startTime = parseInt(data.startTime)
				} else {
					console.error(ret.msg)
				}
			})
		}
	}

	private _updateNotice() {
		NoticeMgr.Ins.updateNotice(NoticeType.LIVE_STEAM_ONCE)
	}

	private _needShowLiveSteam() {
		let serverTime = TimerManager.Ins.getServerTime()
		return !this.hasShowNotice && this.startTime >= serverTime
	}

	onUpdateData(): void {
		this._updateData()
	}

	onLoad() {

	}
}
