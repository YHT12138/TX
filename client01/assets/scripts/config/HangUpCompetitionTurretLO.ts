// HangUpCompetitionTurretLO.ts
// 此代码自动生成,不要手动修改.
// 来源：挂机竞速.xlsx

import { BinaryReader } from "../extension/stream/buffer/BinaryReader";
import { ConfigParserOutVo } from "../core/config/ConfigParserOutVo";
import { LangParser } from "./LangParser";
import { CostList } from "../module/common/entites/base/CostList";
import { Dictionary } from "../extension/basecore/Dictionary";
export class HangUpCompetitionTurretLO {
	private static _buffer:BinaryReader;
	private static _count:number;

	private _id:number;
	public get id():number {
		return this._id;
	}
	private _duration:number;
	public get duration():number {
		return this._duration;
	}
	private _buff:string;
	public get buff():string {
		return this._buff;
	}
	private _speed:number;
	public get speed():number {
		return this._speed;
	}
	private _frequence:number;
	public get frequence():number {
		return this._frequence;
	}
	private _name:string;
	public get name():string {
		return this._name;
	}
	private _cost:CostList;
	public get cost():CostList {
		return this._cost;
	}
	private _skill:number;
	public get skill():number {
		return this._skill;
	}
	private _model:string;
	public get model():string {
		return this._model;
	}

	private static _store:Dictionary<number,HangUpCompetitionTurretLO> = new Dictionary<number,HangUpCompetitionTurretLO>();
	public static get store():Dictionary<number,HangUpCompetitionTurretLO>  {
		this.tryToInit();
		return this._store;
	}

	public static init(buffer:BinaryReader, len:number, count:number) {
		this._buffer = new BinaryReader();
		this._buffer.init(buffer.readBytes(len));
		this._count = count;
	}

	public static parseData(buffer:BinaryReader):HangUpCompetitionTurretLO {
		let lo = new HangUpCompetitionTurretLO();
		lo._id = buffer.readInt();
		lo._duration = buffer.readInt();
		lo._buff = buffer.readString() || "";
		lo._speed = buffer.readInt();
		lo._frequence = buffer.readInt();
		lo._name = LangParser.getConfig(buffer.readString() || "");
		lo._cost = CostList.parserData(buffer);
		lo._skill = buffer.readInt();
		lo._model = buffer.readString() || "";
		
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

	public static get(id:number):HangUpCompetitionTurretLO {
		if (this._store.length > 0)
			return this._store.getValue(id);

		if (this._buffer != null) {
			this.tryToInit();
			return this.get(id);
		}
		
		return null;
	}
}

