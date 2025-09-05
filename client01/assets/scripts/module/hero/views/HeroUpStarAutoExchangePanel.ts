/*
 * @Author: yg
 * @Date: 2022/05/23
 * @Description: 英雄升星碎片自动兑换界面
 */

import { BaseItem } from "../../../component/ui/item/BaseItem";
import { MultOptGroup } from "../../../component/ui/item/MultOptGroup";
import { HeroLO } from "../../../config/HeroLO";
import { ResPathUtils } from "../../../core/utils/ResPathUtils";
import { BasePanel } from "../../../core/view/compoment/BasePanel";
import { RefClass } from "../../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../../extension/components/GameBtn/BtnEventType";
import { GameRichText } from "../../../extension/game/GameRichText";
import { GameSprite } from "../../../extension/game/GameSprite";
import { EEntityType_Common_Enum } from "../../../proxy/proto/CommonProto";
import { BagProxy } from "../../../proxy/proxy/BagProxy";
import { BagModule } from "../../bag/BagModule";
import { BagModuleEventType } from "../../bag/types/BagModuleEventType";
import { CommonButtonComponent } from "../../common/component/CommonButtonComponent";
import { EntityDataLoader } from "../../common/entites/EntityDataLoader";
import { HeroModule } from "../HeroModule";
import { HeroUtils } from "../utils/HeroUtils";

export interface IHeroUpStarAutoExchangePanelData {
	heroCode: number;
	targetItem?: number[];
	tips?: string;
}

@RefClass
export class HeroUpStarAutoExchangePanel extends BasePanel {
	private _tipsLb: GameRichText;
	private _costItem: BaseItem;
	private _targetItem: BaseItem;
	private _optGroup: MultOptGroup;
	private _useBtn: CommonButtonComponent;

	private _costItemCode: number;
	private _targetItemCode: number;

	public constructor() {
		super();
		this.skinName = "hero/prefabs/heroUpStarAutoExchangePanel";
	}

	public init(root: cc.Node): void {
		super.init(root);
		this._tipsLb = this.ResBase.getComponent("tipsLb", GameRichText);

		this._costItem = this.ResBase.getComponent("costItem", BaseItem);
		this._costItem.isShowNameLabel = true;
		let costItemNameBg = this._costItem.itemName.node.parent.getComponent(GameSprite);
		if (costItemNameBg) {
			costItemNameBg.source = ResPathUtils.getCommonTexturePath("common/common_img_heisedik");
		}

		this._targetItem = this.ResBase.getComponent("targetItem", BaseItem);
		this._targetItem.isShowNameLabel = true;
		let targetItemBg = this._targetItem.itemName.node.parent.getComponent(GameSprite);
		if (targetItemBg) {
			targetItemBg.source = ResPathUtils.getCommonTexturePath("common/common_img_heisedik");
		}
		this._optGroup = this.ResBase.getComponent("optGroup", MultOptGroup);
		this._useBtn = this.ResBase.getComponent("useBtn", CommonButtonComponent);
	}

	protected addEvents(): void {
		super.addEvents();
		this._useBtn.addListener(BtnEventType.OnTouchTap, this._onClickUseBtn, this);

		BagModule.Ins.addListener(BagModuleEventType.UseBagItem, this._bagItemUseCallBack, this);
	}

	protected removeEvents(): void {
		super.removeEvents();
		this._useBtn.removeListener(BtnEventType.OnTouchTap, this._onClickUseBtn, this);

		BagModule.Ins.removeListener(BagModuleEventType.UseBagItem, this._bagItemUseCallBack, this);
	}

	public updateView(arg?: IHeroUpStarAutoExchangePanelData): void {
		super.updateView(arg);

		let code = arg?.heroCode;
		let heroCfg = HeroLO.get(code);
		if (!heroCfg) return;
		let costItemCode = HeroModule.Ins.heroColor2UpStarItemCodeMap[heroCfg.color];
		if (!costItemCode) return;
		this._costItemCode = costItemCode;
		let costItemLoader = EntityDataLoader.Ins.getDataLoaderByTypeCode(EEntityType_Common_Enum.EEntityTypeItem, costItemCode);
		
		let targetItem: number[] = undefined;
		if (arg?.targetItem == undefined) {
			if (HeroUtils.isHeroMaxStar(code)) return;
			targetItem = HeroUtils.getHeroUpStarCost(code)[0];
		}
		else {
			targetItem = arg.targetItem;
		}

		this._targetItemCode = targetItem[1];
		let targetItemNum = targetItem[2] - EntityDataLoader.Ins.getDataLoaderByTypeCode(targetItem[0], targetItem[1]).hasNum;
		targetItemNum = targetItemNum < 0 ? 0 : targetItemNum;
		let targetItemLoader = EntityDataLoader.Ins.getDataLoader({ type: targetItem[0], code: targetItem[1], num: targetItemNum });
		// this._tipsLb.string = i18n`拥有${costItemLoader.name}<color=#ee473d>${costItemLoader.hasNum}个，</color>\n${arg?.tips ?? '升星'}还需要${targetItemLoader.num}个${targetItemLoader.name}`;
		// 调整字体颜色
		this._tipsLb.string = i18n`拥有${costItemLoader.name}${costItemLoader.hasNum}个</color>\n${arg?.tips ?? '升星'}还需要${targetItemLoader.num}个${targetItemLoader.name}`;
		this._costItem.data = { type: EEntityType_Common_Enum.EEntityTypeItem, code: costItemCode, num: costItemLoader.hasNum };
		this._targetItem.loader = targetItemLoader;
		this._optGroup.min = 1;
		this._optGroup.max = costItemLoader.hasNum;
		this._optGroup.num = targetItemNum;
	}

	private _onClickUseBtn(): void {
		if (this._costItemCode && this._targetItemCode) {
			let exchangeNum = this._optGroup.num;
			if (exchangeNum > 0) {
				BagProxy.Ins.UsePropRequest({ code: this._costItemCode, num: exchangeNum, id: this._targetItemCode }, []);
			} else {
				this.close();
			}
		}
	}

	private _bagItemUseCallBack(): void {
		this.close();
	}

	protected onClose(): void {
		super.onClose();
		this._costItemCode = 0;
		this._targetItemCode = 0;
	}
}
