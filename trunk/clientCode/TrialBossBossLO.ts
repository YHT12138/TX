// TrialBossBossLO.ts
// 此代码自动生成,不要手动修改.
// 来源：试炼boss.xlsx

import { BinaryReader } from "../extension/stream/buffer/BinaryReader";
import { ConfigParserOutVo } from "../core/config/ConfigParserOutVo";
import { Dictionary } from "../extension/basecore/Dictionary";
export class TrialBossBossLO {
	private static _buffer:BinaryReader;
	private static _count:number;

	private _code:number;
	public get code():number {
		return this._code;
	}
	private _weekNum:number;
	public get weekNum():number {
		return this._weekNum;
	}
	private _creep1:string;
	public get creep1():string {
		return this._creep1;
	}
	private _creep2:string;
	public get creep2():string {
		return this._creep2;
	}
	private _creep3:string;
	public get creep3():string {
		return this._creep3;
	}
	private _creep4:string;
	public get creep4():string {
		return this._creep4;
	}
	private _creep5:string;
	public get creep5():string {
		return this._creep5;
	}
	private _creep6:string;
	public get creep6():string {
		return this._creep6;
	}
	private _positionType:number;
	public get positionType():number {
		return this._positionType;
	}
	private _bossAvatar:string;
	public get bossAvatar():string {
		return this._bossAvatar;
	}

	private static _store:Dictionary<number,TrialBossBossLO> = new Dictionary<number,TrialBossBossLO>();
	public static get store():Dictionary<number,TrialBossBossLO>  {
		this.tryToInit();
		return this._store;
	}

	public static init(buffer:BinaryReader, len:number, count:number) {
		this._buffer = new BinaryReader();
		this._buffer.init(buffer.readBytes(len));
		this._count = count;
	}

	public static parseData(buffer:BinaryReader):TrialBossBossLO {
		let lo = new TrialBossBossLO();
		lo._code = buffer.readInt();
		lo._weekNum = buffer.readInt();
		lo._creep1 = buffer.readString() || "";
		lo._creep2 = buffer.readString() || "";
		lo._creep3 = buffer.readString() || "";
		lo._creep4 = buffer.readString() || "";
		lo._creep5 = buffer.readString() || "";
		lo._creep6 = buffer.readString() || "";
		lo._positionType = buffer.readInt();
		lo._bossAvatar = buffer.readString() || "";
		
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

	public static get(id:number):TrialBossBossLO {
		if (this._store.length > 0)
			return this._store.getValue(id);

		if (this._buffer != null) {
			this.tryToInit();
			return this.get(id);
		}
		
		return null;
	}
}

