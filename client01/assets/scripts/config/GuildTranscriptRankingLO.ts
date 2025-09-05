// GuildTranscriptRankingLO.ts
// 此代码自动生成,不要手动修改.
// 来源：公会副本.xlsx

import { BinaryReader } from "../extension/stream/buffer/BinaryReader";
import { ConfigParserOutVo } from "../core/config/ConfigParserOutVo";
import { Dictionary } from "../extension/basecore/Dictionary";
export class GuildTranscriptRankingLO {
	private static _buffer:BinaryReader;
	private static _count:number;

	private _id:number;
	public get id():number {
		return this._id;
	}
	private _sectionId:number;
	public get sectionId():number {
		return this._sectionId;
	}
	private _rankUpper:number;
	public get rankUpper():number {
		return this._rankUpper;
	}
	private _rankLower:number;
	public get rankLower():number {
		return this._rankLower;
	}
	private _rewards:string;
	public get rewards():string {
		return this._rewards;
	}

	private static _store:Dictionary<number,GuildTranscriptRankingLO> = new Dictionary<number,GuildTranscriptRankingLO>();
	public static get store():Dictionary<number,GuildTranscriptRankingLO>  {
		this.tryToInit();
		return this._store;
	}

	public static init(buffer:BinaryReader, len:number, count:number) {
		this._buffer = new BinaryReader();
		this._buffer.init(buffer.readBytes(len));
		this._count = count;
	}

	public static parseData(buffer:BinaryReader):GuildTranscriptRankingLO {
		let lo = new GuildTranscriptRankingLO();
		lo._id = buffer.readInt();
		lo._sectionId = buffer.readInt();
		lo._rankUpper = buffer.readInt();
		lo._rankLower = buffer.readInt();
		lo._rewards = buffer.readString() || "";
		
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

	public static get(id:number):GuildTranscriptRankingLO {
		if (this._store.length > 0)
			return this._store.getValue(id);

		if (this._buffer != null) {
			this.tryToInit();
			return this.get(id);
		}
		
		return null;
	}
}

