import { BaseItem } from "../../../component/ui/item/BaseItem";
import { IListItem } from "../../../component/ui/list/ListView";
import { BaseComponent } from "../../../extension/components/BaseComponent";
import { GameSpine } from "../../../extension/game/GameSpine";
import { GameSprite } from "../../../extension/game/GameSprite";
import { EntityDataLoader } from "../../common/entites/EntityDataLoader";

const { ccclass, property } = cc._decorator;

@ccclass()
export class ActView355RewardItem extends BaseComponent implements IListItem {
    index: number;

    @property(BaseItem)
    public base_item: BaseItem = undefined;
    @property(GameSpine)
    public spine: GameSpine = undefined;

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
                num: this._data.reward[2]
            };
            this.spine.node.active = !!this._data.isFinish;
        }
    }

    public set data(data: any) {
        this._data = data;
        this.dataChanged();
    }

    public get data(): any {
        return this._data;
    }

    public get isFinish(): boolean {
        return this._data.isFinish;
    }

    public set isFinish(value: boolean) {
        this._data.isFinish = value;
        this.dataChanged();
    }

    // protected onEnable(): void {
    //     this.node.on(cc.Node.EventType.TOUCH_END, this.onClick, this);
    // }

    // protected onDisable(): void {
    //     this.node.off(cc.Node.EventType.TOUCH_END, this.onClick, this);
    // }

    // private onClick() {
    //     this._send = true;
    // }

    // protected update(dt: number): void {
    //     if (this._send) {
    //         this._send = false;
    //         this.node.emit(ListEvent.ListItemTouched, this.index, true);
    //     }
    // }
}