/*
 * @Descripttion:
 * @version:
 * @Author: Jopix
 * @Date: 2021-09-16 17:28:28
 * @LastEditors: yf
 * @LastEditTime: 2023-09-08 11:24:29
 */
import { BaseComponent } from '../../../extension/components/BaseComponent';
import { ListEvent } from '../../../component/ui/list/event/ListEvent';
import { IListItem } from '../../../component/ui/list/ListView';
import { VipUpgradeLO } from '../../../config/VipUpgradeLO';
import { GameSprite } from '../../../extension/game/GameSprite';
import { NoticeMgr } from '../../notice/NoticeMgr';
const { ccclass, property } = cc._decorator;


export interface IPrivilegeItemData{
    level: number;
    curLevel: number;
    isSelect: boolean;
    buyInfo ?: any;
}

@ccclass()
export class PrivilegeItem extends BaseComponent implements IListItem {

    @property(cc.Node)
    node_normal:cc.Node = undefined;

    @property(cc.Node)
    node_select:cc.Node = undefined;

    @property(cc.Label)
    lb_level: cc.Label = undefined;

    @property(cc.Node)
    lock:cc.Node = undefined;

    @property(GameSprite)
    item_icon:GameSprite = undefined;

    @property(cc.Label)
    item_name:cc.Label = undefined;

    public index: number = 0;

    private _isStart: boolean = false;
    private _data: IPrivilegeItemData;
    private _send: boolean = false;

    onLoad() {
        this._isStart = false;
    }

    start() {
        // [3]
        this._isStart = true;
        this.dataChanged();
    }

    public dataChanged() {
        if (this._data && this._isStart) {

            this.node_select.active = this._data.isSelect
            this.node_normal.active = !this._data.isSelect


            //this.lb_level.node.color = new cc.Color().fromHEX(`${this._data.isSelect ? "#ffffff": "#fee0c2"}`);

           if(this._data.level == this._data.curLevel){
                this.lb_level.string = i18n`当前`
           }else{
                this.lb_level.string = `VIP${this.data.level}`
           }

            let configUpdate = VipUpgradeLO.get(this.data.level);
            if(configUpdate){
                this.item_icon.source = `activity/ui/94/ui/viptq_img_vip_${this.data.level}.png`//configUpdate.gifts.entites.get(0).icon;
                //this.item_name.string = `${this.data.level}`//configUpdate.gifts.entites.get(0).name;
            }
            this.lock.active = this._data.level > this._data.curLevel && !this._data.isSelect;
            if(this.data.buyInfo && !this.lock.active){
                NoticeMgr.Ins.removeNoticeImg(this.node);
            }
            if(this._data.curLevel >= this._data.level && !this.data.buyInfo){
                NoticeMgr.Ins.addNoticeImg(this.node, cc.v3(80,25), 0.8);
            }
        }
    }

    public set data(data: IPrivilegeItemData) {
        this._data = data;
        this.dataChanged();
    }

    public get data() :IPrivilegeItemData {
        return this._data;
    }

    get isSelect(): boolean {
        return this._data.isSelect;
    }

    set isSelect(value: boolean) {
        this._data.isSelect = value
        this.dataChanged();
    }

    onSelect() {
        // console.log("ItemSelecter.onSelect", this.index, event)
        // if (this._data.canSelect) {
        //     let canSelect = this._data.canSelect();
        //     if (canSelect || this._data.isSelect) {
        //         this._data.isSelect = !this._data.isSelect;
        //         this._send = true;
        //     } else {
        //         // 没有发送事件，但是Toggle状态变化了，这里还原一下
        //         this.selected.isChecked = this._data.isSelect;
        //         if (this._data.onCantSelect) {
        //             this._data.onCantSelect();
        //         }
        //     }
        // } else {
        //     this._data.isSelect = !this._data.isSelect;
        //     this._send = true;
        // }
    }

    onClick(){
        this._send = true;
    }

    onEnable() {
        this.node.on(cc.Node.EventType.TOUCH_END, this.onClick, this);
    }

    onDisable() {
        this.node.off(cc.Node.EventType.TOUCH_END, this.onClick, this);
        NoticeMgr.Ins.removeNoticeImg(this.node);
    }

    update(dt: number) {
        if (this._send) {
            this._send = false;
            this.node.emit(ListEvent.ListItemTouched, this.index, true);
        }
    }

}