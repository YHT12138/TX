
import { EntityActionType } from '../../../module/common/entites/types/EntityActionType';
import { BaseComponent } from '../../../extension/components/BaseComponent';
import { ListEvent } from '../list/event/ListEvent';
import { IListItem } from '../list/ListView';
import { BaseItem } from './BaseItem';
const { ccclass, property } = cc._decorator;

@ccclass
export class ItemSelecter extends BaseComponent implements IListItem {
    
    @property(cc.Toggle)
    selected: cc.Toggle = undefined;

    @property(cc.Node)
    item : cc.Node = undefined;

    @property(cc.String)
    itemComponentName: string = "BaseItem";

    private itemC?: any;
    private _data: any;

    private _start: boolean = false;
    private _send: boolean = false;
    
    start() {
        // [3]
        let c = this.item.getComponent(this.itemComponentName.toString());
        if (c) {
            this.itemC = c;
            if(this.itemComponentName.toString() == "BaseItem"){
                let t  = this.itemC as BaseItem;
                t.actionType = EntityActionType.Detial;
                t.touchEnable = true;
            }
            
        }
        this._start = true;
        this.updateNode();
    }

    get data(): any {
        return this.itemC.data;
    }

    set data(d: any) {
        this._data = d;
        this.updateNode();
    }

    public index: number = 0;
    get isSelect(): boolean {
        return this._data.isSelect;
    }

    set isSelect(value: boolean) {
        if (this._data.selectEnable) {
            this._data.isSelect = value
            this.updateNode();
        }
    }

    onSelect() {
        console.log("ItemSelecter.onSelect", this.index, event)
        if (this._data.canSelect) {
            let canSelect = this._data.canSelect();
            if (canSelect || this._data.isSelect) {
                this._data.isSelect = !this._data.isSelect;
                this._send = true;
            } else {
                // 没有发送事件，但是Toggle状态变化了，这里还原一下
                this.selected.isChecked = this._data.isSelect;
                if (this._data.onCantSelect) {
                    this._data.onCantSelect();
                }
            }
        } else {
            this._data.isSelect = !this._data.isSelect;
            this._send = true;
        }
    }

    setSelectEnable(value: boolean) {
        if (this.selected) {
            this.selected.node.active = value;
        }
    }

    updateNode() {

        if (!this._start || ! this._data) return;

        if (this.itemC) {
            this.itemC.data = this._data;
        }

        if (this.selected) {
            this.selected.node.active = this._data.selectEnable || false;
        }

        if (this._data.selectEnable) {
            // console.log("laile ", this._data);
            this.selected.isChecked = this._data.isSelect;
        }
    }

    update(dt: number) {
        if (this._send) {
            this._send = false;
            this.node.emit(ListEvent.ListItemTouched, this.index, this._data.isSelect)
        }
    }

    onEnable(){
        this.selected.node.on('toggle', this.onSelect, this);
    }
    onDisable(){
        this.selected.node.off('toggle', this.onSelect, this);
    }
}
