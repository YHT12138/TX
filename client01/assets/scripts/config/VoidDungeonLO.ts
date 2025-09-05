// VoidDungeonLO.ts
// 此代码自动生成,不要手动修改.
// 来源：虚空英雄活动副本.xlsx

import { BinaryReader } from "../extension/stream/buffer/BinaryReader";
import { ConfigParserOutVo } from "../core/config/ConfigParserOutVo";
import { Dictionary } from "../extension/basecore/Dictionary";
export class VoidDungeonLO {
	private static _buffer:BinaryReader;
	private static _count:number;

	private _id:number;
	public get id():number {
		return this._id;
	}
	private _heroesPool:string;
	public get heroesPool():string {
		return this._heroesPool;
	}
	private _creepsPool:string;
	public get creepsPool():string {
		return this._creepsPool;
	}
	private _type:number;
	public get type():number {
		return this._type;
	}
	private _rewards:string;
	public get rewards():string {
		return this._rewards;
	}
	private _openTime:number;
	public get openTime():number {
		return this._openTime;
	}
	private _voidHeroid:number;
	public get voidHeroid():number {
		return this._voidHeroid;
	}

	private static _store:Dictionary<number,VoidDungeonLO> = new Dictionary<number,VoidDungeonLO>();
	public static get store():Dictionary<number,VoidDungeonLO>  {
		this.tryToInit();
		return this._store;
	}

	public static init(buffer:BinaryReader, len:number, count:number) {
		this._buffer = new BinaryReader();
		this._buffer.init(buffer.readBytes(len));
		this._count = count;
	}

	public static parseData(buffer:BinaryReader):VoidDungeonLO {
		let lo = new VoidDungeonLO();
		lo._id = buffer.readInt();
		lo._heroesPool = buffer.readString() || "";
		lo._creepsPool = buffer.readString() || "";
		lo._type = buffer.readInt();
		lo._rewards = buffer.readString() || "";
		lo._openTime = buffer.readInt();
		lo._voidHeroid = buffer.readInt();
		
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

	public static get(id:number):VoidDungeonLO {
		if (this._store.length > 0)
			return this._store.getValue(id);

		if (this._buffer != null) {
			this.tryToInit();
			return this.get(id);
		}
		
		return null;
	}
}

