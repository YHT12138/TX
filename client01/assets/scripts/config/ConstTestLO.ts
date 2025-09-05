// ConstTestLO.ts
// 此代码自动生成,不要手动修改.
// 来源：t_const.xlsx

import { BinaryReader } from "../extension/stream/buffer/BinaryReader";
import { ConfigParserOutVo } from "../core/config/ConfigParserOutVo";
import { Dictionary } from "../extension/basecore/Dictionary";
export class ConstTestLO {
	private static _buffer:BinaryReader;
	private static _count:number;

	private _constName:string;
	public get constName():string {
		return this._constName;
	}
	private _constValue:string;
	public get constValue():string {
		return this._constValue;
	}
	private _constValueEx:number;
	public get constValueEx():number {
		return this._constValueEx;
	}
	private _valueType:number;
	public get valueType():number {
		return this._valueType;
	}

	private static _store:Dictionary<string,ConstTestLO> = new Dictionary<string,ConstTestLO>();
	public static get store():Dictionary<string,ConstTestLO>  {
		this.tryToInit();
		return this._store;
	}

	public static init(buffer:BinaryReader, len:number, count:number) {
		this._buffer = new BinaryReader();
		this._buffer.init(buffer.readBytes(len));
		this._count = count;
	}

	public static parseData(buffer:BinaryReader):ConstTestLO {
		let lo = new ConstTestLO();
		lo._constName = buffer.readString() || "";
		lo._constValue = buffer.readString() || "";
		lo._constValueEx = buffer.readInt();
		lo._valueType = buffer.readInt();
		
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
			this._store.add(lo.constName,  lo);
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

	public static get(id:string):ConstTestLO {
		if (this._store.length > 0)
			return this._store.getValue(id);

		if (this._buffer != null) {
			this.tryToInit();
			return this.get(id);
		}
		
		return null;
	}
}

