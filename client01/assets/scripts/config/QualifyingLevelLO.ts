// QualifyingLevelLO.ts
// 此代码自动生成,不要手动修改.
// 来源：排位赛.xlsx

import { BinaryReader } from "../extension/stream/buffer/BinaryReader";
import { ConfigParserOutVo } from "../core/config/ConfigParserOutVo";
import { RewardList } from "../module/common/entites/base/RewardList";
import { LangParser } from "./LangParser";
import { Dictionary } from "../extension/basecore/Dictionary";
export class QualifyingLevelLO {
	private static _buffer:BinaryReader;
	private static _count:number;

	private _code:number;
	public get code():number {
		return this._code;
	}
	private _requestGrade:number;
	public get requestGrade():number {
		return this._requestGrade;
	}
	private _successRewards:string;
	public get successRewards():string {
		return this._successRewards;
	}
	private _failRewards:RewardList;
	public get failRewards():RewardList {
		return this._failRewards;
	}
	private _promotioTimes:number;
	public get promotioTimes():number {
		return this._promotioTimes;
	}
	private _nextCode:number;
	public get nextCode():number {
		return this._nextCode;
	}
	private _lastCode:number;
	public get lastCode():number {
		return this._lastCode;
	}
	private _hangUpRewards:RewardList;
	public get hangUpRewards():RewardList {
		return this._hangUpRewards;
	}
	private _hangUpCd:number;
	public get hangUpCd():number {
		return this._hangUpCd;
	}
	private _hangUpMaxDuration:number;
	public get hangUpMaxDuration():number {
		return this._hangUpMaxDuration;
	}
	private _stars:number;
	public get stars():number {
		return this._stars;
	}
	private _stage:number;
	public get stage():number {
		return this._stage;
	}
	private _rank:number;
	public get rank():number {
		return this._rank;
	}
	private _strName:string;
	public get strName():string {
		return this._strName;
	}
	private _battleBg:string;
	public get battleBg():string {
		return this._battleBg;
	}
	private _stageEffect:string;
	public get stageEffect():string {
		return this._stageEffect;
	}

	private static _store:Dictionary<number,QualifyingLevelLO> = new Dictionary<number,QualifyingLevelLO>();
	public static get store():Dictionary<number,QualifyingLevelLO>  {
		this.tryToInit();
		return this._store;
	}

	public static init(buffer:BinaryReader, len:number, count:number) {
		this._buffer = new BinaryReader();
		this._buffer.init(buffer.readBytes(len));
		this._count = count;
	}

	public static parseData(buffer:BinaryReader):QualifyingLevelLO {
		let lo = new QualifyingLevelLO();
		lo._code = buffer.readInt();
		lo._requestGrade = buffer.readInt();
		lo._successRewards = buffer.readString() || "";
		lo._failRewards = RewardList.parserData(buffer);
		lo._promotioTimes = buffer.readInt();
		lo._nextCode = buffer.readInt();
		lo._lastCode = buffer.readInt();
		lo._hangUpRewards = RewardList.parserData(buffer);
		lo._hangUpCd = buffer.readInt();
		lo._hangUpMaxDuration = buffer.readInt();
		lo._stars = buffer.readInt();
		lo._stage = buffer.readInt();
		lo._rank = buffer.readInt();
		lo._strName = LangParser.getConfig(buffer.readString() || "");
		lo._battleBg = buffer.readString() || "";
		lo._stageEffect = buffer.readString() || "";
		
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

	public static get(id:number):QualifyingLevelLO {
		if (this._store.length > 0)
			return this._store.getValue(id);

		if (this._buffer != null) {
			this.tryToInit();
			return this.get(id);
		}
		
		return null;
	}
}

