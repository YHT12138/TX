// VoidDungeonCreepLO.ts
// 此代码自动生成,不要手动修改.
// 来源：虚空英雄活动副本.xlsx

import { BinaryReader } from "../extension/stream/buffer/BinaryReader";
import { ConfigParserOutVo } from "../core/config/ConfigParserOutVo";
import { Dictionary } from "../extension/basecore/Dictionary";
export class VoidDungeonCreepLO {
	private static _buffer:BinaryReader;
	private static _count:number;

	private _id:number;
	public get id():number {
		return this._id;
	}
	private _code:number;
	public get code():number {
		return this._code;
	}
	private _level:number;
	public get level():number {
		return this._level;
	}
	private _awakeLevel:number;
	public get awakeLevel():number {
		return this._awakeLevel;
	}
	private _equipments:string;
	public get equipments():string {
		return this._equipments;
	}
	private _toy:number;
	public get toy():number {
		return this._toy;
	}

	private static _store:Dictionary<number,VoidDungeonCreepLO> = new Dictionary<number,VoidDungeonCreepLO>();
	public static get store():Dictionary<number,VoidDungeonCreepLO>  {
		this.tryToInit();
		return this._store;
	}

	public static init(buffer:BinaryReader, len:number, count:number) {
		this._buffer = new BinaryReader();
		this._buffer.init(buffer.readBytes(len));
		this._count = count;
	}

	public static parseData(buffer:BinaryReader):VoidDungeonCreepLO {
		let lo = new VoidDungeonCreepLO();
		lo._id = buffer.readInt();
		lo._code = buffer.readInt();
		lo._level = buffer.readInt();
		lo._awakeLevel = buffer.readInt();
		lo._equipments = buffer.readString() || "";
		lo._toy = buffer.readInt();
		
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

	public static get(id:number):VoidDungeonCreepLO {
		if (this._store.length > 0)
			return this._store.getValue(id);

		if (this._buffer != null) {
			this.tryToInit();
			return this.get(id);
		}
		
		return null;
	}
}

