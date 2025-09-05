// MagicalArtifactUpgradeLO.ts
// 此代码自动生成,不要手动修改.
// 来源：神器.xlsx

import { BinaryReader } from "../extension/stream/buffer/BinaryReader";
import { ConfigParserOutVo } from "../core/config/ConfigParserOutVo";
import { List } from "../extension/basecore/List";
export class MagicalArtifactUpgradeLO {
	private static _buffer:BinaryReader;
	private static _count:number;

	private _code:number;
	public get code():number {
		return this._code;
	}
	private _level:number;
	public get level():number {
		return this._level;
	}
	private _costs:string;
	public get costs():string {
		return this._costs;
	}
	private _attr:string;
	public get attr():string {
		return this._attr;
	}

	private static _store:List<MagicalArtifactUpgradeLO> = new List<MagicalArtifactUpgradeLO>();
	public static get store():List<MagicalArtifactUpgradeLO>  {
		this.tryToInit();
		return this._store;
	}

	public static init(buffer:BinaryReader, len:number, count:number) {
		this._buffer = new BinaryReader();
		this._buffer.init(buffer.readBytes(len));
		this._count = count;
	}

	public static parseData(buffer:BinaryReader):MagicalArtifactUpgradeLO {
		let lo = new MagicalArtifactUpgradeLO();
		lo._code = buffer.readInt();
		lo._level = buffer.readInt();
		lo._costs = buffer.readString() || "";
		lo._attr = buffer.readString() || "";
		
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

	public static get(index:number):MagicalArtifactUpgradeLO {
		if (this._store.length > 0)
			return this._store.get(index);

		if (this._buffer != null) {
			this.tryToInit();
			return this.get(index);
		}
		
		return null;
	}
}

