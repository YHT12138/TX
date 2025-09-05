import { BaseItem } from "../../../component/ui/item/BaseItem";
import { MultOptGroup } from "../../../component/ui/item/MultOptGroup";
import { MultOptGroupTypes } from "../../../component/ui/item/MultOptGroupTypes";
import { PublicBuyCostLO } from "../../../config/PublicBuyCostLO";
import { PopMgr } from "../../../core/popMessage/PopMgr";
import { ResPathUtils } from "../../../core/utils/ResPathUtils";
import { BasePanel } from "../../../core/view/compoment/BasePanel";
import { RefClass } from "../../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../../extension/components/GameBtn/BtnEventType";
import { MODULE_Common_Enum } from "../../../proxy/proto/CommonProto";
import { ColorCostBtnComponent } from "../component/ColorCostBtnComponent";
import { IEntityData } from "../entites/base/IEntityData";
import { EntityDataLoader } from "../entites/EntityDataLoader";
import { IEntityDataLoader } from "../entites/loader/IEntityDataLoader";

export interface CommonBuyTimesData {
	moduleId: MODULE_Common_Enum; // 当前所属模块ID
	curNum?: number; // 当前次数
	maxNum?: number; // 当前能拥有的最多次数（比如 maxNum=5, 那么即使 maxBuyNum为无限大也只能卖5次）
	hasBuyNum?: number; // 已兑换次数
	maxBuyNum?: number; // 最大兑换次数（受到 maxNum限制）
	buyCB: (num: number) => void;
	tips?: string; // 自定义提示语，使用 %s占位（默认提示语：...兑换一次挑战次数？）
	targetConfig?: { [num: number]: PublicBuyCostLO }; // 可自己构造消耗配置
	itemCfg: IEntityData;
	bottom_tips?: string; // 自定义底部提示语，支持富文本
	fail_buy_tips?: string; // 不可购买时弹出的提示语
}

@RefClass
export class CommonBuyTimesPanel extends BasePanel {
	private _tipsTxt: cc.Label;
	private _targetItem: BaseItem;
	private _numChooseGroup: MultOptGroup;
	private _costBtn: ColorCostBtnComponent;
	private _data: CommonBuyTimesData;
	private targetConfig: { [num: number]: PublicBuyCostLO };
	private resourceInfo: IEntityDataLoader;
	private bottom_tipsTxt: cc.RichText;

	private _curBuyTimes: number;
	private _params: CommonBuyTimesData;
	// 计算后可以兑换的最大次数
	private _canBuyMaxNum: number = 0;

	public constructor() {
		super();
		this.skinName = ResPathUtils.getPrefabPath("view/common/commonBuyTimesSkin");
	}

	public init(root: cc.Node): void {
		super.init(root);
		this._tipsTxt = this.ResBase.getComponent("tipsTxt", cc.Label);
		this._targetItem = this.ResBase.getComponent("targetItem", BaseItem);
		this._numChooseGroup = this.ResBase.getComponent("numChooseGroup", MultOptGroup);
		this._costBtn = this.ResBase.getComponent("costBtn", ColorCostBtnComponent);
		this.bottom_tipsTxt = this.ResBase.getComponent("bottom_tipsTxt", cc.RichText);
	}

	public initRunData() {
		super.initRunData();
		this._canBuyMaxNum = 0;
	}

	protected addEvents(): void {
		super.addEvents();
		this._numChooseGroup.addListener(MultOptGroupTypes.NumberChanged, this._onNumberChanged, this);
		this._costBtn.addListener(BtnEventType.OnTouchTap, this._onCostBtnTap, this);
	}

	protected removeEvents(): void {
		super.removeEvents();
		this._numChooseGroup.removeListener(MultOptGroupTypes.NumberChanged, this._onNumberChanged, this);
		this._costBtn.removeListener(BtnEventType.OnTouchTap, this._onCostBtnTap, this);
	}

	private _onNumberChanged(source: any, args: any[]): void {
		this._setValueTo(args[0]);
	}

	private _perShow(data: CommonBuyTimesData): boolean {
		this._data = data;

		if (data.curNum >= data.maxNum) {
			PopMgr.Ins.show(i18n("次数已达上限"));
			return false;
		}

		this.targetConfig = data.targetConfig;
		if (!this.targetConfig) {
			this.targetConfig = {};
			PublicBuyCostLO.store.forEach((item: PublicBuyCostLO) => {
				if (item.type == data.moduleId) {
					this.targetConfig[item.num] = item;
				}
			});
		}

		if (!this.targetConfig) {
			PopMgr.Ins.show(i18n("无配置"));
			return false;
		}

		this.resourceInfo = this.targetConfig[1].costs.entites.get(0);

		if (data.hasBuyNum < data.maxBuyNum) {
			// 计算实际最大兑换次数
			let num = 0;
			let remaining = this.resourceInfo.hasNum;
			while (true) {
				let quickCal = false;
				let targetItem: PublicBuyCostLO = this.targetConfig[data.hasBuyNum + num + 1];
				if (!targetItem) {
					// 无配置，可以进行快速计算 this.targetConfig从一开始，不需要 xxx.length -1
					targetItem = this.targetConfig[Object.keys(this.targetConfig).length];
					quickCal = true;
				}

				let costNum = targetItem.costs.entites.get(0);
				if (remaining < costNum.num) {
					break;
				}

				let readyToBreak = false;
				if (quickCal) {
					num += Math.floor(remaining / costNum.num);
					readyToBreak = true;
				} else {
					num += 1;
					remaining -= costNum.num;
				}

				if (data.maxBuyNum && data.hasBuyNum + num >= data.maxBuyNum) {
					num = Math.min(data.maxBuyNum - data.hasBuyNum, num);
					readyToBreak = true;
				}

				if (data.maxNum && data.curNum + num == data.maxNum) {
					num = Math.min(data.maxNum - data.curNum, num);
					readyToBreak = true;
				}

				if (readyToBreak) {
					break;
				}
			}
			this._canBuyMaxNum = num;
			return true;
		} else {
			return false;
		}
	}

