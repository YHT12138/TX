import { ITabBarItemData, TabBarComponent } from "../../component/ui/tabbar/TabBarComponent";
import { ConstLO } from "../../config/ConstLO";
import { EntranceTimeLO } from "../../config/EntranceTimeLO";
import { PerformType } from "../../core/constant/ClientEnum";
import { TimerManager } from "../../core/manager/TimerManager";
import { PopMgr } from "../../core/popMessage/PopMgr";
import { SDKMgr } from "../../core/utils/SDKMgr";
import { UIUtils } from "../../core/utils/UIUtils";
import { UnlockMgr } from "../../core/utils/UnlockMgr";
import { BaseView } from "../../core/view/compoment/BaseView";
import { ViewStackComponent } from "../../core/view/compoment/ViewStackComponent";
import { RefClass } from "../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../extension/components/GameBtn/BtnEventType";
import { GameSprite } from "../../extension/game/GameSprite";
import { TimeMgr } from "../../extension/time/TimeMgr";
import { ColorUtils } from "../../extension/utils/ColorUtils";
import { EActivityType_Activity_Enum } from "../../proxy/proto/ActivityProto";
import { MODULE_Common_Enum } from "../../proxy/proto/CommonProto";
import { ActivityModule } from "../activity/ActivityModule";
import { ActivityModuleEventType } from "../activity/types/ActivityModuleEventType";
import { CommonModule } from "../common/CommonModule";
import { CommonButtonComponent } from "../common/component/CommonButtonComponent";
import { NoticeMgr } from "../notice/NoticeMgr";
import { NoticeType } from "../notice/NoticeType";
import { ServerArenaModule } from "../serverArena/ServerArenaModule";
import { ServerArenaSubView } from "../serverArena/subViews/ServerArenaSubView";
import { LocalSeasonArenaSubView } from "./sub_views/LocalSeasonArenaSubView";

export interface ISeasonArenaMainViewData {
	/**子界面类型，默认本服竞技场 */
	subViewType?: SeasonArenaSubViewType;
}

export enum SeasonArenaSubViewType {
	/**本服竞技场 */
	LocalArena,
	/**跨服竞技场 */
	ServerArena,
}

@RefClass
export class SeasonArenaMainView extends BaseView {
	private closeBtn: CommonButtonComponent;
	private _subViewContent: ViewStackComponent;
	private tabBar: TabBarComponent;
	private _bgImg: GameSprite;
	//private _countDownTimeTips0: cc.Label;
	//private _countDownTimeTips1: cc.Label;
	private _countDownTime0: cc.Label;
	private _countDownTime1: cc.Label;
	private _localRed: GameSprite;
	private _serverRed: GameSprite;

	private order_btn: CommonButtonComponent;
	private lb_order_level: cc.Label;

	private _curViewType: SeasonArenaSubViewType;

	private _curDate: Date = new Date();
	private _countDownTimer: number = 0;

	private _seasonArenaTimeCfg: number[][][];
	private get seasonArenaTimeCfg() {
		if (!this._seasonArenaTimeCfg) {
			let timeCfg = EntranceTimeLO.get(MODULE_Common_Enum.SeasonArena);
			this._seasonArenaTimeCfg = JSON.parse(timeCfg?.timeConfig);
		}
		return this._seasonArenaTimeCfg;
	}

	private _serverArenaTimeCfg: number[][][];
	private get serverArenaTimeCfg() {
		if (!this._serverArenaTimeCfg) {
			let timeCfg = EntranceTimeLO.get(MODULE_Common_Enum.ServerArena);
			this._serverArenaTimeCfg = JSON.parse(timeCfg?.timeConfig);
		}
		return this._serverArenaTimeCfg;
	}

	constructor() {
		super();
		this.skinName = "season_arena/prefabs/view/season_arena_main_view";
	}

