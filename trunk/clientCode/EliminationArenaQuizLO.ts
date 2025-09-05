// EliminationArenaQuizLO.ts
// 此代码自动生成,不要手动修改.
// 来源：武神大会.xlsx

import { BinaryReader } from "../extension/stream/buffer/BinaryReader";
import { ConfigParserOutVo } from "../core/config/ConfigParserOutVo";
import { Dictionary } from "../extension/basecore/Dictionary";
export class EliminationArenaQuizLO {
	private static _buffer:BinaryReader;
	private static _count:number;

	private _id:number;
	public get id():number {
		return this._id;
	}
	private _quizLower:number;
	public get quizLower():number {
		return this._quizLower;
	}
	private _quizUpper:number;
	public get quizUpper():number {
		return this._quizUpper;
	}
	private _lowOdds:number;
	public get lowOdds():number {
		return this._lowOdds;
	}
	private _highOdds:number;
	public get highOdds():number {
		return this._highOdds;
	}

	private static _store:Dictionary<number,EliminationArenaQuizLO> = new Dictionary<number,EliminationArenaQuizLO>();
	public static get store():Dictionary<number,EliminationArenaQuizLO>  {
		this.tryToInit();
		return this._store;
	}

	public static init(buffer:BinaryReader, len:number, count:number) {
		this._buffer = new BinaryReader();
		this._buffer.init(buffer.readBytes(len));
		this._count = count;
	}

	public static parseData(buffer:BinaryReader):EliminationArenaQuizLO {
		let lo = new EliminationArenaQuizLO();
		lo._id = buffer.readInt();
		lo._quizLower = buffer.readInt();
		lo._quizUpper = buffer.readInt();
		lo._lowOdds = buffer.readInt();
		lo._highOdds = buffer.readInt();
		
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

	public static get(id:number):EliminationArenaQuizLO {
		if (this._store.length > 0)
			return this._store.getValue(id);

		if (this._buffer != null) {
			this.tryToInit();
			return this.get(id);
		}
		
		return null;
	}
}

