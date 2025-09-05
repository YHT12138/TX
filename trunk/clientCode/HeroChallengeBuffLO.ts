// HeroChallengeBuffLO.ts
// 此代码自动生成,不要手动修改.
// 来源：英雄挑战.xlsx

import { BinaryReader } from "../extension/stream/buffer/BinaryReader";
import { ConfigParserOutVo } from "../core/config/ConfigParserOutVo";
import { Dictionary } from "../extension/basecore/Dictionary";
export class HeroChallengeBuffLO {
	private static _buffer:BinaryReader;
	private static _count:number;

	private _id:number;
	public get id():number {
		return this._id;
	}
	private _attrType:number;
	public get attrType():number {
		return this._attrType;
	}
	private _value:number;
	public get value():number {
		return this._value;
	}
	private _numLimit:number;
	public get numLimit():number {
		return this._numLimit;
	}

	private static _store:Dictionary<number,HeroChallengeBuffLO> = new Dictionary<number,HeroChallengeBuffLO>();
	public static get store():Dictionary<number,HeroChallengeBuffLO>  {
		this.tryToInit();
		return this._store;
	}

	public static init(buffer:BinaryReader, len:number, count:number) {
		this._buffer = new BinaryReader();
		this._buffer.init(buffer.readBytes(len));
		this._count = count;
	}

	public static parseData(buffer:BinaryReader):HeroChallengeBuffLO {
		let lo = new HeroChallengeBuffLO();
		lo._id = buffer.readInt();
		lo._attrType = buffer.readInt();
		lo._value = buffer.readInt();
		lo._numLimit = buffer.readInt();
		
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

	public static get(id:number):HeroChallengeBuffLO {
		if (this._store.length > 0)
			return this._store.getValue(id);

		if (this._buffer != null) {
			this.tryToInit();
			return this.get(id);
		}
		
		return null;
	}
}

