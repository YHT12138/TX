// FriendPetInteractLO.ts
// 此代码自动生成,不要手动修改.
// 来源：好友.xlsx

import { BinaryReader } from "../extension/stream/buffer/BinaryReader";
import { ConfigParserOutVo } from "../core/config/ConfigParserOutVo";
import { LangParser } from "./LangParser";
import { Dictionary } from "../extension/basecore/Dictionary";
export class FriendPetInteractLO {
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
	private _desc1:string;
	public get desc1():string {
		return this._desc1;
	}
	private _desc2:string;
	public get desc2():string {
		return this._desc2;
	}
	private _img:string;
	public get img():string {
		return this._img;
	}
	private _type:number;
	public get type():number {
		return this._type;
	}
	private _action:number;
	public get action():number {
		return this._action;
	}
	private _weight:number;
	public get weight():number {
		return this._weight;
	}
	private _desc3:string;
	public get desc3():string {
		return this._desc3;
	}
	private _poolRewards:string;
	public get poolRewards():string {
		return this._poolRewards;
	}
	private _broadcastType:number;
	public get broadcastType():number {
		return this._broadcastType;
	}

	private static _store:Dictionary<number,FriendPetInteractLO> = new Dictionary<number,FriendPetInteractLO>();
	public static get store():Dictionary<number,FriendPetInteractLO>  {
		this.tryToInit();
		return this._store;
	}

	public static init(buffer:BinaryReader, len:number, count:number) {
		this._buffer = new BinaryReader();
		this._buffer.init(buffer.readBytes(len));
		this._count = count;
	}

	public static parseData(buffer:BinaryReader):FriendPetInteractLO {
		let lo = new FriendPetInteractLO();
		lo._id = buffer.readInt();
		lo._name = buffer.readString() || "";
		lo._desc1 = LangParser.getConfig(buffer.readString() || "");
		lo._desc2 = LangParser.getConfig(buffer.readString() || "");
		lo._img = buffer.readString() || "";
		lo._type = buffer.readInt();
		lo._action = buffer.readInt();
		lo._weight = buffer.readInt();
		lo._desc3 = LangParser.getConfig(buffer.readString() || "");
		lo._poolRewards = buffer.readString() || "";
		lo._broadcastType = buffer.readInt();
		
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

	public static get(id:number):FriendPetInteractLO {
		if (this._store.length > 0)
			return this._store.getValue(id);

		if (this._buffer != null) {
			this.tryToInit();
			return this.get(id);
		}
		
		return null;
	}
}

