// BuffResLO.ts
// 此代码自动生成,不要手动修改.
// 来源：技能.xlsx

import { BinaryReader } from "../extension/stream/buffer/BinaryReader";
import { ConfigParserOutVo } from "../core/config/ConfigParserOutVo";
import { LangParser } from "./LangParser";
import { Json } from "../extension/basecore/Json";
import { Dictionary } from "../extension/basecore/Dictionary";
export class BuffResLO {
	private static _buffer:BinaryReader;
	private static _count:number;

	private _type:number;
	public get type():number {
		return this._type;
	}
	private _icon:string;
	public get icon():string {
		return this._icon;
	}
	private _modelId:string;
	public get modelId():string {
		return this._modelId;
	}
	private _effectPosition:number;
	public get effectPosition():number {
		return this._effectPosition;
	}
	private _jumpName:string;
	public get jumpName():string {
		return this._jumpName;
	}
	private _effectlayer:number;
	public get effectlayer():number {
		return this._effectlayer;
	}
	private _derma:any;
	public get derma():any {
		return this._derma;
	}

	private static _store:Dictionary<number,BuffResLO> = new Dictionary<number,BuffResLO>();
	public static get store():Dictionary<number,BuffResLO>  {
		this.tryToInit();
		return this._store;
	}

	public static init(buffer:BinaryReader, len:number, count:number) {
		this._buffer = new BinaryReader();
		this._buffer.init(buffer.readBytes(len));
		this._count = count;
	}

	public static parseData(buffer:BinaryReader):BuffResLO {
		let lo = new BuffResLO();
		lo._type = buffer.readInt();
		lo._icon = buffer.readString() || "";
		lo._modelId = buffer.readString() || "";
		lo._effectPosition = buffer.readInt();
		lo._jumpName = LangParser.getConfig(buffer.readString() || "");
		lo._effectlayer = buffer.readInt();
		lo._derma = Json.parse(buffer.readString());
		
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
			this._store.add(lo.type,  lo);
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

	public static get(id:number):BuffResLO {
		if (this._store.length > 0)
			return this._store.getValue(id);

		if (this._buffer != null) {
			this.tryToInit();
			return this.get(id);
		}
		
		return null;
	}
}

