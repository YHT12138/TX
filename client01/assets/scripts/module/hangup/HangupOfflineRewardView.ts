import { BaseItem } from "../../component/ui/item/BaseItem";
import { ScrollerListComponent } from "../../component/ui/list/ScrollerListComponent";
import { ConstLO } from "../../config/ConstLO";
import { ACTIVITY_ENTRANCE, ADV_FUNTION_NAME, PerformType } from "../../core/constant/ClientEnum";
import { ConfigMgr } from "../../core/manager/ConfigMgr";
import { GameMgr } from "../../core/manager/GameMgr";
import { TimerManager } from "../../core/manager/TimerManager";
import { UIMgr } from "../../core/manager/UIMgr";
import { UserCacheMgr } from "../../core/userCache/UserCacheMgr";
import { MsgUtils } from "../../core/utils/MsgUtils";
import { SDKMgr } from "../../core/utils/SDKMgr";
import { SDKMgrEvents } from "../../core/utils/SDKMgrEvents";
import { BasePanel } from "../../core/view/compoment/BasePanel";
import { List } from "../../extension/basecore/List";
import { RefClass } from "../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../extension/components/GameBtn/BtnEventType";
import { GrayEffect } from "../../extension/components/GrayEffect";
import { GameButton } from "../../extension/game/GameButton";
import { GameLabel } from "../../extension/game/GameLabel";
import { GameSprite } from "../../extension/game/GameSprite";
import { TimeMgr } from "../../extension/time/TimeMgr";
import { UILayerType } from "../../extension/view/types/UILayerType";
import { EActivityType_Activity_Enum } from "../../proxy/proto/ActivityProto";
import { HangUpSystemProxy } from "../../proxy/proxy/HangUpSystemProxy";
import { ActEntranceView } from "../activity/ActEntranceView";
import { ActivityModule } from "../activity/ActivityModule";
import { ActivityModuleEventType } from "../activity/types/ActivityModuleEventType";
import { ActView92_new } from "../activity/view/ActView92_new";
import { BattleBossDescViewVo } from "../battle/vos/BattleBossDescViewVo";
import { IEntityData } from "../common/entites/base/IEntityData";
import { EntityDataLoader } from "../common/entites/EntityDataLoader";
import { NoticeMgr } from "../notice/NoticeMgr";
import { HangupBuyOfflineTimeView } from "./HangupBuyOfflineTimeView";
import { HangUpModule } from "./HangUpModule";
import { HangUpModuleEventType } from "./HangUpModuleEventType";
import { HangupOfflineAddFriendView } from "./HangupOfflineAddFriendView";

@RefClass
export class HangupOfflineRewardView extends BasePanel {

	private countdownLb!: cc.Label;
	private lb_curTime!: cc.Label;
	private blueButton: GameButton;
	private btn_buyTime: GameButton;
	private gp_buyTime: cc.Node;
	private scrolllist: ScrollerListComponent<IEntityData>;
	private btn_firendAdd: GameButton;
	private _toggle_subscript: cc.Toggle;

	private lb_ad1: GameLabel;
	private lb_ad2: GameLabel;
	private lb_ads: GameLabel;
	private spr_ad: GameSprite;
	private btn_adv_label: GameLabel;
	private btn_ad: GameButton;
	private schel_adv = 0
	private _adv_target_time: number;

	private _updateRewardSchel: number = 0;

	constructor() {
		super();
		this.skinName = "hangup/prefabs/view/hangupOfflineRewardView";
	}

