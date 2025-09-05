// SkillBaseLO.ts
// 此代码自动生成,不要手动修改.
// 来源：技能.xlsx

import { BinaryReader } from "../extension/stream/buffer/BinaryReader";
import { ConfigParserOutVo } from "../core/config/ConfigParserOutVo";
import { LangParser } from "./LangParser";
import { List } from "../extension/basecore/List";
import { Json } from "../extension/basecore/Json";
import { Dictionary } from "../extension/basecore/Dictionary";
export class SkillBaseLO {
	private static _buffer:BinaryReader;
	private static _count:number;

	private _id:number;
	public get id():number {
		return this._id;
	}
	private _name:string;
	public get name():string {
		return this._name;
	}
	private _icon:string;
	public get icon():string {
		return this._icon;
	}
	private _subType:number;
	public get subType():number {
		return this._subType;
	}
	private _desc:string;
	public get desc():string {
		return this._desc;
	}
	private _iconName:string;
	public get iconName():string {
		return this._iconName;
	}
	private _conduct:number;
	public get conduct():number {
		return this._conduct;
	}
	private _action:number;
	public get action():number {
		return this._action;
	}
	private _angerCost:number;
	public get angerCost():number {
		return this._angerCost;
	}
	private _level:number;
	public get level():number {
		return this._level;
	}
	private _skillEffect:List<number>;
	public get skillEffect():List<number> {
		return this._skillEffect;
	}
	private _timelyEffect:List<number>;
	public get timelyEffect():List<number> {
		return this._timelyEffect;
	}
	private _tiggerCondition:any;
	public get tiggerCondition():any {
		return this._tiggerCondition;
	}
	private _times:number;
	public get times():number {
		return this._times;
	}
	private _attr:string;
	public get attr():string {
		return this._attr;
	}
	private _invalid:number;
	public get invalid():number {
		return this._invalid;
	}
	private _subSkills:List<number>;
	public get subSkills():List<number> {
		return this._subSkills;
	}
	private _skillType:number;
	public get skillType():number {
		return this._skillType;
	}
	private _killRecover:number;
	public get killRecover():number {
		return this._killRecover;
	}
	private _nextCode:number;
	public get nextCode():number {
		return this._nextCode;
	}
	private _label:string;
	public get label():string {
		return this._label;
	}
	private _roundTrTimes:number;
	public get roundTrTimes():number {
		return this._roundTrTimes;
	}
	private _allTrTimes:number;
	public get allTrTimes():number {
		return this._allTrTimes;
	}
	private _derma:List<List<number>>;
	public get derma():List<List<number>> {
		return this._derma;
	}
	private _pvpLose:number;
	public get pvpLose():number {
		return this._pvpLose;
	}

	private static _store:Dictionary<number,SkillBaseLO> = new Dictionary<number,SkillBaseLO>();
	public static get store():Dictionary<number,SkillBaseLO>  {
		this.tryToInit();
		return this._store;
	}

	public static init(buffer:BinaryReader, len:number, count:number) {
		this._buffer = new BinaryReader();
		this._buffer.init(buffer.readBytes(len));
		this._count = count;
	}

	public static parseData(buffer:BinaryReader):SkillBaseLO {
		let lo = new SkillBaseLO();
		lo._id = buffer.readInt();
		lo._name = LangParser.getConfig(buffer.readString() || "");
		lo._icon = buffer.readString() || "";
		lo._subType = buffer.readInt();
		lo._desc = LangParser.getConfig(buffer.readString() || "");
		lo._iconName = buffer.readString() || "";
		lo._conduct = buffer.readInt();
		lo._action = buffer.readInt();
		lo._angerCost = buffer.readInt();
		lo._level = buffer.readInt();
		let valueData_1:List<number>;
		let valueData_1_len = buffer.readInt();
		if (valueData_1_len > 0) {
			valueData_1 = new List<number>();
			for (let i_1 = 0; i_1 < valueData_1_len; i_1++) {
				valueData_1.add(buffer.readInt());
			}
			valueData_1.setReadonly(true);
		}
		lo._skillEffect = valueData_1;
		let valueData_2:List<number>;
		let valueData_2_len = buffer.readInt();
		if (valueData_2_len > 0) {
			valueData_2 = new List<number>();
			for (let i_2 = 0; i_2 < valueData_2_len; i_2++) {
				valueData_2.add(buffer.readInt());
			}
			valueData_2.setReadonly(true);
		}
		lo._timelyEffect = valueData_2;
		lo._tiggerCondition = Json.parse(buffer.readString());
		lo._times = buffer.readInt();
		lo._attr = buffer.readString() || "";
		lo._invalid = buffer.readInt();
		let valueData_3:List<number>;
		let valueData_3_len = buffer.readInt();
		if (valueData_3_len > 0) {
			valueData_3 = new List<number>();
			for (let i_3 = 0; i_3 < valueData_3_len; i_3++) {
				valueData_3.add(buffer.readInt());
			}
			valueData_3.setReadonly(true);
		}
		lo._subSkills = valueData_3;
		lo._skillType = buffer.readInt();
		lo._killRecover = buffer.readInt();
		lo._nextCode = buffer.readInt();
		lo._label = LangParser.getConfig(buffer.readString() || "");
		lo._roundTrTimes = buffer.readInt();
		lo._allTrTimes = buffer.readInt();
		let valueData_4:List<List<number>>;
		let valueData_4_len = buffer.readInt();
		if (valueData_4_len > 0) {
			valueData_4 = new List<List<number>>();
			for (let i_4 = 0; i_4 < valueData_4_len; i_4++) {
			let valueData_5:List<number>;
				let valueData_5_len = buffer.readInt();
				if (valueData_5_len > 0) {
					valueData_5 = new List<number>();
					for (let i_5 = 0; i_5 < valueData_5_len; i_5++) {
						valueData_5.add(buffer.readInt());
					}
				}
			valueData_5.setReadonly(true);
			}
			valueData_4.setReadonly(true);
		}
		lo._derma = valueData_4;
		lo._pvpLose = buffer.readInt();
		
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

	public static get(id:number):SkillBaseLO {
		if (this._store.length > 0)
			return this._store.getValue(id);

		if (this._buffer != null) {
			this.tryToInit();
			return this.get(id);
		}
		
		return null;
	}
}

