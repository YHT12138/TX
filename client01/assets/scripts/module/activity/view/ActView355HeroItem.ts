import { ListEvent } from "../../../component/ui/list/event/ListEvent";
import { IListItem } from "../../../component/ui/list/ListView";
import { ResPathUtils } from "../../../core/utils/ResPathUtils";
import { BaseComponent } from "../../../extension/components/BaseComponent";
import { GameLabel } from "../../../extension/game/GameLabel";
import { GameSpine } from "../../../extension/game/GameSpine";
import { GameSprite } from "../../../extension/game/GameSprite";
import { NoticeMgr } from "../../notice/NoticeMgr";
const { ccclass, property } = cc._decorator;

export interface IGoddessItemData {
    code: number,
    icon: string;
    color: number;
    name: string;
    model: string;
    isSelect: boolean;
    redPoint?: boolean;
}

const COLOR = {
    "2": "#e7ec74", //绿色
    "3": "#84cbe9", //蓝色
    "4": "#f788f0", //紫色
    "5": "#f47a5e", //橙色
    "6": "#ff6f77", //红色
    "7": "#fde963",
};

@ccclass()
export class ActView355HeroItem extends BaseComponent implements IListItem {
    index: number;
    renderOrders?: string[];

    @property(GameSprite)
    public item_bg: GameSprite = undefined;
    @property(GameSprite)
    public item_bg_title: GameSprite = undefined;
    @property(GameLabel)
    public item_lb_name: GameLabel = undefined;
    @property(GameSprite)
    public img_avatar: GameSprite = undefined;
    @property(GameSprite)
    public item_select: GameSprite = undefined;
    @property(GameSpine)
    public item_spine: GameSpine = undefined;

    private _isStart: boolean = false;
    private _data: IGoddessItemData;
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
            this.item_select.node.active = !!this._data.isSelect;
            this.item_spine.node.active = !!this._data.isSelect;
            this.img_avatar.source = ResPathUtils.getShuzhiPath(this._data.icon)
            this.item_lb_name.node.color = cc.color().fromHEX(COLOR[this._data.color] ?? "#ffffff");
            this.item_lb_name.string = i18n`${this._data.name}`;
            if (this._data.redPoint) {
                NoticeMgr.Ins.addNoticeImg(this.node, cc.v3(-40, 40, 0), 0.8);
            } else {
                NoticeMgr.Ins.removeNoticeImg(this.node);
            }
        }
    }

    public set data(data: IGoddessItemData) {
        this._data = data;
        this.dataChanged();
    }

    public get data(): IGoddessItemData {
        return this._data;
    }

    public get isSelect(): boolean {
        return this._data.isSelect;
    }

    public set isSelect(value: boolean) {
        this._data.isSelect = value;
        this.dataChanged();
    }

    public get isRedPoint(): boolean {
        return this._data.redPoint;
    }

    public set isRedPoint(value: boolean) {
        this._data.redPoint = value;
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