	public init(root: cc.Node) {
		super.init(root);

		this.countdownLb = this.ResBase.getComponent("countdownLb", cc.Label);
		this.lb_curTime = this.ResBase.getComponent("lb_curTime", cc.Label);

		this.gp_buyTime = this.ResBase.getNode("gp_buyTime");
		this.blueButton = this.ResBase.getComponent("blueButton", GameButton);
		this.btn_firendAdd = this.ResBase.getComponent("btn_firendAdd", GameButton);
		this.btn_buyTime = this.ResBase.getComponent("btn_buyTime", GameButton);
		this.scrolllist = this.ResBase.getComponent("ScrollView_reward", ScrollerListComponent);
		this._toggle_subscript = this.ResBase.getComponent("toggle_subscript", cc.Toggle);

		let item = this.ResBase.getComponent("base_item", BaseItem);
		item.touchEnable = true;

		this.lb_ad1 = this.ResBase.getComponent("lb_ad1", GameLabel);
		this.lb_ad2 = this.ResBase.getComponent("lb_ad2", GameLabel);
		this.lb_ads = this.ResBase.getComponent("lb_ads", GameLabel);
		this.spr_ad = this.ResBase.getComponent("spr_ad", GameSprite);
		this.btn_adv_label = this.ResBase.getComponent("btn_adv_label", GameLabel);
		this.btn_ad = this.ResBase.getComponent("btn_ad", GameButton);

		let advNode = this.ResBase.getNode("btn_ad_box");
		advNode.active = (SDKMgr.Ins.getPerformConfig(PerformType.AdvFunction, 0) == 1)


		this._toggle_subscript.isChecked = true
		let loaclData = (UserCacheMgr.Ins.getData("HangupSubscript") as List<boolean>) || new List();
		if (loaclData.length == 0) {
			//将数据存入
			loaclData.clear();
			loaclData.push(this._toggle_subscript.isChecked);
			UserCacheMgr.Ins.saveData('HangupSubscript', loaclData)
		} else {
			let localToggleState = loaclData[0];
			this._toggle_subscript.isChecked = localToggleState
		}

	}

	private _downCount = 0;
	private _endTime: number;
	private _startTime: number;

	//在此处初始化界面数据
	public initRunData(args: BattleBossDescViewVo) {
		super.initRunData();

		HangUpSystemProxy.Ins.GetHangUpInfoRequest([]);

		this._toggle_subscript.node.active = SDKMgr.Ins.getPerformConfig(PerformType.SubscribeMessage, false)
	}

	private updateInfo() {
		let info = HangUpModule.Ins.hangupInfo;

		let rewards: IEntityData[] = []
		if (info.hangUpRewards) {
			rewards = EntityDataLoader.Ins.getRewardList(info.hangUpRewards).entites.getArray();
		}
		this.scrolllist.dataProvider = rewards;

		this._endTime = info.hangUpLGDt + info.hangUpLimit;
		this._startTime = info.hangUpLGDt;


		if (this._downCount > 0) {
			TimeMgr.Ins.remove(this._downCount);
			this._downCount = 0;
		}

		this.updateLeftTime();

		this.updateTimeAdd();

		let friendNum = ConfigMgr.getConstValue("HangUpInviteMaxNum") as number;

		let showedToday = HangUpModule.Ins.isOfflineFriendViewShowed();


		if (SDKMgr.Ins.getPerformConfig(PerformType.HangupFriendAdd, 0) == 1) {
			this.btn_firendAdd.node.active = true;
		} else {
			this.btn_firendAdd.node.active = false;
		}

		if (!info.hangUpInviteList || info.hangUpInviteList.length < friendNum && !showedToday) {
			NoticeMgr.Ins.addNoticeImg(this.btn_firendAdd.node, cc.v3(30, 30, 0))
		} else {
			NoticeMgr.Ins.removeNoticeImg(this.btn_firendAdd.node)
		}


		if (this.schel_adv > 0) {
			TimeMgr.Ins.remove(this.schel_adv);
			this.schel_adv = 0;
		}
		//广告
		if (SDKMgr.Ins.getPerformConfig(PerformType.AdvFunction, 0) == 1) {

			let timeL = Number(ConstLO.get("ADHangUpRewardTime").constValue);
			this.lb_ad1.string = i18n`立刻领取${Math.floor(timeL / 3600)}小时收益`

			let cd = Number(ConstLO.get("ADHangUpRewardSpaceTime").constValue);
			this._adv_target_time = info.hangUpADDt + cd;
			this.updateAdCd();

			this.schel_adv = TimeMgr.Ins.callInterval(1, this.updateAdCd.bind(this));

			let maxCount = Number(ConstLO.get("ADHangUpRewardTotalTimes").constValue);
			this.btn_adv_label.string = i18n`次数(${maxCount - info.hangUpADTimes}/${maxCount})`

			let leftTime = this._adv_target_time - TimerManager.Ins.getServerTime();
			this.btn_ad.getComponent(GrayEffect).enabled = (leftTime > 0)
		}
		this.lb_ads.node.active = ActivityModule.Ins.isOpen(EActivityType_Activity_Enum.MonthCard);

		if (this._updateRewardSchel <= 0) {
			this._updateRewardSchel = TimeMgr.Ins.callInterval(1, this.updateRewardList, this);
		}
	}

