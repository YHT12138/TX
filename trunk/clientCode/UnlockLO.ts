// UnlockLO.ts
// 此代码自动生成,不要手动修改.
// 来源：功能解锁.xlsx

import { BinaryReader } from "../extension/stream/buffer/BinaryReader";
import { ConfigParserOutVo } from "../core/config/ConfigParserOutVo";
import { LangParser } from "./LangParser";
import { RewardList } from "../module/common/entites/base/RewardList";
import { Dictionary } from "../extension/basecore/Dictionary";
export class UnlockLO {
	private static _buffer:BinaryReader;
	private static _count:number;

	private _id:number;
	public get id():number {
		return this._id;
	}
	private _name:string;
	public get name():string {
		return this._name;
	}
	private _desc:string;
	public get desc():string {
		return this._desc;
	}
	private _icon:string;
	public get icon():string {
		return this._icon;
	}
	private _jumpCode:number;
	public get jumpCode():number {
		return this._jumpCode;
	}
	private _lockType:number;
	public get lockType():number {
		return this._lockType;
	}
	private _condition:string;
	public get condition():string {
		return this._condition;
	}
	private _rewardPreview:RewardList;
	public get rewardPreview():RewardList {
		return this._rewardPreview;
	}
	private _rewards:RewardList;
	public get rewards():RewardList {
		return this._rewards;
	}

	private static _store:Dictionary<number,UnlockLO> = new Dictionary<number,UnlockLO>();
	public static get store():Dictionary<number,UnlockLO>  {
		this.tryToInit();
		return this._store;
	}

	public static init(buffer:BinaryReader, len:number, count:number) {
		this._buffer = new BinaryReader();
		this._buffer.init(buffer.readBytes(len));
		this._count = count;
	}

	public static parseData(buffer:BinaryReader):UnlockLO {
		let lo = new UnlockLO();
		lo._id = buffer.readInt();
		lo._name = LangParser.getConfig(buffer.readString() || "");
		lo._desc = buffer.readString() || "";
		lo._icon = buffer.readString() || "";
		lo._jumpCode = buffer.readInt();
		lo._lockType = buffer.readInt();
		lo._condition = buffer.readString() || "";
		lo._rewardPreview = RewardList.parserData(buffer);
		lo._rewards = RewardList.parserData(buffer);
		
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

	public static get(id:number):UnlockLO {
		if (this._store.length > 0)
			return this._store.getValue(id);

		if (this._buffer != null) {
			this.tryToInit();
			return this.get(id);
		}
		
		return null;
	}
}

