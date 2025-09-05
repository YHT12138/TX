// MiniGameMatch3MapLO.ts
// 此代码自动生成,不要手动修改.
// 来源：游戏厅.xlsx

import { BinaryReader } from "../extension/stream/buffer/BinaryReader";
import { ConfigParserOutVo } from "../core/config/ConfigParserOutVo";
import { Dictionary } from "../extension/basecore/Dictionary";
export class MiniGameMatch3MapLO {
	private static _buffer:BinaryReader;
	private static _count:number;

	private _id:number;
	public get id():number {
		return this._id;
	}
	private _levelId:number;
	public get levelId():number {
		return this._levelId;
	}
	private _x:number;
	public get x():number {
		return this._x;
	}
	private _y:number;
	public get y():number {
		return this._y;
	}
	private _z:number;
	public get z():number {
		return this._z;
	}

	private static _store:Dictionary<number,MiniGameMatch3MapLO> = new Dictionary<number,MiniGameMatch3MapLO>();
	public static get store():Dictionary<number,MiniGameMatch3MapLO>  {
		this.tryToInit();
		return this._store;
	}

	public static init(buffer:BinaryReader, len:number, count:number) {
		this._buffer = new BinaryReader();
		this._buffer.init(buffer.readBytes(len));
		this._count = count;
	}

	public static parseData(buffer:BinaryReader):MiniGameMatch3MapLO {
		let lo = new MiniGameMatch3MapLO();
		lo._id = buffer.readInt();
		lo._levelId = buffer.readInt();
		lo._x = buffer.readNumber();;
		lo._y = buffer.readNumber();;
		lo._z = buffer.readInt();
		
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

	public static get(id:number):MiniGameMatch3MapLO {
		if (this._store.length > 0)
			return this._store.getValue(id);

		if (this._buffer != null) {
			this.tryToInit();
			return this.get(id);
		}
		
		return null;
	}
}

