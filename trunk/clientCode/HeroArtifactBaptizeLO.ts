// HeroArtifactBaptizeLO.ts
// 此代码自动生成,不要手动修改.
// 来源：玩具洗练.xlsx

import { BinaryReader } from "../extension/stream/buffer/BinaryReader";
import { ConfigParserOutVo } from "../core/config/ConfigParserOutVo";
import { Dictionary } from "../extension/basecore/Dictionary";
export class HeroArtifactBaptizeLO {
	private static _buffer:BinaryReader;
	private static _count:number;

	private _code:number;
	public get code():number {
		return this._code;
	}
	private _attrQuality:number;
	public get attrQuality():number {
		return this._attrQuality;
	}
	private _attrGroup:number;
	public get attrGroup():number {
		return this._attrGroup;
	}
	private _attrType:number;
	public get attrType():number {
		return this._attrType;
	}
	private _attrWeight:number;
	public get attrWeight():number {
		return this._attrWeight;
	}
	private _attrRange:string;
	public get attrRange():string {
		return this._attrRange;
	}
	private _redCost:string;
	public get redCost():string {
		return this._redCost;
	}
	private _range:string;
	public get range():string {
		return this._range;
	}
	private _goldenCode:number;
	public get goldenCode():number {
		return this._goldenCode;
	}

	private static _store:Dictionary<number,HeroArtifactBaptizeLO> = new Dictionary<number,HeroArtifactBaptizeLO>();
	public static get store():Dictionary<number,HeroArtifactBaptizeLO>  {
		this.tryToInit();
		return this._store;
	}

	public static init(buffer:BinaryReader, len:number, count:number) {
		this._buffer = new BinaryReader();
		this._buffer.init(buffer.readBytes(len));
		this._count = count;
	}

	public static parseData(buffer:BinaryReader):HeroArtifactBaptizeLO {
		let lo = new HeroArtifactBaptizeLO();
		lo._code = buffer.readInt();
		lo._attrQuality = buffer.readInt();
		lo._attrGroup = buffer.readInt();
		lo._attrType = buffer.readInt();
		lo._attrWeight = buffer.readInt();
		lo._attrRange = buffer.readString() || "";
		lo._redCost = buffer.readString() || "";
		lo._range = buffer.readString() || "";
		lo._goldenCode = buffer.readInt();
		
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

	public static get(id:number):HeroArtifactBaptizeLO {
		if (this._store.length > 0)
			return this._store.getValue(id);

		if (this._buffer != null) {
			this.tryToInit();
			return this.get(id);
		}
		
		return null;
	}
}