	public init(root: cc.Node): void {
		super.init(root);
		this.closeBtn = this.ResBase.getComponent("closeBtn", CommonButtonComponent);
		this._subViewContent = this.ResBase.getComponent("subViewContent", ViewStackComponent);
		this.tabBar = this.ResBase.getComponent("tab_bar", TabBarComponent);
		this.tabBar.onItemSelectCallback = this._openSubView.bind(this);
		this._bgImg = this.ResBase.getComponent("bgImg", GameSprite);
		//this._countDownTimeTips0 = this.ResBase.getComponent("countDownTimeTips0", cc.Label);
		//this._countDownTimeTips1 = this.ResBase.getComponent("countDownTimeTips1", cc.Label);
		this._countDownTime0 = this.ResBase.getComponent("countDownTime0", cc.Label);
		this._countDownTime1 = this.ResBase.getComponent("countDownTime1", cc.Label);
		this._localRed = this.ResBase.getComponent("localRed", GameSprite);
		this._serverRed = this.ResBase.getComponent("serverRed", GameSprite);
		this.order_btn = this.ResBase.getComponent("order_btn", CommonButtonComponent);
		this.lb_order_level = this.ResBase.getComponent("order_level",cc.Label);

		this._initTabBar();


		if(SDKMgr.Ins.getPerformConfig(PerformType.isiOSShenhe, 0) == 1){
			this.ResBase.getNode("tabBarTipsGroup").active = false;
			this.ResBase.getNode("tab_bar").active = false;
		}

		
	}

	private _initTabBar(): void {
		let arr: ITabBarItemData[] = [
			{
				backgroundSelected : "season_arena/ui/ui/kfjjc_btn_lan",
				background: "season_arena/ui/ui/kfjjc_btn_lan1",
				index: 0,
				//text: "竞技场",
				//fontFixedColor: "#2a2a36",
			},
			{
				backgroundSelected : "season_arena/ui/ui/kfjjc_btn_zi",
				background: "season_arena/ui/ui/kfjjc_btn_zi1",
				index: 1,
				//text: "跨服竞技场",
				//fontFixedColor: "#2a2a36",
			},
		];

		this.tabBar.setData(arr);
	}

	protected addEvents(): void {
		super.addEvents();
		this.closeBtn.addListener(BtnEventType.OnTouchEnd, this._onCloseBtnClick, this);
		this.order_btn.addListener(BtnEventType.OnTouchEnd, this._onOrderBtnClick, this);

		NoticeMgr.Ins.addNoticeListenerFromCustom(NoticeType.seasonArena, this._localRed);
		NoticeMgr.Ins.addNoticeListenerFromCustom(NoticeType.ServerArena, this._serverRed);

		ActivityModule.Ins.addListener(ActivityModuleEventType.DATA_UPDATE, this._onActDataUpdate, this);
		
		NoticeMgr.Ins.addNoticeListener(NoticeType.makeActivityType(EActivityType_Activity_Enum.ModuleWarOrder), this.order_btn.node.parent, { scale: 0.6 });
	}

	protected removeEvents(): void {
		super.removeEvents();
		this.closeBtn.removeListener(BtnEventType.OnTouchEnd, this._onCloseBtnClick, this);
		this.order_btn.removeListener(BtnEventType.OnTouchEnd, this._onOrderBtnClick, this);

		NoticeMgr.Ins.removeNoticeListener(NoticeType.seasonArena);
		NoticeMgr.Ins.removeNoticeListener(NoticeType.ServerArena);

		ActivityModule.Ins.removeListener(ActivityModuleEventType.DATA_UPDATE, this._onActDataUpdate, this);
		NoticeMgr.Ins.removeNoticeListener(NoticeType.makeActivityType(EActivityType_Activity_Enum.ModuleWarOrder));
	}

	public updateView(args?: ISeasonArenaMainViewData): void {
		super.updateView(args);

		let trueSubViewType = this._getTrueSubViewType(args?.subViewType);
		this.tabBar.setIndex(trueSubViewType);
		this._updateTimeInfo();
		this._updateOrderBtnVisible();
	}

	private _updateOrderBtnVisible(): void {
		// 暂时隐藏主公的赠礼
		this.order_btn.node.parent.active = false;//ActivityModule.Ins.isOpen(EActivityType_Activity_Enum.ModuleWarOrder);
		this.lb_order_level.string = ActivityModule.Ins.getData(EActivityType_Activity_Enum.ModuleWarOrder)?.level ?? 0;
	}

