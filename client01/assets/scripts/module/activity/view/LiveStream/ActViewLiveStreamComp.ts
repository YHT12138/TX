import { BaseComponent } from "../../../../extension/components/BaseComponent"
import { BaseItem } from "../../../../component/ui/item/BaseItem";
import { ListEvent } from "../../../../component/ui/list/event/ListEvent";
import { IListItem } from "../../../../component/ui/list/ListView"
import { UIUtils } from "../../../../core/utils/UIUtils";
import { GameSpine } from "../../../../extension/game/GameSpine";
import { GameSprite } from "../../../../extension/game/GameSprite";
import { IEntityData } from "../../../common/entites/base/IEntityData";
import { EntityDataLoader } from "../../../common/entites/EntityDataLoader";
import { IEntityDataLoader } from "../../../common/entites/loader/IEntityDataLoader";
import UIAnimationScale from "../../../../extension/view/animations/UIAnimationScale";
import { EaseType } from "../../../../extension/view/types/EaseType";

const { ccclass, property } = cc._decorator;
export interface ActViewLiveStreamCompData {
    info: IEntityData
    index: number
    discount: number
    select: boolean
    limit: number
    quality: number
    btnFunc: Function
}

export enum LiveStreamEvent {
    Update = "Update",
}
@ccclass
export class ActViewLiveStreamComp extends BaseComponent implements IListItem {
    @property(cc.Label)
    discount: cc.Label = null;
    @property(BaseItem)
    baseItem: BaseItem = null;
    @property(GameSprite)
    bg_discount: GameSprite = null;
    @property(GameSprite)
    img_get: GameSprite = null;
    @property(GameSpine)
    item_spine: GameSpine = null;

    public index
    private _data: ActViewLiveStreamCompData = undefined
    private _loader: IEntityDataLoader = undefined

    get data() {
        return this._data
    }

    set data(value: ActViewLiveStreamCompData) {

        let comp = this.getComponent(UIAnimationScale)
        if (!comp) {
            comp = this.addComponent(UIAnimationScale)
        }


        if (!this._data ||
            this._data.info.code != value.info.code) {
            comp.openEase = EaseType.OutBack
            comp.openDuration = 0.25
            comp.openDelay = 0.1
            comp.closeEase = EaseType.InCirc
            comp.closeDuration = 0.2
            comp.closeDelay = 0
            comp.playOpenAnimation = true
            comp.playCloseAnimation = false;
            comp.effectByView = false
            comp.toScale = 0.8
            comp.fromScale = 0
            comp.doOpen(undefined)
        }

        this._data = value;
        this.dataChange();
    }

    // 选中
    public set select(select: boolean) {
        if (select) {
            cc.tween(this.node).to(0.1, { scale: 1 }).start();
        } else {
            cc.tween(this.node).to(0.1, { scale: 0.8 }).start();
        }
        this.data.select = select;
    }
    public get select(): boolean {
        return this.data.select;
    }

    dataChange() {


        let data = this._data
        let loader = EntityDataLoader.Ins.getDataLoader(data.info);
        if (loader) {
            this.baseItem.node.active = true;
            this.baseItem.data = data.info;
            this.baseItem.touchEnable = false;
            if (data.discount >= 10) {
                this.discount.node.active = false;
                this.bg_discount.node.active = false;
            } else {
                this.discount.node.active = true;
                this.bg_discount.node.active = true;
                this.discount.string = i18n`${String(data.discount)}折`;
            }
            if (!!data.quality) {
                this.item_spine.node.active = true;
            } else {
                this.item_spine.node.active = false;
            }
        } else {
            this.baseItem.node.active = false;
            this.discount.node.active = false;
            this.bg_discount.node.active = false;
        }
        if (data.limit <= 0) {
            UIUtils.setGrey(this.baseItem.node, true)
            this.img_get.node.active = true;
        } else {
            UIUtils.setGrey(this.baseItem.node, false)
            this.img_get.node.active = false;
        }
        // this.isSelect = this.data.isSelect;
        if (this.data.select) {
            this.node.scale = 1
        } else {
            this.node.scale = 0.8
        }
    }

    onEnable() {
        this.node.on(cc.Node.EventType.TOUCH_END, this._onClick, this);
    }

    onDisable() {
        this.node.off(cc.Node.EventType.TOUCH_END, this._onClick, this);
        this._data = undefined
    }

    private _onClick() {
        if (this.data.btnFunc) {
            this.data.btnFunc();
        }
    }
}