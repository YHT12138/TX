// HeroRollbackLO.ts
// 此代码自动生成,不要手动修改.
// 来源：英雄.xlsx

import { BinaryReader } from "../extension/stream/buffer/BinaryReader";
import { ConfigParserOutVo } from "../core/config/ConfigParserOutVo";
import { Dictionary } from "../extension/basecore/Dictionary";
export class HeroRollbackLO {
	private static _buffer:BinaryReader;
	private static _count:number;

	private _starLevel:number;
	public get starLevel():number {
		return this._starLevel;
	}
	private _selfNum:number;
	public get selfNum():number {
		return this._selfNum;
	}
	private _rewards:string;
	public get rewards():string {
		return this._rewards;
	}
	private _costs:string;
	public get costs():string {
		return this._costs;
	}
	private _raceRewards:string;
	public get raceRewards():string {
		return this._raceRewards;
	}

	private static _store:Dictionary<number,HeroRollbackLO> = new Dictionary<number,HeroRollbackLO>();
	public static get store():Dictionary<number,HeroRollbackLO>  {
		this.tryToInit();
		return this._store;
	}

	public static init(buffer:BinaryReader, len:number, count:number) {
		this._buffer = new BinaryReader();
		this._buffer.init(buffer.readBytes(len));
		this._count = count;
	}

	public static parseData(buffer:BinaryReader):HeroRollbackLO {
		let lo = new HeroRollbackLO();
		lo._starLevel = buffer.readInt();
		lo._selfNum = buffer.readInt();
		lo._rewards = buffer.readString() || "";
		lo._costs = buffer.readString() || "";
		lo._raceRewards = buffer.readString() || "";
		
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
			this._store.add(lo.starLevel,  lo);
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

	public static get(id:number):HeroRollbackLO {
		if (this._store.length > 0)
			return this._store.getValue(id);

		if (this._buffer != null) {
			this.tryToInit();
			return this.get(id);
		}
		
		return null;
	}
}

