// HeroChallengeCreepLO.ts
// 此代码自动生成,不要手动修改.
// 来源：英雄挑战.xlsx

import { BinaryReader } from "../extension/stream/buffer/BinaryReader";
import { ConfigParserOutVo } from "../core/config/ConfigParserOutVo";
import { Dictionary } from "../extension/basecore/Dictionary";
export class HeroChallengeCreepLO {
	private static _buffer:BinaryReader;
	private static _count:number;

	private _code:number;
	public get code():number {
		return this._code;
	}
	private _heroPool:string;
	public get heroPool():string {
		return this._heroPool;
	}
	private _level:number;
	public get level():number {
		return this._level;
	}
	private _defenceLevel:number;
	public get defenceLevel():number {
		return this._defenceLevel;
	}
	private _life:number;
	public get life():number {
		return this._life;
	}
	private _atk:number;
	public get atk():number {
		return this._atk;
	}
	private _defence:number;
	public get defence():number {
		return this._defence;
	}
	private _speed:number;
	public get speed():number {
		return this._speed;
	}
	private _promoteRatio:number;
	public get promoteRatio():number {
		return this._promoteRatio;
	}
	private _normalSkill:number;
	public get normalSkill():number {
		return this._normalSkill;
	}
	private _pSkills:string;
	public get pSkills():string {
		return this._pSkills;
	}
	private _hurtRate:number;
	public get hurtRate():number {
		return this._hurtRate;
	}
	private _freeHurtRate:number;
	public get freeHurtRate():number {
		return this._freeHurtRate;
	}
	private _positionType:number;
	public get positionType():number {
		return this._positionType;
	}
	private _crit:number;
	public get crit():number {
		return this._crit;
	}
	private _toughness:number;
	public get toughness():number {
		return this._toughness;
	}
	private _hit:number;
	public get hit():number {
		return this._hit;
	}
	private _miss:number;
	public get miss():number {
		return this._miss;
	}
	private _armorBreak:number;
	public get armorBreak():number {
		return this._armorBreak;
	}
	private _freeControl:number;
	public get freeControl():number {
		return this._freeControl;
	}

	private static _store:Dictionary<number,HeroChallengeCreepLO> = new Dictionary<number,HeroChallengeCreepLO>();
	public static get store():Dictionary<number,HeroChallengeCreepLO>  {
		this.tryToInit();
		return this._store;
	}

	public static init(buffer:BinaryReader, len:number, count:number) {
		this._buffer = new BinaryReader();
		this._buffer.init(buffer.readBytes(len));
		this._count = count;
	}

	public static parseData(buffer:BinaryReader):HeroChallengeCreepLO {
		let lo = new HeroChallengeCreepLO();
		lo._code = buffer.readInt();
		lo._heroPool = buffer.readString() || "";
		lo._level = buffer.readInt();
		lo._defenceLevel = buffer.readInt();
		lo._life = buffer.readInt();
		lo._atk = buffer.readInt();
		lo._defence = buffer.readInt();
		lo._speed = buffer.readInt();
		lo._promoteRatio = buffer.readInt();
		lo._normalSkill = buffer.readInt();
		lo._pSkills = buffer.readString() || "";
		lo._hurtRate = buffer.readInt();
		lo._freeHurtRate = buffer.readInt();
		lo._positionType = buffer.readInt();
		lo._crit = buffer.readInt();
		lo._toughness = buffer.readInt();
		lo._hit = buffer.readInt();
		lo._miss = buffer.readInt();
		lo._armorBreak = buffer.readInt();
		lo._freeControl = buffer.readInt();
		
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

	public static get(id:number):HeroChallengeCreepLO {
		if (this._store.length > 0)
			return this._store.getValue(id);

		if (this._buffer != null) {
			this.tryToInit();
			return this.get(id);
		}
		
		return null;
	}
}

