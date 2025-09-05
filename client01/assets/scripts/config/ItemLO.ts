// ItemLO.ts
// 此代码自动生成,不要手动修改.
// 来源：物品.xlsx

import { BinaryReader } from "../extension/stream/buffer/BinaryReader";
import { ConfigParserOutVo } from "../core/config/ConfigParserOutVo";
import { LangParser } from "./LangParser";
import { Dictionary } from "../extension/basecore/Dictionary";
export class ItemLO {
	private static _buffer:BinaryReader;
	private static _count:number;

	private _id:number;
	public get id():number {
		return this._id;
	}
	private _name:string;
	public get name():string {
		return this._name;
	}
	private _icon:string;
	public get icon():string {
		return this._icon;
	}
	private _activityCode:number;
	public get activityCode():number {
		return this._activityCode;
	}
	private _sellRewards:string;
	public get sellRewards():string {
		return this._sellRewards;
	}
	private _type:number;
	public get type():number {
		return this._type;
	}
	private _subType:number;
	public get subType():number {
		return this._subType;
	}
	private _useLevel:number;
	public get useLevel():number {
		return this._useLevel;
	}
	private _effect:string;
	public get effect():string {
		return this._effect;
	}
	private _rewardsShow:string;
	public get rewardsShow():string {
		return this._rewardsShow;
	}
	private _color:number;
	public get color():number {
		return this._color;
	}
	private _maxNum:number;
	public get maxNum():number {
		return this._maxNum;
	}
	private _expire:number;
	public get expire():number {
		return this._expire;
	}
	private _useType:number;
	public get useType():number {
		return this._useType;
	}
	private _desc:string;
	public get desc():string {
		return this._desc;
	}
	private _showInPropWarehouse:number;
	public get showInPropWarehouse():number {
		return this._showInPropWarehouse;
	}
	private _indexInPropWarehouse:number;
	public get indexInPropWarehouse():number {
		return this._indexInPropWarehouse;
	}
	private _maxUseOnce:number;
	public get maxUseOnce():number {
		return this._maxUseOnce;
	}
	private _jumpCode:string;
	public get jumpCode():string {
		return this._jumpCode;
	}
	private _moduleId:number;
	public get moduleId():number {
		return this._moduleId;
	}
	private _timeLimitType:number;
	public get timeLimitType():number {
		return this._timeLimitType;
	}
	private _batchType:number;
	public get batchType():number {
		return this._batchType;
	}
	private _goodsId:number;
	public get goodsId():number {
		return this._goodsId;
	}
	private _showType:string;
	public get showType():string {
		return this._showType;
	}

	private static _store:Dictionary<number,ItemLO> = new Dictionary<number,ItemLO>();
	public static get store():Dictionary<number,ItemLO>  {
		this.tryToInit();
		return this._store;
	}

	public static init(buffer:BinaryReader, len:number, count:number) {
		this._buffer = new BinaryReader();
		this._buffer.init(buffer.readBytes(len));
		this._count = count;
	}

	public static parseData(buffer:BinaryReader):ItemLO {
		let lo = new ItemLO();
		lo._id = buffer.readInt();
		lo._name = LangParser.getConfig(buffer.readString() || "");
		lo._icon = buffer.readString() || "";
		lo._activityCode = buffer.readInt();
		lo._sellRewards = buffer.readString() || "";
		lo._type = buffer.readInt();
		lo._subType = buffer.readInt();
		lo._useLevel = buffer.readInt();
		lo._effect = buffer.readString() || "";
		lo._rewardsShow = buffer.readString() || "";
		lo._color = buffer.readInt();
		lo._maxNum = buffer.readInt();
		lo._expire = buffer.readInt();
		lo._useType = buffer.readInt();
		lo._desc = LangParser.getConfig(buffer.readString() || "");
		lo._showInPropWarehouse = buffer.readInt();
		lo._indexInPropWarehouse = buffer.readInt();
		lo._maxUseOnce = buffer.readInt();
		lo._jumpCode = buffer.readString() || "";
		lo._moduleId = buffer.readInt();
		lo._timeLimitType = buffer.readInt();
		lo._batchType = buffer.readInt();
		lo._goodsId = buffer.readInt();
		lo._showType = buffer.readString() || "";
		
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

	public static get(id:number):ItemLO {
		if (this._store.length > 0)
			return this._store.getValue(id);

		if (this._buffer != null) {
			this.tryToInit();
			return this.get(id);
		}
		
		return null;
	}
}

