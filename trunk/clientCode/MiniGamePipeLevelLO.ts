// MiniGamePipeLevelLO.ts
// 此代码自动生成,不要手动修改.
// 来源：游戏厅.xlsx

import { BinaryReader } from "../extension/stream/buffer/BinaryReader";
import { ConfigParserOutVo } from "../core/config/ConfigParserOutVo";
import { List } from "../extension/basecore/List";
export class MiniGamePipeLevelLO {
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
	private _type:number;
	public get type():number {
		return this._type;
	}
	private _angle:number;
	public get angle():number {
		return this._angle;
	}
	private _islock:number;
	public get islock():number {
		return this._islock;
	}
	private _posion:number;
	public get posion():number {
		return this._posion;
	}
	private _correctPos:number;
	public get correctPos():number {
		return this._correctPos;
	}
	private _levelType:number;
	public get levelType():number {
		return this._levelType;
	}

	private static _store:List<MiniGamePipeLevelLO> = new List<MiniGamePipeLevelLO>();
	public static get store():List<MiniGamePipeLevelLO>  {
		this.tryToInit();
		return this._store;
	}

	public static init(buffer:BinaryReader, len:number, count:number) {
		this._buffer = new BinaryReader();
		this._buffer.init(buffer.readBytes(len));
		this._count = count;
	}

	public static parseData(buffer:BinaryReader):MiniGamePipeLevelLO {
		let lo = new MiniGamePipeLevelLO();
		lo._id = buffer.readInt();
		lo._name = buffer.readString() || "";
		lo._type = buffer.readInt();
		lo._angle = buffer.readInt();
		lo._islock = buffer.readInt();
		lo._posion = buffer.readInt();
		lo._correctPos = buffer.readInt();
		lo._levelType = buffer.readInt();
		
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

	public static get(index:number):MiniGamePipeLevelLO {
		if (this._store.length > 0)
			return this._store.get(index);

		if (this._buffer != null) {
			this.tryToInit();
			return this.get(index);
		}
		
		return null;
	}
}

