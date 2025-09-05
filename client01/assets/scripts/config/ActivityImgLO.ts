// ActivityImgLO.ts
// 此代码自动生成,不要手动修改.
// 来源：活动配置.xlsx

import { BinaryReader } from "../extension/stream/buffer/BinaryReader";
import { ConfigParserOutVo } from "../core/config/ConfigParserOutVo";
import { LangParser } from "./LangParser";
import { Dictionary } from "../extension/basecore/Dictionary";
export class ActivityImgLO {
	private static _buffer:BinaryReader;
	private static _count:number;

	private _id:number;
	public get id():number {
		return this._id;
	}
	private _img_icon:string;
	public get img_icon():string {
		return this._img_icon;
	}
	private _img_title:string;
	public get img_title():string {
		return this._img_title;
	}
	private _img_bg:string;
	public get img_bg():string {
		return this._img_bg;
	}
	private _img_item:string;
	public get img_item():string {
		return this._img_item;
	}
	private _des:string;
	public get des():string {
		return this._des;
	}
	private _priority:number;
	public get priority():number {
		return this._priority;
	}
	private _inList:number;
	public get inList():number {
		return this._inList;
	}
	private _entrance:number;
	public get entrance():number {
		return this._entrance;
	}
	private _des_title:string;
	public get des_title():string {
		return this._des_title;
	}

	private static _store:Dictionary<number,ActivityImgLO> = new Dictionary<number,ActivityImgLO>();
	public static get store():Dictionary<number,ActivityImgLO>  {
		this.tryToInit();
		return this._store;
	}

	public static init(buffer:BinaryReader, len:number, count:number) {
		this._buffer = new BinaryReader();
		this._buffer.init(buffer.readBytes(len));
		this._count = count;
	}

	public static parseData(buffer:BinaryReader):ActivityImgLO {
		let lo = new ActivityImgLO();
		lo._id = buffer.readInt();
		lo._img_icon = buffer.readString() || "";
		lo._img_title = buffer.readString() || "";
		lo._img_bg = buffer.readString() || "";
		lo._img_item = buffer.readString() || "";
		lo._des = buffer.readString() || "";
		lo._priority = buffer.readInt();
		lo._inList = buffer.readInt();
		lo._entrance = buffer.readInt();
		lo._des_title = LangParser.getConfig(buffer.readString() || "");
		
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

	public static get(id:number):ActivityImgLO {
		if (this._store.length > 0)
			return this._store.getValue(id);

		if (this._buffer != null) {
			this.tryToInit();
			return this.get(id);
		}
		
		return null;
	}
}

