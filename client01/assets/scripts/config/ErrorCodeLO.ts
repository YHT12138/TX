// ErrorCodeLO.ts
// 此代码自动生成,不要手动修改.
// 来源：t_error_code.xlsx

import { BinaryReader } from "../extension/stream/buffer/BinaryReader";
import { ConfigParserOutVo } from "../core/config/ConfigParserOutVo";
import { LangParser } from "./LangParser";
import { Dictionary } from "../extension/basecore/Dictionary";
export class ErrorCodeLO {
	private static _buffer:BinaryReader;
	private static _count:number;

	private _errorCode:number;
	public get errorCode():number {
		return this._errorCode;
	}
	private _errorName:string;
	public get errorName():string {
		return this._errorName;
	}
	private _errorStr:string;
	public get errorStr():string {
		return this._errorStr;
	}
	private _showServerMsg:number;
	public get showServerMsg():number {
		return this._showServerMsg;
	}

	private static _store:Dictionary<number,ErrorCodeLO> = new Dictionary<number,ErrorCodeLO>();
	public static get store():Dictionary<number,ErrorCodeLO>  {
		this.tryToInit();
		return this._store;
	}

	public static init(buffer:BinaryReader, len:number, count:number) {
		this._buffer = new BinaryReader();
		this._buffer.init(buffer.readBytes(len));
		this._count = count;
	}

	public static parseData(buffer:BinaryReader):ErrorCodeLO {
		let lo = new ErrorCodeLO();
		lo._errorCode = buffer.readInt();
		lo._errorName = buffer.readString() || "";
		lo._errorStr = LangParser.getConfig(buffer.readString() || "");
		lo._showServerMsg = buffer.readInt();
		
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
			this._store.add(lo.errorCode,  lo);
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

	public static get(id:number):ErrorCodeLO {
		if (this._store.length > 0)
			return this._store.getValue(id);

		if (this._buffer != null) {
			this.tryToInit();
			return this.get(id);
		}
		
		return null;
	}
}

