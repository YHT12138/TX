import { BaseItem } from "../../../../component/ui/item/BaseItem";
import { IListItem, ListView } from "../../../../component/ui/list/ListView";
import { BTN_COLOR } from "../../../../core/constant/ClientEnum";
import { BaseComponent } from "../../../../extension/components/BaseComponent";
import { BtnEventType } from "../../../../extension/components/GameBtn/BtnEventType";
import { GameLabel } from "../../../../extension/game/GameLabel";
import { CommonButtonComponent } from "../../../common/component/CommonButtonComponent";
import { IEntityData } from "../../../common/entites/base/IEntityData";

const { ccclass, property } = cc._decorator;


export interface IActView71ItemData {
    mark: number;
    reward: IEntityData;
    state: number;
    // onClickGetBtn: (code: number, level: number) => any;
}

@ccclass
export class ActView71Item extends BaseComponent implements IListItem {
    @property(cc.Node)
	public item: cc.Node = undefined;
    @property(GameLabel)
	public mark: GameLabel = undefined;

    private baseItem: BaseItem;

    public index: number;
    private _data: IActView71ItemData;

    public get data(): IActView71ItemData {
        return this._data;
    }

    public set data(data: IActView71ItemData) {
        this.setData(data);
    }

    public setData(data: IActView71ItemData): void {
        if (!data) return;
        this._data = data;

        this.mark.string = `${data.mark}`
        this.baseItem.data = data.reward;
    }

    public onEnable(): void {
        this.baseItem = this.item.children[0].getComponent(BaseItem);
        // this.getBtn.addListener(BtnEventType.OnTouchTap, this._onGetBtnClick, this);
    }

    public onDisable(): void {
        // this.getBtn.removeListener(BtnEventType.OnTouchTap, this._onGetBtnClick, this);
    }

    private _onGetBtnClick(): void {
        // this.data.onClickGetBtn(this.data.code, this.data.level);
    }
}