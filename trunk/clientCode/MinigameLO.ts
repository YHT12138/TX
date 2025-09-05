// MinigameLO.ts
// 此代码自动生成,不要手动修改.
// 来源：游戏厅.xlsx

import { BinaryReader } from "../extension/stream/buffer/BinaryReader";
import { ConfigParserOutVo } from "../core/config/ConfigParserOutVo";
import { Json } from "../extension/basecore/Json";
import { Dictionary } from "../extension/basecore/Dictionary";
export class MinigameLO {
	private static _buffer:BinaryReader;
	private static _count:number;

	private _key:number;
	public get key():number {
		return this._key;
	}
	private _type:number;
	public get type():number {
		return this._type;
	}
	private _level:number;
	public get level():number {
		return this._level;
	}
	private _rewards:any;
	public get rewards():any {
		return this._rewards;
	}
	private _nextId:number;
	public get nextId():number {
		return this._nextId;
	}
	private _cardRes:string;
	public get cardRes():string {
		return this._cardRes;
	}

	private static _store:Dictionary<number,MinigameLO> = new Dictionary<number,MinigameLO>();
	public static get store():Dictionary<number,MinigameLO>  {
		this.tryToInit();
		return this._store;
	}

	public static init(buffer:BinaryReader, len:number, count:number) {
		this._buffer = new BinaryReader();
		this._buffer.init(buffer.readBytes(len));
		this._count = count;
	}

	public static parseData(buffer:BinaryReader):MinigameLO {
		let lo = new MinigameLO();
		lo._key = buffer.readInt();
		lo._type = buffer.readInt();
		lo._level = buffer.readInt();
		lo._rewards = Json.parse(buffer.readString());
		lo._nextId = buffer.readInt();
		lo._cardRes = buffer.readString() || "";
		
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
			this._store.add(lo.key,  lo);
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

	public static get(id:number):MinigameLO {
		if (this._store.length > 0)
			return this._store.getValue(id);

		if (this._buffer != null) {
			this.tryToInit();
			return this.get(id);
		}
		
		return null;
	}
}