	private updateAdCd() {

		let leftTime = this._adv_target_time - TimerManager.Ins.getServerTime();
		if (leftTime > 0) {
			this.lb_ad2.node.parent.opacity = 255;
			this.lb_ad2.string = i18n`${TimerManager.Ins.getFormatBySecond3(leftTime)}后可继续观看`;
			this.spr_ad.node.y = -136;
		} else {
			this.lb_ad2.node.parent.opacity = 0;
			this.spr_ad.node.y = -80;
			this.lb_ad2.string = ``
			this.btn_ad.getComponent(GrayEffect).enabled = false
			if (this.schel_adv) {
				TimeMgr.Ins.remove(this.schel_adv);
				this.schel_adv = undefined;
			}
		}
	}

	private updateTimeAdd() {
		let goodsInfo = HangUpModule.Ins.getBuyRewardOffTimeGoods()
		if (goodsInfo) {
			// this.lb_curTime.node.active = true;
			this.gp_buyTime.x = -41;
			this.btn_buyTime.node.active = true;
			// this.lb_curTime.string = TimerManager.Ins.getFormatBySecond1(info.hangUpLimit);
		} else {
			// this.lb_curTime.node.active = false;
			this.gp_buyTime.x = 0;
			this.btn_buyTime.node.active = false;
		}
	}

	private updateLeftTime() {
		let curTime = GameMgr.Ins.serverTime();
		if (this._endTime > curTime) {
			this.countdownLb.string = TimerManager.Ins.getFormatBySecond1(curTime - this._startTime);
			this.lb_curTime.string = TimerManager.Ins.getFormatBySecond1(this._endTime - curTime);
			if (this._downCount <= 0) {
				// this._downCount = setInterval(this.updateLeftTime.bind(this), 1000);
				this._downCount = TimeMgr.Ins.callInterval(1, this.updateLeftTime.bind(this));
			}
		} else {
			let info = HangUpModule.Ins.hangupInfo;
			this.countdownLb.string = TimerManager.Ins.getFormatBySecond1(info.hangUpLimit);
			if (this._downCount > 0) {
				// clearInterval(this._downCount);
				TimeMgr.Ins.remove(this._downCount);
				this._downCount = 0;
			}
		}
	}


	private updateRewardList() {

		let info = HangUpModule.Ins.hangupInfo;
		if (info) {
			let cd = Number(ConfigMgr.getConstValue("HangUpSystemCD"));
			let leftTime = TimerManager.Ins.getServerTime() - info.hangUpLGDt;
			if (leftTime % cd <= 0) {
				HangUpSystemProxy.Ins.GetHangUpInfoRequest([]);
			}
		}
	}

	private onBuyTime() {
		UIMgr.Ins.open(HangupBuyOfflineTimeView, UILayerType.View);
	}

	private onFriendTime() {
		HangUpModule.Ins.setOfflineFriendViewShowed();
		NoticeMgr.Ins.removeNoticeImg(this.btn_firendAdd.node);
		UIMgr.Ins.open(HangupOfflineAddFriendView, UILayerType.View);
	}

	private onClick() {
		// console.log("使用", code);
		let info = HangUpModule.Ins.hangupInfo
		let leftTime = TimerManager.Ins.getServerTime() - info.hangUpLGDt;
		if (leftTime < 60) {
			MsgUtils.Ins.addMidMsg(i18n("挂机时长少于1分钟无法领取"));
		} else {
			HangUpSystemProxy.Ins.GetHangUpRewardsRequest([]);
			this.close();
			if (SDKMgr.Ins.getPerformConfig(PerformType.SubscribeMessage, false) && this._toggle_subscript.isChecked) {
				SDKMgr.Ins.sdk.cmd({
					type: "SubscribeMessage"
				})
			}
		}
	}

