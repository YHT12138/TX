// SummonerFrameLO.ts
// 此代码自动生成,不要手动修改.
// 来源：皮肤.xlsx

import { BinaryReader } from "../extension/stream/buffer/BinaryReader";
import { ConfigParserOutVo } from "../core/config/ConfigParserOutVo";
import { LangParser } from "./LangParser";
import { Dictionary } from "../extension/basecore/Dictionary";
export class SummonerFrameLO {
	private static _buffer:BinaryReader;
	private static _count:number;

	private _code:number;
	public get code():number {
		return this._code;
	}
	private _costs:string;
	public get costs():string {
		return this._costs;
	}
	private _color:number;
	public get color():number {
		return this._color;
	}
	private _jumpModule:number;
	public get jumpModule():number {
		return this._jumpModule;
	}
	private _frameIcon:string;
	public get frameIcon():string {
		return this._frameIcon;
	}
	private _frameSpine:string;
	public get frameSpine():string {
		return this._frameSpine;
	}
	private _spienSource:string;
	public get spienSource():string {
		return this._spienSource;
	}
	private _frameName:string;
	public get frameName():string {
		return this._frameName;
	}
	private _frameShowtime:string;
	public get frameShowtime():string {
		return this._frameShowtime;
	}

	private static _store:Dictionary<number,SummonerFrameLO> = new Dictionary<number,SummonerFrameLO>();
	public static get store():Dictionary<number,SummonerFrameLO>  {
		this.tryToInit();
		return this._store;
	}

	public static init(buffer:BinaryReader, len:number, count:number) {
		this._buffer = new BinaryReader();
		this._buffer.init(buffer.readBytes(len));
		this._count = count;
	}

	public static parseData(buffer:BinaryReader):SummonerFrameLO {
		let lo = new SummonerFrameLO();
		lo._code = buffer.readInt();
		lo._costs = buffer.readString() || "";
		lo._color = buffer.readInt();
		lo._jumpModule = buffer.readInt();
		lo._frameIcon = buffer.readString() || "";
		lo._frameSpine = buffer.readString() || "";
		lo._spienSource = buffer.readString() || "";
		lo._frameName = LangParser.getConfig(buffer.readString() || "");
		lo._frameShowtime = LangParser.getConfig(buffer.readString() || "");
		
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
			this._store.add(lo.code,  lo);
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

	public static get(id:number):SummonerFrameLO {
		if (this._store.length > 0)
			return this._store.getValue(id);

		if (this._buffer != null) {
			this.tryToInit();
			return this.get(id);
		}
		
		return null;
	}
}

