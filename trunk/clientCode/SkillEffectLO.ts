// SkillEffectLO.ts
// 此代码自动生成,不要手动修改.
// 来源：技能.xlsx

import { BinaryReader } from "../extension/stream/buffer/BinaryReader";
import { ConfigParserOutVo } from "../core/config/ConfigParserOutVo";
import { List } from "../extension/basecore/List";
import { Json } from "../extension/basecore/Json";
import { Dictionary } from "../extension/basecore/Dictionary";
export class SkillEffectLO {
	private static _buffer:BinaryReader;
	private static _count:number;

	private _id:number;
	public get id():number {
		return this._id;
	}
	private _type:number;
	public get type():number {
		return this._type;
	}
	private _targetType:number;
	public get targetType():number {
		return this._targetType;
	}
	private _hurtTarget:List<number>;
	public get hurtTarget():List<number> {
		return this._hurtTarget;
	}
	private _coefficient:number;
	public get coefficient():number {
		return this._coefficient;
	}
	private _buff:List<number>;
	public get buff():List<number> {
		return this._buff;
	}
	private _tiggerCondition:any;
	public get tiggerCondition():any {
		return this._tiggerCondition;
	}
	private _numericalSource:number;
	public get numericalSource():number {
		return this._numericalSource;
	}
	private _modelId:string;
	public get modelId():string {
		return this._modelId;
	}
	private _addition:string;
	public get addition():string {
		return this._addition;
	}
	private _buffFirst:number;
	public get buffFirst():number {
		return this._buffFirst;
	}
	private _typeEx:List<number>;
	public get typeEx():List<number> {
		return this._typeEx;
	}
	private _tmpBuff:List<number>;
	public get tmpBuff():List<number> {
		return this._tmpBuff;
	}

	private static _store:Dictionary<number,SkillEffectLO> = new Dictionary<number,SkillEffectLO>();
	public static get store():Dictionary<number,SkillEffectLO>  {
		this.tryToInit();
		return this._store;
	}

	public static init(buffer:BinaryReader, len:number, count:number) {
		this._buffer = new BinaryReader();
		this._buffer.init(buffer.readBytes(len));
		this._count = count;
	}

	public static parseData(buffer:BinaryReader):SkillEffectLO {
		let lo = new SkillEffectLO();
		lo._id = buffer.readInt();
		lo._type = buffer.readInt();
		lo._targetType = buffer.readInt();
		let valueData_1:List<number>;
		let valueData_1_len = buffer.readInt();
		if (valueData_1_len > 0) {
			valueData_1 = new List<number>();
			for (let i_1 = 0; i_1 < valueData_1_len; i_1++) {
				valueData_1.add(buffer.readInt());
			}
			valueData_1.setReadonly(true);
		}
		lo._hurtTarget = valueData_1;
		lo._coefficient = buffer.readInt();
		let valueData_2:List<number>;
		let valueData_2_len = buffer.readInt();
		if (valueData_2_len > 0) {
			valueData_2 = new List<number>();
			for (let i_2 = 0; i_2 < valueData_2_len; i_2++) {
				valueData_2.add(buffer.readInt());
			}
			valueData_2.setReadonly(true);
		}
		lo._buff = valueData_2;
		lo._tiggerCondition = Json.parse(buffer.readString());
		lo._numericalSource = buffer.readInt();
		lo._modelId = buffer.readString() || "";
		lo._addition = buffer.readString() || "";
		lo._buffFirst = buffer.readInt();
		let valueData_3:List<number>;
		let valueData_3_len = buffer.readInt();
		if (valueData_3_len > 0) {
			valueData_3 = new List<number>();
			for (let i_3 = 0; i_3 < valueData_3_len; i_3++) {
				valueData_3.add(buffer.readInt());
			}
			valueData_3.setReadonly(true);
		}
		lo._typeEx = valueData_3;
		let valueData_4:List<number>;
		let valueData_4_len = buffer.readInt();
		if (valueData_4_len > 0) {
			valueData_4 = new List<number>();
			for (let i_4 = 0; i_4 < valueData_4_len; i_4++) {
				valueData_4.add(buffer.readInt());
			}
			valueData_4.setReadonly(true);
		}
		lo._tmpBuff = valueData_4;
		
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

	public static get(id:number):SkillEffectLO {
		if (this._store.length > 0)
			return this._store.getValue(id);

		if (this._buffer != null) {
			this.tryToInit();
			return this.get(id);
		}
		
		return null;
	}
}

