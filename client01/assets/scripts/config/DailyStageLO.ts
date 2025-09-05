// DailyStageLO.ts
// 此代码自动生成,不要手动修改.
// 来源：公告.xlsx

import { BinaryReader } from "../extension/stream/buffer/BinaryReader";
import { ConfigParserOutVo } from "../core/config/ConfigParserOutVo";
import { Dictionary } from "../extension/basecore/Dictionary";
export class DailyStageLO {
	private static _buffer:BinaryReader;
	private static _count:number;

	private _id:number;
	public get id():number {
		return this._id;
	}
	private _fortressId:number;
	public get fortressId():number {
		return this._fortressId;
	}
	private _fightCap:number;
	public get fightCap():number {
		return this._fightCap;
	}
	private _rewards:string;
	public get rewards():string {
		return this._rewards;
	}
	private _levelLimit:number;
	public get levelLimit():number {
		return this._levelLimit;
	}
	private _name:string;
	public get name():string {
		return this._name;
	}
	private _rewardCrit:string;
	public get rewardCrit():string {
		return this._rewardCrit;
	}
	private _creep1:string;
	public get creep1():string {
		return this._creep1;
	}
	private _creep2:string;
	public get creep2():string {
		return this._creep2;
	}
	private _creep3:string;
	public get creep3():string {
		return this._creep3;
	}
	private _creep4:string;
	public get creep4():string {
		return this._creep4;
	}
	private _creep5:string;
	public get creep5():string {
		return this._creep5;
	}
	private _creep6:string;
	public get creep6():string {
		return this._creep6;
	}
	private _positionType:number;
	public get positionType():number {
		return this._positionType;
	}
	private _zoneBossUnlock:number;
	public get zoneBossUnlock():number {
		return this._zoneBossUnlock;
	}

	private static _store:Dictionary<number,DailyStageLO> = new Dictionary<number,DailyStageLO>();
	public static get store():Dictionary<number,DailyStageLO>  {
		this.tryToInit();
		return this._store;
	}

	public static init(buffer:BinaryReader, len:number, count:number) {
		this._buffer = new BinaryReader();
		this._buffer.init(buffer.readBytes(len));
		this._count = count;
	}

	public static parseData(buffer:BinaryReader):DailyStageLO {
		let lo = new DailyStageLO();
		lo._id = buffer.readInt();
		lo._fortressId = buffer.readInt();
		lo._fightCap = buffer.readInt();
		lo._rewards = buffer.readString() || "";
		lo._levelLimit = buffer.readInt();
		lo._name = buffer.readString() || "";
		lo._rewardCrit = buffer.readString() || "";
		lo._creep1 = buffer.readString() || "";
		lo._creep2 = buffer.readString() || "";
		lo._creep3 = buffer.readString() || "";
		lo._creep4 = buffer.readString() || "";
		lo._creep5 = buffer.readString() || "";
		lo._creep6 = buffer.readString() || "";
		lo._positionType = buffer.readInt();
		lo._zoneBossUnlock = buffer.readInt();
		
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

	public static get(id:number):DailyStageLO {
		if (this._store.length > 0)
			return this._store.getValue(id);

		if (this._buffer != null) {
			this.tryToInit();
			return this.get(id);
		}
		
		return null;
	}
}

