// GiftLO.ts
// 此代码自动生成,不要手动修改.
// 来源：QQ礼包.xlsx

import { BinaryReader } from "../extension/stream/buffer/BinaryReader";
import { ConfigParserOutVo } from "../core/config/ConfigParserOutVo";
import { LangParser } from "./LangParser";
import { Dictionary } from "../extension/basecore/Dictionary";
export class GiftLO {
	private static _buffer:BinaryReader;
	private static _count:number;

	private _id:number;
	public get id():number {
		return this._id;
	}
	private _type:number;
	public get type():number {
		return this._type;
	}
	private _rewards:string;
	public get rewards():string {
		return this._rewards;
	}
	private _beginTime:string;
	public get beginTime():string {
		return this._beginTime;
	}
	private _endTime:string;
	public get endTime():string {
		return this._endTime;
	}
	private _vipRange:number;
	public get vipRange():number {
		return this._vipRange;
	}
	private _weekDay:number;
	public get weekDay():number {
		return this._weekDay;
	}
	private _qqZoneVip:number;
	public get qqZoneVip():number {
		return this._qqZoneVip;
	}
	private _name:string;
	public get name():string {
		return this._name;
	}

	private static _store:Dictionary<number,GiftLO> = new Dictionary<number,GiftLO>();
	public static get store():Dictionary<number,GiftLO>  {
		this.tryToInit();
		return this._store;
	}

	public static init(buffer:BinaryReader, len:number, count:number) {
		this._buffer = new BinaryReader();
		this._buffer.init(buffer.readBytes(len));
		this._count = count;
	}

	public static parseData(buffer:BinaryReader):GiftLO {
		let lo = new GiftLO();
		lo._id = buffer.readInt();
		lo._type = buffer.readInt();
		lo._rewards = buffer.readString() || "";
		lo._beginTime = buffer.readString() || "";
		lo._endTime = buffer.readString() || "";
		lo._vipRange = buffer.readInt();
		lo._weekDay = buffer.readInt();
		lo._qqZoneVip = buffer.readInt();
		lo._name = LangParser.getConfig(buffer.readString() || "");
		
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

	public static get(id:number):GiftLO {
		if (this._store.length > 0)
			return this._store.getValue(id);

		if (this._buffer != null) {
			this.tryToInit();
			return this.get(id);
		}
		
		return null;
	}
}

