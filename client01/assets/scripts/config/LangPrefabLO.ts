// LangPrefabLO.ts
// 此代码自动生成,不要手动修改.
// 来源：lang_sim.xlsx

import { BinaryReader } from "../extension/stream/buffer/BinaryReader";
import { ConfigParserOutVo } from "../core/config/ConfigParserOutVo";
import { Dictionary } from "../extension/basecore/Dictionary";
export class LangPrefabLO {
	private static _buffer:BinaryReader;
	private static _count:number;

	private _key:string;
	public get key():string {
 		return this._key;
	}
	private _value:string;
	public get value():string {
 		return this._value;
	}
	
	private static _store:Dictionary<string,LangPrefabLO> = new Dictionary<string,LangPrefabLO>();
	public static get store():Dictionary<string,LangPrefabLO>  {
 		this.tryToInit();
		return this._store;
	}
	
	public static init(buffer:BinaryReader, len:number, count:number) {
		this._buffer = new BinaryReader();
		this._buffer.init(buffer.readBytes(len));
		this._count = count;
	}

	public static parseData(buffer:BinaryReader):LangPrefabLO {
		let lo = new LangPrefabLO();
		lo._key = buffer.readString() || "";
		lo._value = buffer.readString() || "";
		
		return lo;
	}

	public static parse(buffer:BinaryReader, row:number, leftCount:number, out:ConfigParserOutVo) {
		let count = Math.min(Math.ceil(row / 6), leftCount);
		out.doRow = count * 6;
		out.doCount = count;
		this.parseGroup(buffer, count, leftCount);
	}
	
	private static parseGroup(buffer:BinaryReader, count:number, leftCount:number) {
		for (let i = 0; i < count; i++) {
			let lo = this.parseData(buffer);
			this._store.add(lo.key,  lo);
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
	
	public static get(key:string):LangPrefabLO {
		if (this._store.length > 0)
			return this._store.getValue(key);

		if (this._buffer != null) {
			this.tryToInit();
			return this.get(key);
		}
		
		return null;
	}
}
