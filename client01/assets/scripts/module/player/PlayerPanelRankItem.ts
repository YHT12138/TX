/*
 * @Descripttion: 
 * @version: 
 * @Author: yf
 * @Date: 2022-01-25 11:08:41
 * @LastEditors: yf
 * @LastEditTime: 2022-01-25 11:15:05
 */

import { BaseComponent } from "../../extension/components/BaseComponent";
import { IListItem } from "../../component/ui/list/ListView";
import { GameSprite } from "../../extension/game/GameSprite";

const { ccclass, property } = cc._decorator;


@ccclass
export class PlayerPanelRankItem extends BaseComponent implements IListItem {

    @property({ type: GameSprite })
    public img_icon: GameSprite = undefined
    @property({ type: cc.Label })
    public lb_name: cc.Label = undefined
    @property({ type: cc.Label })
    public lb_rank: cc.Label = undefined
    
    public index: number;
    
    private _data: {
        icon: string,
        name: string,
        rank: number
    }
    private _dirty = false
    set data(value: any) {
        this._data = value
        this._dirty = true
    }

    private dataChanged() {
        this.img_icon.source = this._data.icon
        this.lb_name.string = this._data.name
        this.lb_rank.string = this._data.rank ? i18n`${this._data.rank}名` : i18n("暂无")
    }

    protected update(dt: number): void {
        if (this._dirty) {
            this.dataChanged()
            this._dirty = false
        }
    }

}
