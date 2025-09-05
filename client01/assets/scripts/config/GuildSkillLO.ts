// GuildSkillLO.ts
// 此代码自动生成,不要手动修改.
// 来源：公会.xlsx

import { BinaryReader } from "../extension/stream/buffer/BinaryReader";
import { ConfigParserOutVo } from "../core/config/ConfigParserOutVo";
import { RewardList } from "../module/common/entites/base/RewardList";
import { LangParser } from "./LangParser";
import { Dictionary } from "../extension/basecore/Dictionary";
export class GuildSkillLO {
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
	private _condition:string;
	public get condition():string {
		return this._condition;
	}
	private _condition2:string;
	public get condition2():string {
		return this._condition2;
	}
	private _guildLevel:number;
	public get guildLevel():number {
		return this._guildLevel;
	}
	private _level:number;
	public get level():number {
		return this._level;
	}
	private _desc:string;
	public get desc():string {
		return this._desc;
	}
	private _costs:RewardList;
	public get costs():RewardList {
		return this._costs;
	}
	private _attrAdd:string;
	public get attrAdd():string {
		return this._attrAdd;
	}
	private _icon:string;
	public get icon():string {
		return this._icon;
	}
	private _name:string;
	public get name():string {
		return this._name;
	}
	private _professionType:number;
	public get professionType():number {
		return this._professionType;
	}
	private _zoneBossUnlock:number;
	public get zoneBossUnlock():number {
		return this._zoneBossUnlock;
	}
	private _desc2:string;
	public get desc2():string {
		return this._desc2;
	}

	private static _store:Dictionary<number,GuildSkillLO> = new Dictionary<number,GuildSkillLO>();
	public static get store():Dictionary<number,GuildSkillLO>  {
		this.tryToInit();
		return this._store;
	}

	public static init(buffer:BinaryReader, len:number, count:number) {
		this._buffer = new BinaryReader();
		this._buffer.init(buffer.readBytes(len));
		this._count = count;
	}

	public static parseData(buffer:BinaryReader):GuildSkillLO {
		let lo = new GuildSkillLO();
		lo._id = buffer.readInt();
		lo._type = buffer.readInt();
		lo._condition = buffer.readString() || "";
		lo._condition2 = buffer.readString() || "";
		lo._guildLevel = buffer.readInt();
		lo._level = buffer.readInt();
		lo._desc = buffer.readString() || "";
		lo._costs = RewardList.parserData(buffer);
		lo._attrAdd = buffer.readString() || "";
		lo._icon = buffer.readString() || "";
		lo._name = LangParser.getConfig(buffer.readString() || "");
		lo._professionType = buffer.readInt();
		lo._zoneBossUnlock = buffer.readInt();
		lo._desc2 = buffer.readString() || "";
		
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

	public static get(id:number):GuildSkillLO {
		if (this._store.length > 0)
			return this._store.getValue(id);

		if (this._buffer != null) {
			this.tryToInit();
			return this.get(id);
		}
		
		return null;
	}
}

