// EliminationArenaConstLO.ts
// 此代码自动生成,不要手动修改.
// 来源：武神大会.xlsx

import { BinaryReader } from "../extension/stream/buffer/BinaryReader";
import { ConfigParserOutVo } from "../core/config/ConfigParserOutVo";
import { List } from "../extension/basecore/List";
export class EliminationArenaConstLO {
	private static _buffer:BinaryReader;
	private static _count:number;

	private _WinScore:number;
	public get WinScore():number {
		return this._WinScore;
	}
	private _LoseScore:number;
	public get LoseScore():number {
		return this._LoseScore;
	}
	private _GroupFightIntervalSec:number;
	public get GroupFightIntervalSec():number {
		return this._GroupFightIntervalSec;
	}
	private _LikeRewards:string;
	public get LikeRewards():string {
		return this._LikeRewards;
	}
	private _ExchangeRatio:string;
	public get ExchangeRatio():string {
		return this._ExchangeRatio;
	}
	private _RedEnvelope:string;
	public get RedEnvelope():string {
		return this._RedEnvelope;
	}

	private static _store:List<EliminationArenaConstLO> = new List<EliminationArenaConstLO>();
	public static get store():List<EliminationArenaConstLO>  {
		this.tryToInit();
		return this._store;
	}

	public static init(buffer:BinaryReader, len:number, count:number) {
		this._buffer = new BinaryReader();
		this._buffer.init(buffer.readBytes(len));
		this._count = count;
	}

	public static parseData(buffer:BinaryReader):EliminationArenaConstLO {
		let lo = new EliminationArenaConstLO();
		lo._WinScore = buffer.readInt();
		lo._LoseScore = buffer.readInt();
		lo._GroupFightIntervalSec = buffer.readInt();
		lo._LikeRewards = buffer.readString() || "";
		lo._ExchangeRatio = buffer.readString() || "";
		lo._RedEnvelope = buffer.readString() || "";
		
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

	public static get(index:number):EliminationArenaConstLO {
		if (this._store.length > 0)
			return this._store.get(index);

		if (this._buffer != null) {
			this.tryToInit();
			return this.get(index);
		}
		
		return null;
	}
}

