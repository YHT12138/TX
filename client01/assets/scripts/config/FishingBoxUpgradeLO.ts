// FishingBoxUpgradeLO.ts
// 此代码自动生成,不要手动修改.
// 来源：钓鱼系统.xlsx

import { BinaryReader } from "../extension/stream/buffer/BinaryReader";
import { ConfigParserOutVo } from "../core/config/ConfigParserOutVo";
import { Json } from "../extension/basecore/Json";
import { CostList } from "../module/common/entites/base/CostList";
import { Dictionary } from "../extension/basecore/Dictionary";
export class FishingBoxUpgradeLO {
	private static _buffer:BinaryReader;
	private static _count:number;

	private _level:number;
	public get level():number {
		return this._level;
	}
	private _rewards:string;
	public get rewards():string {
		return this._rewards;
	}
	private _upLevelDt:number;
	public get upLevelDt():number {
		return this._upLevelDt;
	}
	private _nextLevel:number;
	public get nextLevel():number {
		return this._nextLevel;
	}
	private _fishCfg:any;
	public get fishCfg():any {
		return this._fishCfg;
	}
	private _attributeBonuses:number;
	public get attributeBonuses():number {
		return this._attributeBonuses;
	}
	private _costs:CostList;
	public get costs():CostList {
		return this._costs;
	}
	private _breakOutCosts:CostList;
	public get breakOutCosts():CostList {
		return this._breakOutCosts;
	}
	private _color:number;
	public get color():number {
		return this._color;
	}

	private static _store:Dictionary<number,FishingBoxUpgradeLO> = new Dictionary<number,FishingBoxUpgradeLO>();
	public static get store():Dictionary<number,FishingBoxUpgradeLO>  {
		this.tryToInit();
		return this._store;
	}

	public static init(buffer:BinaryReader, len:number, count:number) {
		this._buffer = new BinaryReader();
		this._buffer.init(buffer.readBytes(len));
		this._count = count;
	}

	public static parseData(buffer:BinaryReader):FishingBoxUpgradeLO {
		let lo = new FishingBoxUpgradeLO();
		lo._level = buffer.readInt();
		lo._rewards = buffer.readString() || "";
		lo._upLevelDt = buffer.readInt();
		lo._nextLevel = buffer.readInt();
		lo._fishCfg = Json.parse(buffer.readString());
		lo._attributeBonuses = buffer.readInt();
		lo._costs = CostList.parserData(buffer);
		lo._breakOutCosts = CostList.parserData(buffer);
		lo._color = buffer.readInt();
		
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
			this._store.add(lo.level,  lo);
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

	public static get(id:number):FishingBoxUpgradeLO {
		if (this._store.length > 0)
			return this._store.getValue(id);

		if (this._buffer != null) {
			this.tryToInit();
			return this.get(id);
		}
		
		return null;
	}
}

