import { BaseComponent } from "../../../extension/components/BaseComponent";
import { IListItem, ListView } from "../../../component/ui/list/ListView";
import { TimerManager } from "../../../core/manager/TimerManager";
import { GameButton } from "../../../extension/game/GameButton";
import { NoticeMgr } from "../../notice/NoticeMgr";
import { ActivityModule } from "../ActivityModule";
import { DayRewardState } from "../view/ActView10336";
import { GameMgr } from "../../../core/manager/GameMgr";

const { ccclass, property } = cc._decorator;

export interface ActView10336RewardItemCompData {
	actCode: number;
	day: number;
	listData: any;
	onSelect: (index: number) => any;
	dayState: number;
	isChoose: boolean;
}

@ccclass
export class ActView10336RewardItemComp extends BaseComponent implements IListItem {
	@property(cc.Label)
	daynum: cc.Label = null;
	@property(ListView)
	rewardList: ListView = null;
	@property(cc.Node)
	blockNode: cc.Node = null;
	@property(cc.Node)
	redpoint: cc.Node = null;
	@property(cc.Node)
	canProxy: cc.Node = null;
	@property(cc.Label)
	otherState: cc.Label = null;
	@property(cc.Label)
	day_lb: cc.Label = null;
	public index;
	private _data: ActView10336RewardItemCompData = undefined;
	get data() {
		return this._data;
	}

	set data(value: ActView10336RewardItemCompData) {
		this._data = value;
		this.blockNode.active = !this._data.isChoose;
		let comp = this.node.getComponent(GameButton);
		if (comp) {
			comp.enabled = false;
		}
		this.dataChange();
	}

	timestampToTime(timestamp: number, day: number) {
		let date = new Date(timestamp * 1000); //时间戳为10位需*1000，时间戳为13位的话不需乘1000

		// let Y = date.getFullYear() + '-';

		let M = i18n`${date.getMonth() + 1}月`;//date.getMonth() + 1 < 10 ? "0" + (date.getMonth() + 1) + '月' : i18n`${date.getMonth() + 1}月`;

		let D = date.getDate();
		D += day;

		//跨月
		let max = this._getMonthDayMax(date.getMonth() + 1)
		if (D > max) {
			D -= max
			let M_new = date.getMonth() + 2
			if (M_new > 12) {
				M_new -= 12
			}
			M = i18n`${M_new}月`
		}

		// let h = date.getHours() + ':';

		// let m = date.getMinutes() + ':';

		// let s = date.getSeconds();

		return M + D + i18n("日");
	}

	private _getMonthDayMax(num: number) {
		if (num == 2) {
			return 28
		}
		else if (num == 4 || num == 6 || num == 9 || num == 11) {
			return 30
		}
		else {
			return 31
		}

	}


	dataChange() {
		this.daynum.string = i18n`第${this._data.day}天`;
		let info = ActivityModule.Ins.getInfo(this.data.actCode);
		let ac = this.timestampToTime(GameMgr.Ins.changeLocalTime(info.startDt), this._data.day - 1);

		this.day_lb.string = ac; //i18n('11月') + (this._data.day + 1) + i18n('日')
		this.rewardList.dataProvider = this._data.listData;

		let a = this._data.dayState;
		let canProxy = false;
		let otherLb = "";
		let color = "";
		if (a == DayRewardState.canProxy) {
			canProxy = true;
		} else if (a == DayRewardState.unComplete) {
			otherLb = i18n("完成任务福利");
			color = "feefc4";
		} else if (a == DayRewardState.hasGet) {
			otherLb = i18n("已领取");
			color = "5ae9cc";
		}

		this.otherState.node.active = !canProxy;
		this.otherState.string = otherLb;
		if (!canProxy) this.otherState.node.color = new cc.Color().fromHEX(color);
		this.redpoint.active = canProxy;
		this.canProxy.active = canProxy;
	}

	private _onClick(): void {
		if (this._data.onSelect) {
			this.data.onSelect(this.data.day - 1);
		}
	}
	public onEnable(): void {
		this.node.on(cc.Node.EventType.TOUCH_END, this._onClick, this);
		this.blockNode.on(cc.Node.EventType.TOUCH_END, this._onClick, this);
	}

	public onDisable(): void {
		this.node.off(cc.Node.EventType.TOUCH_END, this._onClick, this);
		this.blockNode.off(cc.Node.EventType.TOUCH_END, this._onClick, this);
	}
}
