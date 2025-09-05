import { BaseItem } from "../../../component/ui/item/BaseItem";
import { ListEvent } from "../../../component/ui/list/event/ListEvent";
import { ListItemRenderComponent } from "../../../component/ui/list/ListItemRenderComponent";
import { IListItem } from "../../../component/ui/list/ListView";
import { BaseComponent } from "../../../extension/components/BaseComponent";
import { GameSpine } from "../../../extension/game/GameSpine";
import { GameSprite } from "../../../extension/game/GameSprite";
import { EntityDataLoader } from "../../common/entites/EntityDataLoader";

const { ccclass, property } = cc._decorator;

@ccclass()
export class ActView355GiftItem extends BaseComponent implements IListItem {
    index: number;

    @property(BaseItem)
    public base_item: BaseItem = undefined;
    @property(GameSprite)
    public img_special: GameSprite = undefined;
    @property(GameSprite)
    public img_select: GameSprite = undefined;
    @property(GameSpine)
    public img_spine: GameSpine = undefined;

    private _isStart: boolean = false;
    private _data: any;
    private _send: boolean = false;

    onLoad() {
        this._isStart = false;
    }

    protected start(): void {
        this._isStart = true;
        this.dataChanged();
    }

    public dataChanged() {
        if (this._data && this._isStart) {
            this.base_item.touchEnable = false;
            let loader = EntityDataLoader.Ins.getDataLoaderByTypeCode(this._data.reward[0], this._data.reward[1]);
            this.base_item.data = {
                type: this._data.reward[0],
                code: this._data.reward[1],
                num: loader.hasNum
            };
            this.img_special.node.active = !!this._data.special;
            this.img_select.node.active = !!this._data.isSelect;
            this.img_spine.node.active = !!this._data.special;
        }
    }

    public set data(data: any) {
        this._data = data;
        this.dataChanged();
    }

    public get data(): any {
        return this._data;
    }

    public get isSelect(): boolean {
        return this._data.isSelect;
    }

    public set isSelect(value: boolean) {
        this._data.isSelect = value;
        this.dataChanged();
    }

    protected onEnable(): void {
        this.node.on(cc.Node.EventType.TOUCH_END, this.onClick, this);
    }

    protected onDisable(): void {
        this.node.off(cc.Node.EventType.TOUCH_END, this.onClick, this);
    }

    private onClick() {
        this._send = true;
    }

    protected update(dt: number): void {
        if (this._send) {
            this._send = false;
            this.node.emit(ListEvent.ListItemTouched, this.index, true);
        }
    }
}