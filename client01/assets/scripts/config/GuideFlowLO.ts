// GuideFlowLO.ts
// 此代码自动生成,不要手动修改.
// 来源：新手.xlsx

import { BinaryReader } from "../extension/stream/buffer/BinaryReader";
import { ConfigParserOutVo } from "../core/config/ConfigParserOutVo";
import { Ranges } from "../module/common/baselo/Ranges";
import { Dictionary } from "../extension/basecore/Dictionary";
export class GuideFlowLO {
	private static _buffer:BinaryReader;
	private static _count:number;

	private _id:number;
	public get id():number {
		return this._id;
	}
	private _isForce:number;
	public get isForce():number {
		return this._isForce;
	}
	private _condition:string;
	public get condition():string {
		return this._condition;
	}
	private _target:string;
	public get target():string {
		return this._target;
	}
	private _steps:string;
	public get steps():string {
		return this._steps;
	}
	private _order:number;
	public get order():number {
		return this._order;
	}
	private _pre:number;
	public get pre():number {
		return this._pre;
	}
	private _levelLimit:Ranges;
	public get levelLimit():Ranges {
		return this._levelLimit;
	}

	private static _store:Dictionary<number,GuideFlowLO> = new Dictionary<number,GuideFlowLO>();
	public static get store():Dictionary<number,GuideFlowLO>  {
		this.tryToInit();
		return this._store;
	}

	public static init(buffer:BinaryReader, len:number, count:number) {
		this._buffer = new BinaryReader();
		this._buffer.init(buffer.readBytes(len));
		this._count = count;
	}

	public static parseData(buffer:BinaryReader):GuideFlowLO {
		let lo = new GuideFlowLO();
		lo._id = buffer.readInt();
		lo._isForce = buffer.readInt();
		lo._condition = buffer.readString() || "";
		lo._target = buffer.readString() || "";
		lo._steps = buffer.readString() || "";
		lo._order = buffer.readInt();
		lo._pre = buffer.readInt();
		lo._levelLimit = Ranges.parserData(buffer);
		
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

	public static get(id:number):GuideFlowLO {
		if (this._store.length > 0)
			return this._store.getValue(id);

		if (this._buffer != null) {
			this.tryToInit();
			return this.get(id);
		}
		
		return null;
	}
}

