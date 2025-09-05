/*
 * @Author: yg
 * @Date: 2023/02/09
 * @Description: 英雄改造电池组件
 */

import { BaseComponent } from "../../extension/components/BaseComponent";

const { ccclass, property } = cc._decorator;

@ccclass
export class HeroTransformBatteryComp extends BaseComponent {
    @property([cc.Node])
    public batteryCells: cc.Node[] = [];

    private _curCellNum = 0;
    public get curCellNum() {
        return this._curCellNum;
    }
    public set curCellNum(value) {
        if (value != this._curCellNum) {
            this._curCellNum = value % (this.batteryCells.length + 1);
            this._updateCellVisible();
        }
    }

    onLoad(): void {
        this._updateCellVisible();
    }

    private _updateCellVisible(): void {
        for (let i = 0; i < this.batteryCells.length; ++i) {
            let cell = this.batteryCells[i];
            cell.active = i < this._curCellNum;
        }
    }
}