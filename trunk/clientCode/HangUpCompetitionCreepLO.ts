// HangUpCompetitionCreepLO.ts
// 此代码自动生成,不要手动修改.
// 来源：挂机竞速.xlsx

import { BinaryReader } from "../extension/stream/buffer/BinaryReader";
import { ConfigParserOutVo } from "../core/config/ConfigParserOutVo";
import { List } from "../extension/basecore/List";
import { Dictionary } from "../extension/basecore/Dictionary";
export class HangUpCompetitionCreepLO {
	private static _buffer:BinaryReader;
	private static _count:number;

	private _id:number;
	public get id():number {
		return this._id;
	}
	private _creeps:List<List<number>>;
	public get creeps():List<List<number>> {
		return this._creeps;
	}
	private _positionType:number;
	public get positionType():number {
		return this._positionType;
	}
	private _battleRound:number;
	public get battleRound():number {
		return this._battleRound;
	}

	private static _store:Dictionary<number,HangUpCompetitionCreepLO> = new Dictionary<number,HangUpCompetitionCreepLO>();
	public static get store():Dictionary<number,HangUpCompetitionCreepLO>  {
		this.tryToInit();
		return this._store;
	}

	public static init(buffer:BinaryReader, len:number, count:number) {
		this._buffer = new BinaryReader();
		this._buffer.init(buffer.readBytes(len));
		this._count = count;
	}

	public static parseData(buffer:BinaryReader):HangUpCompetitionCreepLO {
		let lo = new HangUpCompetitionCreepLO();
		lo._id = buffer.readInt();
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
		lo._creeps = valueData_1;
		lo._positionType = buffer.readInt();
		lo._battleRound = buffer.readInt();
		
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

	public static get(id:number):HangUpCompetitionCreepLO {
		if (this._store.length > 0)
			return this._store.getValue(id);

		if (this._buffer != null) {
			this.tryToInit();
			return this.get(id);
		}
		
		return null;
	}
}

