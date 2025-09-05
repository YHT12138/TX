/*
 * @Author: yg
 * @Date: 2023/03/09
 * @Description: 钓鱼主界面日常任务item
 */

import { IListItem } from "../../../component/ui/list/ListView";
import { BaseComponent } from "../../../extension/components/BaseComponent";
import { GameSprite } from "../../../extension/game/GameSprite";

const { ccclass, property } = cc._decorator;

export interface IFishingMainViewDailyTaskItemData {
    taskName: string;
    taskProgress: string;
    isGot: boolean,
    pos: number,
}

@ccclass
export class FishingMainViewDailyTaskItem extends BaseComponent implements IListItem {
    @property(cc.Label)
    public taskName: cc.Label = undefined;
    @property(cc.Label)
    public taskProgress: cc.Label = undefined;
    @property(GameSprite)
    public doneImg: GameSprite = undefined;

    public index: number;
    private _data: IFishingMainViewDailyTaskItemData;

    public get data(): IFishingMainViewDailyTaskItemData {
        return this._data;
    }

    public set data(data: IFishingMainViewDailyTaskItemData) {
        this.setData(data);
    }

    public setData(data: IFishingMainViewDailyTaskItemData): void {
        if (!data) return;
        this._data = data;

        this.taskName.string = data.taskName;
        this.taskProgress.string = data.isGot ? "" : data.taskProgress;
        if(this.doneImg){
            this.doneImg.node.active = data.isGot;
        }
    }
}