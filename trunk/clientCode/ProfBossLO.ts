// ProfBossLO.ts
// 此代码自动生成,不要手动修改.
// 来源：职业boss.xlsx

import { BinaryReader } from "../extension/stream/buffer/BinaryReader";
import { ConfigParserOutVo } from "../core/config/ConfigParserOutVo";
import { Dictionary } from "../extension/basecore/Dictionary";
export class ProfBossLO {
	private static _buffer:BinaryReader;
	private static _count:number;

	private _code:number;
	public get code():number {
		return this._code;
	}
	private _creep:string;
	public get creep():string {
		return this._creep;
	}
	private _profession:string;
	public get profession():string {
		return this._profession;
	}
	private _bossAvatar:string;
	public get bossAvatar():string {
		return this._bossAvatar;
	}
	private _bossAvatarBehind:string;
	public get bossAvatarBehind():string {
		return this._bossAvatarBehind;
	}
	private _bossBackground:string;
	public get bossBackground():string {
		return this._bossBackground;
	}

	private static _store:Dictionary<number,ProfBossLO> = new Dictionary<number,ProfBossLO>();
	public static get store():Dictionary<number,ProfBossLO>  {
		this.tryToInit();
		return this._store;
	}

	public static init(buffer:BinaryReader, len:number, count:number) {
		this._buffer = new BinaryReader();
		this._buffer.init(buffer.readBytes(len));
		this._count = count;
	}

	public static parseData(buffer:BinaryReader):ProfBossLO {
		let lo = new ProfBossLO();
		lo._code = buffer.readInt();
		lo._creep = buffer.readString() || "";
		lo._profession = buffer.readString() || "";
		lo._bossAvatar = buffer.readString() || "";
		lo._bossAvatarBehind = buffer.readString() || "";
		lo._bossBackground = buffer.readString() || "";
		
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

	public static get(id:number):ProfBossLO {
		if (this._store.length > 0)
			return this._store.getValue(id);

		if (this._buffer != null) {
			this.tryToInit();
			return this.get(id);
		}
		
		return null;
	}
}

