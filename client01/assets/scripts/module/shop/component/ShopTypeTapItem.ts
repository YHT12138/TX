
import { BaseComponent } from '../../../extension/components/BaseComponent';
import { ListEvent } from '../../../component/ui/list/event/ListEvent';
import { IListItem, ListView } from '../../../component/ui/list/ListView';
import { BtnEventType } from '../../../extension/components/GameBtn/BtnEventType';
import { GameButton } from '../../../extension/game/GameButton';
import { GameSprite } from '../../../extension/game/GameSprite';
const { ccclass, property } = cc._decorator;

@ccclass
export class ShopTypeTapItem extends BaseComponent implements IListItem {

    @property(cc.Node)
    sp_bg: cc.Node = undefined;

    @property(cc.Node)
    sp_bg_select: cc.Node = undefined;

    @property(GameSprite)
    icon: GameSprite = undefined;

    @property(cc.Label)
    lb_name : cc.Label = undefined;

    @property(GameButton)
    btn : GameButton = undefined;
    
    public index: number = 0;

    private _isStart: boolean = false;
    private _data: any;
    private _send: boolean = false;

    get isSelect(): boolean {
        return this._data.isSelect;
    }

    set isSelect(value: boolean) {
        this._data.isSelect = value
        this._update();
    }
    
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

    private _update() {
        if (this._data && this._isStart) { 

            this.sp_bg.active = !this._data.isSelect;
            this.sp_bg_select.active = this._data.isSelect;
            this.icon.source = this._data.icon;
            this.lb_name.string = this._data.title;
        }
    }

    onSelect() {
        if(!this._data.isSelect){
            this._data.isSelect = !this._data.isSelect;
            this._send = true;
        }
    }
    
    update(dt: number) {
        if (this._send) {
            this._send = false;
            this.node.emit(ListEvent.ListItemTouched, this.index, this._data.isSelect)
        }
    }

    onEnable(){
        this.btn.addListener(BtnEventType.OnTouchTap, this.onSelect, this);
    }
    onDisable(){
        this.btn.removeListener(BtnEventType.OnTouchTap, this.onSelect, this);
    }
}