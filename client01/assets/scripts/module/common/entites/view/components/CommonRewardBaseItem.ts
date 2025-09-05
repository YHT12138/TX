import { BaseComponent } from "../../../../../extension/components/BaseComponent";
import { BaseItem } from "../../../../../component/ui/item/BaseItem";
import { IListItem } from "../../../../../component/ui/list/ListView";
import { MagicalLO } from "../../../../../config/MagicalLO";
import { UIMgr } from "../../../../../core/manager/UIMgr";
import { List } from "../../../../../extension/basecore/List";
import { GameSpine } from "../../../../../extension/game/GameSpine";
import { GameSprite } from "../../../../../extension/game/GameSprite";
import { TimeMgr } from "../../../../../extension/time/TimeMgr";
import { UILayerType } from "../../../../../extension/view/types/UILayerType";
import { EEntityType_Common_Enum } from "../../../../../proxy/proto/CommonProto";
import { Magical_GameDef_S2C, Rune_GameDef_S2C } from "../../../../../proxy/proto/GameDefProto";
import { MagicalType_Magical_Enum } from "../../../../../proxy/proto/MagicalProto";
import { EPropType_Prop_Enum } from "../../../../../proxy/proto/PropProto";
import { IMagicalDetailPanelData } from "../../../../magical/views/MagicalDetailPanel";
import { CommonModule } from "../../../CommonModule";
import { CommonModuleEventType } from "../../../types/CommonModuleEventType";
import { ItemSimpleDetailView } from "../../detail/ItemSimpleDetailView";
import { IEntityDataLoader } from "../../loader/IEntityDataLoader";
import { ItemDataLoader } from "../../loader/ItemDataLoader";
import { EntityActionType } from "../../types/EntityActionType";
import { IHeroRuneDetailViewData } from "../../../../rune/RuneDetailView";

const effPath = "resources/spine/newui/";

const colorMap2Eff = {
	"0": [],
	"1": [],
	"2": ["ui_wupinchuxian_04", "ui_wupinsaoguang_04"],
	"3": ["ui_wupinchuxian_03", "ui_wupinsaoguang_03"],
	"4": ["ui_wupinchuxian_05", "ui_wupinsaoguang_05"],
	"5": ["ui_wupinchuxian_02", "ui_wupinsaoguang_02"],
	"6": ["ui_wupinchuxian_01", "ui_wupinsaoguang_01"],
	"7": ["ui_wupinchuxian_06", "ui_wupinsaoguang_06"],
	"8": [],
};

export interface ICommonRewardBaseItemData {
	entityLoader: IEntityDataLoader;
	rate: number;
	originalReward?: any;
}

const { ccclass, property } = cc._decorator;
@ccclass
export class CommonRewardBaseItem extends BaseComponent implements IListItem {
	index: number;
	renderOrders?: string[];
	isSelect?: boolean;

	@property(cc.Node)
	base_item_node: cc.Node = undefined;

	@property(GameSpine)
	eff01: GameSpine = undefined;

	@property(GameSpine)
	eff02: GameSpine = undefined;

	@property(cc.Node)
	conversionNode: cc.Node = undefined;

	@property({ tooltip: "是否播放特效" })
	isPlayEff: boolean = true;

	@property({ type: cc.Integer, tooltip: "特效延迟播放时间(单位/秒)" })
	effDelayDuration: number = 0;

	@property(cc.Label)
	public rateLb: cc.Label = undefined;

	@property(GameSprite)
	public rateBg: GameSprite = undefined;

	// 脏数据标志
	private _dirty: boolean;
	// 数据
	private _data: ICommonRewardBaseItemData;

	public get data(): ICommonRewardBaseItemData {
		return this._data;
	}
	public set data(data: ICommonRewardBaseItemData) {
		this._data = data;
		this._dirty = true;
	}

	private baseItem: BaseItem;
	private _aniTimer: number;
	private _showTimer: number;

	protected onLoad(): void {
		this.baseItem = this.base_item_node.getComponent(BaseItem);
		this.baseItem.touchEnable = true;
		this.baseItem.actionType = EntityActionType.Detial_Reward;
		this.baseItem.isShowNameLabel = true;
	}

	onEnable() {
		this.base_item_node.on(cc.Node.EventType.TOUCH_END, this._onTouch, this);

		this._showTimer = TimeMgr.Ins.callFew(() => {
			this.baseItem.icon.node.opacity = 255;
			this.baseItem.frame.node.opacity = 255;
			this.baseItem.itemName.node.parent.opacity = 255;
			if (this.eff01?.isValid) {
				this.eff01.node.opacity = 255
			}
			if (this.eff01?.isValid) {
				this.eff02.node.opacity = 255
			}
		});
	}

