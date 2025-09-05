// EightDiagramStageLO.ts
// 此代码自动生成,不要手动修改.
// 来源：次元之阵.xlsx

import { BinaryReader } from "../extension/stream/buffer/BinaryReader";
import { ConfigParserOutVo } from "../core/config/ConfigParserOutVo";
import { Dictionary } from "../extension/basecore/Dictionary";
export class EightDiagramStageLO {
	private static _buffer:BinaryReader;
	private static _count:number;

	private _code:number;
	public get code():number {
		return this._code;
	}
	private _chapterCode:number;
	public get chapterCode():number {
		return this._chapterCode;
	}
	private _layer:number;
	public get layer():number {
		return this._layer;
	}
	private _long:number;
	public get long():number {
		return this._long;
	}
	private _wide:number;
	public get wide():number {
		return this._wide;
	}
	private _perfectRewards:string;
	public get perfectRewards():string {
		return this._perfectRewards;
	}
	private _isBoss:number;
	public get isBoss():number {
		return this._isBoss;
	}
	private _activityType:number;
	public get activityType():number {
		return this._activityType;
	}
	private _events:string;
	public get events():string {
		return this._events;
	}
	private _keyEvents:string;
	public get keyEvents():string {
		return this._keyEvents;
	}

	private static _store:Dictionary<number,EightDiagramStageLO> = new Dictionary<number,EightDiagramStageLO>();
	public static get store():Dictionary<number,EightDiagramStageLO>  {
		this.tryToInit();
		return this._store;
	}

	public static init(buffer:BinaryReader, len:number, count:number) {
		this._buffer = new BinaryReader();
		this._buffer.init(buffer.readBytes(len));
		this._count = count;
	}

	public static parseData(buffer:BinaryReader):EightDiagramStageLO {
		let lo = new EightDiagramStageLO();
		lo._code = buffer.readInt();
		lo._chapterCode = buffer.readInt();
		lo._layer = buffer.readInt();
		lo._long = buffer.readInt();
		lo._wide = buffer.readInt();
		lo._perfectRewards = buffer.readString() || "";
		lo._isBoss = buffer.readInt();
		lo._activityType = buffer.readInt();
		lo._events = buffer.readString() || "";
		lo._keyEvents = buffer.readString() || "";
		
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

	public static get(id:number):EightDiagramStageLO {
		if (this._store.length > 0)
			return this._store.getValue(id);

		if (this._buffer != null) {
			this.tryToInit();
			return this.get(id);
		}
		
		return null;
	}
}

