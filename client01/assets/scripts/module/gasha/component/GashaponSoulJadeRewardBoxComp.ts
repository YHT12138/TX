import { BaseComponent } from "../../../extension/components/BaseComponent";
import { BaseItem } from "../../../component/ui/item/BaseItem";
import { GameSpine } from "../../../extension/game/GameSpine";
import { EntityActionType } from "../../common/entites/types/EntityActionType";
import { GashaponTimesLO } from "../../../config/GashaponTimesLO";

export enum GashaponSoulJadeRewardBox {
	// 未达成。不可领取
	UnAchieve,
	// 已达成。但还未领取
	Achieve,
	// 已经领取了
	Geted,
}

export class GashaponSoulJadeRewardBoxCompVo {
	// 配置
	public cfg: GashaponTimesLO;
	// 状态
	public status: GashaponSoulJadeRewardBox;
}


const { ccclass, property } = cc._decorator;
@ccclass
export class GashaponSoulJadeRewardBoxComp extends BaseComponent {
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
	private _data: GashaponSoulJadeRewardBoxCompVo;
	public get data(): GashaponSoulJadeRewardBoxCompVo {
		return this._data;
	}
	public set data(data: GashaponSoulJadeRewardBoxCompVo) {
		this._data = data;
		this._dirty = true;
	}

	private _baseItem: BaseItem = null;

	onLoad() {
		this._baseItem = this.baseItemNode.getComponent(BaseItem);
		this._baseItem.actionType = EntityActionType.Detial;
	}

	onEnable(): void {}

	update() {
		if (this._dirty) {
			this._dirty = false;

			this.redPoint.active = false;
			this.tickImg.active = false;
			this._baseItem.touchEnable = false;
			this.effectNode.active = false;
			switch (this.data.status) {
				case GashaponSoulJadeRewardBox.UnAchieve: {
					this._baseItem.touchEnable = true;
					break;
				}
				case GashaponSoulJadeRewardBox.Achieve: {
					this.redPoint.active = true;
					this.effectNode.active = true;
					break;
				}
				case GashaponSoulJadeRewardBox.Geted: {
					this.tickImg.active = true;
					this._baseItem.touchEnable = true;
					break;
				}
			}

			this.expLb.string = this.data.cfg.times + "";

			let rewardEntity = this.data.cfg.rewards.entites.get(0);
			this._baseItem.loader = rewardEntity;
		}
	}

	onDisable() {}

	onDestroy() {
		this._baseItem = null;
	}
}
