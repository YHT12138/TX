import { BaseComponent } from "../../../extension/components/BaseComponent";
import { IListItem } from "../../../component/ui/list/ListView";
import { GameSprite } from "../../../extension/game/GameSprite";
import { GuildTranscriptRankItemVo } from "../vos/GuildTranscriptRankItemVo";
import { PlayerHeadDataComponent } from "../../player/PlayerHeadDataComponent";
import { rankMapToImg } from "../../../core/constant/ClientEnum";
import { NumberFormatUtils } from "../../../core/utils/NumberFormatUtils";

const { ccclass, property } = cc._decorator;
@ccclass
export class GuildTranscriptRankItem extends BaseComponent implements IListItem {
	index: number;
	isSelect?: boolean;

	@property(GameSprite)
	rank_bg: GameSprite = undefined;

	@property(GameSprite)
	rank_img: GameSprite = undefined;

	@property(cc.Label)
	rank_lb: cc.Label = undefined;

	@property(cc.Node)
	playerHeadNode: cc.Node = undefined;

	@property(cc.Label)
	name_lb: cc.Label = undefined;

	@property(cc.Label)
	damage_lb: cc.Label = undefined;

	// 脏数据标志
	private _dirty: boolean;
	// 数据
	private _data: GuildTranscriptRankItemVo;
	public get data(): GuildTranscriptRankItemVo {
		return this._data;
	}
	public set data(data: GuildTranscriptRankItemVo) {
		this._data = data;
		this._dirty = true;
	}

	private playerHead: PlayerHeadDataComponent = undefined;

	onLoad() {
		this.playerHead = this.playerHeadNode.getComponent(PlayerHeadDataComponent);
	}

	onEnable() {}

	update() {
		if (this._dirty) {
			this._dirty = false;
			this.playerHead.data = this.data.baseInfo;

			this.name_lb.string = this.data.baseInfo.name;

			this.rank_img.node.active = false;
			this.rank_lb.node.active = false;
			if (this.data.rank < 4) {
				this.rank_img.node.active = true;
				this.rank_img.source = rankMapToImg[this.data.rank];
				this.rank_bg.source = `season_arena/ui/ui/jjc_img_liebiaodi${this.data.rank}.png`;
			} else {
				this.rank_lb.node.active = true;
				this.rank_lb.string = this.data.rank + "";
			}

			this.damage_lb.string = NumberFormatUtils.formatNumStyle1(this.data.num);
		}
	}

	onDisable() {}

	onDestroy() {}
}
