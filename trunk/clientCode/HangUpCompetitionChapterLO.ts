// HangUpCompetitionChapterLO.ts
// 此代码自动生成,不要手动修改.
// 来源：挂机竞速.xlsx

import { BinaryReader } from "../extension/stream/buffer/BinaryReader";
import { ConfigParserOutVo } from "../core/config/ConfigParserOutVo";
import { LangParser } from "./LangParser";
import { Dictionary } from "../extension/basecore/Dictionary";
export class HangUpCompetitionChapterLO {
	private static _buffer:BinaryReader;
	private static _count:number;

	private _id:number;
	public get id():number {
		return this._id;
	}
	private _name:string;
	public get name():string {
		return this._name;
	}
	private _background:string;
	public get background():string {
		return this._background;
	}
	private _img:string;
	public get img():string {
		return this._img;
	}
	private _desc:string;
	public get desc():string {
		return this._desc;
	}

	private static _store:Dictionary<number,HangUpCompetitionChapterLO> = new Dictionary<number,HangUpCompetitionChapterLO>();
	public static get store():Dictionary<number,HangUpCompetitionChapterLO>  {
		this.tryToInit();
		return this._store;
	}

	public static init(buffer:BinaryReader, len:number, count:number) {
		this._buffer = new BinaryReader();
		this._buffer.init(buffer.readBytes(len));
		this._count = count;
	}

	public static parseData(buffer:BinaryReader):HangUpCompetitionChapterLO {
		let lo = new HangUpCompetitionChapterLO();
		lo._id = buffer.readInt();
		lo._name = LangParser.getConfig(buffer.readString() || "");
		lo._background = buffer.readString() || "";
		lo._img = buffer.readString() || "";
		lo._desc = LangParser.getConfig(buffer.readString() || "");
		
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

	public static get(id:number):HangUpCompetitionChapterLO {
		if (this._store.length > 0)
			return this._store.getValue(id);

		if (this._buffer != null) {
			this.tryToInit();
			return this.get(id);
		}
		
		return null;
	}
}

