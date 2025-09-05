// RankingRewardLO.ts
// 此代码自动生成,不要手动修改.
// 来源：排行榜.xlsx

import { BinaryReader } from "../extension/stream/buffer/BinaryReader";
import { ConfigParserOutVo } from "../core/config/ConfigParserOutVo";
import { LangParser } from "./LangParser";
import { RewardList } from "../module/common/entites/base/RewardList";
import { Dictionary } from "../extension/basecore/Dictionary";
export class RankingRewardLO {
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
	private _subKey:number;
	public get subKey():number {
		return this._subKey;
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
	private _jumpCode:string;
	public get jumpCode():string {
		return this._jumpCode;
	}
	private _name:string;
	public get name():string {
		return this._name;
	}
	private _wDay:number;
	public get wDay():number {
		return this._wDay;
	}
	private _rewardsDesc:string;
	public get rewardsDesc():string {
		return this._rewardsDesc;
	}
	private _extraReward:RewardList;
	public get extraReward():RewardList {
		return this._extraReward;
	}
	private _extraCondition:string;
	public get extraCondition():string {
		return this._extraCondition;
	}
	private _rewardImmediately:string;
	public get rewardImmediately():string {
		return this._rewardImmediately;
	}
	private _mailtype:number;
	public get mailtype():number {
		return this._mailtype;
	}

	private static _store:Dictionary<number,RankingRewardLO> = new Dictionary<number,RankingRewardLO>();
	public static get store():Dictionary<number,RankingRewardLO>  {
		this.tryToInit();
		return this._store;
	}

	public static init(buffer:BinaryReader, len:number, count:number) {
		this._buffer = new BinaryReader();
		this._buffer.init(buffer.readBytes(len));
		this._count = count;
	}

	public static parseData(buffer:BinaryReader):RankingRewardLO {
		let lo = new RankingRewardLO();
		lo._id = buffer.readInt();
		lo._type = buffer.readInt();
		lo._subKey = buffer.readNumber();;
		lo._rankUpper = buffer.readInt();
		lo._rankLower = buffer.readInt();
		lo._rewards = buffer.readString() || "";
		lo._jumpCode = buffer.readString() || "";
		lo._name = LangParser.getConfig(buffer.readString() || "");
		lo._wDay = buffer.readInt();
		lo._rewardsDesc = buffer.readString() || "";
		lo._extraReward = RewardList.parserData(buffer);
		lo._extraCondition = buffer.readString() || "";
		lo._rewardImmediately = buffer.readString() || "";
		lo._mailtype = buffer.readInt();
		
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

	public static get(id:number):RankingRewardLO {
		if (this._store.length > 0)
			return this._store.getValue(id);

		if (this._buffer != null) {
			this.tryToInit();
			return this.get(id);
		}
		
		return null;
	}
}

