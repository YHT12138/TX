// DailyFortressChapterLO.ts
// 此代码自动生成,不要手动修改.
// 来源：日常副本.xlsx

import { BinaryReader } from "../extension/stream/buffer/BinaryReader";
import { ConfigParserOutVo } from "../core/config/ConfigParserOutVo";
import { List } from "../extension/basecore/List";
import { LangParser } from "./LangParser";
import { Dictionary } from "../extension/basecore/Dictionary";
export class DailyFortressChapterLO {
	private static _buffer:BinaryReader;
	private static _count:number;

	private _code:number;
	public get code():number {
		return this._code;
	}
	private _weekNumL:List<number>;
	public get weekNumL():List<number> {
		return this._weekNumL;
	}
	private _stageL:List<number>;
	public get stageL():List<number> {
		return this._stageL;
	}
	private _bgIcon:string;
	public get bgIcon():string {
		return this._bgIcon;
	}
	private _chapterName:string;
	public get chapterName():string {
		return this._chapterName;
	}

	private static _store:Dictionary<number,DailyFortressChapterLO> = new Dictionary<number,DailyFortressChapterLO>();
	public static get store():Dictionary<number,DailyFortressChapterLO>  {
		this.tryToInit();
		return this._store;
	}

	public static init(buffer:BinaryReader, len:number, count:number) {
		this._buffer = new BinaryReader();
		this._buffer.init(buffer.readBytes(len));
		this._count = count;
	}

	public static parseData(buffer:BinaryReader):DailyFortressChapterLO {
		let lo = new DailyFortressChapterLO();
		lo._code = buffer.readInt();
		let valueData_1:List<number>;
		let valueData_1_len = buffer.readInt();
		if (valueData_1_len > 0) {
			valueData_1 = new List<number>();
			for (let i_1 = 0; i_1 < valueData_1_len; i_1++) {
				valueData_1.add(buffer.readNumber());
			}
			valueData_1.setReadonly(true);
		}
		lo._weekNumL = valueData_1;
		let valueData_2:List<number>;
		let valueData_2_len = buffer.readInt();
		if (valueData_2_len > 0) {
			valueData_2 = new List<number>();
			for (let i_2 = 0; i_2 < valueData_2_len; i_2++) {
				valueData_2.add(buffer.readNumber());
			}
			valueData_2.setReadonly(true);
		}
		lo._stageL = valueData_2;
		lo._bgIcon = buffer.readString() || "";
		lo._chapterName = LangParser.getConfig(buffer.readString() || "");
		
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

	public static get(id:number):DailyFortressChapterLO {
		if (this._store.length > 0)
			return this._store.getValue(id);

		if (this._buffer != null) {
			this.tryToInit();
			return this.get(id);
		}
		
		return null;
	}
}

