
import { BaseComponent } from "../../../extension/components/BaseComponent";
import { BaseItem } from "../../../component/ui/item/BaseItem";
import { IListItem } from "../../../component/ui/list/ListView";
import { UIUtils } from "../../../core/utils/UIUtils";
import { TimeMgr } from "../../../extension/time/TimeMgr";
import { Hero_GameDef_S2C } from "../../../proxy/proto/GameDefProto";
import { LongClickTipsComponent } from "../../common/component/LongClickTipsComponent";
import { IEntityData } from "../../common/entites/base/IEntityData";
import { EntityDataLoader } from "../../common/entites/EntityDataLoader";
import { GameSprite } from "../../../extension/game/GameSprite";
import { GrayEffect } from "../../../extension/components/GrayEffect";
import { HaloModule } from "../HaloModule";
import { PopMgr } from "../../../core/popMessage/PopMgr";
import { GameButton } from "../../../extension/game/GameButton";
import { BtnEventType } from "../../../extension/components/GameBtn/BtnEventType";

const { ccclass, property } = cc._decorator;

export interface HaloProViewItemCompData {
    halo: IEntityData;
    onSelect: (uuid: string) => void;
    color?: number;
    onLongClick?: (uuid: string) => void;
    click?:boolean;
    
    needLongClickTips?: (uuid: string) => boolean;
    /**强制灰掉item */
    forceGray?: boolean;
}

@ccclass
export class HaloProViewItemComp extends BaseComponent implements IListItem {
    public index: number;

    @property(cc.Node)
    onPos: cc.Node = undefined;

    @property(cc.Node)
    baseItemNode: cc.Node = undefined;

    @property(cc.Label)
    heroName: cc.Label = undefined;

    @property(LongClickTipsComponent)
    longClickTips: LongClickTipsComponent = undefined;

    @property(GameSprite)
    onPosSprite?: GameSprite = undefined;

    
    @property(GameButton)
    Posbtn?: GameButton = undefined;



    private _isClick: boolean = false;

    private _baseItem: BaseItem;
    private get baseItem() {

        if (!this._baseItem) {
            this._baseItem = this.baseItemNode.getComponent(BaseItem);
            this._baseItem.isShowNumLabel = false;
        }
        return this._baseItem;
    }

    private _data: HaloProViewItemCompData;

    get data() {
        return this._data;
    }

    set data(data: HaloProViewItemCompData) {
        this._data = data;
        let showEntity = data.halo;
        let loader = EntityDataLoader.Ins.getDataLoader(showEntity);
        this.baseItem.loader = loader;
        this.baseItem.touchEnable = false;

        if(this.data.click){
            this._isClick = true
        }else{
            this._isClick = false
        }
        this.updatecheck()

    }

    onEnable() {
        this.Posbtn.addListener(BtnEventType.OnTouchTap,this._onTouchEnd,this)
    }

    onDisable() {
        this.Posbtn.removeListener(BtnEventType.OnTouchTap,this._onTouchEnd,this)
    }

    private _onTouchEnd(event: cc.Event.EventTouch) {
        let maxBless = HaloModule.Ins.getHaloMaxBlessLv();
        if (HaloModule.Ins.uuidBless >= maxBless && !this._isClick) {
            PopMgr.Ins.show('已达最大护佑等级');
            return;
        }
        this._isClick = !this._isClick;
        this.data.onSelect(this.data.halo.uuid);
        this.updatecheck()
    }

    private updatecheck() {
        this.onPos.active = this._isClick;
        let iconNode = this.baseItem.icon.node;
        if (this._isClick) {

            UIUtils.setGrey(iconNode, true);
        } else {

            UIUtils.setGrey(iconNode, false);
        }
    }


}