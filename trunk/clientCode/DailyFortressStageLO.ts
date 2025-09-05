// DailyFortressStageLO.ts
// 此代码自动生成,不要手动修改.
// 来源：日常副本.xlsx

import { BinaryReader } from "../extension/stream/buffer/BinaryReader";
import { ConfigParserOutVo } from "../core/config/ConfigParserOutVo";
import { RewardList } from "../module/common/entites/base/RewardList";
import { LangParser } from "./LangParser";
import { Dictionary } from "../extension/basecore/Dictionary";
export class DailyFortressStageLO {
	private static _buffer:BinaryReader;
	private static _count:number;

	private _code:number;
	public get code():number {
		return this._code;
	}
	private _firstReward:string;
	public get firstReward():string {
		return this._firstReward;
	}
	private _commonReward:RewardList;
	public get commonReward():RewardList {
		return this._commonReward;
	}
	private _creep1:string;
	public get creep1():string {
		return this._creep1;
	}
	private _creep2:string;
	public get creep2():string {
		return this._creep2;
	}
	private _creep3:string;
	public get creep3():string {
		return this._creep3;
	}
	private _creep4:string;
	public get creep4():string {
		return this._creep4;
	}
	private _creep5:string;
	public get creep5():string {
		return this._creep5;
	}
	private _creep6:string;
	public get creep6():string {
		return this._creep6;
	}
	private _positionType:number;
	public get positionType():number {
		return this._positionType;
	}
	private _typeIcon:string;
	public get typeIcon():string {
		return this._typeIcon;
	}
	private _fightCapacity:number;
	public get fightCapacity():number {
		return this._fightCapacity;
	}
	private _stageName:string;
	public get stageName():string {
		return this._stageName;
	}
	private _hangUpSystemId:number;
	public get hangUpSystemId():number {
		return this._hangUpSystemId;
	}

	private static _store:Dictionary<number,DailyFortressStageLO> = new Dictionary<number,DailyFortressStageLO>();
	public static get store():Dictionary<number,DailyFortressStageLO>  {
		this.tryToInit();
		return this._store;
	}

	public static init(buffer:BinaryReader, len:number, count:number) {
		this._buffer = new BinaryReader();
		this._buffer.init(buffer.readBytes(len));
		this._count = count;
	}

	public static parseData(buffer:BinaryReader):DailyFortressStageLO {
		let lo = new DailyFortressStageLO();
		lo._code = buffer.readInt();
		lo._firstReward = buffer.readString() || "";
		lo._commonReward = RewardList.parserData(buffer);
		lo._creep1 = buffer.readString() || "";
		lo._creep2 = buffer.readString() || "";
		lo._creep3 = buffer.readString() || "";
		lo._creep4 = buffer.readString() || "";
		lo._creep5 = buffer.readString() || "";
		lo._creep6 = buffer.readString() || "";
		lo._positionType = buffer.readInt();
		lo._typeIcon = buffer.readString() || "";
		lo._fightCapacity = buffer.readInt();
		lo._stageName = LangParser.getConfig(buffer.readString() || "");
		lo._hangUpSystemId = buffer.readInt();
		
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
			this._store.add(lo.code,  lo);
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

	public static get(id:number):DailyFortressStageLO {
		if (this._store.length > 0)
			return this._store.getValue(id);

		if (this._buffer != null) {
			this.tryToInit();
			return this.get(id);
		}
		
		return null;
	}
}

