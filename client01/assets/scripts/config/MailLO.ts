// MailLO.ts
// 此代码自动生成,不要手动修改.
// 来源：邮件.xlsx

import { BinaryReader } from "../extension/stream/buffer/BinaryReader";
import { ConfigParserOutVo } from "../core/config/ConfigParserOutVo";
import { LangParser } from "./LangParser";
import { Dictionary } from "../extension/basecore/Dictionary";
export class MailLO {
	private static _buffer:BinaryReader;
	private static _count:number;

	private _key:number;
	public get key():number {
		return this._key;
	}
	private _theme:string;
	public get theme():string {
		return this._theme;
	}
	private _content:string;
	public get content():string {
		return this._content;
	}
	private _name:string;
	public get name():string {
		return this._name;
	}
	private _platform:string;
	public get platform():string {
		return this._platform;
	}

	private static _store:Dictionary<number,MailLO> = new Dictionary<number,MailLO>();
	public static get store():Dictionary<number,MailLO>  {
		this.tryToInit();
		return this._store;
	}

	public static init(buffer:BinaryReader, len:number, count:number) {
		this._buffer = new BinaryReader();
		this._buffer.init(buffer.readBytes(len));
		this._count = count;
	}

	public static parseData(buffer:BinaryReader):MailLO {
		let lo = new MailLO();
		lo._key = buffer.readInt();
		lo._theme = LangParser.getConfig(buffer.readString() || "");
		lo._content = LangParser.getConfig(buffer.readString() || "");
		lo._name = buffer.readString() || "";
		lo._platform = buffer.readString() || "";
		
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

	public static get(id:number):MailLO {
		if (this._store.length > 0)
			return this._store.getValue(id);

		if (this._buffer != null) {
			this.tryToInit();
			return this.get(id);
		}
		
		return null;
	}
}

