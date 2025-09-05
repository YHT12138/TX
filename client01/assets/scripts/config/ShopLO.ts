// ShopLO.ts
// 此代码自动生成,不要手动修改.
// 来源：商城.xlsx

import { BinaryReader } from "../extension/stream/buffer/BinaryReader";
import { ConfigParserOutVo } from "../core/config/ConfigParserOutVo";
import { LangParser } from "./LangParser";
import { RewardList } from "../module/common/entites/base/RewardList";
import { CostList } from "../module/common/entites/base/CostList";
import { List } from "../extension/basecore/List";
import { Dictionary } from "../extension/basecore/Dictionary";
export class ShopLO {
	private static _buffer:BinaryReader;
	private static _count:number;

	private _id:number;
	public get id():number {
		return this._id;
	}
	private _type:number;
	public get type():number {
		return this._type;
	}
	private _subType:number;
	public get subType():number {
		return this._subType;
	}
	private _name:string;
	public get name():string {
		return this._name;
	}
	private _reward:RewardList;
	public get reward():RewardList {
		return this._reward;
	}
	private _costs:CostList;
	public get costs():CostList {
		return this._costs;
	}
	private _wholeLifeCosts:CostList;
	public get wholeLifeCosts():CostList {
		return this._wholeLifeCosts;
	}
	private _unlock:List<number>;
	public get unlock():List<number> {
		return this._unlock;
	}
	private _displayPriority:number;
	public get displayPriority():number {
		return this._displayPriority;
	}
	private _limit:List<number>;
	public get limit():List<number> {
		return this._limit;
	}
	private _discountDisplay:number;
	public get discountDisplay():number {
		return this._discountDisplay;
	}
	private _wholeLifeDiscountDisplay:number;
	public get wholeLifeDiscountDisplay():number {
		return this._wholeLifeDiscountDisplay;
	}
	private _batchBuy:number;
	public get batchBuy():number {
		return this._batchBuy;
	}
	private _isUseNow:number;
	public get isUseNow():number {
		return this._isUseNow;
	}
	private _discount:List<number>;
	public get discount():List<number> {
		return this._discount;
	}
	private _discountReview:number;
	public get discountReview():number {
		return this._discountReview;
	}
	private _wholeLifeDiscountReview:number;
	public get wholeLifeDiscountReview():number {
		return this._wholeLifeDiscountReview;
	}
	private _isRadio:number;
	public get isRadio():number {
		return this._isRadio;
	}
	private _isPopup:number;
	public get isPopup():number {
		return this._isPopup;
	}
	private _targetRewards:number;
	public get targetRewards():number {
		return this._targetRewards;
	}
	private _isSpecial:number;
	public get isSpecial():number {
		return this._isSpecial;
	}

	private static _store:Dictionary<number,ShopLO> = new Dictionary<number,ShopLO>();
	public static get store():Dictionary<number,ShopLO>  {
		this.tryToInit();
		return this._store;
	}

	public static init(buffer:BinaryReader, len:number, count:number) {
		this._buffer = new BinaryReader();
		this._buffer.init(buffer.readBytes(len));
		this._count = count;
	}

	public static parseData(buffer:BinaryReader):ShopLO {
		let lo = new ShopLO();
		lo._id = buffer.readInt();
		lo._type = buffer.readInt();
		lo._subType = buffer.readInt();
		lo._name = LangParser.getConfig(buffer.readString() || "");
		lo._reward = RewardList.parserData(buffer);
		lo._costs = CostList.parserData(buffer);
		lo._wholeLifeCosts = CostList.parserData(buffer);
		let valueData_1:List<number>;
		let valueData_1_len = buffer.readInt();
		if (valueData_1_len > 0) {
			valueData_1 = new List<number>();
			for (let i_1 = 0; i_1 < valueData_1_len; i_1++) {
				valueData_1.add(buffer.readInt());
			}
			valueData_1.setReadonly(true);
		}
		lo._unlock = valueData_1;
		lo._displayPriority = buffer.readInt();
		let valueData_2:List<number>;
		let valueData_2_len = buffer.readInt();
		if (valueData_2_len > 0) {
			valueData_2 = new List<number>();
			for (let i_2 = 0; i_2 < valueData_2_len; i_2++) {
				valueData_2.add(buffer.readInt());
			}
			valueData_2.setReadonly(true);
		}
		lo._limit = valueData_2;
		lo._discountDisplay = buffer.readInt();
		lo._wholeLifeDiscountDisplay = buffer.readInt();
		lo._batchBuy = buffer.readInt();
		lo._isUseNow = buffer.readInt();
		let valueData_3:List<number>;
		let valueData_3_len = buffer.readInt();
		if (valueData_3_len > 0) {
			valueData_3 = new List<number>();
			for (let i_3 = 0; i_3 < valueData_3_len; i_3++) {
				valueData_3.add(buffer.readInt());
			}
			valueData_3.setReadonly(true);
		}
		lo._discount = valueData_3;
		lo._discountReview = buffer.readInt();
		lo._wholeLifeDiscountReview = buffer.readInt();
		lo._isRadio = buffer.readInt();
		lo._isPopup = buffer.readInt();
		lo._targetRewards = buffer.readInt();
		lo._isSpecial = buffer.readInt();
		
		return lo;
	}

	public static parse(buffer:BinaryReader, row:number, leftCount:number, out:ConfigParserOutVo) {
		let count = Math.min(Math.ceil(row / 29), leftCount);
		out.doRow = count * 29;
		out.doCount = count;
		this.parseGroup(buffer, count, leftCount);
	}

	private static parseGroup(buffer:BinaryReader, count:number, leftCount:number) {
		for (let i = 0; i < count; i++) {
			let lo = this.parseData(buffer);
			this._store.add(lo.id,  lo);
		}
		if (leftCount == count) {
			this._store.setReadonly(true);
		}
	}

	private static tryToInit() {
		if (this._buffer != null) {
			this.parseGroup(this._buffer, this._count, this._count);
			delete this._buffer;
			delete this._count;
		}
	}

	public static get(id:number):ShopLO {
		if (this._store.length > 0)
			return this._store.getValue(id);

		if (this._buffer != null) {
			this.tryToInit();
			return this.get(id);
		}
		
		return null;
	}
}

