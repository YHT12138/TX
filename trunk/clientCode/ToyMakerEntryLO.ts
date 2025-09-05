// ToyMakerEntryLO.ts
// 此代码自动生成,不要手动修改.
// 来源：玩具机.xlsx

import { BinaryReader } from "../extension/stream/buffer/BinaryReader";
import { ConfigParserOutVo } from "../core/config/ConfigParserOutVo";
import { CostList } from "../module/common/entites/base/CostList";
import { RewardList } from "../module/common/entites/base/RewardList";
import { Dictionary } from "../extension/basecore/Dictionary";
export class ToyMakerEntryLO {
	private static _buffer:BinaryReader;
	private static _count:number;

	private _code:number;
	public get code():number {
		return this._code;
	}
	private _timesCosts:string;
	public get timesCosts():string {
		return this._timesCosts;
	}
	private _itemCosts:CostList;
	public get itemCosts():CostList {
		return this._itemCosts;
	}
	private _moneyCosts:CostList;
	public get moneyCosts():CostList {
		return this._moneyCosts;
	}
	private _oridinaryPool:string;
	public get oridinaryPool():string {
		return this._oridinaryPool;
	}
	private _specialPool:string;
	public get specialPool():string {
		return this._specialPool;
	}
	private _fixedReward:RewardList;
	public get fixedReward():RewardList {
		return this._fixedReward;
	}

	private static _store:Dictionary<number,ToyMakerEntryLO> = new Dictionary<number,ToyMakerEntryLO>();
	public static get store():Dictionary<number,ToyMakerEntryLO>  {
		this.tryToInit();
		return this._store;
	}

	public static init(buffer:BinaryReader, len:number, count:number) {
		this._buffer = new BinaryReader();
		this._buffer.init(buffer.readBytes(len));
		this._count = count;
	}

	public static parseData(buffer:BinaryReader):ToyMakerEntryLO {
		let lo = new ToyMakerEntryLO();
		lo._code = buffer.readInt();
		lo._timesCosts = buffer.readString() || "";
		lo._itemCosts = CostList.parserData(buffer);
		lo._moneyCosts = CostList.parserData(buffer);
		lo._oridinaryPool = buffer.readString() || "";
		lo._specialPool = buffer.readString() || "";
		lo._fixedReward = RewardList.parserData(buffer);
		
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

	public static get(id:number):ToyMakerEntryLO {
		if (this._store.length > 0)
			return this._store.getValue(id);

		if (this._buffer != null) {
			this.tryToInit();
			return this.get(id);
		}
		
		return null;
	}
}