	private _updateTimeInfo(): void {
		this._curDate.setTime(TimerManager.Ins.getServerTime(false) * 1000);
		this._updateSeasonArenaTime();
		this._updateServerArenaTime();

		if (!this._countDownTimer) {
			this._countDownTimer = TimeMgr.Ins.callInterval(1, this._updateTimeInfo.bind(this));
		}
	}

	private _updateSeasonArenaTime(): void {
		if (!this.seasonArenaTimeCfg?.length) return;

		let curDay = this._curDate.getDay();
		curDay = curDay == 0 ? 7 : curDay;

		let entranceTime = this.seasonArenaTimeCfg;
		let finalDay = entranceTime[0][2][entranceTime[0][2].length - 1];

		let remainSeconds = (finalDay - curDay) * 24 * 60 * 60 + ((24 - this._curDate.getHours()) * 60 * 60 - this._curDate.getMinutes() * 60 - this._curDate.getSeconds());
		this._countDownTime0.string = `赛季倒计时:${TimerManager.Ins.getFormatBySecond3(remainSeconds)}`;
	}

	private _updateServerArenaTime(): void {
		if (!this.serverArenaTimeCfg?.length) return;

		let curTime = Math.floor(this._curDate.getTime() / 1000);
		let isOpen = false;
		let startTime = Number.MAX_SAFE_INTEGER;
		let endTime = Number.MIN_SAFE_INTEGER;
		for (var i = 0; i < this.serverArenaTimeCfg.length; i++) {
			let ret = this._getOpenInfo(this.serverArenaTimeCfg[i]);
			if (ret.isOpen) isOpen = true;
			if (ret.openTimeDt < startTime) startTime = ret.openTimeDt;
			if (ret.endTimeDt > endTime) endTime = ret.endTimeDt;
		}

		if (isOpen) {
			this._countDownTime1.string = `赛季倒计时:${TimerManager.Ins.getFormatBySecond3(endTime - curTime)}`;
		} else {
			this._countDownTime1.string = `开启倒计时:${TimerManager.Ins.getFormatBySecond3(startTime - curTime)}`;
		}
	}

	private _getOpenInfo(info: number[][]) {
		let openTime = info[0];
		let endTime = info[1];
		let openDays = info[2];
		let ret = {
			isOpen: true,
			openTimeDt: 0,
			endTimeDt: 0
		}
		
		let curTime = this._curDate.getTime();
		// 判断是否在开启天数范围内
		let today = this._curDate.getDay();
		if (today == 0) today = 7;
		let startDay = 8;
		let endDay = 0;
		let findDay = false;
		openDays?.forEach((day) => {
			if (day < startDay) startDay = day;
			if (day > endDay) endDay = day;
			if (day == today) findDay = true;
		})
		if (!findDay) ret.isOpen = false;
		// 判断当天是否在开启时间段，计算开启和结束时间
		let tempDate = new Date(curTime);
		tempDate.setHours(openTime[0] || 0, openTime[1] || 0, openTime[2] || 0);
		if (curTime < tempDate.getTime()) ret.isOpen = false;
		tempDate.setHours((openTime[0] || 0) - (today - startDay) * 24);
		ret.openTimeDt = Math.floor(tempDate.getTime() / 1000);

		tempDate.setTime(curTime);
		let endTimeSecond = endTime[2] || 0;
		tempDate.setHours(endTime[0] || 0, endTime[1] || 0, endTimeSecond);
		if (curTime > tempDate.getTime()) ret.isOpen = false;
		// 59结束的话这里手动加到60，保持和普通竞技场倒计时一致，注意不要在第一个setHours里加，不然时间会到下一天
		endTimeSecond = endTimeSecond == 59 ? 60 : endTimeSecond;
		tempDate.setHours((endTime[0] || 0) + (endDay - today) * 24, endTime[1] || 0, endTimeSecond);
		ret.endTimeDt = Math.floor(tempDate.getTime() / 1000);

		return ret;
	}

