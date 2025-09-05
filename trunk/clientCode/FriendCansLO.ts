// FriendCansLO.ts
// 此代码自动生成,不要手动修改.
// 来源：好友.xlsx

import { BinaryReader } from "../extension/stream/buffer/BinaryReader";
import { ConfigParserOutVo } from "../core/config/ConfigParserOutVo";
import { LangParser } from "./LangParser";
import { Dictionary } from "../extension/basecore/Dictionary";
export class FriendCansLO {
	private static _buffer:BinaryReader;
	private static _count:number;

	private _level:number;
	public get level():number {
		return this._level;
	}
	private _weight:number;
	public get weight():number {
		return this._weight;
	}
	private _poolRewards:string;
	public get poolRewards():string {
		return this._poolRewards;
	}
	private _openDts:string;
	public get openDts():string {
		return this._openDts;
	}
	private _quickCap:string;
	public get quickCap():string {
		return this._quickCap;
	}
	private _name:string;
	public get name():string {
		return this._name;
	}
	private _showRewards:string;
	public get showRewards():string {
		return this._showRewards;
	}
	private _icon:string;
	public get icon():string {
		return this._icon;
	}

	private static _store:Dictionary<number,FriendCansLO> = new Dictionary<number,FriendCansLO>();
	public static get store():Dictionary<number,FriendCansLO>  {
		this.tryToInit();
		return this._store;
	}

	public static init(buffer:BinaryReader, len:number, count:number) {
		this._buffer = new BinaryReader();
		this._buffer.init(buffer.readBytes(len));
		this._count = count;
	}

	public static parseData(buffer:BinaryReader):FriendCansLO {
		let lo = new FriendCansLO();
		lo._level = buffer.readInt();
		lo._weight = buffer.readInt();
		lo._poolRewards = buffer.readString() || "";
		lo._openDts = buffer.readString() || "";
		lo._quickCap = buffer.readString() || "";
		lo._name = LangParser.getConfig(buffer.readString() || "");
		lo._showRewards = buffer.readString() || "";
		lo._icon = buffer.readString() || "";
		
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

	public static get(id:number):FriendCansLO {
		if (this._store.length > 0)
			return this._store.getValue(id);

		if (this._buffer != null) {
			this.tryToInit();
			return this.get(id);
		}
		
		return null;
	}
}

