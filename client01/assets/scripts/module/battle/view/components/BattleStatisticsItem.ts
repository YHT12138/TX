/*
 * @Descripttion:
 * @version:
 * @Author: Jopix
 * @Date: 2021-07-15 11:10:05
 * @LastEditors: Jopix
 * @LastEditTime: 2021-08-27 19:54:14
 */

import { BaseComponent } from "../../../../extension/components/BaseComponent";
import { BaseItem } from "../../../../component/ui/item/BaseItem";
import { IListItem } from "../../../../component/ui/list/ListView";
import { commonProgressBar } from "../../../../component/ui/progressBar/commonProgressBar";
import { AvatarLO } from "../../../../config/AvatarLO";
import { SummonerDermaLO } from "../../../../config/SummonerDermaLO";
import { ITEM_COLOR_2_FRAME, ITEM_COLOR_2_FRAME_PLUS } from "../../../../core/constant/ClientEnum";
import { ResPathUtils } from "../../../../core/utils/ResPathUtils";
import { BtnEventType } from "../../../../extension/components/GameBtn/BtnEventType";
import { GameButton } from "../../../../extension/game/GameButton";
import { EColorType_Common_Enum, EEntityType_Common_Enum } from "../../../../proxy/proto/CommonProto";
import { CommonModule } from "../../../common/CommonModule";
import { EntityDataLoader } from "../../../common/entites/EntityDataLoader";
import { HeroDataLoader } from "../../../common/entites/loader/HeroDataLoader";
import { CommonModuleEventType } from "../../../common/types/CommonModuleEventType";
import { BattleUtils } from "../../utils/BattleUtils";
import { BattleStatisticsItemVo } from "../../vos/BattleStatisticsItemVo";
import { NumberFormatUtils } from "../../../../core/utils/NumberFormatUtils";
const { ccclass, property } = cc._decorator;

@ccclass
export class BattleStatisticsItem extends BaseComponent implements IListItem {
	public index: number = 0;

	@property(cc.Node)
	baseItemNode: cc.Node = undefined;

	@property(cc.Node)
	bg: cc.Node = undefined;

	@property(cc.Label)
	text1: cc.Label = undefined;

	@property(commonProgressBar)
	progress1: commonProgressBar = undefined;

	@property(cc.Label)
	text2: cc.Label = undefined;

	@property(commonProgressBar)
	progress2: commonProgressBar = undefined;

	@property(cc.Label)
	text3: cc.Label = undefined;

	@property(commonProgressBar)
	progress3: commonProgressBar = undefined;

	private _data?: BattleStatisticsItemVo = undefined;
	private _baseItem: BaseItem = undefined;
	private _dirty: boolean = false;

	get data(): BattleStatisticsItemVo {
		return this._data;
	}

	set data(d: BattleStatisticsItemVo) {
		this._data = d;
		this._dirty = true;
	}

	onLoad() {
		this._baseItem = this.baseItemNode.getComponent(BaseItem);
		this._baseItem.isShowNameLabel = false;
	}

	onEnable() {
		this.node.getComponent(GameButton).addListener(BtnEventType.OnTouchEnd, this._onClick, this);
	}

	update() {
		if (this._dirty) {
			this._dirty = false;

			if (this._data.index % 2 == 0) {
				this.bg.active = true;
			} else {
				this.bg.active = false;
			}

			if(this._data.heroCode > 0){
				let heroLoader = EntityDataLoader.Ins.getDataLoaderByTypeCode(EEntityType_Common_Enum.EEntityTypeHero, this._data.heroCode) as HeroDataLoader;
				heroLoader.showLevel = this._data.heroLevel;
				heroLoader.showAvatar = this.data.dermaCode;
				this._baseItem.isShowNumLabel = false;
				this._baseItem.loader = heroLoader;
				// this._baseItem.node.parent.scale = 0.43
			}else{
				this._baseItem.isShowNumLabel = false;

				let avatar: AvatarLO;
				if (this.data.dermaCode) {
					avatar = AvatarLO.get(this.data.dermaCode);
				}
				if (!avatar) avatar = AvatarLO.get(100001);
				this._baseItem.icon.source = avatar ? ResPathUtils.getShuzhiPath(`${avatar.avatar3}`) : '';
				this._baseItem.frame.source =  ITEM_COLOR_2_FRAME_PLUS[EColorType_Common_Enum.EColorTypeLegend];
				// this._baseItem.node.parent.scale = 0.6
			}

			this.text1.string = NumberFormatUtils.formatNumStyle1(this._data.totalHurt);
			this.progress1.maxValue = this._data.maxHurt;
			if (this._data.maxHurt <= 0) {
				this.progress1.reset();
			} else {
				this.progress1.curValue = this._data.totalHurt;
			}

			this.text2.string = NumberFormatUtils.formatNumStyle1(this._data.totalCure);
			this.progress2.maxValue = this._data.maxCure;
			if (this._data.maxCure <= 0) {
				this.progress2.reset();
			} else {
				this.progress2.curValue = this._data.totalCure;
			}

			this.text3.string = NumberFormatUtils.formatNumStyle1(this._data.totalInjury);
			this.progress3.maxValue = this._data.maxInjury;
			if (this._data.maxInjury <= 0) {
				this.progress3.reset();
			} else {
				this.progress3.curValue = this._data.totalInjury;
			}
		}
	}

	onDisable() {
		this.node.getComponent(GameButton).removeListener(BtnEventType.OnTouchEnd, this._onClick, this);
	}

	private _onClick() {
		CommonModule.Ins.dispatchEvent(CommonModuleEventType.OnClickBattleStatisticItem, this._data);
	}
}
