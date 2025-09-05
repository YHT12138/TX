// HangUpCompetitionEncounterLO.ts
// 此代码自动生成,不要手动修改.
// 来源：挂机竞速.xlsx

import { BinaryReader } from "../extension/stream/buffer/BinaryReader";
import { ConfigParserOutVo } from "../core/config/ConfigParserOutVo";
import { Dictionary } from "../extension/basecore/Dictionary";
export class HangUpCompetitionEncounterLO {
	private static _buffer:BinaryReader;
	private static _count:number;

	private _id:number;
	public get id():number {
		return this._id;
	}
	private _sectionId:number;
	public get sectionId():number {
		return this._sectionId;
	}
	private _creepId:number;
	public get creepId():number {
		return this._creepId;
	}
	private _buffType:number;
	public get buffType():number {
		return this._buffType;
	}
	private _effect:string;
	public get effect():string {
		return this._effect;
	}
	private _duration:number;
	public get duration():number {
		return this._duration;
	}
	private _weight:number;
	public get weight():number {
		return this._weight;
	}

	private static _store:Dictionary<number,HangUpCompetitionEncounterLO> = new Dictionary<number,HangUpCompetitionEncounterLO>();
	public static get store():Dictionary<number,HangUpCompetitionEncounterLO>  {
		this.tryToInit();
		return this._store;
	}

	public static init(buffer:BinaryReader, len:number, count:number) {
		this._buffer = new BinaryReader();
		this._buffer.init(buffer.readBytes(len));
		this._count = count;
	}

	public static parseData(buffer:BinaryReader):HangUpCompetitionEncounterLO {
		let lo = new HangUpCompetitionEncounterLO();
		lo._id = buffer.readInt();
		lo._sectionId = buffer.readInt();
		lo._creepId = buffer.readInt();
		lo._buffType = buffer.readInt();
		lo._effect = buffer.readString() || "";
		lo._duration = buffer.readInt();
		lo._weight = buffer.readInt();
		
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

	public static get(id:number):HangUpCompetitionEncounterLO {
		if (this._store.length > 0)
			return this._store.getValue(id);

		if (this._buffer != null) {
			this.tryToInit();
			return this.get(id);
		}
		
		return null;
	}
}

