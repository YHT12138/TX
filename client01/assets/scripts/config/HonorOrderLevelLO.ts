// HonorOrderLevelLO.ts
// 此代码自动生成,不要手动修改.
// 来源：活动配置.xlsx

import { BinaryReader } from "../extension/stream/buffer/BinaryReader";
import { ConfigParserOutVo } from "../core/config/ConfigParserOutVo";
import { Dictionary } from "../extension/basecore/Dictionary";
export class HonorOrderLevelLO {
	private static _buffer:BinaryReader;
	private static _count:number;

	private _code:number;
	public get code():number {
		return this._code;
	}
	private _level:number;
	public get level():number {
		return this._level;
	}
	private _exp:number;
	public get exp():number {
		return this._exp;
	}
	private _freeRewards:string;
	public get freeRewards():string {
		return this._freeRewards;
	}
	private _payRewards:string;
	public get payRewards():string {
		return this._payRewards;
	}
	private _isRareRewards:number;
	public get isRareRewards():number {
		return this._isRareRewards;
	}
	private _heroCode:number;
	public get heroCode():number {
		return this._heroCode;
	}
	private _activityType:number;
	public get activityType():number {
		return this._activityType;
	}

	private static _store:Dictionary<number,HonorOrderLevelLO> = new Dictionary<number,HonorOrderLevelLO>();
	public static get store():Dictionary<number,HonorOrderLevelLO>  {
		this.tryToInit();
		return this._store;
	}

	public static init(buffer:BinaryReader, len:number, count:number) {
		this._buffer = new BinaryReader();
		this._buffer.init(buffer.readBytes(len));
		this._count = count;
	}

	public static parseData(buffer:BinaryReader):HonorOrderLevelLO {
		let lo = new HonorOrderLevelLO();
		lo._code = buffer.readInt();
		lo._level = buffer.readInt();
		lo._exp = buffer.readInt();
		lo._freeRewards = buffer.readString() || "";
		lo._payRewards = buffer.readString() || "";
		lo._isRareRewards = buffer.readInt();
		lo._heroCode = buffer.readInt();
		lo._activityType = buffer.readInt();
		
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
			this._store.add(lo.code,  lo);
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

	public static get(id:number):HonorOrderLevelLO {
		if (this._store.length > 0)
			return this._store.getValue(id);

		if (this._buffer != null) {
			this.tryToInit();
			return this.get(id);
		}
		
		return null;
	}
}

