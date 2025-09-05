// TaskLO.ts
// 此代码自动生成,不要手动修改.
// 来源：任务.xlsx

import { BinaryReader } from "../extension/stream/buffer/BinaryReader";
import { ConfigParserOutVo } from "../core/config/ConfigParserOutVo";
import { List } from "../extension/basecore/List";
import { RewardList } from "../module/common/entites/base/RewardList";
import { LangParser } from "./LangParser";
import { Dictionary } from "../extension/basecore/Dictionary";
export class TaskLO {
	private static _buffer:BinaryReader;
	private static _count:number;

	private _code:number;
	public get code():number {
		return this._code;
	}
	private _type:number;
	public get type():number {
		return this._type;
	}
	private _subType:number;
	public get subType():number {
		return this._subType;
	}
	private _level:number;
	public get level():number {
		return this._level;
	}
	private _target:List<number>;
	public get target():List<number> {
		return this._target;
	}
	private _rewards:RewardList;
	public get rewards():RewardList {
		return this._rewards;
	}
	private _costs:string;
	public get costs():string {
		return this._costs;
	}
	private _icon:string;
	public get icon():string {
		return this._icon;
	}
	private _title:string;
	public get title():string {
		return this._title;
	}
	private _name:string;
	public get name():string {
		return this._name;
	}
	private _desc:string;
	public get desc():string {
		return this._desc;
	}
	private _progress:number;
	public get progress():number {
		return this._progress;
	}
	private _jumpModule:number;
	public get jumpModule():number {
		return this._jumpModule;
	}
	private _jumpModuleParams:string;
	public get jumpModuleParams():string {
		return this._jumpModuleParams;
	}
	private _isInit:number;
	public get isInit():number {
		return this._isInit;
	}
	private _nextCode:number;
	public get nextCode():number {
		return this._nextCode;
	}
	private _isNow:number;
	public get isNow():number {
		return this._isNow;
	}
	private _map:string;
	public get map():string {
		return this._map;
	}
	private _targetTimes:number;
	public get targetTimes():number {
		return this._targetTimes;
	}
	private _isAuto:number;
	public get isAuto():number {
		return this._isAuto;
	}
	private _battleType:number;
	public get battleType():number {
		return this._battleType;
	}
	private _transformProgress:number;
	public get transformProgress():number {
		return this._transformProgress;
	}
	private _star:number;
	public get star():number {
		return this._star;
	}

	private static _store:Dictionary<number,TaskLO> = new Dictionary<number,TaskLO>();
	public static get store():Dictionary<number,TaskLO>  {
		this.tryToInit();
		return this._store;
	}

	public static init(buffer:BinaryReader, len:number, count:number) {
		this._buffer = new BinaryReader();
		this._buffer.init(buffer.readBytes(len));
		this._count = count;
	}

	public static parseData(buffer:BinaryReader):TaskLO {
		let lo = new TaskLO();
		lo._code = buffer.readInt();
		lo._type = buffer.readInt();
		lo._subType = buffer.readInt();
		lo._level = buffer.readInt();
		let valueData_1:List<number>;
		let valueData_1_len = buffer.readInt();
		if (valueData_1_len > 0) {
			valueData_1 = new List<number>();
			for (let i_1 = 0; i_1 < valueData_1_len; i_1++) {
				valueData_1.add(buffer.readNumber());
			}
			valueData_1.setReadonly(true);
		}
		lo._target = valueData_1;
		lo._rewards = RewardList.parserData(buffer);
		lo._costs = buffer.readString() || "";
		lo._icon = buffer.readString() || "";
		lo._title = buffer.readString() || "";
		lo._name = LangParser.getConfig(buffer.readString() || "");
		lo._desc = LangParser.getConfig(buffer.readString() || "");
		lo._progress = buffer.readInt();
		lo._jumpModule = buffer.readInt();
		lo._jumpModuleParams = buffer.readString() || "";
		lo._isInit = buffer.readInt();
		lo._nextCode = buffer.readInt();
		lo._isNow = buffer.readInt();
		lo._map = buffer.readString() || "";
		lo._targetTimes = buffer.readInt();
		lo._isAuto = buffer.readInt();
		lo._battleType = buffer.readInt();
		lo._transformProgress = buffer.readInt();
		lo._star = buffer.readInt();
		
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

	public static get(id:number):TaskLO {
		if (this._store.length > 0)
			return this._store.getValue(id);

		if (this._buffer != null) {
			this.tryToInit();
			return this.get(id);
		}
		
		return null;
	}
}

