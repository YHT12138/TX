// StorySubLO.ts
// 此代码自动生成,不要手动修改.
// 来源：剧情.xlsx

import { BinaryReader } from "../extension/stream/buffer/BinaryReader";
import { ConfigParserOutVo } from "../core/config/ConfigParserOutVo";
import { LangParser } from "./LangParser";
import { Dictionary } from "../extension/basecore/Dictionary";
export class StorySubLO {
	private static _buffer:BinaryReader;
	private static _count:number;

	private _id:number;
	public get id():number {
		return this._id;
	}
	private _npcName:string;
	public get npcName():string {
		return this._npcName;
	}
	private _content:string;
	public get content():string {
		return this._content;
	}
	private _flipX:number;
	public get flipX():number {
		return this._flipX;
	}
	private _npcUrl:string;
	public get npcUrl():string {
		return this._npcUrl;
	}
	private _quality:number;
	public get quality():number {
		return this._quality;
	}
	private _voice:string;
	public get voice():string {
		return this._voice;
	}

	private static _store:Dictionary<number,StorySubLO> = new Dictionary<number,StorySubLO>();
	public static get store():Dictionary<number,StorySubLO>  {
		this.tryToInit();
		return this._store;
	}

	public static init(buffer:BinaryReader, len:number, count:number) {
		this._buffer = new BinaryReader();
		this._buffer.init(buffer.readBytes(len));
		this._count = count;
	}

	public static parseData(buffer:BinaryReader):StorySubLO {
		let lo = new StorySubLO();
		lo._id = buffer.readInt();
		lo._npcName = LangParser.getConfig(buffer.readString() || "");
		lo._content = LangParser.getConfig(buffer.readString() || "");
		lo._flipX = buffer.readInt();
		lo._npcUrl = buffer.readString() || "";
		lo._quality = buffer.readInt();
		lo._voice = buffer.readString() || "";
		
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
			this._store.add(lo.id,  lo);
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

	public static get(id:number):StorySubLO {
		if (this._store.length > 0)
			return this._store.getValue(id);

		if (this._buffer != null) {
			this.tryToInit();
			return this.get(id);
		}
		
		return null;
	}
}

