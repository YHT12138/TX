// RefreshShopLO.ts
// 此代码自动生成,不要手动修改.
// 来源：商城.xlsx

import { BinaryReader } from "../extension/stream/buffer/BinaryReader";
import { ConfigParserOutVo } from "../core/config/ConfigParserOutVo";
import { Dictionary } from "../extension/basecore/Dictionary";
export class RefreshShopLO {
	private static _buffer:BinaryReader;
	private static _count:number;

	private _id:number;
	public get id():number {
		return this._id;
	}
	private _grid:number;
	public get grid():number {
		return this._grid;
	}
	private _weight:number;
	public get weight():number {
		return this._weight;
	}
	private _level:number;
	public get level():number {
		return this._level;
	}
	private _hangUpSystem:number;
	public get hangUpSystem():number {
		return this._hangUpSystem;
	}
	private _shopType:number;
	public get shopType():number {
		return this._shopType;
	}
	private _timesLimit:number;
	public get timesLimit():number {
		return this._timesLimit;
	}
	private _activityCodes:string;
	public get activityCodes():string {
		return this._activityCodes;
	}
	private _levelRange:string;
	public get levelRange():string {
		return this._levelRange;
	}
	private _showUnlock:number;
	public get showUnlock():number {
		return this._showUnlock;
	}

	private static _store:Dictionary<number,RefreshShopLO> = new Dictionary<number,RefreshShopLO>();
	public static get store():Dictionary<number,RefreshShopLO>  {
		this.tryToInit();
		return this._store;
	}

	public static init(buffer:BinaryReader, len:number, count:number) {
		this._buffer = new BinaryReader();
		this._buffer.init(buffer.readBytes(len));
		this._count = count;
	}

	public static parseData(buffer:BinaryReader):RefreshShopLO {
		let lo = new RefreshShopLO();
		lo._id = buffer.readInt();
		lo._grid = buffer.readInt();
		lo._weight = buffer.readInt();
		lo._level = buffer.readInt();
		lo._hangUpSystem = buffer.readInt();
		lo._shopType = buffer.readInt();
		lo._timesLimit = buffer.readInt();
		lo._activityCodes = buffer.readString() || "";
		lo._levelRange = buffer.readString() || "";
		lo._showUnlock = buffer.readInt();
		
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

	public static get(id:number):RefreshShopLO {
		if (this._store.length > 0)
			return this._store.getValue(id);

		if (this._buffer != null) {
			this.tryToInit();
			return this.get(id);
		}
		
		return null;
	}
}