	public updateView(params: CommonBuyTimesData): void {
		super.updateView(params);
		// if (!this._perShow(params)) {
		// 	this.close();
		// 	return;
		// }
		this._params = params;

		if (params.maxBuyNum == undefined) {
			params.maxBuyNum = Number.MAX_VALUE;
		}

		if (params.hasBuyNum == undefined) {
			params.hasBuyNum = Number.MAX_VALUE;
		}

		this._perShow(params);

		// 顶部 baseitem 和 提示语
		let itemCfg = this._data.itemCfg;
		if (itemCfg) {
			let itemLoader = EntityDataLoader.Ins.getDataLoader(itemCfg);
			this._targetItem.data = { type: itemCfg.type, code: itemCfg.code, num: 1 };
			this._tipsTxt.string = i18n`兑换${itemLoader.name}`;
		} else {
			this._tipsTxt.string = "---";
		}

		// 底部提示语
		this.bottom_tipsTxt.node.active = params.bottom_tips ? true : false;
		this.bottom_tipsTxt.string = params.bottom_tips;

		this._numChooseGroup.min = 1;
		this._numChooseGroup.max = Math.max(this._canBuyMaxNum, 1);
		//要先设定最大最小之后才能正确赋值
		this._numChooseGroup.num = 1;
		this._setValueTo(1);
	}

	private _setValueTo(value: number): void {
		if (value > this._canBuyMaxNum) {
			value = this._canBuyMaxNum;
		}
		if (value < 1) {
			value = 1;
		}
		this._curBuyTimes = value;
		this._updateCostInfo();
	}

	private _updateCostInfo(): void {
		let price = this._calPrice(Number(this._curBuyTimes));
		this._costBtn.label.string = i18n`兑换${this._curBuyTimes}次`;
		this._costBtn.costIcon.source = this.resourceInfo.icon;
		this._costBtn.costNum.string = price.toString();
		this._targetItem.num.string = this._curBuyTimes.toString();
	}

	private _calPrice(num: number): number {
		let price = 0;
		let i = 0;
		while (i < num) {
			let quickCal = false;
			let targetItem = this.targetConfig[this._data.hasBuyNum + i + 1];
			if (!targetItem) {
				targetItem = this.targetConfig[Object.keys(this.targetConfig).length];
				quickCal = true;
			}

			let costNum = targetItem.costs.entites.get(0).num;
			if (quickCal) {
				price += (num - i) * costNum;
				break;
			} else {
				price += costNum;
				i += 1;
			}
		}
		return price;
	}

	private _onCostBtnTap(): void {
		if (!this._data || !this._data.buyCB) {
			return;
		}

		// 计算购买消耗
		let costNum = 0;
		for (let i = 1; i <= this._curBuyTimes; i++) {
			let targetItem: PublicBuyCostLO = this.targetConfig[this._params.hasBuyNum + i + 1];
			if (!targetItem) {
				// 无配置，可以进行快速计算 this.targetConfig从一开始，不需要 xxx.length -1
				targetItem = this.targetConfig[Object.keys(this.targetConfig).length];
			}

			let num = targetItem.costs.entites.get(0).num;
			costNum += num;
		}

		if (this.resourceInfo.hasNum < costNum && this._params.maxBuyNum - this._params.hasBuyNum > 0) {
			PopMgr.Ins.show(i18n("货币不足"));
			return;
		}

		if (this._canBuyMaxNum <= 0) {
			let tipStr = this._params.fail_buy_tips ?? i18n("次数已达上限");
			PopMgr.Ins.show(tipStr);
			return;
		}


        // // 如果用点券即弹窗确认
		// let targetItem = this.targetConfig[Object.keys(this.targetConfig).length];
		// let cost = targetItem.costs.entites.get(0);
        // if (cost.type == EEntityType_Common_Enum.EEntityTypeMoney &&
        //     cost.code == EPropertyType_Property_Enum.EPropertyTypeDiamond) {     // 判断消耗物是点券
        //     let params = {
        //         clickCB: (ret: { type: number }) => {
        //             if (ret.type) {
		// 				this._data.buyCB(this._curBuyTimes);
		// 			}
        //         },
        //         costTips: `兑换？`,
        //         cost: [[cost.type, cost.code, costNum]]
        //     }
        //     UIMgr.Ins.open(CommonTipsDialog, UILayerType.View, params);
        // }
        // else {
		// 	this._data.buyCB(this._curBuyTimes);
		// }

		this._data.buyCB(this._curBuyTimes);
		this.close();
	}
}
