// TargetTaskChapterLO.ts
// 此代码自动生成,不要手动修改.
// 来源：任务.xlsx

import { BinaryReader } from "../extension/stream/buffer/BinaryReader";
import { ConfigParserOutVo } from "../core/config/ConfigParserOutVo";
import { RewardList } from "../module/common/entites/base/RewardList";
import { LangParser } from "./LangParser";
import { Dictionary } from "../extension/basecore/Dictionary";
export class TargetTaskChapterLO {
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
	private _taskCodes:string;
	public get taskCodes():string {
		return this._taskCodes;
	}
	private _rewards:RewardList;
	public get rewards():RewardList {
		return this._rewards;
	}
	private _icon:string;
	public get icon():string {
		return this._icon;
	}
	private _desc:string;
	public get desc():string {
		return this._desc;
	}

	private static _store:Dictionary<number,TargetTaskChapterLO> = new Dictionary<number,TargetTaskChapterLO>();
	public static get store():Dictionary<number,TargetTaskChapterLO>  {
		this.tryToInit();
		return this._store;
	}

	public static init(buffer:BinaryReader, len:number, count:number) {
		this._buffer = new BinaryReader();
		this._buffer.init(buffer.readBytes(len));
		this._count = count;
	}

	public static parseData(buffer:BinaryReader):TargetTaskChapterLO {
		let lo = new TargetTaskChapterLO();
		lo._code = buffer.readInt();
		lo._type = buffer.readInt();
		lo._taskCodes = buffer.readString() || "";
		lo._rewards = RewardList.parserData(buffer);
		lo._icon = buffer.readString() || "";
		lo._desc = LangParser.getConfig(buffer.readString() || "");
		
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

	public static get(id:number):TargetTaskChapterLO {
		if (this._store.length > 0)
			return this._store.getValue(id);

		if (this._buffer != null) {
			this.tryToInit();
			return this.get(id);
		}
		
		return null;
	}
}

