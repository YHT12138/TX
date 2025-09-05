// FishingExpLO.ts
// 此代码自动生成,不要手动修改.
// 来源：钓鱼系统.xlsx

import { BinaryReader } from "../extension/stream/buffer/BinaryReader";
import { ConfigParserOutVo } from "../core/config/ConfigParserOutVo";
import { LangParser } from "./LangParser";
import { Json } from "../extension/basecore/Json";
import { Dictionary } from "../extension/basecore/Dictionary";
export class FishingExpLO {
	private static _buffer:BinaryReader;
	private static _count:number;

	private _level:number;
	public get level():number {
		return this._level;
	}
	private _name:string;
	public get name():string {
		return this._name;
	}
	private _exp:number;
	public get exp():number {
		return this._exp;
	}
	private _attr:any;
	public get attr():any {
		return this._attr;
	}
	private _taskList:string;
	public get taskList():string {
		return this._taskList;
	}
	private _nextUnlockTask:string;
	public get nextUnlockTask():string {
		return this._nextUnlockTask;
	}

	private static _store:Dictionary<number,FishingExpLO> = new Dictionary<number,FishingExpLO>();
	public static get store():Dictionary<number,FishingExpLO>  {
		this.tryToInit();
		return this._store;
	}

	public static init(buffer:BinaryReader, len:number, count:number) {
		this._buffer = new BinaryReader();
		this._buffer.init(buffer.readBytes(len));
		this._count = count;
	}

	public static parseData(buffer:BinaryReader):FishingExpLO {
		let lo = new FishingExpLO();
		lo._level = buffer.readInt();
		lo._name = LangParser.getConfig(buffer.readString() || "");
		lo._exp = buffer.readInt();
		lo._attr = Json.parse(buffer.readString());
		lo._taskList = buffer.readString() || "";
		lo._nextUnlockTask = buffer.readString() || "";
		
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

	public static get(id:number):FishingExpLO {
		if (this._store.length > 0)
			return this._store.getValue(id);

		if (this._buffer != null) {
			this.tryToInit();
			return this.get(id);
		}
		
		return null;
	}
}

