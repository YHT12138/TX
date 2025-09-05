// ServerBossTargetLO.ts
// 此代码自动生成,不要手动修改.
// 来源：跨服boss.xlsx

import { BinaryReader } from "../extension/stream/buffer/BinaryReader";
import { ConfigParserOutVo } from "../core/config/ConfigParserOutVo";
import { RewardList } from "../module/common/entites/base/RewardList";
import { Dictionary } from "../extension/basecore/Dictionary";
export class ServerBossTargetLO {
	private static _buffer:BinaryReader;
	private static _count:number;

	private _code:number;
	public get code():number {
		return this._code;
	}
	private _hurt:number;
	public get hurt():number {
		return this._hurt;
	}
	private _reward:RewardList;
	public get reward():RewardList {
		return this._reward;
	}
	private _bossCode:number;
	public get bossCode():number {
		return this._bossCode;
	}
	private _extraReward:RewardList;
	public get extraReward():RewardList {
		return this._extraReward;
	}
	private _extraCondition:string;
	public get extraCondition():string {
		return this._extraCondition;
	}

	private static _store:Dictionary<number,ServerBossTargetLO> = new Dictionary<number,ServerBossTargetLO>();
	public static get store():Dictionary<number,ServerBossTargetLO>  {
		this.tryToInit();
		return this._store;
	}

	public static init(buffer:BinaryReader, len:number, count:number) {
		this._buffer = new BinaryReader();
		this._buffer.init(buffer.readBytes(len));
		this._count = count;
	}

	public static parseData(buffer:BinaryReader):ServerBossTargetLO {
		let lo = new ServerBossTargetLO();
		lo._code = buffer.readInt();
		lo._hurt = buffer.readNumber();;
		lo._reward = RewardList.parserData(buffer);
		lo._bossCode = buffer.readInt();
		lo._extraReward = RewardList.parserData(buffer);
		lo._extraCondition = buffer.readString() || "";
		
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

	public static get(id:number):ServerBossTargetLO {
		if (this._store.length > 0)
			return this._store.getValue(id);

		if (this._buffer != null) {
			this.tryToInit();
			return this.get(id);
		}
		
		return null;
	}
}

