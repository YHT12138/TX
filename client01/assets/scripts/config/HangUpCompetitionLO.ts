// HangUpCompetitionLO.ts
// 此代码自动生成,不要手动修改.
// 来源：挂机竞速.xlsx

import { BinaryReader } from "../extension/stream/buffer/BinaryReader";
import { ConfigParserOutVo } from "../core/config/ConfigParserOutVo";
import { RewardList } from "../module/common/entites/base/RewardList";
import { List } from "../extension/basecore/List";
import { Dictionary } from "../extension/basecore/Dictionary";
export class HangUpCompetitionLO {
	private static _buffer:BinaryReader;
	private static _count:number;

	private _id:number;
	public get id():number {
		return this._id;
	}
	private _chapterID:number;
	public get chapterID():number {
		return this._chapterID;
	}
	private _rewards:RewardList;
	public get rewards():RewardList {
		return this._rewards;
	}
	private _rewardsShow:number;
	public get rewardsShow():number {
		return this._rewardsShow;
	}
	private _hangUpReward:List<List<number>>;
	public get hangUpReward():List<List<number>> {
		return this._hangUpReward;
	}
	private _round:List<number>;
	public get round():List<number> {
		return this._round;
	}
	private _passRewards:RewardList;
	public get passRewards():RewardList {
		return this._passRewards;
	}
	private _sectionType:number;
	public get sectionType():number {
		return this._sectionType;
	}
	private _baseGold:number;
	public get baseGold():number {
		return this._baseGold;
	}

	private static _store:Dictionary<number,HangUpCompetitionLO> = new Dictionary<number,HangUpCompetitionLO>();
	public static get store():Dictionary<number,HangUpCompetitionLO>  {
		this.tryToInit();
		return this._store;
	}

	public static init(buffer:BinaryReader, len:number, count:number) {
		this._buffer = new BinaryReader();
		this._buffer.init(buffer.readBytes(len));
		this._count = count;
	}

	public static parseData(buffer:BinaryReader):HangUpCompetitionLO {
		let lo = new HangUpCompetitionLO();
		lo._id = buffer.readInt();
		lo._chapterID = buffer.readInt();
		lo._rewards = RewardList.parserData(buffer);
		lo._rewardsShow = buffer.readInt();
		let valueData_1:List<List<number>>;
		let valueData_1_len = buffer.readInt();
		if (valueData_1_len > 0) {
			valueData_1 = new List<List<number>>();
			for (let i_1 = 0; i_1 < valueData_1_len; i_1++) {
			let valueData_2:List<number>;
				let valueData_2_len = buffer.readInt();
				if (valueData_2_len > 0) {
					valueData_2 = new List<number>();
					for (let i_2 = 0; i_2 < valueData_2_len; i_2++) {
						valueData_2.add(buffer.readInt());
					}
				}
			valueData_2.setReadonly(true);
			}
			valueData_1.setReadonly(true);
		}
		lo._hangUpReward = valueData_1;
		let valueData_3:List<number>;
		let valueData_3_len = buffer.readInt();
		if (valueData_3_len > 0) {
			valueData_3 = new List<number>();
			for (let i_3 = 0; i_3 < valueData_3_len; i_3++) {
				valueData_3.add(buffer.readInt());
			}
			valueData_3.setReadonly(true);
		}
		lo._round = valueData_3;
		lo._passRewards = RewardList.parserData(buffer);
		lo._sectionType = buffer.readInt();
		lo._baseGold = buffer.readInt();
		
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

	public static get(id:number):HangUpCompetitionLO {
		if (this._store.length > 0)
			return this._store.getValue(id);

		if (this._buffer != null) {
			this.tryToInit();
			return this.get(id);
		}
		
		return null;
	}
}

