import { BaseComponent } from "../../../extension/components/BaseComponent";
import { IListItem } from "../../../component/ui/list/ListView";
import { NumberFormatUtils } from "../../../core/utils/NumberFormatUtils";
import { PlayerHeadDataComponent } from "../../player/PlayerHeadDataComponent";
import { GuildWarMemberItemVo } from "../vos/GuildWarMemberItemVo";

const { ccclass, property } = cc._decorator;
@ccclass
export class GuildWarMemberItem extends BaseComponent implements IListItem {
	index: number;
	isSelect?: boolean;

	@property(cc.Node)
	player_head_node: cc.Node = undefined;

	@property(cc.Label)
	name_lb: cc.Label = undefined;

	@property(cc.Label)
	order_lb: cc.Label = undefined;

	@property(cc.Label)
	fightcap_lb: cc.Label = undefined;

	// 脏数据标志
	private _dirty: boolean;
	// 数据
	private _data: GuildWarMemberItemVo;
	public get data(): GuildWarMemberItemVo {
		return this._data;
	}
	public set data(data: GuildWarMemberItemVo) {
		this._data = data;
		this._dirty = true;
	}

	private playerHead: PlayerHeadDataComponent;

	onLoad() {
		this.playerHead = this.player_head_node.getComponent(PlayerHeadDataComponent);
		this.playerHead.touchEnable = true;
	}

	update() {
		if (this._dirty) {
			this._dirty = false;

			this.playerHead.data = this._data.info.baseInfo;
			this.name_lb.string = this._data.info.baseInfo.name;
			this.order_lb.string = this._data.index + "";
			this.fightcap_lb.string = i18n`战力 ${NumberFormatUtils.formatNumStyle1(this._data.info.baseInfo.fightCap)}`;
		}
	}
}
