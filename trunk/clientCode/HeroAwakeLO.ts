// HeroAwakeLO.ts
// 此代码自动生成,不要手动修改.
// 来源：英雄.xlsx

import { BinaryReader } from "../extension/stream/buffer/BinaryReader";
import { ConfigParserOutVo } from "../core/config/ConfigParserOutVo";
import { List } from "../extension/basecore/List";
export class HeroAwakeLO {
	private static _buffer:BinaryReader;
	private static _count:number;

	private _subType:number;
	public get subType():number {
		return this._subType;
	}
	private _star:number;
	public get star():number {
		return this._star;
	}
	private _awakeLevel:number;
	public get awakeLevel():number {
		return this._awakeLevel;
	}
	private _cost:string;
	public get cost():string {
		return this._cost;
	}
	private _attr:string;
	public get attr():string {
		return this._attr;
	}
	private _actSkill:number;
	public get actSkill():number {
		return this._actSkill;
	}
	private _posSkill1:number;
	public get posSkill1():number {
		return this._posSkill1;
	}
	private _posSkill2:number;
	public get posSkill2():number {
		return this._posSkill2;
	}
	private _posSkill3:number;
	public get posSkill3():number {
		return this._posSkill3;
	}

	private static _store:List<HeroAwakeLO> = new List<HeroAwakeLO>();
	public static get store():List<HeroAwakeLO>  {
		this.tryToInit();
		return this._store;
	}

	public static init(buffer:BinaryReader, len:number, count:number) {
		this._buffer = new BinaryReader();
		this._buffer.init(buffer.readBytes(len));
		this._count = count;
	}

	public static parseData(buffer:BinaryReader):HeroAwakeLO {
		let lo = new HeroAwakeLO();
		lo._subType = buffer.readInt();
		lo._star = buffer.readInt();
		lo._awakeLevel = buffer.readInt();
		lo._cost = buffer.readString() || "";
		lo._attr = buffer.readString() || "";
		lo._actSkill = buffer.readInt();
		lo._posSkill1 = buffer.readInt();
		lo._posSkill2 = buffer.readInt();
		lo._posSkill3 = buffer.readInt();
		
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

	public static get(index:number):HeroAwakeLO {
		if (this._store.length > 0)
			return this._store.get(index);

		if (this._buffer != null) {
			this.tryToInit();
			return this.get(index);
		}
		
		return null;
	}
}

