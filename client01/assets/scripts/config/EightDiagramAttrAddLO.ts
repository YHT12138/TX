// EightDiagramAttrAddLO.ts
// 此代码自动生成,不要手动修改.
// 来源：次元之阵.xlsx

import { BinaryReader } from "../extension/stream/buffer/BinaryReader";
import { ConfigParserOutVo } from "../core/config/ConfigParserOutVo";
import { List } from "../extension/basecore/List";
export class EightDiagramAttrAddLO {
	private static _buffer:BinaryReader;
	private static _count:number;

	private _fightCap:string;
	public get fightCap():string {
		return this._fightCap;
	}
	private _atk:number;
	public get atk():number {
		return this._atk;
	}
	private _life:number;
	public get life():number {
		return this._life;
	}
	private _activityType:number;
	public get activityType():number {
		return this._activityType;
	}
	private _desc:string;
	public get desc():string {
		return this._desc;
	}

	private static _store:List<EightDiagramAttrAddLO> = new List<EightDiagramAttrAddLO>();
	public static get store():List<EightDiagramAttrAddLO>  {
		this.tryToInit();
		return this._store;
	}

	public static init(buffer:BinaryReader, len:number, count:number) {
		this._buffer = new BinaryReader();
		this._buffer.init(buffer.readBytes(len));
		this._count = count;
	}

	public static parseData(buffer:BinaryReader):EightDiagramAttrAddLO {
		let lo = new EightDiagramAttrAddLO();
		lo._fightCap = buffer.readString() || "";
		lo._atk = buffer.readInt();
		lo._life = buffer.readInt();
		lo._activityType = buffer.readInt();
		lo._desc = buffer.readString() || "";
		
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

	public static get(index:number):EightDiagramAttrAddLO {
		if (this._store.length > 0)
			return this._store.get(index);

		if (this._buffer != null) {
			this.tryToInit();
			return this.get(index);
		}
		
		return null;
	}
}

