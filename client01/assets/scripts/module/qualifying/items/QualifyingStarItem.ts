/*
 * @Author: yg
 * @Date: 2022/11/25
 * @Description: 排位赛星星item
 */

import { IListItem } from "../../../component/ui/list/ListView";
import { BaseComponent } from "../../../extension/components/BaseComponent";
import { GameSpine } from "../../../extension/game/GameSpine";
import { GameSprite } from "../../../extension/game/GameSprite";

const { ccclass, property } = cc._decorator;

export interface IQualifyingStarItemData {
    active: boolean;
    y: number;
}

@ccclass
export class QualifyingStarItem extends BaseComponent implements IListItem {
    @property(GameSprite)
    public starImg: GameSprite = undefined;
    @property(GameSpine)
    public starEffect: GameSpine = undefined;


    public index: number;
    private _data: IQualifyingStarItemData;

    public get data(): IQualifyingStarItemData {
        return this._data;
    }

    public set data(data: IQualifyingStarItemData) {
        this.setData(data);
    }

    public setData(data: IQualifyingStarItemData): void {
        if (!data) return;
        this._data = data;

        this.starImg.source = `qualifying/ui/auto/${data.active ? 'pw_icon_xingxing' : 'pw_icon_xingxing2'}`;
        this.node.y = data.y;
        this.starEffect.node.active = false;
    }

    public doUpAnim(cb?: Function): void {
        this._playStarAnim('common_duanweixxcx', true, cb);
    }

    public doDownAnim(cb?: Function): void {
        this._playStarAnim('common_duanweixxxs', false, cb);
    }

    private _playStarAnim(source: string, active: boolean, cb?: Function): void {
        this.starEffect.node.active = true;
        this.starEffect.source = `qualifying/ui/spine/${source}/${source}`;
        this.starEffect.play(source, false, true);
        this.starEffect.setCompleteListener(() => {
            this.starEffect.setCompleteListener(null);
            let data = this.data;
            data.active = active;
            this.setData(data);
            cb && cb();
        });
    }
}