	update() {
		if (this._dirty) {
			this._dirty = false;
			this.baseItem.loader = this.data.entityLoader;
			this.updateConversionNode();
			this.updateRateBgNode();
			CommonModule.Ins.dispatchEvent(CommonModuleEventType.OndCommonRewardItemAdd);
		}
	}

	updateConversionNode() {
		if (!this.conversionNode) return;
		if (this._data?.entityLoader?.type == EEntityType_Common_Enum.EEntityTypeItem) {
			let a = this._data.entityLoader as ItemDataLoader;
			if (a.config.type == EPropType_Prop_Enum.EPropTypeChip) {
				//道具_碎片类型
				this.conversionNode.active = a.isChange;
				return;
			}
		}
		this.conversionNode.active = false;
	}

	updateRateBgNode() {
		if (!this.rateBg || !this.rateLb) {
			return;
		}

		this.rateBg.node.active = true;
		let rate = this._data.rate;
		if (rate >= 3) {
			this.rateBg.source = `touchGold/ui/common_img_zhekoulv`;
		} else if (rate >= 2) {
			this.rateBg.source = `touchGold/ui/common_img_zhekoulan`;
		} else if (rate > 1) {
			this.rateBg.source = `touchGold/ui/common_img_zhekouzi`;
		} else {
			this.rateBg.node.active = false;
		}
		this.rateLb.string = parseFloat(rate.toFixed(1)) + i18n("倍");
	}

	onDisable() {
		if (this.eff01?.isValid) {
			this.eff01.node.opacity = 0;
			this.eff01.source = undefined;
		}

		if (this.eff02?.isValid) {
			this.eff02.node.opacity = 0;
			this.eff02.source = undefined;
		}

		if (this.conversionNode) {
			this.conversionNode.active = false;
		}

		if (this._showTimer > 0) {
			TimeMgr.Ins.remove(this._showTimer);
			this._showTimer = 0;
		}

		if (this._aniTimer) {
			TimeMgr.Ins.remove(this._aniTimer);
			this._aniTimer = null;
		}

		if (this.baseItem?.node?.isValid) {
			this.baseItem.loader = undefined;
			this.baseItem.icon.node.opacity = 0;
			this.baseItem.frame.node.opacity = 0;
			this.baseItem.itemName.node.parent.opacity = 0;
		}

		this.base_item_node?.off(cc.Node.EventType.TOUCH_END, this._onTouch, this);
	}

	protected onDestroy(): void { }

	/**
	 * 播放特效
	 * @returns
	 */
	public playAni() {
		if (!this.isPlayEff || !this.eff01 || !this.eff02) {
			return;
		}

		if (this._aniTimer) {
			TimeMgr.Ins.remove(this._aniTimer);
			this._aniTimer = null;
		}

		this._aniTimer = TimeMgr.Ins.callLater(this.effDelayDuration, () => {
			let [effName01, effName02] = colorMap2Eff[this._data.entityLoader.color];
			if(effName01!=""){
				this.eff01.source = `${effPath}${effName01}/${effName01}`;
				this.eff01.play(effName01, false, true);
			}else{
				this.eff01.source = ""
			}
			if(effName01!=""){
				this.eff02.source = `${effPath}${effName02}/${effName02}`;
				this.eff02.play(effName02, true, true);
			}else{
				this.eff02.source = ""
			}
		});
	}

	private _onTouch() {
		if (!this.baseItem?.touchEnable) return;

		if (this.data.entityLoader.type == EEntityType_Common_Enum.EEntityTypeMagical && this.data.originalReward && this.data.originalReward instanceof Magical_GameDef_S2C) {
			let magical = this.data.originalReward as Magical_GameDef_S2C;
			let cfg = MagicalLO.get(magical.code);
			if (cfg.type == MagicalType_Magical_Enum.Normal) {
				let param: IMagicalDetailPanelData = {
					magicalInfo: magical,
					notShowOperateBtn: true,
				};
				// 不用字符串打开界面会循环引用，没时间找问题了，暂时用字符串打开
				UIMgr.Ins.open("MagicalDetailPanel", UILayerType.View, param);
			} else {
				let worldPos = this.base_item_node.parent.convertToWorldSpaceAR(this.base_item_node.position);
				UIMgr.Ins.open(ItemSimpleDetailView, UILayerType.View, { data: this.data.entityLoader, posInfo: new cc.Vec4(worldPos.x, worldPos.y, this.base_item_node.width, this.base_item_node.height) });
			}
		}

		if (this.data.entityLoader.type == EEntityType_Common_Enum.EEntityTypeRune && this.data.originalReward && this.data.originalReward instanceof Rune_GameDef_S2C) {
			let rune = this.data.originalReward as Rune_GameDef_S2C;
			let param: IHeroRuneDetailViewData = {
				runeData: rune,
				code: rune.code,
			};
			UIMgr.Ins.open("RuneDetailView", UILayerType.View, param);
		}
	}
}
