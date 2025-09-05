// GuildLevelUpgradeLO.ts
// 此代码自动生成,不要手动修改.
// 来源：公会.xlsx

import { BinaryReader } from "../extension/stream/buffer/BinaryReader";
import { ConfigParserOutVo } from "../core/config/ConfigParserOutVo";
import { Dictionary } from "../extension/basecore/Dictionary";
export class GuildLevelUpgradeLO {
	private static _buffer:BinaryReader;
	private static _count:number;

	private _level:number;
	public get level():number {
		return this._level;
	}
	private _mLimit:number;
	public get mLimit():number {
		return this._mLimit;
	}
	private _vpLimit:number;
	public get vpLimit():number {
		return this._vpLimit;
	}
	private _presbyterLimit:number;
	public get presbyterLimit():number {
		return this._presbyterLimit;
	}
	private _maxFund:number;
	public get maxFund():number {
		return this._maxFund;
	}
	private _desc:string;
	public get desc():string {
		return this._desc;
	}
	private _exp:number;
	public get exp():number {
		return this._exp;
	}
	private _applyLimit:number;
	public get applyLimit():number {
		return this._applyLimit;
	}
	private _attr:string;
	public get attr():string {
		return this._attr;
	}

	private static _store:Dictionary<number,GuildLevelUpgradeLO> = new Dictionary<number,GuildLevelUpgradeLO>();
	public static get store():Dictionary<number,GuildLevelUpgradeLO>  {
		this.tryToInit();
		return this._store;
	}

	public static init(buffer:BinaryReader, len:number, count:number) {
		this._buffer = new BinaryReader();
		this._buffer.init(buffer.readBytes(len));
		this._count = count;
	}

	public static parseData(buffer:BinaryReader):GuildLevelUpgradeLO {
		let lo = new GuildLevelUpgradeLO();
		lo._level = buffer.readInt();
		lo._mLimit = buffer.readInt();
		lo._vpLimit = buffer.readInt();
		lo._presbyterLimit = buffer.readInt();
		lo._maxFund = buffer.readInt();
		lo._desc = buffer.readString() || "";
		lo._exp = buffer.readInt();
		lo._applyLimit = buffer.readInt();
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

	public static get(id:number):GuildLevelUpgradeLO {
		if (this._store.length > 0)
			return this._store.getValue(id);

		if (this._buffer != null) {
			this.tryToInit();
			return this.get(id);
		}
		
		return null;
	}
}

