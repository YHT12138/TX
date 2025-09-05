// HeroChallengeStageLO.ts
// 此代码自动生成,不要手动修改.
// 来源：英雄挑战.xlsx

import { BinaryReader } from "../extension/stream/buffer/BinaryReader";
import { ConfigParserOutVo } from "../core/config/ConfigParserOutVo";
import { Dictionary } from "../extension/basecore/Dictionary";
export class HeroChallengeStageLO {
	private static _buffer:BinaryReader;
	private static _count:number;

	private _id:number;
	public get id():number {
		return this._id;
	}
	private _code:number;
	public get code():number {
		return this._code;
	}
	private _num:number;
	public get num():number {
		return this._num;
	}
	private _rewards:string;
	public get rewards():string {
		return this._rewards;
	}
	private _model:number;
	public get model():number {
		return this._model;
	}
	private _creep:number;
	public get creep():number {
		return this._creep;
	}
	private _shopItem:string;
	public get shopItem():string {
		return this._shopItem;
	}
	private _buffs:string;
	public get buffs():string {
		return this._buffs;
	}

	private static _store:Dictionary<number,HeroChallengeStageLO> = new Dictionary<number,HeroChallengeStageLO>();
	public static get store():Dictionary<number,HeroChallengeStageLO>  {
		this.tryToInit();
		return this._store;
	}

	public static init(buffer:BinaryReader, len:number, count:number) {
		this._buffer = new BinaryReader();
		this._buffer.init(buffer.readBytes(len));
		this._count = count;
	}

	public static parseData(buffer:BinaryReader):HeroChallengeStageLO {
		let lo = new HeroChallengeStageLO();
		lo._id = buffer.readInt();
		lo._code = buffer.readInt();
		lo._num = buffer.readInt();
		lo._rewards = buffer.readString() || "";
		lo._model = buffer.readInt();
		lo._creep = buffer.readInt();
		lo._shopItem = buffer.readString() || "";
		lo._buffs = buffer.readString() || "";
		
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

	public static get(id:number):HeroChallengeStageLO {
		if (this._store.length > 0)
			return this._store.getValue(id);

		if (this._buffer != null) {
			this.tryToInit();
			return this.get(id);
		}
		
		return null;
	}
}