	private onAdcClick() {
		let info = HangUpModule.Ins.hangupInfo;


		let leftTime = this._adv_target_time - TimerManager.Ins.getServerTime();
		if (leftTime > 0) {
			MsgUtils.Ins.addMidMsg(i18n('正在冷却中，请稍后'))
			return;
		}
		let maxCount = Number(ConstLO.get("ADHangUpRewardTotalTimes").constValue);
		if (info.hangUpADTimes >= maxCount) {
			MsgUtils.Ins.addMidMsg(i18n('今日次数已用完'))
			return;
		}

		if (ActivityModule.Ins.haveMonthCard) {
			this._advPlayFinish(null, [{ ad_position: ADV_FUNTION_NAME.HangupReward }]);
			return;
		}

		SDKMgr.Ins.sdk.playAds({ ad_position: ADV_FUNTION_NAME.HangupReward });
	}

	private _advPlayFinish(target: any, args: any[]) {

		let params = args[0];
		let key = params["ad_position"];
		if (key == ADV_FUNTION_NAME.HangupReward) {

			HangUpSystemProxy.Ins.GetADHangUpRewardsRequest();
		}
	}

	private onAdsClick(): void {
		// UIMgr.Ins.open(ActEntranceView, UILayerType.View, { entrance: ACTIVITY_ENTRANCE.COMMON7 });
		ActivityModule.Ins.openViewByCode(EActivityType_Activity_Enum.WholeLifeCard);
	}


	//添加监听 在这里添加的监听会在界面隐藏时候移除
	protected addEvents() {
		super.addEvents();

		HangUpModule.Ins.addListener(HangUpModuleEventType.InfoUpdate, this.updateInfo, this);
		this.blueButton.addListener(BtnEventType.OnTouchTap, this.onClick, this);
		this.btn_buyTime.addListener(BtnEventType.OnTouchTap, this.onBuyTime, this);
		this.btn_ad.addListener(BtnEventType.OnTouchTap, this.onAdcClick, this);
		ActivityModule.Ins.addListener(ActivityModuleEventType.DATA_UPDATE, this.updateTimeAdd, this);
		ActivityModule.Ins.addListener(ActivityModuleEventType.INFO_UPDATE, this.updateTimeAdd, this);
		this.btn_firendAdd.addListener(BtnEventType.OnTouchTap, this.onFriendTime, this);
		this.lb_ads.node.on(cc.Node.EventType.TOUCH_END, this.onAdsClick, this);

		SDKMgr.Ins.addListener(SDKMgrEvents.AdWatchDone, this._advPlayFinish, this)

		this._toggle_subscript.node.on('toggle', this._toggleCallBack, this)
	}

	//移除监听 界面隐藏时就会调用
	protected removeEvents() {
		super.removeEvents();
		HangUpModule.Ins.removeListener(HangUpModuleEventType.InfoUpdate, this.updateInfo, this);
		ActivityModule.Ins.removeListener(ActivityModuleEventType.DATA_UPDATE, this.updateTimeAdd, this);
		ActivityModule.Ins.removeListener(ActivityModuleEventType.INFO_UPDATE, this.updateTimeAdd, this);
		this.blueButton.removeListener(BtnEventType.OnTouchTap, this.onClick, this);
		this.btn_ad.removeListener(BtnEventType.OnTouchTap, this.onAdcClick, this);
		this.btn_buyTime.removeListener(BtnEventType.OnTouchTap, this.onBuyTime, this);
		this.btn_firendAdd.removeListener(BtnEventType.OnTouchTap, this.onFriendTime, this);
		this.lb_ads.node.off(cc.Node.EventType.TOUCH_END, this.onAdsClick, this);
		if (this._downCount > 0) {
			TimeMgr.Ins.remove(this._downCount);
			this._downCount = 0;
		}
		if (this.schel_adv > 0) {
			TimeMgr.Ins.remove(this.schel_adv);
			this.schel_adv = 0;
		}

		if (this._updateRewardSchel > 0) {
			TimeMgr.Ins.remove(this._updateRewardSchel);
			this._updateRewardSchel = 0;
		}
		this._toggle_subscript.node.off('toggle', this._toggleCallBack, this)

		SDKMgr.Ins.removeListener(SDKMgrEvents.AdWatchDone, this._advPlayFinish, this)
	}


	private _toggleCallBack() {
		let loaclData = (UserCacheMgr.Ins.getData("HangupSubscript") as List<boolean>) || new List();
		//将数据存入
		loaclData.clear();
		loaclData.push(this._toggle_subscript.isChecked);
		UserCacheMgr.Ins.saveData('HangupSubscript', loaclData)
	}

	protected onClose() {
		super.onClose();
	}
}
