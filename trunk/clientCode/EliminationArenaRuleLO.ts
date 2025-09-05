// EliminationArenaRuleLO.ts
// 此代码自动生成,不要手动修改.
// 来源：武神大会.xlsx

import { BinaryReader } from "../extension/stream/buffer/BinaryReader";
import { ConfigParserOutVo } from "../core/config/ConfigParserOutVo";
import { Dictionary } from "../extension/basecore/Dictionary";
export class EliminationArenaRuleLO {
	private static _buffer:BinaryReader;
	private static _count:number;

	private _code:number;
	public get code():number {
		return this._code;
	}
	private _fighter:string;
	public get fighter():string {
		return this._fighter;
	}
	private _groupId1:number;
	public get groupId1():number {
		return this._groupId1;
	}
	private _groupId2:number;
	public get groupId2():number {
		return this._groupId2;
	}
	private _groupId3:number;
	public get groupId3():number {
		return this._groupId3;
	}
	private _groupId4:number;
	public get groupId4():number {
		return this._groupId4;
	}
	private _groupId5:number;
	public get groupId5():number {
		return this._groupId5;
	}

	private static _store:Dictionary<number,EliminationArenaRuleLO> = new Dictionary<number,EliminationArenaRuleLO>();
	public static get store():Dictionary<number,EliminationArenaRuleLO>  {
		this.tryToInit();
		return this._store;
	}

	public static init(buffer:BinaryReader, len:number, count:number) {
		this._buffer = new BinaryReader();
		this._buffer.init(buffer.readBytes(len));
		this._count = count;
	}

	public static parseData(buffer:BinaryReader):EliminationArenaRuleLO {
		let lo = new EliminationArenaRuleLO();
		lo._code = buffer.readInt();
		lo._fighter = buffer.readString() || "";
		lo._groupId1 = buffer.readInt();
		lo._groupId2 = buffer.readInt();
		lo._groupId3 = buffer.readInt();
		lo._groupId4 = buffer.readInt();
		lo._groupId5 = buffer.readInt();
		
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

	public static get(id:number):EliminationArenaRuleLO {
		if (this._store.length > 0)
			return this._store.getValue(id);

		if (this._buffer != null) {
			this.tryToInit();
			return this.get(id);
		}
		
		return null;
	}
}

