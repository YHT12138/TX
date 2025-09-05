// NewMagpieEventLO.ts
// 此代码自动生成,不要手动修改.
// 来源：迎春活动迷宫.xlsx

import { BinaryReader } from "../extension/stream/buffer/BinaryReader";
import { ConfigParserOutVo } from "../core/config/ConfigParserOutVo";
import { Json } from "../extension/basecore/Json";
import { LangParser } from "./LangParser";
import { Dictionary } from "../extension/basecore/Dictionary";
export class NewMagpieEventLO {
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
	private _rewards:any;
	public get rewards():any {
		return this._rewards;
	}
	private _gifts:any;
	public get gifts():any {
		return this._gifts;
	}
	private _shop:any;
	public get shop():any {
		return this._shop;
	}
	private _buff:any;
	public get buff():any {
		return this._buff;
	}
	private _color:number;
	public get color():number {
		return this._color;
	}
	private _chapterId:number;
	public get chapterId():number {
		return this._chapterId;
	}
	private _desc:string;
	public get desc():string {
		return this._desc;
	}
	private _image:string;
	public get image():string {
		return this._image;
	}
	private _question:string;
	public get question():string {
		return this._question;
	}
	private _option:any;
	public get option():any {
		return this._option;
	}
	private _optionRewards:any;
	public get optionRewards():any {
		return this._optionRewards;
	}
	private _rewardDesc:any;
	public get rewardDesc():any {
		return this._rewardDesc;
	}
	private _activityType:number;
	public get activityType():number {
		return this._activityType;
	}

	private static _store:Dictionary<number,NewMagpieEventLO> = new Dictionary<number,NewMagpieEventLO>();
	public static get store():Dictionary<number,NewMagpieEventLO>  {
		this.tryToInit();
		return this._store;
	}

	public static init(buffer:BinaryReader, len:number, count:number) {
		this._buffer = new BinaryReader();
		this._buffer.init(buffer.readBytes(len));
		this._count = count;
	}

	public static parseData(buffer:BinaryReader):NewMagpieEventLO {
		let lo = new NewMagpieEventLO();
		lo._id = buffer.readInt();
		lo._type = buffer.readInt();
		lo._rewards = Json.parse(buffer.readString());
		lo._gifts = Json.parse(buffer.readString());
		lo._shop = Json.parse(buffer.readString());
		lo._buff = Json.parse(buffer.readString());
		lo._color = buffer.readInt();
		lo._chapterId = buffer.readInt();
		lo._desc = LangParser.getConfig(buffer.readString() || "");
		lo._image = buffer.readString() || "";
		lo._question = buffer.readString() || "";
		lo._option = Json.parse(buffer.readString());
		lo._optionRewards = Json.parse(buffer.readString());
		lo._rewardDesc = Json.parse(buffer.readString());
		lo._activityType = buffer.readInt();
		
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

	public static get(id:number):NewMagpieEventLO {
		if (this._store.length > 0)
			return this._store.getValue(id);

		if (this._buffer != null) {
			this.tryToInit();
			return this.get(id);
		}
		
		return null;
	}
}

