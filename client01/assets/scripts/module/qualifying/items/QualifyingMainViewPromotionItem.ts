/*
 * @Author: yg
 * @Date: 2022/11/22
 * @Description: 排位赛晋级item
 */

import { IListItem } from "../../../component/ui/list/ListView";
import { UIUtils } from "../../../core/utils/UIUtils";
import { BaseComponent } from "../../../extension/components/BaseComponent";
import { GameSpine } from "../../../extension/game/GameSpine";
import { GameSprite } from "../../../extension/game/GameSprite";
import { PromotionState } from "../types/QualifyingEnum";

const { ccclass, property } = cc._decorator;

const StateConfig = {
    [PromotionState.WaitBattle]: 'pw_icon_dunpaikong',
    [PromotionState.Succ]: 'pw_icon_dunpai',
    [PromotionState.Fail]: 'pw_icon_dunpaihui',
}

export interface IQualifyingMainViewPromotionItemData {
    state: PromotionState;
}

@ccclass
export class QualifyingMainViewPromotionItem extends BaseComponent implements IListItem {
    @property(GameSprite)
    public stateImg: GameSprite = undefined;
    @property(GameSpine)
    public stateEffect: GameSpine = undefined;


    public index: number;
    private _data: IQualifyingMainViewPromotionItemData;

    public get data(): IQualifyingMainViewPromotionItemData {
        return this._data;
    }

    public set data(data: IQualifyingMainViewPromotionItemData) {
        this.setData(data);
    }

    public setData(data: IQualifyingMainViewPromotionItemData): void {
        if (!data) return;
        this._data = data;

        this.stateImg.source = `qualifying/ui/auto/${StateConfig[data.state]}`;
        this.stateEffect.node.active = false;
    }

    public doWinAnim(cb?: Function): void {
        this._playStarAnim('common_duanweihzcx', PromotionState.Succ, cb);
    }

    public doFailAnim(cb?: Function): void {
        this._playStarAnim('common_duanweihzcx', PromotionState.Fail, cb);
    }

    private _playStarAnim(source: string, state: PromotionState, cb?: Function): void {
        this.stateEffect.node.active = true;
        UIUtils.setGrey(this.stateEffect.node, state == PromotionState.Fail);
        this.stateEffect.source = `qualifying/ui/spine/${source}/${source}`;
        this.stateEffect.play(source, false, true);
        this.stateEffect.setCompleteListener(() => {
            this.stateEffect.setCompleteListener(null);
            let data = this.data;
            data.state = state;
            this.setData(data);
            cb && cb();
        });
    }
}