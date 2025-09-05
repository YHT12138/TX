// GashaponEntryLO.ts
// 此代码自动生成,不要手动修改.
// 来源：抽卡.xlsx

import { BinaryReader } from "../extension/stream/buffer/BinaryReader";
import { ConfigParserOutVo } from "../core/config/ConfigParserOutVo";
import { LangParser } from "./LangParser";
import { CostList } from "../module/common/entites/base/CostList";
import { Dictionary } from "../extension/basecore/Dictionary";
export class GashaponEntryLO {
	private static _buffer:BinaryReader;
	private static _count:number;

	private _code:number;
	public get code():number {
		return this._code;
	}
	private _type:number;
	public get type():number {
		return this._type;
	}
	private _subType:number;
	public get subType():number {
		return this._subType;
	}
	private _times:number;
	public get times():number {
		return this._times;
	}
	private _name:string;
	public get name():string {
		return this._name;
	}
	private _itemCosts:CostList;
	public get itemCosts():CostList {
		return this._itemCosts;
	}
	private _moneyCosts:CostList;
	public get moneyCosts():CostList {
		return this._moneyCosts;
	}
	private _oridinaryPoolCode:number;
	public get oridinaryPoolCode():number {
		return this._oridinaryPoolCode;
	}
	private _tenPoolCode:number;
	public get tenPoolCode():number {
		return this._tenPoolCode;
	}
	private _luckyNeedNum:number;
	public get luckyNeedNum():number {
		return this._luckyNeedNum;
	}
	private _luckyPoolCode:number;
	public get luckyPoolCode():number {
		return this._luckyPoolCode;
	}

	private static _store:Dictionary<number,GashaponEntryLO> = new Dictionary<number,GashaponEntryLO>();
	public static get store():Dictionary<number,GashaponEntryLO>  {
		this.tryToInit();
		return this._store;
	}

	public static init(buffer:BinaryReader, len:number, count:number) {
		this._buffer = new BinaryReader();
		this._buffer.init(buffer.readBytes(len));
		this._count = count;
	}

	public static parseData(buffer:BinaryReader):GashaponEntryLO {
		let lo = new GashaponEntryLO();
		lo._code = buffer.readInt();
		lo._type = buffer.readInt();
		lo._subType = buffer.readInt();
		lo._times = buffer.readInt();
		lo._name = LangParser.getConfig(buffer.readString() || "");
		lo._itemCosts = CostList.parserData(buffer);
		lo._moneyCosts = CostList.parserData(buffer);
		lo._oridinaryPoolCode = buffer.readInt();
		lo._tenPoolCode = buffer.readInt();
		lo._luckyNeedNum = buffer.readInt();
		lo._luckyPoolCode = buffer.readInt();
		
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
			this._store.add(lo.code,  lo);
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

	public static get(id:number):GashaponEntryLO {
		if (this._store.length > 0)
			return this._store.getValue(id);

		if (this._buffer != null) {
			this.tryToInit();
			return this.get(id);
		}
		
		return null;
	}
}

