// DailyFortressLO.ts
// 此代码自动生成,不要手动修改.
// 来源：公告.xlsx

import { BinaryReader } from "../extension/stream/buffer/BinaryReader";
import { ConfigParserOutVo } from "../core/config/ConfigParserOutVo";
import { Dictionary } from "../extension/basecore/Dictionary";
export class DailyFortressLO {
	private static _buffer:BinaryReader;
	private static _count:number;

	private _id:number;
	public get id():number {
		return this._id;
	}
	private _initTimes:number;
	public get initTimes():number {
		return this._initTimes;
	}
	private _name:string;
	public get name():string {
		return this._name;
	}
	private _rewardsPreview:string;
	public get rewardsPreview():string {
		return this._rewardsPreview;
	}
	private _levelLimit:number;
	public get levelLimit():number {
		return this._levelLimit;
	}
	private _stages:string;
	public get stages():string {
		return this._stages;
	}
	private _imgBg:string;
	public get imgBg():string {
		return this._imgBg;
	}
	private _imgName:string;
	public get imgName():string {
		return this._imgName;
	}
	private _recoveryCD:number;
	public get recoveryCD():number {
		return this._recoveryCD;
	}
	private _guideRewards:string;
	public get guideRewards():string {
		return this._guideRewards;
	}

	private static _store:Dictionary<number,DailyFortressLO> = new Dictionary<number,DailyFortressLO>();
	public static get store():Dictionary<number,DailyFortressLO>  {
		this.tryToInit();
		return this._store;
	}

	public static init(buffer:BinaryReader, len:number, count:number) {
		this._buffer = new BinaryReader();
		this._buffer.init(buffer.readBytes(len));
		this._count = count;
	}

	public static parseData(buffer:BinaryReader):DailyFortressLO {
		let lo = new DailyFortressLO();
		lo._id = buffer.readInt();
		lo._initTimes = buffer.readInt();
		lo._name = buffer.readString() || "";
		lo._rewardsPreview = buffer.readString() || "";
		lo._levelLimit = buffer.readInt();
		lo._stages = buffer.readString() || "";
		lo._imgBg = buffer.readString() || "";
		lo._imgName = buffer.readString() || "";
		lo._recoveryCD = buffer.readInt();
		lo._guideRewards = buffer.readString() || "";
		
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

	public static get(id:number):DailyFortressLO {
		if (this._store.length > 0)
			return this._store.getValue(id);

		if (this._buffer != null) {
			this.tryToInit();
			return this.get(id);
		}
		
		return null;
	}
}

