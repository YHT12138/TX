// EightDiagramChapterLO.ts
// 此代码自动生成,不要手动修改.
// 来源：次元之阵.xlsx

import { BinaryReader } from "../extension/stream/buffer/BinaryReader";
import { ConfigParserOutVo } from "../core/config/ConfigParserOutVo";
import { Dictionary } from "../extension/basecore/Dictionary";
export class EightDiagramChapterLO {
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
	private _initAtk:number;
	public get initAtk():number {
		return this._initAtk;
	}
	private _initLife:number;
	public get initLife():number {
		return this._initLife;
	}
	private _interval:number;
	public get interval():number {
		return this._interval;
	}
	private _hangUpRewards:string;
	public get hangUpRewards():string {
		return this._hangUpRewards;
	}
	private _showRewards:string;
	public get showRewards():string {
		return this._showRewards;
	}
	private _level:number;
	public get level():number {
		return this._level;
	}
	private _activityType:number;
	public get activityType():number {
		return this._activityType;
	}

	private static _store:Dictionary<number,EightDiagramChapterLO> = new Dictionary<number,EightDiagramChapterLO>();
	public static get store():Dictionary<number,EightDiagramChapterLO>  {
		this.tryToInit();
		return this._store;
	}

	public static init(buffer:BinaryReader, len:number, count:number) {
		this._buffer = new BinaryReader();
		this._buffer.init(buffer.readBytes(len));
		this._count = count;
	}

	public static parseData(buffer:BinaryReader):EightDiagramChapterLO {
		let lo = new EightDiagramChapterLO();
		lo._code = buffer.readInt();
		lo._name = buffer.readString() || "";
		lo._initAtk = buffer.readInt();
		lo._initLife = buffer.readInt();
		lo._interval = buffer.readInt();
		lo._hangUpRewards = buffer.readString() || "";
		lo._showRewards = buffer.readString() || "";
		lo._level = buffer.readInt();
		lo._activityType = buffer.readInt();
		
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

	public static get(id:number):EightDiagramChapterLO {
		if (this._store.length > 0)
			return this._store.getValue(id);

		if (this._buffer != null) {
			this.tryToInit();
			return this.get(id);
		}
		
		return null;
	}
}

