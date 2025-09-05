// SecondAchievementLevelLO.ts
// 此代码自动生成,不要手动修改.
// 来源：成就.xlsx

import { BinaryReader } from "../extension/stream/buffer/BinaryReader";
import { ConfigParserOutVo } from "../core/config/ConfigParserOutVo";
import { RewardList } from "../module/common/entites/base/RewardList";
import { Dictionary } from "../extension/basecore/Dictionary";
export class SecondAchievementLevelLO {
	private static _buffer:BinaryReader;
	private static _count:number;

	private _level:number;
	public get level():number {
		return this._level;
	}
	private _rewards:RewardList;
	public get rewards():RewardList {
		return this._rewards;
	}
	private _isShow:number;
	public get isShow():number {
		return this._isShow;
	}
	private _exp:number;
	public get exp():number {
		return this._exp;
	}

	private static _store:Dictionary<number,SecondAchievementLevelLO> = new Dictionary<number,SecondAchievementLevelLO>();
	public static get store():Dictionary<number,SecondAchievementLevelLO>  {
		this.tryToInit();
		return this._store;
	}

	public static init(buffer:BinaryReader, len:number, count:number) {
		this._buffer = new BinaryReader();
		this._buffer.init(buffer.readBytes(len));
		this._count = count;
	}

	public static parseData(buffer:BinaryReader):SecondAchievementLevelLO {
		let lo = new SecondAchievementLevelLO();
		lo._level = buffer.readInt();
		lo._rewards = RewardList.parserData(buffer);
		lo._isShow = buffer.readInt();
		lo._exp = buffer.readInt();
		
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

	public static get(id:number):SecondAchievementLevelLO {
		if (this._store.length > 0)
			return this._store.getValue(id);

		if (this._buffer != null) {
			this.tryToInit();
			return this.get(id);
		}
		
		return null;
	}
}

