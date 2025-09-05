import { BaseComponent } from "../../../extension/components/BaseComponent";
import { IListItem } from "../../../component/ui/list/ListView";
import { GameLabel } from "../../../extension/game/GameLabel";
import { GameButton } from "../../../extension/game/GameButton";
import { BtnEventType } from "../../../extension/components/GameBtn/BtnEventType";
import { FishingModule } from "../FishingModule";
import { FishingEventType } from "../FishingEventType";
import { ColorUtils } from "../../../extension/utils/ColorUtils";

export interface FishingHandBookChapterItemVo {
	isSelect: boolean;
	chapterId: number;
	nameStr: string;
}

const { ccclass, property } = cc._decorator;
@ccclass
export class FishingHandBookChapterItem extends BaseComponent implements IListItem {
	index: number;

	@property(cc.Node)
	selected_bg: cc.Node = undefined;

	@property(GameLabel)
	name_lb: GameLabel = undefined;

	@property(cc.Node)
	red_dot: cc.Node = undefined;


	// 脏数据标志
	private _dirty: boolean;
	// 数据
	private _data: FishingHandBookChapterItemVo;
	public get data(): FishingHandBookChapterItemVo {
		return this._data;
	}
	public set data(data: FishingHandBookChapterItemVo) {
		this._data = data;
		this._dirty = true;
	}

	public set isSelect(isSelect: boolean) {
		if (this._data) {
			this._data.isSelect = isSelect;
		}

		this._dirty = true;
	}

	public get isSelect() {
		return this._data.isSelect;
	}

	onLoad() {
	}

	protected onEnable(): void {
		this.node.getComponent(GameButton).addListener(BtnEventType.OnTouchEnd, this._onNodeClickHandler, this);
		FishingModule.Ins.addListener(FishingEventType.FishingHistoryUpdate, this._onFishingHistoryUpdateHandler, this);
		FishingModule.Ins.addListener(FishingEventType.FishLookOverFishUpdate, this._onFishLookOverFishUpdateHandler, this);
		if (this._data) {
			this.red_dot.active = FishingModule.Ins.checkIsNewFishAndNotLookByChapterCode(this._data.chapterId) || FishingModule.Ins.checkHandBookCanActive(this._data.chapterId);
		}
	}

	update() {
		if (this._dirty) {
			this._dirty = false;

			if (this._data.isSelect) {
				this.selected_bg.active = true;
				this.name_lb.node.color = ColorUtils.hexToCCColor(0x2a2a36);
				//this.name_lb.node.getComponent(cc.LabelOutline).color = ColorUtils.hexToCCColor(0x2a2a36);
			} else {
				this.selected_bg.active = false;
				this.name_lb.node.color = ColorUtils.hexToCCColor(0x707281);
				//this.name_lb.node.getComponent(cc.LabelOutline).color = ColorUtils.hexToCCColor(0x707281);
			}
			this.name_lb.string = this._data.nameStr;
			this.red_dot.active = FishingModule.Ins.checkIsNewFishAndNotLookByChapterCode(this._data.chapterId) || FishingModule.Ins.checkHandBookCanActive(this._data.chapterId);
		}
	}

	protected onDisable(): void {
		this.node.getComponent(GameButton).removeListener(BtnEventType.OnTouchEnd, this._onNodeClickHandler, this);
		FishingModule.Ins.removeListener(FishingEventType.FishingHistoryUpdate, this._onFishingHistoryUpdateHandler, this);
		FishingModule.Ins.removeListener(FishingEventType.FishLookOverFishUpdate, this._onFishLookOverFishUpdateHandler, this);
	}

	private _onNodeClickHandler() {
		FishingModule.Ins.dispatchEvent(FishingEventType.FishingHandBookChapterSelected, this._data);
	}

	/**
	 * 鱼历史数据更新
	 */
	private _onFishingHistoryUpdateHandler() {
		this.red_dot.active = FishingModule.Ins.checkIsNewFishAndNotLookByChapterCode(this._data.chapterId) || FishingModule.Ins.checkHandBookCanActive(this._data.chapterId);
	}

	/**
	 * 查看过的鱼的数据更新
	 */
	private _onFishLookOverFishUpdateHandler() {
		this.red_dot.active = FishingModule.Ins.checkIsNewFishAndNotLookByChapterCode(this._data.chapterId) || FishingModule.Ins.checkHandBookCanActive(this._data.chapterId);
	}
}
