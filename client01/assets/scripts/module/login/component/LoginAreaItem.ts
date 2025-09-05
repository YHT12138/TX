/*
 * @Descripttion: 
 * @version: 
 * @Author: Jopix
 * @Date: 2021-07-15 11:10:03
 * @LastEditors: yf
 * @LastEditTime: 2022-08-18 14:14:37
 */
import { BaseComponent } from '../../../extension/components/BaseComponent';
import { ListEvent } from '../../../component/ui/list/event/ListEvent';
import { IListItem } from '../../../component/ui/list/ListView';
import { GameSprite } from '../../../extension/game/GameSprite';
const { ccclass, property } = cc._decorator;

@ccclass
export class LoginAreaItem extends BaseComponent implements IListItem {

    @property(GameSprite)
    img_bg: GameSprite = undefined;

    @property(cc.Label)
    lb_name: cc.Label = undefined;

    @property(GameSprite)
    icon_selected: GameSprite = undefined;

    public index: number = 0;

    private _isStart: boolean = false;
    private _data: any;

    onLoad() {
        this._isStart = false;
    }

    start() {
        // [3]
        this._isStart = true;
        this._update();
    }

    public set data(data: any) {
        this._data = data;
        this._update();
    }

    get isSelect(): boolean {
        return this._data.isSelect;
    }

    set isSelect(value: boolean) {
        this._data.isSelect = value
        this._update();
    }

    private _update() {
        if (this._data && this._isStart) {
            this.lb_name.string = i18n(this._data.name)
            // this.img_bg.source = this._data.isSelect ? "ui/player/chuanghao_img_duandi1" : "ui/player/chuanghao_img_duandi0")
            this.img_bg.node.active = !this._data.isSelect
            this.icon_selected.node.active = this._data.isSelect
            if (this._data.isSelect) {
                this.lb_name.node.color = new cc.Color().fromHEX("#fff1c2");
                this.lb_name.node.getComponent(cc.LabelOutline).color = new cc.Color().fromHEX("#4b1408");
                // this.node.height = 100
            } else {
                // this.node.height = 90
                this.lb_name.node.color = new cc.Color().fromHEX("#482b19");
                this.lb_name.node.getComponent(cc.LabelOutline).color = new cc.Color().fromHEX("#c7b6a9");
            }
        }
    }

    onEnable() {
        this.node.on(cc.Node.EventType.TOUCH_END, this.onClick, this);
    }

    onDisable() {
        this.node.off(cc.Node.EventType.TOUCH_END, this.onClick, this);
    }

    onClick() {
        if (!this._data.isSelect)
            this.node.emit(ListEvent.ListItemTouched, this.index, !this._data.isSelect)
    }
}