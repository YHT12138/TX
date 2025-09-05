// GuideStepLO.ts
// 此代码自动生成,不要手动修改.
// 来源：新手.xlsx

import { BinaryReader } from "../extension/stream/buffer/BinaryReader";
import { ConfigParserOutVo } from "../core/config/ConfigParserOutVo";
import { Vector2 } from "../module/common/baselo/Vector2";
import { LangParser } from "./LangParser";
import { Dictionary } from "../extension/basecore/Dictionary";
export class GuideStepLO {
	private static _buffer:BinaryReader;
	private static _count:number;

	private _id:number;
	public get id():number {
		return this._id;
	}
	private _condition:string;
	public get condition():string {
		return this._condition;
	}
	private _target:string;
	public get target():string {
		return this._target;
	}
	private _toucharea:string;
	public get toucharea():string {
		return this._toucharea;
	}
	private _operation:string;
	public get operation():string {
		return this._operation;
	}
	private _lockID:number;
	public get lockID():number {
		return this._lockID;
	}
	private _guideType:number;
	public get guideType():number {
		return this._guideType;
	}
	private _storyID:number;
	public get storyID():number {
		return this._storyID;
	}
	private _offset:Vector2;
	public get offset():Vector2 {
		return this._offset;
	}
	private _tips:string;
	public get tips():string {
		return this._tips;
	}

	private static _store:Dictionary<number,GuideStepLO> = new Dictionary<number,GuideStepLO>();
	public static get store():Dictionary<number,GuideStepLO>  {
		this.tryToInit();
		return this._store;
	}

	public static init(buffer:BinaryReader, len:number, count:number) {
		this._buffer = new BinaryReader();
		this._buffer.init(buffer.readBytes(len));
		this._count = count;
	}

	public static parseData(buffer:BinaryReader):GuideStepLO {
		let lo = new GuideStepLO();
		lo._id = buffer.readInt();
		lo._condition = buffer.readString() || "";
		lo._target = buffer.readString() || "";
		lo._toucharea = buffer.readString() || "";
		lo._operation = buffer.readString() || "";
		lo._lockID = buffer.readInt();
		lo._guideType = buffer.readInt();
		lo._storyID = buffer.readInt();
		lo._offset = Vector2.parserData(buffer);
		lo._tips = LangParser.getConfig(buffer.readString() || "");
		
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

	public static get(id:number):GuideStepLO {
		if (this._store.length > 0)
			return this._store.getValue(id);

		if (this._buffer != null) {
			this.tryToInit();
			return this.get(id);
		}
		
		return null;
	}
}

