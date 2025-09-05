// FriendPetMailLO.ts
// 此代码自动生成,不要手动修改.
// 来源：好友.xlsx

import { BinaryReader } from "../extension/stream/buffer/BinaryReader";
import { ConfigParserOutVo } from "../core/config/ConfigParserOutVo";
import { LangParser } from "./LangParser";
import { Dictionary } from "../extension/basecore/Dictionary";
export class FriendPetMailLO {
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
	private _result:number;
	public get result():number {
		return this._result;
	}
	private _title:string;
	public get title():string {
		return this._title;
	}
	private _desc1:string;
	public get desc1():string {
		return this._desc1;
	}
	private _desc2:string;
	public get desc2():string {
		return this._desc2;
	}
	private _desc3:string;
	public get desc3():string {
		return this._desc3;
	}
	private _array1:number;
	public get array1():number {
		return this._array1;
	}
	private _array2:number;
	public get array2():number {
		return this._array2;
	}
	private _array3:number;
	public get array3():number {
		return this._array3;
	}

	private static _store:Dictionary<number,FriendPetMailLO> = new Dictionary<number,FriendPetMailLO>();
	public static get store():Dictionary<number,FriendPetMailLO>  {
		this.tryToInit();
		return this._store;
	}

	public static init(buffer:BinaryReader, len:number, count:number) {
		this._buffer = new BinaryReader();
		this._buffer.init(buffer.readBytes(len));
		this._count = count;
	}

	public static parseData(buffer:BinaryReader):FriendPetMailLO {
		let lo = new FriendPetMailLO();
		lo._code = buffer.readInt();
		lo._type = buffer.readInt();
		lo._result = buffer.readInt();
		lo._title = LangParser.getConfig(buffer.readString() || "");
		lo._desc1 = LangParser.getConfig(buffer.readString() || "");
		lo._desc2 = LangParser.getConfig(buffer.readString() || "");
		lo._desc3 = LangParser.getConfig(buffer.readString() || "");
		lo._array1 = buffer.readInt();
		lo._array2 = buffer.readInt();
		lo._array3 = buffer.readInt();
		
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

	public static get(id:number):FriendPetMailLO {
		if (this._store.length > 0)
			return this._store.getValue(id);

		if (this._buffer != null) {
			this.tryToInit();
			return this.get(id);
		}
		
		return null;
	}
}

