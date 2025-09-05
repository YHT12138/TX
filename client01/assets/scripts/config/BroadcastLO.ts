// BroadcastLO.ts
// 此代码自动生成,不要手动修改.
// 来源：广播.xlsx

import { BinaryReader } from "../extension/stream/buffer/BinaryReader";
import { ConfigParserOutVo } from "../core/config/ConfigParserOutVo";
import { LangParser } from "./LangParser";
import { List } from "../extension/basecore/List";
export class BroadcastLO {
	private static _buffer:BinaryReader;
	private static _count:number;

	private _type:number;
	public get type():number {
		return this._type;
	}
	private _level:number;
	public get level():number {
		return this._level;
	}
	private _priority:number;
	public get priority():number {
		return this._priority;
	}
	private _content:string;
	public get content():string {
		return this._content;
	}
	private _param:string;
	public get param():string {
		return this._param;
	}
	private _isOpen:number;
	public get isOpen():number {
		return this._isOpen;
	}
	private _show:number;
	public get show():number {
		return this._show;
	}
	private _condition:string;
	public get condition():string {
		return this._condition;
	}
	private _isRanomd:number;
	public get isRanomd():number {
		return this._isRanomd;
	}
	private _channel:string;
	public get channel():string {
		return this._channel;
	}
	private _colorOffect:string;
	public get colorOffect():string {
		return this._colorOffect;
	}

	private static _store:List<BroadcastLO> = new List<BroadcastLO>();
	public static get store():List<BroadcastLO>  {
		this.tryToInit();
		return this._store;
	}

	public static init(buffer:BinaryReader, len:number, count:number) {
		this._buffer = new BinaryReader();
		this._buffer.init(buffer.readBytes(len));
		this._count = count;
	}

	public static parseData(buffer:BinaryReader):BroadcastLO {
		let lo = new BroadcastLO();
		lo._type = buffer.readInt();
		lo._level = buffer.readInt();
		lo._priority = buffer.readInt();
		lo._content = LangParser.getConfig(buffer.readString() || "");
		lo._param = buffer.readString() || "";
		lo._isOpen = buffer.readInt();
		lo._show = buffer.readInt();
		lo._condition = buffer.readString() || "";
		lo._isRanomd = buffer.readInt();
		lo._channel = buffer.readString() || "";
		lo._colorOffect = buffer.readString() || "";
		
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

	public static get(index:number):BroadcastLO {
		if (this._store.length > 0)
			return this._store.get(index);

		if (this._buffer != null) {
			this.tryToInit();
			return this.get(index);
		}
		
		return null;
	}
}

