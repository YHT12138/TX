// AttributeDescLO.ts
// 此代码自动生成,不要手动修改.
// 来源：属性描述.xlsx

import { BinaryReader } from "../extension/stream/buffer/BinaryReader";
import { ConfigParserOutVo } from "../core/config/ConfigParserOutVo";
import { LangParser } from "./LangParser";
import { Dictionary } from "../extension/basecore/Dictionary";
export class AttributeDescLO {
	private static _buffer:BinaryReader;
	private static _count:number;

	private _type:number;
	public get type():number {
		return this._type;
	}
	private _shortDesc:string;
	public get shortDesc():string {
		return this._shortDesc;
	}
	private _desc:string;
	public get desc():string {
		return this._desc;
	}
	private _isShow:number;
	public get isShow():number {
		return this._isShow;
	}
	private _priority:number;
	public get priority():number {
		return this._priority;
	}
	private _showOffset:number;
	public get showOffset():number {
		return this._showOffset;
	}

	private static _store:Dictionary<number,AttributeDescLO> = new Dictionary<number,AttributeDescLO>();
	public static get store():Dictionary<number,AttributeDescLO>  {
		this.tryToInit();
		return this._store;
	}

	public static init(buffer:BinaryReader, len:number, count:number) {
		this._buffer = new BinaryReader();
		this._buffer.init(buffer.readBytes(len));
		this._count = count;
	}

	public static parseData(buffer:BinaryReader):AttributeDescLO {
		let lo = new AttributeDescLO();
		lo._type = buffer.readInt();
		lo._shortDesc = LangParser.getConfig(buffer.readString() || "");
		lo._desc = LangParser.getConfig(buffer.readString() || "");
		lo._isShow = buffer.readInt();
		lo._priority = buffer.readInt();
		lo._showOffset = buffer.readInt();
		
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

	public static get(id:number):AttributeDescLO {
		if (this._store.length > 0)
			return this._store.getValue(id);

		if (this._buffer != null) {
			this.tryToInit();
			return this.get(id);
		}
		
		return null;
	}
}

