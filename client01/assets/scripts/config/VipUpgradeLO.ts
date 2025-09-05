// VipUpgradeLO.ts
// 此代码自动生成,不要手动修改.
// 来源：VIP.xlsx

import { BinaryReader } from "../extension/stream/buffer/BinaryReader";
import { ConfigParserOutVo } from "../core/config/ConfigParserOutVo";
import { RewardList } from "../module/common/entites/base/RewardList";
import { CostList } from "../module/common/entites/base/CostList";
import { Dictionary } from "../extension/basecore/Dictionary";
export class VipUpgradeLO {
	private static _buffer:BinaryReader;
	private static _count:number;

	private _level:number;
	public get level():number {
		return this._level;
	}
	private _exp:number;
	public get exp():number {
		return this._exp;
	}
	private _gifts:RewardList;
	public get gifts():RewardList {
		return this._gifts;
	}
	private _costs:CostList;
	public get costs():CostList {
		return this._costs;
	}
	private _discount:number;
	public get discount():number {
		return this._discount;
	}
	private _wholeLifeCardEmailRewards:RewardList;
	public get wholeLifeCardEmailRewards():RewardList {
		return this._wholeLifeCardEmailRewards;
	}

	private static _store:Dictionary<number,VipUpgradeLO> = new Dictionary<number,VipUpgradeLO>();
	public static get store():Dictionary<number,VipUpgradeLO>  {
		this.tryToInit();
		return this._store;
	}

	public static init(buffer:BinaryReader, len:number, count:number) {
		this._buffer = new BinaryReader();
		this._buffer.init(buffer.readBytes(len));
		this._count = count;
	}

	public static parseData(buffer:BinaryReader):VipUpgradeLO {
		let lo = new VipUpgradeLO();
		lo._level = buffer.readInt();
		lo._exp = buffer.readInt();
		lo._gifts = RewardList.parserData(buffer);
		lo._costs = CostList.parserData(buffer);
		lo._discount = buffer.readInt();
		lo._wholeLifeCardEmailRewards = RewardList.parserData(buffer);
		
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

	public static get(id:number):VipUpgradeLO {
		if (this._store.length > 0)
			return this._store.getValue(id);

		if (this._buffer != null) {
			this.tryToInit();
			return this.get(id);
		}
		
		return null;
	}
}

