/*
 * @Descripttion: 
 * @version: 
 * @Author: Jopix
 * @Date: 2021-07-15 11:10:07
 * @LastEditors: Jopix
 * @LastEditTime: 2021-09-22 11:35:22
 */

import { BaseComponent } from "../../../extension/components/BaseComponent";
import { IListItem, ListView } from "../../../component/ui/list/ListView";
import { WchessAchieveTask_Wchess_S2C } from "../../../proxy/proto/WchessProto";

export type CommonBarrageData = WchessAchieveTask_Wchess_S2C[];

const { ccclass, property } = cc._decorator;
@ccclass
export class CommonBarrage extends BaseComponent implements IListItem {

	index: number;
	isSelect?: boolean;

	// 脏数据标志
	private _dirty: boolean;
	// 数据
	private _data: CommonBarrageData;
	public get data(): CommonBarrageData {
		return this._data;
	}
	public set data(data: CommonBarrageData) {
		this._data = data;
		this._dirty = true;
	}

	start() {}

	update() {
		if (this._dirty) {
			this._dirty = false;
		}
	}
}
