// GuildAvatarLO.ts
// 此代码自动生成,不要手动修改.
// 来源：公会.xlsx

import { BinaryReader } from "../extension/stream/buffer/BinaryReader";
import { ConfigParserOutVo } from "../core/config/ConfigParserOutVo";
import { LangParser } from "./LangParser";
import { Dictionary } from "../extension/basecore/Dictionary";
export class GuildAvatarLO {
	private static _buffer:BinaryReader;
	private static _count:number;

	private _id:number;
	public get id():number {
		return this._id;
	}
	private _avatar:string;
	public get avatar():string {
		return this._avatar;
	}
	private _avatar_name:string;
	public get avatar_name():string {
		return this._avatar_name;
	}
	private _condition:string;
	public get condition():string {
		return this._condition;
	}
	private _item_icon:string;
	public get item_icon():string {
		return this._item_icon;
	}
	private _desc:string;
	public get desc():string {
		return this._desc;
	}

	private static _store:Dictionary<number,GuildAvatarLO> = new Dictionary<number,GuildAvatarLO>();
	public static get store():Dictionary<number,GuildAvatarLO>  {
		this.tryToInit();
		return this._store;
	}

	public static init(buffer:BinaryReader, len:number, count:number) {
		this._buffer = new BinaryReader();
		this._buffer.init(buffer.readBytes(len));
		this._count = count;
	}

	public static parseData(buffer:BinaryReader):GuildAvatarLO {
		let lo = new GuildAvatarLO();
		lo._id = buffer.readInt();
		lo._avatar = buffer.readString() || "";
		lo._avatar_name = LangParser.getConfig(buffer.readString() || "");
		lo._condition = buffer.readString() || "";
		lo._item_icon = buffer.readString() || "";
		lo._desc = buffer.readString() || "";
		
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

	public static get(id:number):GuildAvatarLO {
		if (this._store.length > 0)
			return this._store.getValue(id);

		if (this._buffer != null) {
			this.tryToInit();
			return this.get(id);
		}
		
		return null;
	}
}

