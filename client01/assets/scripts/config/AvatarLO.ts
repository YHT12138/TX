// AvatarLO.ts
// 此代码自动生成,不要手动修改.
// 来源：外观.xlsx

import { BinaryReader } from "../extension/stream/buffer/BinaryReader";
import { ConfigParserOutVo } from "../core/config/ConfigParserOutVo";
import { LangParser } from "./LangParser";
import { List } from "../extension/basecore/List";
import { Dictionary } from "../extension/basecore/Dictionary";
export class AvatarLO {
	private static _buffer:BinaryReader;
	private static _count:number;

	private _code:number;
	public get code():number {
		return this._code;
	}
	private _name:string;
	public get name():string {
		return this._name;
	}
	private _avatar:string;
	public get avatar():string {
		return this._avatar;
	}
	private _avatar2:string;
	public get avatar2():string {
		return this._avatar2;
	}
	private _avatar3:string;
	public get avatar3():string {
		return this._avatar3;
	}
	private _desc:string;
	public get desc():string {
		return this._desc;
	}
	private _model:string;
	public get model():string {
		return this._model;
	}
	private _size:number;
	public get size():number {
		return this._size;
	}
	private _isMulTex:number;
	public get isMulTex():number {
		return this._isMulTex;
	}
	private _type:number;
	public get type():number {
		return this._type;
	}
	private _subtype:number;
	public get subtype():number {
		return this._subtype;
	}
	private _avatarFull:string;
	public get avatarFull():string {
		return this._avatarFull;
	}
	private _talks:List<string>;
	public get talks():List<string> {
		return this._talks;
	}
	private _dermaColor:number;
	public get dermaColor():number {
		return this._dermaColor;
	}
	private _dermaPic:string;
	public get dermaPic():string {
		return this._dermaPic;
	}
	private _championDesc:string;
	public get championDesc():string {
		return this._championDesc;
	}

	private static _store:Dictionary<number,AvatarLO> = new Dictionary<number,AvatarLO>();
	public static get store():Dictionary<number,AvatarLO>  {
		this.tryToInit();
		return this._store;
	}

	public static init(buffer:BinaryReader, len:number, count:number) {
		this._buffer = new BinaryReader();
		this._buffer.init(buffer.readBytes(len));
		this._count = count;
	}

	public static parseData(buffer:BinaryReader):AvatarLO {
		let lo = new AvatarLO();
		lo._code = buffer.readInt();
		lo._name = LangParser.getConfig(buffer.readString() || "");
		lo._avatar = buffer.readString() || "";
		lo._avatar2 = buffer.readString() || "";
		lo._avatar3 = buffer.readString() || "";
		lo._desc = LangParser.getConfig(buffer.readString() || "");
		lo._model = buffer.readString() || "";
		lo._size = buffer.readInt();
		lo._isMulTex = buffer.readInt();
		lo._type = buffer.readInt();
		lo._subtype = buffer.readInt();
		lo._avatarFull = buffer.readString() || "";
		let valueData_1:List<string>;
		let valueData_1_len = buffer.readInt();
		if (valueData_1_len > 0) {
			valueData_1 = new List<string>();
			for (let i_1 = 0; i_1 < valueData_1_len; i_1++) {
				valueData_1.add(buffer.readString());
			}
			valueData_1.setReadonly(true);
		}
		lo._talks = valueData_1;
		lo._dermaColor = buffer.readInt();
		lo._dermaPic = buffer.readString() || "";
		lo._championDesc = buffer.readString() || "";
		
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

	public static get(id:number):AvatarLO {
		if (this._store.length > 0)
			return this._store.getValue(id);

		if (this._buffer != null) {
			this.tryToInit();
			return this.get(id);
		}
		
		return null;
	}
}

