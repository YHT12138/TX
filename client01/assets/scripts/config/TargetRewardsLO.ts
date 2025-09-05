// TargetRewardsLO.ts
// 此代码自动生成,不要手动修改.
// 来源：排行榜.xlsx

import { BinaryReader } from "../extension/stream/buffer/BinaryReader";
import { ConfigParserOutVo } from "../core/config/ConfigParserOutVo";
import { LangParser } from "./LangParser";
import { List } from "../extension/basecore/List";
export class TargetRewardsLO {
	private static _buffer:BinaryReader;
	private static _count:number;

	private _type:number;
	public get type():number {
		return this._type;
	}
	private _key:number;
	public get key():number {
		return this._key;
	}
	private _rewards:string;
	public get rewards():string {
		return this._rewards;
	}
	private _jumpCode:number;
	public get jumpCode():number {
		return this._jumpCode;
	}
	private _desc:string;
	public get desc():string {
		return this._desc;
	}
	private _unit:string;
	public get unit():string {
		return this._unit;
	}
	private _text:string;
	public get text():string {
		return this._text;
	}

	private static _store:List<TargetRewardsLO> = new List<TargetRewardsLO>();
	public static get store():List<TargetRewardsLO>  {
		this.tryToInit();
		return this._store;
	}

	public static init(buffer:BinaryReader, len:number, count:number) {
		this._buffer = new BinaryReader();
		this._buffer.init(buffer.readBytes(len));
		this._count = count;
	}

	public static parseData(buffer:BinaryReader):TargetRewardsLO {
		let lo = new TargetRewardsLO();
		lo._type = buffer.readInt();
		lo._key = buffer.readInt();
		lo._rewards = buffer.readString() || "";
		lo._jumpCode = buffer.readInt();
		lo._desc = LangParser.getConfig(buffer.readString() || "");
		lo._unit = LangParser.getConfig(buffer.readString() || "");
		lo._text = LangParser.getConfig(buffer.readString() || "");
		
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

	public static get(index:number):TargetRewardsLO {
		if (this._store.length > 0)
			return this._store.get(index);

		if (this._buffer != null) {
			this.tryToInit();
			return this.get(index);
		}
		
		return null;
	}
}

