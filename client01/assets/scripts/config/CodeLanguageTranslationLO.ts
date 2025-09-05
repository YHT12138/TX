// CodeLanguageTranslationLO.ts
// 此代码自动生成,不要手动修改.
// 来源：翻译表.xlsx

import { BinaryReader } from "../extension/stream/buffer/BinaryReader";
import { ConfigParserOutVo } from "../core/config/ConfigParserOutVo";
import { LangParser } from "./LangParser";
import { Dictionary } from "../extension/basecore/Dictionary";
export class CodeLanguageTranslationLO {
	private static _buffer:BinaryReader;
	private static _count:number;

	private _key:string;
	public get key():string {
		return this._key;
	}
	private _CN:string;
	public get CN():string {
		return this._CN;
	}
	private _EN:string;
	public get EN():string {
		return this._EN;
	}
	private _TC:string;
	public get TC():string {
		return this._TC;
	}
	private _KR:string;
	public get KR():string {
		return this._KR;
	}
	private _JPN:string;
	public get JPN():string {
		return this._JPN;
	}

	private static _store:Dictionary<string,CodeLanguageTranslationLO> = new Dictionary<string,CodeLanguageTranslationLO>();
	public static get store():Dictionary<string,CodeLanguageTranslationLO>  {
		this.tryToInit();
		return this._store;
	}

	public static init(buffer:BinaryReader, len:number, count:number) {
		this._buffer = new BinaryReader();
		this._buffer.init(buffer.readBytes(len));
		this._count = count;
	}

	public static parseData(buffer:BinaryReader):CodeLanguageTranslationLO {
		let lo = new CodeLanguageTranslationLO();
		lo._key = LangParser.getConfig(buffer.readString() || "");
		lo._CN = LangParser.getConfig(buffer.readString() || "");
		lo._EN = LangParser.getConfig(buffer.readString() || "");
		lo._TC = LangParser.getConfig(buffer.readString() || "");
		lo._KR = LangParser.getConfig(buffer.readString() || "");
		lo._JPN = LangParser.getConfig(buffer.readString() || "");
		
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

	public static get(id:string):CodeLanguageTranslationLO {
		if (this._store.length > 0)
			return this._store.getValue(id);

		if (this._buffer != null) {
			this.tryToInit();
			return this.get(id);
		}
		
		return null;
	}
}

