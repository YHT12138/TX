// FishRandomOrderLO.ts
// 此代码自动生成,不要手动修改.
// 来源：钓鱼系统.xlsx

import { BinaryReader } from "../extension/stream/buffer/BinaryReader";
import { ConfigParserOutVo } from "../core/config/ConfigParserOutVo";
import { List } from "../extension/basecore/List";
export class FishRandomOrderLO {
	private static _buffer:BinaryReader;
	private static _count:number;

	private _taskCode:number;
	public get taskCode():number {
		return this._taskCode;
	}
	private _weight:number;
	public get weight():number {
		return this._weight;
	}
	private _star:number;
	public get star():number {
		return this._star;
	}

	private static _store:List<FishRandomOrderLO> = new List<FishRandomOrderLO>();
	public static get store():List<FishRandomOrderLO>  {
		this.tryToInit();
		return this._store;
	}

	public static init(buffer:BinaryReader, len:number, count:number) {
		this._buffer = new BinaryReader();
		this._buffer.init(buffer.readBytes(len));
		this._count = count;
	}

	public static parseData(buffer:BinaryReader):FishRandomOrderLO {
		let lo = new FishRandomOrderLO();
		lo._taskCode = buffer.readInt();
		lo._weight = buffer.readInt();
		lo._star = buffer.readInt();
		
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
			this._store.add(lo);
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

	public static get(index:number):FishRandomOrderLO {
		if (this._store.length > 0)
			return this._store.get(index);

		if (this._buffer != null) {
			this.tryToInit();
			return this.get(index);
		}
		
		return null;
	}
}

