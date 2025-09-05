// ProfPagodaTeam1LO.ts
// 此代码自动生成,不要手动修改.
// 来源：职业之塔.xlsx

import { BinaryReader } from "../extension/stream/buffer/BinaryReader";
import { ConfigParserOutVo } from "../core/config/ConfigParserOutVo";
import { LangParser } from "./LangParser";
import { Dictionary } from "../extension/basecore/Dictionary";
export class ProfPagodaTeam1LO {
	private static _buffer:BinaryReader;
	private static _count:number;

	private _id:number;
	public get id():number {
		return this._id;
	}
	private _towerName:string;
	public get towerName():string {
		return this._towerName;
	}
	private _name:string;
	public get name():string {
		return this._name;
	}
	private _fightCapacity:number;
	public get fightCapacity():number {
		return this._fightCapacity;
	}
	private _passReward:string;
	public get passReward():string {
		return this._passReward;
	}
	private _achievementReward:string;
	public get achievementReward():string {
		return this._achievementReward;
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
	private _positionType:string;
	public get positionType():string {
		return this._positionType;
	}

	private static _store:Dictionary<number,ProfPagodaTeam1LO> = new Dictionary<number,ProfPagodaTeam1LO>();
	public static get store():Dictionary<number,ProfPagodaTeam1LO>  {
		this.tryToInit();
		return this._store;
	}

	public static init(buffer:BinaryReader, len:number, count:number) {
		this._buffer = new BinaryReader();
		this._buffer.init(buffer.readBytes(len));
		this._count = count;
	}

	public static parseData(buffer:BinaryReader):ProfPagodaTeam1LO {
		let lo = new ProfPagodaTeam1LO();
		lo._id = buffer.readInt();
		lo._towerName = LangParser.getConfig(buffer.readString() || "");
		lo._name = LangParser.getConfig(buffer.readString() || "");
		lo._fightCapacity = buffer.readLong();;
		lo._passReward = buffer.readString() || "";
		lo._achievementReward = buffer.readString() || "";
		lo._creep1 = buffer.readString() || "";
		lo._creep2 = buffer.readString() || "";
		lo._creep3 = buffer.readString() || "";
		lo._creep4 = buffer.readString() || "";
		lo._creep5 = buffer.readString() || "";
		lo._positionType = buffer.readString() || "";
		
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

	public static get(id:number):ProfPagodaTeam1LO {
		if (this._store.length > 0)
			return this._store.getValue(id);

		if (this._buffer != null) {
			this.tryToInit();
			return this.get(id);
		}
		
		return null;
	}
}

