// HeroArtifactLO.ts
// 此代码自动生成,不要手动修改.
// 来源：玩具.xlsx

import { BinaryReader } from "../extension/stream/buffer/BinaryReader";
import { ConfigParserOutVo } from "../core/config/ConfigParserOutVo";
import { LangParser } from "./LangParser";
import { Dictionary } from "../extension/basecore/Dictionary";
export class HeroArtifactLO {
	private static _buffer:BinaryReader;
	private static _count:number;

	private _code:number;
	public get code():number {
		return this._code;
	}
	private _name:string;
	public get name():string {
		return this._name;
	}
	private _subType:number;
	public get subType():number {
		return this._subType;
	}
	private _sectionLevel:number;
	public get sectionLevel():number {
		return this._sectionLevel;
	}
	private _sectionMax:number;
	public get sectionMax():number {
		return this._sectionMax;
	}
	private _icon:string;
	public get icon():string {
		return this._icon;
	}
	private _desc:string;
	public get desc():string {
		return this._desc;
	}
	private _color:number;
	public get color():number {
		return this._color;
	}
	private _baseAttr:string;
	public get baseAttr():string {
		return this._baseAttr;
	}
	private _sectionSkill:number;
	public get sectionSkill():number {
		return this._sectionSkill;
	}
	private _sectionSkillDesc:string;
	public get sectionSkillDesc():string {
		return this._sectionSkillDesc;
	}
	private _handbookShow:string;
	public get handbookShow():string {
		return this._handbookShow;
	}
	private _starPoint:number;
	public get starPoint():number {
		return this._starPoint;
	}
	private _nextCode:number;
	public get nextCode():number {
		return this._nextCode;
	}
	private _costs:string;
	public get costs():string {
		return this._costs;
	}
	private _exType:number;
	public get exType():number {
		return this._exType;
	}
	private _exAttr:string;
	public get exAttr():string {
		return this._exAttr;
	}
	private _exSkill:string;
	public get exSkill():string {
		return this._exSkill;
	}
	private _exSkillDesc:string;
	public get exSkillDesc():string {
		return this._exSkillDesc;
	}
	private _iconBig:string;
	public get iconBig():string {
		return this._iconBig;
	}
	private _step:number;
	public get step():number {
		return this._step;
	}

	private static _store:Dictionary<number,HeroArtifactLO> = new Dictionary<number,HeroArtifactLO>();
	public static get store():Dictionary<number,HeroArtifactLO>  {
		this.tryToInit();
		return this._store;
	}

	public static init(buffer:BinaryReader, len:number, count:number) {
		this._buffer = new BinaryReader();
		this._buffer.init(buffer.readBytes(len));
		this._count = count;
	}

	public static parseData(buffer:BinaryReader):HeroArtifactLO {
		let lo = new HeroArtifactLO();
		lo._code = buffer.readInt();
		lo._name = LangParser.getConfig(buffer.readString() || "");
		lo._subType = buffer.readInt();
		lo._sectionLevel = buffer.readInt();
		lo._sectionMax = buffer.readInt();
		lo._icon = buffer.readString() || "";
		lo._desc = LangParser.getConfig(buffer.readString() || "");
		lo._color = buffer.readInt();
		lo._baseAttr = buffer.readString() || "";
		lo._sectionSkill = buffer.readInt();
		lo._sectionSkillDesc = buffer.readString() || "";
		lo._handbookShow = buffer.readString() || "";
		lo._starPoint = buffer.readInt();
		lo._nextCode = buffer.readInt();
		lo._costs = buffer.readString() || "";
		lo._exType = buffer.readInt();
		lo._exAttr = buffer.readString() || "";
		lo._exSkill = buffer.readString() || "";
		lo._exSkillDesc = buffer.readString() || "";
		lo._iconBig = buffer.readString() || "";
		lo._step = buffer.readInt();
		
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

	public static get(id:number):HeroArtifactLO {
		if (this._store.length > 0)
			return this._store.getValue(id);

		if (this._buffer != null) {
			this.tryToInit();
			return this.get(id);
		}
		
		return null;
	}
}

