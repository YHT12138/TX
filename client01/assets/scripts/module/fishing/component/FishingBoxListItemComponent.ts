/*
 * @Author: jinkyle.li 
 * @Date: 2022-11-01 15:51:07 
 * @Last Modified by: jinkyle.li
 * @Last Modified time: 2022-12-24 16:41:46
 */

import { ListEvent } from "../../../component/ui/list/event/ListEvent";
import { ResPathUtils } from "../../../core/utils/ResPathUtils";
import { BaseComponent } from "../../../extension/components/BaseComponent";
import { BtnEventType } from "../../../extension/components/GameBtn/BtnEventType";
import { GameButton } from "../../../extension/game/GameButton";
import { GameSpine } from "../../../extension/game/GameSpine";
import { Fish_GameDef_S2C } from "../../../proxy/proto/GameDefProto";
import { FishIconItemComponent } from "./FishIconItemComponent";

const { ccclass, property } = cc._decorator;


export interface IFishingBoxListItemComponentData {
    fish:Fish_GameDef_S2C,
    isChoose: boolean,
}

@ccclass
export class FishingBoxListItemComponent extends BaseComponent {

    @property(FishIconItemComponent)
    public fishIconItem: FishIconItemComponent = undefined;
    
    @property(cc.Node)
    node_select: cc.Node = undefined;

    @property(GameButton)
    btn: GameButton = undefined;

    public index: number = 0;
    private _data: IFishingBoxListItemComponentData;
    private _isStart: boolean = false;

    protected onLoad(): void {

    }

    private _update() {
        if (this._data && this._isStart) {
 
            if (this.fishIconItem) {
                this.fishIconItem.node.active = !!this.data.fish.uuid
                this.fishIconItem.fish = this.data.fish
            }
            if(this.node_select){
                this.node_select.active = this.data.isChoose;
                // if(this.data.isChoose){
                //     // console.log("设置属性", this.index, this.data.isChoose)
                //     this.node_select.getComponent(GameSpine).source = ResPathUtils.getNewUIEffectPath('ui_xuanzhong')
                //     this.node_select.getComponent(GameSpine).play("animation", true);
                //     this.node_select.scale = 0.76
                // }
            }

        }
    }

    onEnable() {
        this.btn.addListener(BtnEventType.OnTouchTap, this.onClick, this);
        this._isStart = true;
        this._update();
    }

    onDisable() {
        this.btn.removeListener(BtnEventType.OnTouchTap, this.onClick, this);
    }

    onClick() {
        if(!this.data.isChoose){
            this.node.emit(ListEvent.ListItemTouched, this.index, !this.data.isChoose)
        }
    }

    get data() {
        return this._data
    }

    set data(data: IFishingBoxListItemComponentData) {
        this._data = data
        this._update();
    }
}

