// ShopWorkLO.ts
// 此代码自动生成,不要手动修改.
// 来源：商城.xlsx

import { BinaryReader } from "../extension/stream/buffer/BinaryReader";
import { ConfigParserOutVo } from "../core/config/ConfigParserOutVo";
import { LangParser } from "./LangParser";
import { Dictionary } from "../extension/basecore/Dictionary";
export class ShopWorkLO {
	private static _buffer:BinaryReader;
	private static _count:number;

	private _shopType:number;
	public get shopType():number {
		return this._shopType;
	}
	private _workType:number;
	public get workType():number {
		return this._workType;
	}
	private _initFreeRefreshTimes:number;
	public get initFreeRefreshTimes():number {
		return this._initFreeRefreshTimes;
	}
	private _maxFreeRefreshTimes:number;
	public get maxFreeRefreshTimes():number {
		return this._maxFreeRefreshTimes;
	}
	private _reFreeRefreshTimesCD:number;
	public get reFreeRefreshTimesCD():number {
		return this._reFreeRefreshTimesCD;
	}
	private _maxADRefreshTimes:number;
	public get maxADRefreshTimes():number {
		return this._maxADRefreshTimes;
	}
	private _shopName:string;
	public get shopName():string {
		return this._shopName;
	}
	private _moduleType:number;
	public get moduleType():number {
		return this._moduleType;
	}
	private _autoRefreshTimesCD:number;
	public get autoRefreshTimesCD():number {
		return this._autoRefreshTimesCD;
	}

	private static _store:Dictionary<number,ShopWorkLO> = new Dictionary<number,ShopWorkLO>();
	public static get store():Dictionary<number,ShopWorkLO>  {
		this.tryToInit();
		return this._store;
	}

	public static init(buffer:BinaryReader, len:number, count:number) {
		this._buffer = new BinaryReader();
		this._buffer.init(buffer.readBytes(len));
		this._count = count;
	}

	public static parseData(buffer:BinaryReader):ShopWorkLO {
		let lo = new ShopWorkLO();
		lo._shopType = buffer.readInt();
		lo._workType = buffer.readInt();
		lo._initFreeRefreshTimes = buffer.readInt();
		lo._maxFreeRefreshTimes = buffer.readInt();
		lo._reFreeRefreshTimesCD = buffer.readInt();
		lo._maxADRefreshTimes = buffer.readInt();
		lo._shopName = LangParser.getConfig(buffer.readString() || "");
		lo._moduleType = buffer.readInt();
		lo._autoRefreshTimesCD = buffer.readInt();
		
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
			this._store.add(lo.shopType,  lo);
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

	public static get(id:number):ShopWorkLO {
		if (this._store.length > 0)
			return this._store.getValue(id);

		if (this._buffer != null) {
			this.tryToInit();
			return this.get(id);
		}
		
		return null;
	}
}