	private _getTrueSubViewType(subViewType?: SeasonArenaSubViewType): SeasonArenaSubViewType {
		if (subViewType) {
			if (subViewType == SeasonArenaSubViewType.ServerArena) {
				if (this._checkCrossArenaOpen()) return SeasonArenaSubViewType.ServerArena;
			}
		}
		return SeasonArenaSubViewType.LocalArena;
	}

	private _checkCrossArenaOpen(needTips = false): boolean {
		let openInfo = UnlockMgr.Ins.getOpenInfo(MODULE_Common_Enum.ServerArena);
		let tips = openInfo.ext.tips;
		// 模块解锁
		if (openInfo.allow) {
			// 在开启时间段
			if (openInfo.isOpen) {
				if (ServerArenaModule.Ins.inWar) {
					return true;
				} else {
					tips = i18n`您没有参与该期跨服竞技场，请等待下一周期并且保持竞技场前${ConstLO.get('ServerArenaServerPlayerNum').constValue}名`;
				}
			} else {
				tips = i18n('跨服竞技场尚未开启，请等待');
			}
		}
		if (needTips) PopMgr.Ins.show(tips);
		return false;
	}

	private _openSubView(index: number, data?: ITabBarItemData): void {
		if (this._curViewType == index) return;

		let confirm = false;
		// 打开相应界面
		switch (index) {
			case SeasonArenaSubViewType.LocalArena: {
				confirm = true;
				this._subViewContent.open(LocalSeasonArenaSubView);
				this._bgImg.source = "season_arena/ui/kfjjc_bg_lan";
				break;
			}
			case SeasonArenaSubViewType.ServerArena: {
				if (this._checkCrossArenaOpen(true)) {
					confirm = true;
					this._subViewContent.open(ServerArenaSubView);
					this._bgImg.source = "season_arena/ui/kfjjc_bg_zi";
				}
				break;
			}
		}

		if (!confirm) {
			this.tabBar.setIndex(this._curViewType, false);
			return;
		}
		this._curViewType = index;

		let normalColor = ColorUtils.hexToCCColor(parseInt("0x707281", 16))
        let selectedColor = ColorUtils.hexToCCColor(parseInt("0x2A2A36", 16))

        // this._countDownTime0.node.color = this._curViewType == SeasonArenaSubViewType.LocalArena ? selectedColor : normalColor;
        // this._countDownTime1.node.color = this._curViewType == SeasonArenaSubViewType.ServerArena ? selectedColor : normalColor;

		// for (let i = 0; i < this.tabBar.data.length; ++i) {
		// 	UIUtils.setBlack(this.tabBar.node.children[i], true);
		// 	UIUtils.setBlack(this[`_countDownTime${i}`].node, true);
		// 	UIUtils.setBlack(this[`_countDownTimeTips${i}`].node, true);
		// }

		// UIUtils.setBlack(this.tabBar.node.children[index], false);
		// UIUtils.setBlack(this[`_countDownTime${index}`].node, false);
		// UIUtils.setBlack(this[`_countDownTimeTips${index}`].node, false);
	}

	private _onCloseBtnClick(): void {
		CommonModule.Ins.switchMainState(MODULE_Common_Enum.Campaign, true);
		this.close();
	}

	private _onOrderBtnClick(): void {
        ActivityModule.Ins.openViewByCode(EActivityType_Activity_Enum.ModuleWarOrder);
	}

	private _onActDataUpdate(source: ActivityModule, args: any[]): void {
        let code = args && args[0];
        if (!code || code != EActivityType_Activity_Enum.ModuleWarOrder) return;
		
		this._updateOrderBtnVisible();
    }

	private _clearTimer(): void {
		if (this._countDownTimer) {
			TimeMgr.Ins.remove(this._countDownTimer);
			this._countDownTimer = 0;
		}
	}

	protected onClose(): void {
		super.onClose();
		this._curViewType = undefined;
		this._clearTimer();
	}

	public destroy(): void {
		if (this._subViewContent != null) {
			this._subViewContent.dispose();
			this._subViewContent = null;
		}

		super.destroy();
	}
}
