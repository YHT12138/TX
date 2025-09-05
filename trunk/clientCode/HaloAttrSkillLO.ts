// HaloAttrSkillLO.ts
// 此代码自动生成,不要手动修改.
// 来源：光环.xlsx

import { BinaryReader } from "../extension/stream/buffer/BinaryReader";
import { ConfigParserOutVo } from "../core/config/ConfigParserOutVo";
import { List } from "../extension/basecore/List";
export class HaloAttrSkillLO {
	private static _buffer:BinaryReader;
	private static _count:number;

	private _code:number;
	public get code():number {
		return this._code;
	}
	private _color:number;
	public get color():number {
		return this._color;
	}
	private _attrskilltype:number;
	public get attrskilltype():number {
		return this._attrskilltype;
	}
	private _weigth:number;
	public get weigth():number {
		return this._weigth;
	}

	private static _store:List<HaloAttrSkillLO> = new List<HaloAttrSkillLO>();
	public static get store():List<HaloAttrSkillLO>  {
		this.tryToInit();
		return this._store;
	}

	public static init(buffer:BinaryReader, len:number, count:number) {
		this._buffer = new BinaryReader();
		this._buffer.init(buffer.readBytes(len));
		this._count = count;
	}

	public static parseData(buffer:BinaryReader):HaloAttrSkillLO {
		let lo = new HaloAttrSkillLO();
		lo._code = buffer.readInt();
		lo._color = buffer.readInt();
		lo._attrskilltype = buffer.readInt();
		lo._weigth = buffer.readInt();
		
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
			this._store.add(lo);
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

	public static get(index:number):HaloAttrSkillLO {
		if (this._store.length > 0)
			return this._store.get(index);

		if (this._buffer != null) {
			this.tryToInit();
			return this.get(index);
		}
		
		return null;
	}
}

