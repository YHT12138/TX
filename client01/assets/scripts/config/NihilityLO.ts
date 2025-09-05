// NihilityLO.ts
// 此代码自动生成,不要手动修改.
// 来源：虚空之塔.xlsx

import { BinaryReader } from "../extension/stream/buffer/BinaryReader";
import { ConfigParserOutVo } from "../core/config/ConfigParserOutVo";
import { LangParser } from "./LangParser";
import { RewardList } from "../module/common/entites/base/RewardList";
import { List } from "../extension/basecore/List";
import { Dictionary } from "../extension/basecore/Dictionary";
export class NihilityLO {
	private static _buffer:BinaryReader;
	private static _count:number;

	private _id:number;
	public get id():number {
		return this._id;
	}
	private _towerName:string;
	public get towerName():string {
		return this._towerName;
	}
	private _chapterID:number;
	public get chapterID():number {
		return this._chapterID;
	}
	private _name:string;
	public get name():string {
		return this._name;
	}
	private _unlockID:number;
	public get unlockID():number {
		return this._unlockID;
	}
	private _passReward:RewardList;
	public get passReward():RewardList {
		return this._passReward;
	}
	private _place:List<number>;
	public get place():List<number> {
		return this._place;
	}
	private _dance:string;
	public get dance():string {
		return this._dance;
	}

	private static _store:Dictionary<number,NihilityLO> = new Dictionary<number,NihilityLO>();
	public static get store():Dictionary<number,NihilityLO>  {
		this.tryToInit();
		return this._store;
	}

	public static init(buffer:BinaryReader, len:number, count:number) {
		this._buffer = new BinaryReader();
		this._buffer.init(buffer.readBytes(len));
		this._count = count;
	}

	public static parseData(buffer:BinaryReader):NihilityLO {
		let lo = new NihilityLO();
		lo._id = buffer.readInt();
		lo._towerName = LangParser.getConfig(buffer.readString() || "");
		lo._chapterID = buffer.readInt();
		lo._name = buffer.readString() || "";
		lo._unlockID = buffer.readInt();
		lo._passReward = RewardList.parserData(buffer);
		let valueData_1:List<number>;
		let valueData_1_len = buffer.readInt();
		if (valueData_1_len > 0) {
			valueData_1 = new List<number>();
			for (let i_1 = 0; i_1 < valueData_1_len; i_1++) {
				valueData_1.add(buffer.readInt());
			}
			valueData_1.setReadonly(true);
		}
		lo._place = valueData_1;
		lo._dance = buffer.readString() || "";
		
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

	public static get(id:number):NihilityLO {
		if (this._store.length > 0)
			return this._store.getValue(id);

		if (this._buffer != null) {
			this.tryToInit();
			return this.get(id);
		}
		
		return null;
	}
}

