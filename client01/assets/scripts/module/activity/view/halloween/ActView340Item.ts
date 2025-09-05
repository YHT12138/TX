import { BaseComponent } from "../../../../extension/components/BaseComponent";
import { IListItem } from "../../../../component/ui/list/ListView";
import { GameSprite } from "../../../../extension/game/GameSprite";

const { ccclass, property } = cc._decorator;

export enum Act340CanType {
    NULL, 
    LOW,    // 普通
    MID,    // 高级
    HIGH    // 豪华
};

export interface Act340CanData {
    type: Act340CanType;
    iconSource: string;
    delayChange?: number;
};

@ccclass
export class ActView340Item extends BaseComponent implements IListItem{

    @property(GameSprite)
	icon?: GameSprite = undefined;
    
    public index: number;

    private _data: Act340CanData;

	public set data(d: Act340CanData) {
        this._data = d;
        if (d.delayChange) {
            this.scheduleOnce(this._updateIcon.bind(this), d.delayChange);
        } else {
            this._updateIcon();
        }
	}

    private _updateIcon(): void {
        this.icon.source = this._data?.iconSource ?? '';
    }

	public get data(): Act340CanData {
		return this._data;
	}
}