/*
 * @Author: yg
 * @Date: 2022/12/05
 * @Description: 排位赛等级更新界面item
 */

import { IListItem } from "../../../component/ui/list/ListView";
import { BaseComponent } from "../../../extension/components/BaseComponent";
import { GameSprite } from "../../../extension/game/GameSprite";
import { IEntityDataLoader } from "../../common/entites/loader/IEntityDataLoader";

const { ccclass, property } = cc._decorator;

export interface IQualifyingLevelUpdateViewItemData {
    leftLoader: IEntityDataLoader;
    leftNum: number;
    rightLoader: IEntityDataLoader;
    rightNum: number;
}

@ccclass
export class QualifyingLevelUpdateViewItem extends BaseComponent implements IListItem {
    @property(GameSprite)
    public leftRewardImg: GameSprite = undefined;
    @property(cc.Label)
    public leftRewardTips: cc.Label = undefined;
    @property(GameSprite)
    public rightRewardImg: GameSprite = undefined;
    @property(cc.Label)
    public rightRewardTips: cc.Label = undefined;


    public index: number;
    private _data: IQualifyingLevelUpdateViewItemData;

    public get data(): IQualifyingLevelUpdateViewItemData {
        return this._data;
    }

    public set data(data: IQualifyingLevelUpdateViewItemData) {
        this.setData(data);
    }

    public setData(data: IQualifyingLevelUpdateViewItemData): void {
        if (!data) return;
        this._data = data;

        this.leftRewardImg.source = data.leftLoader.icon;
        this.leftRewardTips.string = `${data.leftNum}/小时`;
        this.rightRewardImg.source = data.rightLoader.icon;
        this.rightRewardTips.string = `${data.rightNum}/小时`;
    }
}