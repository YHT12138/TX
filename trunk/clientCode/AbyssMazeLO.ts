// AbyssMazeLO.ts
// 此代码自动生成,不要手动修改.
// 来源：深渊迷宫.xlsx

import { BinaryReader } from "../extension/stream/buffer/BinaryReader";
import { ConfigParserOutVo } from "../core/config/ConfigParserOutVo";
import { Dictionary } from "../extension/basecore/Dictionary";
export class AbyssMazeLO {
	private static _buffer:BinaryReader;
	private static _count:number;

	private _layer:number;
	public get layer():number {
		return this._layer;
	}
	private _floor:number;
	public get floor():number {
		return this._floor;
	}
	private _passReward:string;
	public get passReward():string {
		return this._passReward;
	}

	private static _store:Dictionary<number,AbyssMazeLO> = new Dictionary<number,AbyssMazeLO>();
	public static get store():Dictionary<number,AbyssMazeLO>  {
		this.tryToInit();
		return this._store;
	}

	public static init(buffer:BinaryReader, len:number, count:number) {
		this._buffer = new BinaryReader();
		this._buffer.init(buffer.readBytes(len));
		this._count = count;
	}

	public static parseData(buffer:BinaryReader):AbyssMazeLO {
		let lo = new AbyssMazeLO();
		lo._layer = buffer.readInt();
		lo._floor = buffer.readInt();
		lo._passReward = buffer.readString() || "";
		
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
			this._store.add(lo.layer,  lo);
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

	public static get(id:number):AbyssMazeLO {
		if (this._store.length > 0)
			return this._store.getValue(id);

		if (this._buffer != null) {
			this.tryToInit();
			return this.get(id);
		}
		
		return null;
	}
}

