import { BaseComponent } from "../../../extension/components/BaseComponent";
import { IListItem } from "../../../component/ui/list/ListView";
import { GameSprite } from "../../../extension/game/GameSprite";
import { DailyFortressTabCompVo } from "../vos/DailyFortressTabCompVo";
import { TimerManager } from "../../../core/manager/TimerManager";
import { ListEvent } from "../../../component/ui/list/event/ListEvent";
import { UIUtils } from "../../../core/utils/UIUtils";
import { TimeMgr } from "../../../extension/time/TimeMgr";
import { ColorUtils } from "../../../extension/utils/ColorUtils";
import { PopMgr } from "../../../core/popMessage/PopMgr";

const chapterMap2Color: { [chapterCode: number]: { titleColor: number; timeTipColor: number } } = {
	[1]: { titleColor: 0xffb080, timeTipColor: 0xe99d6f },
	[2]: { titleColor: 0x91e9ff, timeTipColor: 0x70cee6 },
	[3]: { titleColor: 0x9ee1a4, timeTipColor: 0x73b983 },
};

const { ccclass, property } = cc._decorator;
@ccclass
export class DailyFortressTabComp extends BaseComponent implements IListItem {
	index: number;

	@property(GameSprite)
	chapter_img: GameSprite = undefined;

	@property(cc.Label)
	time_lb: cc.Label = undefined;

	@property(cc.Label)
	name_lb: cc.Label = undefined;

	@property(cc.Node)
	choose_img: cc.Node = undefined;

	// 脏数据标志
	private _dirty: boolean;
	// 数据
	private _data: DailyFortressTabCompVo;
	public get data(): DailyFortressTabCompVo {
		return this._data;
	}
	public set data(data: DailyFortressTabCompVo) {
		this._data = data;
		this._dirty = true;
	}

	// 选中
	public set isSelect(isSelect: boolean) {
		if (isSelect) {
			this.choose_img.active = true;
		} else {
			this.choose_img.active = false;
		}
		this.data.isSelect = isSelect;
	}
	public get isSelect(): boolean {
		return this.data.isSelect;
	}

	private _gameOverCountDownTimer: number = 0;

	update() {
		if (this._dirty) {
			this._dirty = false;

			let index = this.data.cfg.code % Object.keys(chapterMap2Color).length;
			let colorCfg = chapterMap2Color[index == 0 ? Object.keys(chapterMap2Color).length : index];
			this.name_lb.node.color = ColorUtils.hexToCCColor(colorCfg.titleColor);
			this.time_lb.node.color = ColorUtils.hexToCCColor(colorCfg.timeTipColor);
			this.name_lb.string = this.data.cfg.chapterName ?? "--";

			this.chapter_img.source = this.data.cfg.bgIcon ? `daily_fortress/ui/ui_atlas/${this.data.cfg.bgIcon}` : null;

			this._clearTimer();

			if (this.data.unlock) {
				// 解锁
				this.time_lb.string = TimerManager.Ins.getFormatBySecond1(TimerManager.Ins.getLeftTime([24, 0, 0])) + i18n("后结束");
				this._gameOverCountDownTimer = TimeMgr.Ins.callInterval(1, () => {
					this.time_lb.string = TimerManager.Ins.getFormatBySecond1(TimerManager.Ins.getLeftTime([24, 0, 0])) + i18n("后结束");
				});

				UIUtils.setGrey(this.node, false);
			} else {
				// 未解锁
				let openCondStr = i18n("每周");
				this.data.cfg.weekNumL.forEach((day: number, index: number) => {
					openCondStr += i18n(TimerManager.Ins.num2weekDay[day]);
					if (index != this.data.cfg.weekNumL.length - 1) {
						openCondStr += "、";
					}
				});
				openCondStr += i18n("开启");
				this.time_lb.string = openCondStr;

				UIUtils.setGrey(this.node, true);
			}

			this.isSelect = this.data.isSelect;
		}
	}

	onEnable() {
		this.node.on(cc.Node.EventType.TOUCH_END, this._onClick, this);
	}

	onDisable() {
		this.node.off(cc.Node.EventType.TOUCH_END, this._onClick, this);
		this._clearTimer();
	}

	private _clearTimer() {
		if (this._gameOverCountDownTimer) {
			TimeMgr.Ins.remove(this._gameOverCountDownTimer);
			this._gameOverCountDownTimer = 0;
		}
	}

	private _onClick() {
		if (this.data.isSelect) {
			return;
		}
		if (!this.data.unlock) {
			PopMgr.Ins.show(this.time_lb.string);
			return;
		}
		this.node.emit(ListEvent.ListItemTouched, this.index, !this.isSelect);
	}
}
