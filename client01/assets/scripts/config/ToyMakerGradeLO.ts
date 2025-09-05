// ToyMakerGradeLO.ts
// 此代码自动生成,不要手动修改.
// 来源：玩具机.xlsx

import { BinaryReader } from "../extension/stream/buffer/BinaryReader";
import { ConfigParserOutVo } from "../core/config/ConfigParserOutVo";
import { Dictionary } from "../extension/basecore/Dictionary";
export class ToyMakerGradeLO {
	private static _buffer:BinaryReader;
	private static _count:number;

	private _code:number;
	public get code():number {
		return this._code;
	}
	private _entryCode:number;
	public get entryCode():number {
		return this._entryCode;
	}
	private _grade:number;
	public get grade():number {
		return this._grade;
	}
	private _reward:string;
	public get reward():string {
		return this._reward;
	}

	private static _store:Dictionary<number,ToyMakerGradeLO> = new Dictionary<number,ToyMakerGradeLO>();
	public static get store():Dictionary<number,ToyMakerGradeLO>  {
		this.tryToInit();
		return this._store;
	}

	public static init(buffer:BinaryReader, len:number, count:number) {
		this._buffer = new BinaryReader();
		this._buffer.init(buffer.readBytes(len));
		this._count = count;
	}

	public static parseData(buffer:BinaryReader):ToyMakerGradeLO {
		let lo = new ToyMakerGradeLO();
		lo._code = buffer.readInt();
		lo._entryCode = buffer.readInt();
		lo._grade = buffer.readInt();
		lo._reward = buffer.readString() || "";
		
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

	public static get(id:number):ToyMakerGradeLO {
		if (this._store.length > 0)
			return this._store.getValue(id);

		if (this._buffer != null) {
			this.tryToInit();
			return this.get(id);
		}
		
		return null;
	}
}

