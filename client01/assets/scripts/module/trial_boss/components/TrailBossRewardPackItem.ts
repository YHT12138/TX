import { BaseComponent } from "../../../extension/components/BaseComponent";
import { BaseItem } from "../../../component/ui/item/BaseItem";
import { IListItem } from "../../../component/ui/list/ListView";
import { NumberFormatUtils } from "../../../core/utils/NumberFormatUtils";
import { MODULE_Common_Enum } from "../../../proxy/proto/CommonProto";
import { GetHurtRewards_ServerBoss_C2S } from "../../../proxy/proto/ServerBossProto";
import { ServerBossProxy } from "../../../proxy/proxy/ServerBossProxy";
import { ServerBossModule } from "../../server_boss/ServerBossModule";
import { TrialBossModule } from "../TrialBossModule";
import { TrialBossType } from "../types/TrialBossType";
import { TrailBossRewardPackItemVo } from "../vos/TrailBossRewardPackItemVo";

const { ccclass, property } = cc._decorator;
@ccclass
export class TrailBossRewardPackItem extends BaseComponent implements IListItem {
	index: number;

	@property(cc.Node)
	eff_01: cc.Node = undefined;

	@property(cc.Node)
	eff_02: cc.Node = undefined;

	@property(cc.Node)
	accepted_img: cc.Node = undefined;

	@property(cc.Label)
	damage_lb: cc.Label = undefined;

	// @property(cc.Node)
	// base_item_node: cc.Node = undefined;

	// 脏数据标志
	private _dirty: boolean;
	// 数据
	private _data: TrailBossRewardPackItemVo;
	public get data(): TrailBossRewardPackItemVo {
		return this._data;
	}
	public set data(data: TrailBossRewardPackItemVo) {
		this._data = data;
		this._dirty = true;
	}

	// private baseItem: BaseItem;

	protected onLoad(): void {
		// this.baseItem = this.base_item_node.getComponent(BaseItem);
		// this.baseItem.touchEnable = false;
	}

	onEnable() {
		this.node.on(cc.Node.EventType.TOUCH_END, this._onClick, this);
	}

	update() {
		if (this._dirty) {
			this._dirty = false;

			if (!this._data.cfg) {
				this.node.opacity = 0;
				return;
			}

			this.node.opacity = 255;
			this.eff_01.opacity = 0;
			this.eff_02.opacity = 0;

			if (this._data.module == MODULE_Common_Enum.TrialBoss) {
				this.accepted_img.active = false;
				if (TrialBossModule.Ins.info.maxHurt >= this._data.cfg.hurt) {
					this.accepted_img.active = true;
				}
			} else {
				this.accepted_img.active = false;
				// if (ServerBossModule.Ins.guildInfo.maxHurt >= this._data.cfg.hurt) {
				// 	if (ServerBossModule.Ins.info.targeted.indexOf(this._data.cfg.code) == -1) {
				// 		this.eff_01.opacity = 255;
				// 		this.eff_02.opacity = 255;
				// 	} else {
				// 		this.accepted_img.active = true;
				// 	}
				// }
				if (ServerBossModule.Ins.info.maxHurt >= this._data.cfg.hurt) {
					this.accepted_img.active = true;
				}
			}

			// this.baseItem.loader = this._data.cfg.reward.entites.get(0);

			this.damage_lb.string = `${NumberFormatUtils.formatNumStyle1(this._data.cfg.hurt)}`;
		}
	}

	onDisable() {
		this.node.off(cc.Node.EventType.TOUCH_END, this._onClick, this);
		this.eff_01.opacity = 0;
		this.eff_02.opacity = 0;
	}

	protected onDestroy(): void {}

	private _onClick() {
		// if (this._data.module == MODULE_Common_Enum.TrialBoss ) {
		// 	TrialBossModule.Ins.dispatchEvent(TrialBossType.OnRewardPreClick, this.data);
		// } else {
		// 	if (ServerBossModule.Ins.guildInfo.maxHurt >= this._data.cfg.hurt && ServerBossModule.Ins.info.targeted.indexOf(this._data.cfg.code) == -1) {
		// 		let c2s: GetHurtRewards_ServerBoss_C2S = new GetHurtRewards_ServerBoss_C2S();
		// 		c2s.code = this._data.cfg.code;
		// 		ServerBossProxy.Ins.GetHurtRewardsRequest(c2s, []);
		// 	} else {
		// 		TrialBossModule.Ins.dispatchEvent(TrialBossType.OnRewardPreClick, this.data);
		// 	}
		// }

		TrialBossModule.Ins.dispatchEvent(TrialBossType.OnRewardPreClick, this.data);
	}
}
