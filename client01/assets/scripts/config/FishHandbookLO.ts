// FishHandbookLO.ts
// 此代码自动生成,不要手动修改.
// 来源：钓鱼系统.xlsx

import { BinaryReader } from "../extension/stream/buffer/BinaryReader";
import { ConfigParserOutVo } from "../core/config/ConfigParserOutVo";
import { LangParser } from "./LangParser";
import { Json } from "../extension/basecore/Json";
import { Dictionary } from "../extension/basecore/Dictionary";
export class FishHandbookLO {
	private static _buffer:BinaryReader;
	private static _count:number;

	private _code:number;
	public get code():number {
		return this._code;
	}
	private _name:string;
	public get name():string {
		return this._name;
	}
	private _chapterId:number;
	public get chapterId():number {
		return this._chapterId;
	}
	private _chapterName:string;
	public get chapterName():string {
		return this._chapterName;
	}
	private _chapterPic:string;
	public get chapterPic():string {
		return this._chapterPic;
	}
	private _rewardAttr:any;
	public get rewardAttr():any {
		return this._rewardAttr;
	}
	private _fishCfg:any;
	public get fishCfg():any {
		return this._fishCfg;
	}

	private static _store:Dictionary<number,FishHandbookLO> = new Dictionary<number,FishHandbookLO>();
	public static get store():Dictionary<number,FishHandbookLO>  {
		this.tryToInit();
		return this._store;
	}

	public static init(buffer:BinaryReader, len:number, count:number) {
		this._buffer = new BinaryReader();
		this._buffer.init(buffer.readBytes(len));
		this._count = count;
	}

	public static parseData(buffer:BinaryReader):FishHandbookLO {
		let lo = new FishHandbookLO();
		lo._code = buffer.readInt();
		lo._name = LangParser.getConfig(buffer.readString() || "");
		lo._chapterId = buffer.readInt();
		lo._chapterName = LangParser.getConfig(buffer.readString() || "");
		lo._chapterPic = buffer.readString() || "";
		lo._rewardAttr = Json.parse(buffer.readString());
		lo._fishCfg = Json.parse(buffer.readString());
		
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

	public static get(id:number):FishHandbookLO {
		if (this._store.length > 0)
			return this._store.getValue(id);

		if (this._buffer != null) {
			this.tryToInit();
			return this.get(id);
		}
		
		return null;
	}
}

