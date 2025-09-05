// HeroLO.ts
// 此代码自动生成,不要手动修改.
// 来源：英雄.xlsx

import { BinaryReader } from "../extension/stream/buffer/BinaryReader";
import { ConfigParserOutVo } from "../core/config/ConfigParserOutVo";
import { LangParser } from "./LangParser";
import { Dictionary } from "../extension/basecore/Dictionary";
export class HeroLO {
	private static _buffer:BinaryReader;
	private static _count:number;

	private _code:number;
	public get code():number {
		return this._code;
	}
	private _subType:number;
	public get subType():number {
		return this._subType;
	}
	private _name:string;
	public get name():string {
		return this._name;
	}
	private _race:number;
	public get race():number {
		return this._race;
	}
	private _profession:number;
	public get profession():number {
		return this._profession;
	}
	private _initStar:number;
	public get initStar():number {
		return this._initStar;
	}
	private _maxLevel:number;
	public get maxLevel():number {
		return this._maxLevel;
	}
	private _baseAttr:string;
	public get baseAttr():string {
		return this._baseAttr;
	}
	private _upAttr:string;
	public get upAttr():string {
		return this._upAttr;
	}
	private _normalSkill:number;
	public get normalSkill():number {
		return this._normalSkill;
	}
	private _skillUnlock:string;
	public get skillUnlock():string {
		return this._skillUnlock;
	}
	private _actSkill:number;
	public get actSkill():number {
		return this._actSkill;
	}
	private _posSkill1:number;
	public get posSkill1():number {
		return this._posSkill1;
	}
	private _posSkill2:number;
	public get posSkill2():number {
		return this._posSkill2;
	}
	private _posSkill3:number;
	public get posSkill3():number {
		return this._posSkill3;
	}
	private _initEnergy:number;
	public get initEnergy():number {
		return this._initEnergy;
	}
	private _maxEnergy:number;
	public get maxEnergy():number {
		return this._maxEnergy;
	}
	private _isShow:number;
	public get isShow():number {
		return this._isShow;
	}
	private _isStar:number;
	public get isStar():number {
		return this._isStar;
	}
	private _tier:number;
	public get tier():number {
		return this._tier;
	}
	private _color:number;
	public get color():number {
		return this._color;
	}
	private _quality:number;
	public get quality():number {
		return this._quality;
	}
	private _starPoint:number;
	public get starPoint():number {
		return this._starPoint;
	}
	private _chipRewards:string;
	public get chipRewards():string {
		return this._chipRewards;
	}
	private _avatarCode:number;
	public get avatarCode():number {
		return this._avatarCode;
	}
	private _isVoidHero:number;
	public get isVoidHero():number {
		return this._isVoidHero;
	}

	private static _store:Dictionary<number,HeroLO> = new Dictionary<number,HeroLO>();
	public static get store():Dictionary<number,HeroLO>  {
		this.tryToInit();
		return this._store;
	}

	public static init(buffer:BinaryReader, len:number, count:number) {
		this._buffer = new BinaryReader();
		this._buffer.init(buffer.readBytes(len));
		this._count = count;
	}

	public static parseData(buffer:BinaryReader):HeroLO {
		let lo = new HeroLO();
		lo._code = buffer.readInt();
		lo._subType = buffer.readInt();
		lo._name = LangParser.getConfig(buffer.readString() || "");
		lo._race = buffer.readInt();
		lo._profession = buffer.readInt();
		lo._initStar = buffer.readInt();
		lo._maxLevel = buffer.readInt();
		lo._baseAttr = buffer.readString() || "";
		lo._upAttr = buffer.readString() || "";
		lo._normalSkill = buffer.readInt();
		lo._skillUnlock = buffer.readString() || "";
		lo._actSkill = buffer.readInt();
		lo._posSkill1 = buffer.readInt();
		lo._posSkill2 = buffer.readInt();
		lo._posSkill3 = buffer.readInt();
		lo._initEnergy = buffer.readInt();
		lo._maxEnergy = buffer.readInt();
		lo._isShow = buffer.readInt();
		lo._isStar = buffer.readInt();
		lo._tier = buffer.readInt();
		lo._color = buffer.readInt();
		lo._quality = buffer.readInt();
		lo._starPoint = buffer.readInt();
		lo._chipRewards = buffer.readString() || "";
		lo._avatarCode = buffer.readInt();
		lo._isVoidHero = buffer.readInt();
		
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

	public static get(id:number):HeroLO {
		if (this._store.length > 0)
			return this._store.getValue(id);

		if (this._buffer != null) {
			this.tryToInit();
			return this.get(id);
		}
		
		return null;
	}
}

