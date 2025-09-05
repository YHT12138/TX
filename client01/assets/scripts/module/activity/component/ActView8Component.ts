/*
 * @Author: yg
 * @Date: 2022/06/14
 * @Description: 活动8，每日签到item
 */

import { BaseComponent } from "../../../extension/components/BaseComponent";
import { IListItem } from "../../../component/ui/list/ListView";
import { REWARD_STATUS } from "../../../core/constant/ClientEnum";
import { UIUtils } from "../../../core/utils/UIUtils";
import { GameSprite } from "../../../extension/game/GameSprite";
import { IEntityData } from "../../common/entites/base/IEntityData";
import { EntityDataLoader } from "../../common/entites/EntityDataLoader";

const { ccclass, property } = cc._decorator;

export interface IActView8ComponentData {
    day: number;
    rewardData: IEntityData;
    status: REWARD_STATUS;
    code?: number
}

@ccclass
export class ActView8Component extends BaseComponent implements IListItem {
    @property(GameSprite)
    public itemBg: GameSprite = undefined;
    @property(cc.Label)
    public dayTips: cc.Label = undefined;
    @property(GameSprite)
    public itemIcon: GameSprite = undefined;
    @property(GameSprite)
    public frame: GameSprite = undefined;
    @property(cc.Label)
    public itemNum: cc.Label = undefined;
    @property(GameSprite)
    public getImg: GameSprite = undefined;
    @property(GameSprite)
    public grayOverlay: GameSprite = undefined;

    public index: number;
    private _data: IActView8ComponentData;

    public get data(): IActView8ComponentData {
        return this._data;
    }

    public set data(data: IActView8ComponentData) {
        this.setData(data);
    }

    public setData(data: IActView8ComponentData): void {
        if (!data) return;
        this._data = data;

        this.dayTips.string = i18n`第${data.day}天`;
        let loader = EntityDataLoader.Ins.getDataLoader(data.rewardData);
        this.itemNum.string = data.rewardData.num.toString();
        this.itemIcon.source = loader.icon;
        this.frame.source = loader.getItemRenderData(data.rewardData.type).frame;
        this._updateState(data.status);
    }

    private _updateState(status: REWARD_STATUS): void {
        let bgSource: string;
        // let tipsLabelColor: cc.Color;
        // let tipsLabelOutLineColor: cc.Color;
        switch (status) {
            case REWARD_STATUS.RECEIVED:
                bgSource = 'activity/ui/8/mrqd_img_yiqiandao';
                // tipsLabelColor = cc.color().fromHEX('#a3a3a3');
                // tipsLabelOutLineColor = cc.color().fromHEX('#2e2727');
                break;
            case REWARD_STATUS.AVAILABLE:
                bgSource = 'activity/ui/8/mrqd_img_dangtian';
                // tipsLabelColor = cc.color().fromHEX('#fee5b6');
                // tipsLabelOutLineColor = cc.color().fromHEX('#73140b');
                break;
            case REWARD_STATUS.UNAVAILABLE:
                bgSource = 'activity/ui/8/mrqd_img_ciri';
                // tipsLabelColor = cc.color().fromHEX('#d8c39c');
                // tipsLabelOutLineColor = cc.color().fromHEX('#4f281b');
                break;
        }
        let isReceived = status == REWARD_STATUS.RECEIVED;
        // UIUtils.setGrey(this.itemIcon.node, isReceived);
        this.grayOverlay.node.active = isReceived;
        this.getImg.node.active = isReceived;
        this.itemBg.source = bgSource;
        // this.dayTips.node.color = tipsLabelColor;
        // this.dayTips.node.getComponent(cc.LabelOutline).color = tipsLabelOutLineColor;
    }


    protected onDisable(): void {
        this.itemBg.source = "";
        this.getImg.node.active = false;
        this.itemIcon.source = "";
        this.frame.source = "";
        this.grayOverlay.node.active = false;
    }
}