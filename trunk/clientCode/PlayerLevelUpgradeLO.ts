// PlayerLevelUpgradeLO.ts
// 此代码自动生成,不要手动修改.
// 来源：等级.xlsx

import { BinaryReader } from "../extension/stream/buffer/BinaryReader";
import { ConfigParserOutVo } from "../core/config/ConfigParserOutVo";
import { Dictionary } from "../extension/basecore/Dictionary";
export class PlayerLevelUpgradeLO {
	private static _buffer:BinaryReader;
	private static _count:number;

	private _level:number;
	public get level():number {
		return this._level;
	}
	private _exp:number;
	public get exp():number {
		return this._exp;
	}
	private _rewards:string;
	public get rewards():string {
		return this._rewards;
	}

	private static _store:Dictionary<number,PlayerLevelUpgradeLO> = new Dictionary<number,PlayerLevelUpgradeLO>();
	public static get store():Dictionary<number,PlayerLevelUpgradeLO>  {
		this.tryToInit();
		return this._store;
	}

	public static init(buffer:BinaryReader, len:number, count:number) {
		this._buffer = new BinaryReader();
		this._buffer.init(buffer.readBytes(len));
		this._count = count;
	}

	public static parseData(buffer:BinaryReader):PlayerLevelUpgradeLO {
		let lo = new PlayerLevelUpgradeLO();
		lo._level = buffer.readInt();
		lo._exp = buffer.readInt();
		lo._rewards = buffer.readString() || "";
		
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
			this._store.add(lo.level,  lo);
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

	public static get(id:number):PlayerLevelUpgradeLO {
		if (this._store.length > 0)
			return this._store.getValue(id);

		if (this._buffer != null) {
			this.tryToInit();
			return this.get(id);
		}
		
		return null;
	}
}

