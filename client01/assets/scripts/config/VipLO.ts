// VipLO.ts
// 此代码自动生成,不要手动修改.
// 来源：VIP.xlsx

import { BinaryReader } from "../extension/stream/buffer/BinaryReader";
import { ConfigParserOutVo } from "../core/config/ConfigParserOutVo";
import { Dictionary } from "../extension/basecore/Dictionary";
export class VipLO {
	private static _buffer:BinaryReader;
	private static _count:number;

	private _vipLevel:number;
	public get vipLevel():number {
		return this._vipLevel;
	}
	private _refreshShopTimes:number;
	public get refreshShopTimes():number {
		return this._refreshShopTimes;
	}
	private _qualifyingMaxBuyBattleTimes:number;
	public get qualifyingMaxBuyBattleTimes():number {
		return this._qualifyingMaxBuyBattleTimes;
	}
	private _touchGoldBuyTimes:number;
	public get touchGoldBuyTimes():number {
		return this._touchGoldBuyTimes;
	}
	private _goldEarnRatio:number;
	public get goldEarnRatio():number {
		return this._goldEarnRatio;
	}
	private _attr1:string;
	public get attr1():string {
		return this._attr1;
	}
	private _attr2:string;
	public get attr2():string {
		return this._attr2;
	}
	private _friendMaxNum:number;
	public get friendMaxNum():number {
		return this._friendMaxNum;
	}
	private _canyonBuyTimes:number;
	public get canyonBuyTimes():number {
		return this._canyonBuyTimes;
	}
	private _shopAutoBuy:number;
	public get shopAutoBuy():number {
		return this._shopAutoBuy;
	}

	private static _store:Dictionary<number,VipLO> = new Dictionary<number,VipLO>();
	public static get store():Dictionary<number,VipLO>  {
		this.tryToInit();
		return this._store;
	}

	public static init(buffer:BinaryReader, len:number, count:number) {
		this._buffer = new BinaryReader();
		this._buffer.init(buffer.readBytes(len));
		this._count = count;
	}

	public static parseData(buffer:BinaryReader):VipLO {
		let lo = new VipLO();
		lo._vipLevel = buffer.readInt();
		lo._refreshShopTimes = buffer.readInt();
		lo._qualifyingMaxBuyBattleTimes = buffer.readInt();
		lo._touchGoldBuyTimes = buffer.readInt();
		lo._goldEarnRatio = buffer.readInt();
		lo._attr1 = buffer.readString() || "";
		lo._attr2 = buffer.readString() || "";
		lo._friendMaxNum = buffer.readInt();
		lo._canyonBuyTimes = buffer.readInt();
		lo._shopAutoBuy = buffer.readInt();
		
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
			this._store.add(lo.vipLevel,  lo);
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

	public static get(id:number):VipLO {
		if (this._store.length > 0)
			return this._store.getValue(id);

		if (this._buffer != null) {
			this.tryToInit();
			return this.get(id);
		}
		
		return null;
	}
}

