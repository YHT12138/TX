// CanyonLO.ts
// 此代码自动生成,不要手动修改.
// 来源：峡谷守卫战.xlsx

import { BinaryReader } from "../extension/stream/buffer/BinaryReader";
import { ConfigParserOutVo } from "../core/config/ConfigParserOutVo";
import { RewardList } from "../module/common/entites/base/RewardList";
import { Dictionary } from "../extension/basecore/Dictionary";
export class CanyonLO {
	private static _buffer:BinaryReader;
	private static _count:number;

	private _id:number;
	public get id():number {
		return this._id;
	}
	private _creeps:string;
	public get creeps():string {
		return this._creeps;
	}
	private _battleRound:number;
	public get battleRound():number {
		return this._battleRound;
	}
	private _rewards:string;
	public get rewards():string {
		return this._rewards;
	}
	private _fixedRewards:RewardList;
	public get fixedRewards():RewardList {
		return this._fixedRewards;
	}
	private _positionType:number;
	public get positionType():number {
		return this._positionType;
	}
	private _avatar:string;
	public get avatar():string {
		return this._avatar;
	}

	private static _store:Dictionary<number,CanyonLO> = new Dictionary<number,CanyonLO>();
	public static get store():Dictionary<number,CanyonLO>  {
		this.tryToInit();
		return this._store;
	}

	public static init(buffer:BinaryReader, len:number, count:number) {
		this._buffer = new BinaryReader();
		this._buffer.init(buffer.readBytes(len));
		this._count = count;
	}

	public static parseData(buffer:BinaryReader):CanyonLO {
		let lo = new CanyonLO();
		lo._id = buffer.readInt();
		lo._creeps = buffer.readString() || "";
		lo._battleRound = buffer.readInt();
		lo._rewards = buffer.readString() || "";
		lo._fixedRewards = RewardList.parserData(buffer);
		lo._positionType = buffer.readInt();
		lo._avatar = buffer.readString() || "";
		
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

	public static get(id:number):CanyonLO {
		if (this._store.length > 0)
			return this._store.getValue(id);

		if (this._buffer != null) {
			this.tryToInit();
			return this.get(id);
		}
		
		return null;
	}
}

