/*
 * @Author: yg
 * @Date: 2022/10/31
 * @Description: 超值团购玩家头像item
 */

import { BaseComponent } from "../../../extension/components/BaseComponent";
import { IListItem } from "../../../component/ui/list/ListView";
import { ConstLO } from "../../../config/ConstLO";
import { ResPathUtils } from "../../../core/utils/ResPathUtils";
import { GameSprite } from "../../../extension/game/GameSprite";
import { BaseInfo_GameDef_S2C } from "../../../proxy/proto/GameDefProto";

const { ccclass, property } = cc._decorator;

export interface IActView342PlayerHeadComponentData {
    baseInfo?: BaseInfo_GameDef_S2C;
}

@ccclass
export class ActView342PlayerHeadComponent extends BaseComponent implements IListItem {
    @property(GameSprite)
    public playerIcon: GameSprite = undefined;


    public index: number;
    private _data: IActView342PlayerHeadComponentData;

    public get data(): IActView342PlayerHeadComponentData {
        return this._data;
    }

    public set data(data: IActView342PlayerHeadComponentData) {
        this.setData(data);
    }

    public setData(data: IActView342PlayerHeadComponentData): void {
        if (!data) return;
        this._data = data;

        let avatar = data?.baseInfo?.avatar;
        if (!avatar) avatar = JSON.parse(ConstLO.get("DefaultAvatar").constValue)[0];
        if (avatar.indexOf("https://") >= 0) {
            this.playerIcon.source = avatar;
        } else {
            this.playerIcon.source = ResPathUtils.getShuzhiPath(avatar);
        }
    }
}