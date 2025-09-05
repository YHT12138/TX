import { IListItem } from "../../../../component/ui/list/ListView";
import { UIUtils } from "../../../../core/utils/UIUtils";
import { BaseComponent } from "../../../../extension/components/BaseComponent";
import { BtnEventType } from "../../../../extension/components/GameBtn/BtnEventType";
import { GameButton } from "../../../../extension/game/GameButton";
import { GameLabel } from "../../../../extension/game/GameLabel";
import { GameSprite } from "../../../../extension/game/GameSprite";
import { ColorUtils } from "../../../../extension/utils/ColorUtils";
import { EntityDataLoader } from "../../../common/entites/EntityDataLoader";
import { IEntityData } from "../../../common/entites/base/IEntityData";
import { IEntityDataLoader } from "../../../common/entites/loader/IEntityDataLoader";
import { EntityActionType } from "../../../common/entites/types/EntityActionType";
import { JackpotRewardType } from "./ActView413";
import { ActView413RewardItemVo } from "./ActView413RewardItemVo";

type liminCfg = { bg: string, lbNumColor: number, lbTipColor: number, tipStr: string, fontSize: number };

const { ccclass, property } = cc._decorator;
@ccclass
export class ActView413RewardItem extends BaseComponent implements IListItem {
	index: number;

	@property(GameSprite)
	rewardIcon: GameSprite = undefined;

	@property(GameLabel)
	numLb: GameLabel = undefined;

	@property(GameSprite)
	limitBg: GameSprite = undefined;

	@property(GameLabel)
	limitNumLb: GameLabel = undefined;

	@property(GameLabel)
	limitTipLb: GameLabel = undefined;

	private static readonly LimitBgSrc: { [index: number]: liminCfg } = {
		0: { bg: "", lbNumColor: 0xFFFFFF, lbTipColor: 0xFFFFFF, tipStr: "", fontSize: 16 },
		1: { bg: "zp_img_biaoqian", lbNumColor: 0xF1F1F1, lbTipColor: 0xF1F1F1, tipStr: "唯一", fontSize: 16 },
		2: { bg: "zp_img_biaoqian", lbNumColor: 0xF1F1F1, lbTipColor: 0xF1F1F1, tipStr: "限", fontSize: 16 },
	}


	// 脏数据标志
	private _dirty: boolean;
	// 数据
	private _data: ActView413RewardItemVo;
	public get data(): ActView413RewardItemVo {
		return this._data;
	}
	public set data(data: ActView413RewardItemVo) {
		this._data = data;
		this._dirty = true;
	}

	onLoad() {
	}

	onEnable(): void {
		let gameButtonCmp = this.node.getComponent(GameButton);
		if (!gameButtonCmp) {
			gameButtonCmp = this.node.addComponent(GameButton);
		}

		gameButtonCmp.addListener(BtnEventType.OnTouchEnd, this._onTouchEndHandler, this);
	}

	update() {
		if (this._dirty) {
			this._dirty = false;

			let tipCfg: liminCfg = null;
			this.limitNumLb.node.active = false;
			UIUtils.setGrey(this.node, false);

			let rewardType: JackpotRewardType = this._data.itemInfo.type;
			switch (rewardType) {
				// case JackpotRewardType.GrandPrix: {
				// 	tipCfg = ActView413RewardItem.LimitBgSrc[0];
				// 	break;
				// }
				case JackpotRewardType.Only: {
					tipCfg = ActView413RewardItem.LimitBgSrc[1];
					break;
				}
				case JackpotRewardType.Limit: {
					tipCfg = ActView413RewardItem.LimitBgSrc[2];
					this.limitNumLb.node.active = true;
					this.limitNumLb.string = this._data.limitNum + "";

					if (this._data.limitNum == 0) {
						UIUtils.setGrey(this.node, true);
					}
					break;
				}
				case JackpotRewardType.Common: {
					tipCfg = ActView413RewardItem.LimitBgSrc[0];
					break;
				}
				default: {
					tipCfg = ActView413RewardItem.LimitBgSrc[0];
				}
			}

			this.limitBg.source = tipCfg.bg ? `activity/ui/413/auto/${tipCfg.bg}` : "";
			this.limitNumLb.node.color = ColorUtils.hexToCCColor(tipCfg.lbNumColor);
			this.limitTipLb.node.color = ColorUtils.hexToCCColor(tipCfg.lbTipColor);
			this.limitNumLb.fontSize = tipCfg.fontSize;
			this.limitTipLb.string = tipCfg.tipStr;

			this.limitTipLb.string = i18n(tipCfg.tipStr);

			let rewardLoader = this.getLoader();

			this.numLb.string = `X${rewardLoader.num}`;
			this.rewardIcon.source = rewardLoader.icon;
		}

		this.node.rotation = -this.node.parent.rotation;
	}

	private _onTouchEndHandler() {
		let rewardLoader = this.getLoader();
		rewardLoader.showDetails(EntityActionType.Detial);
	}

	private getLoader(): IEntityDataLoader {
		let rewardCfg = this._data.itemInfo.reward[0];
		let entityData: IEntityData = {
			type: rewardCfg[0],
			code: rewardCfg[1],
			num: rewardCfg[2]
		};
		return EntityDataLoader.Ins.getDataLoader(entityData);
	}

	onDisable() {
		let gameButtonCmp = this.node.getComponent(GameButton);
		if (!gameButtonCmp) {
			gameButtonCmp = this.node.addComponent(GameButton);
		}

		gameButtonCmp.removeListener(BtnEventType.OnTouchEnd, this._onTouchEndHandler, this);
	}

	onDestroy() {
	}
}
