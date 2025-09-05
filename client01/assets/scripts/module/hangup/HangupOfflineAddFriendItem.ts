import { BaseComponent } from "../../extension/components/BaseComponent";
import { IListItem } from "../../component/ui/list/ListView";
import { JumpMgr } from "../../core/manager/JumpMgr";
import { BtnEventType } from "../../extension/components/GameBtn/BtnEventType";
import { GameButton } from "../../extension/game/GameButton";
import { GameSprite } from "../../extension/game/GameSprite";
import { OtherPlayerInfoPanel } from "../player/OtherPlayerInfoPanel";

export class HangupOfflineAddFriendItemData{
    public icon: string;
    public name: string;
    public pid: number;
    public time: number;
}

const { ccclass, property, menu } = cc._decorator;

@ccclass
@menu("业务组件/hangup/HangupOfflineAddFriendItem")
export class HangupOfflineAddFriendItem extends BaseComponent implements IListItem {

    @property(GameSprite)
    icon: GameSprite = undefined;

    @property(cc.Label)
    lb_name: cc.Label = undefined;

    @property(cc.Label)
    lb_tiem: cc.Label = undefined;

    @property(GameButton)
    btn_frame: GameButton = undefined;

    _start: boolean = false;

    _data?: HangupOfflineAddFriendItemData = undefined;

    public index: number = 0;

    onLoad() {
    }

    start() {

        this._start = true;
        this.updateIcon();
    }

    onEnable(){
        this.btn_frame.addListener(BtnEventType.OnTouchTap, this.onClick, this);
    }

    onDisable(){
        this.btn_frame.removeListener(BtnEventType.OnTouchTap, this.onClick, this);
    }

    onClick(){
        if(this._data.pid > 0){
            JumpMgr.Ins.jumpTo(OtherPlayerInfoPanel, { playerId: this._data.pid });
        }
    }
    
    set data(data: HangupOfflineAddFriendItemData) {
        this._data = data;
        this.updateIcon();
    }
s
    get data(): HangupOfflineAddFriendItemData {
        return this._data;
    }

    updateIcon() {
        if (this._start && this._data) {
            
            this.icon.source = this._data.icon;
            this.lb_name.string = this._data.name;
            this.lb_tiem.string = i18n`+${Math.floor(this._data.time/60)}分钟`;
        }
    }
}