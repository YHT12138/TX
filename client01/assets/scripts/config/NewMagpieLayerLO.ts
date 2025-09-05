// NewMagpieLayerLO.ts
// 此代码自动生成,不要手动修改.
// 来源：迎春活动迷宫.xlsx

import { BinaryReader } from "../extension/stream/buffer/BinaryReader";
import { ConfigParserOutVo } from "../core/config/ConfigParserOutVo";
import { Dictionary } from "../extension/basecore/Dictionary";
export class NewMagpieLayerLO {
	private static _buffer:BinaryReader;
	private static _count:number;

	private _id:number;
	public get id():number {
		return this._id;
	}
	private _layerId:number;
	public get layerId():number {
		return this._layerId;
	}
	private _chapterId:number;
	public get chapterId():number {
		return this._chapterId;
	}
	private _eventPool:string;
	public get eventPool():string {
		return this._eventPool;
	}
	private _showPool:string;
	public get showPool():string {
		return this._showPool;
	}
	private _fixEvent:string;
	public get fixEvent():string {
		return this._fixEvent;
	}
	private _activityType:number;
	public get activityType():number {
		return this._activityType;
	}

	private static _store:Dictionary<number,NewMagpieLayerLO> = new Dictionary<number,NewMagpieLayerLO>();
	public static get store():Dictionary<number,NewMagpieLayerLO>  {
		this.tryToInit();
		return this._store;
	}

	public static init(buffer:BinaryReader, len:number, count:number) {
		this._buffer = new BinaryReader();
		this._buffer.init(buffer.readBytes(len));
		this._count = count;
	}

	public static parseData(buffer:BinaryReader):NewMagpieLayerLO {
		let lo = new NewMagpieLayerLO();
		lo._id = buffer.readInt();
		lo._layerId = buffer.readInt();
		lo._chapterId = buffer.readInt();
		lo._eventPool = buffer.readString() || "";
		lo._showPool = buffer.readString() || "";
		lo._fixEvent = buffer.readString() || "";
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

	public static get(id:number):NewMagpieLayerLO {
		if (this._store.length > 0)
			return this._store.getValue(id);

		if (this._buffer != null) {
			this.tryToInit();
			return this.get(id);
		}
		
		return null;
	}
}

