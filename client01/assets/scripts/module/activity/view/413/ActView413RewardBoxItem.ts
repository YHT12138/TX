import { BaseItem } from "../../../../component/ui/item/BaseItem";
import { IListItem } from "../../../../component/ui/list/ListView";
import { BaseComponent } from "../../../../extension/components/BaseComponent";
import { BtnEventType } from "../../../../extension/components/GameBtn/BtnEventType";
import { GameButton } from "../../../../extension/game/GameButton";
import { DoCommonOperation_Activity_C2S } from "../../../../proxy/proto/ActivityProto";
import { EntityDataLoader } from "../../../common/entites/EntityDataLoader";
import { EntityActionType } from "../../../common/entites/types/EntityActionType";
import { ActivityModule } from "../../ActivityModule";
import { Act413ProRewardState } from "./ActView413";
import { ActView413RewardBoxItemVo } from "./ActView413RewardBoxItemVo";

const { ccclass, property } = cc._decorator;
@ccclass
export class ActView413RewardBoxItem extends BaseComponent implements IListItem {
	index: number;

	@property(cc.Node)
	tickImg: cc.Node = undefined;

	@property(cc.Node)
	redPoint: cc.Node = undefined;

	@property(cc.Label)
	expLb: cc.Label = undefined;

	@property(cc.Node)
	baseItemNode: cc.Node = undefined;

	@property(cc.Node)
	effectNode: cc.Node = undefined;

	// 脏数据标志
	private _dirty: boolean;
	// 数据
	private _data: ActView413RewardBoxItemVo;
	public get data(): ActView413RewardBoxItemVo {
		return this._data;
	}
	public set data(data: ActView413RewardBoxItemVo) {
		this._data = data;
		this._dirty = true;
	}

	private _baseItem: BaseItem = null;

	onLoad() {
		this._baseItem = this.baseItemNode.getComponent(BaseItem);
		this._baseItem.actionType = EntityActionType.Detial;
	}

	onEnable(): void {
		this.node.getComponent(GameButton).addListener(BtnEventType.OnTouchEnd, this._onTouchEndHandler, this);
	}

	update() {
		if (this._dirty) {
			this._dirty = false;

			this.redPoint.active = false;
			this.tickImg.active = false;
			this._baseItem.touchEnable = false;
			this.effectNode.active = false;
			switch (this.data.status) { // 0不能领取 1可领取 2已领取
				case Act413ProRewardState.UNAVAILABLE: {
					this._baseItem.touchEnable = true;
					break;
				}
				case Act413ProRewardState.AVAILABLE: {
					this.redPoint.active = true;
					this.effectNode.active = true;
					break;
				}
				case Act413ProRewardState.RECEIVED: {
					this.tickImg.active = true;
					this._baseItem.touchEnable = true;
					break;
				}
			}

			let rewardCfg = this._data.rewardInfo.rewards[0];
			let rewardLoader = EntityDataLoader.Ins.getDataLoader({ type: rewardCfg[0], code: rewardCfg[1], num: rewardCfg[2] });
			this._baseItem.loader = rewardLoader;

			this.expLb.string = this.data.rewardInfo.cnt + "";
		}
	}

	private _onTouchEndHandler() {
		if (this._data.status != Act413ProRewardState.AVAILABLE) {
			return;
		}

		let c2s: DoCommonOperation_Activity_C2S = {
			code: this._data.code,
			jsonArgs: JSON.stringify({ id: 3, cnt: this._data.rewardInfo.cnt })
		}
		ActivityModule.Ins.doCommonOperation(c2s);
	}

	onDisable() {
		this.node.getComponent(GameButton).removeListener(BtnEventType.OnTouchEnd, this._onTouchEndHandler, this);
	}

	onDestroy() {
		this._baseItem = null;
	}
}
