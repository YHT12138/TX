/*
 * @Author: yg
 * @Date: 2022/06/14
 * @Description: 活动387，每日签到item
 */

import { BaseComponent } from "../../../extension/components/BaseComponent";
import { IListItem } from "../../../component/ui/list/ListView";
import { REWARD_STATUS } from "../../../core/constant/ClientEnum";
import { UIUtils } from "../../../core/utils/UIUtils";
import { GameSprite } from "../../../extension/game/GameSprite";
import { IEntityData } from "../../common/entites/base/IEntityData";
import { EntityDataLoader } from "../../common/entites/EntityDataLoader";
import { GameSpine } from "../../../extension/game/GameSpine";
import { ResPathUtils } from "../../../core/utils/ResPathUtils";

const { ccclass, property } = cc._decorator;

export interface IActView387ComponentData {
    day: number;
    rewardData: IEntityData;
    status: REWARD_STATUS;
    code?: number
}

@ccclass
export class ActView387Component extends BaseComponent implements IListItem {
    // @property(GameSprite)
    // public itemBg: GameSprite = undefined;
    @property(cc.Label)
    public dayTips: cc.Label = undefined;
    @property(GameSprite)
    public itemIcon: GameSprite = undefined;
    @property(cc.Label)
    public itemNum: cc.Label = undefined;
    @property(cc.Node)
    public getNode: cc.Node = undefined;

    @property(GameSpine)
    sp_effect: GameSpine = undefined

    @property(cc.Node)
    maskNode: cc.Node = undefined

    public index: number;
    private _data: IActView387ComponentData;

    public get data(): IActView387ComponentData {
        return this._data;
    }

    public set data(data: IActView387ComponentData) {
        this.setData(data);
    }

    public setData(data: IActView387ComponentData): void {
        if (!data) return;
        this._data = data;

        this.dayTips.string = i18n`第${data.day}天`;
        let loader = EntityDataLoader.Ins.getDataLoader(data.rewardData);
        this.itemNum.string = 'x' + data.rewardData.num.toString();
        this.itemIcon.source = loader.icon;
        this._updateState(data.status);
    }

    private _updateState(status: REWARD_STATUS): void {
        let bgSource: string;
        let tipsLabelColor: cc.Color;
        let tipsLabelOutLineColor: cc.Color;
        switch (status) {
            case REWARD_STATUS.RECEIVED:
                bgSource = 'activity/ui/8/mrqd_img_yiqiandao';
                tipsLabelColor = cc.color().fromHEX('#a3a3a3');
                tipsLabelOutLineColor = cc.color().fromHEX('#2e2727');
                break;
            case REWARD_STATUS.AVAILABLE:
                bgSource = 'activity/ui/8/mrqd_img_dangtian';
                tipsLabelColor = cc.color().fromHEX('#fee5b6');
                tipsLabelOutLineColor = cc.color().fromHEX('#73140b');
                break;
            case REWARD_STATUS.GO_RECHARGE:
                bgSource = 'activity/ui/8/mrqd_img_dangtian';
                tipsLabelColor = cc.color().fromHEX('#fee5b6');
                tipsLabelOutLineColor = cc.color().fromHEX('#73140b');
                break;
            case REWARD_STATUS.UNAVAILABLE:
                bgSource = 'activity/ui/8/mrqd_img_ciri';
                tipsLabelColor = cc.color().fromHEX('#fee5b6');
                tipsLabelOutLineColor = cc.color().fromHEX('#73140b');
                break;
        }
        let isReceived = status == REWARD_STATUS.RECEIVED;
        // UIUtils.setGrey(this.itemIcon.node, isReceived);
        this.getNode.active = isReceived;
        this.maskNode.active = status == REWARD_STATUS.GO_RECHARGE
        if (this.sp_effect) {
            if(status == REWARD_STATUS.AVAILABLE){
                this.sp_effect.source = ResPathUtils.getNewUIEffectPath("ui_wupinkuang") || ""
                this.sp_effect.enabled = true
                let paths = ResPathUtils.getNewUIEffectPath("ui_wupinkuang").split("/")
                this.sp_effect.play(paths[paths.length - 1], true)
            }else{
                this.sp_effect.enabled = false
                this.sp_effect.source = ""
            }
        }
        // this.itemBg.source = bgSource;
        this.dayTips.node.color = tipsLabelColor;
        this.dayTips.node.getComponent(cc.LabelOutline).color = tipsLabelOutLineColor;
    }


    protected onDisable(): void {
        // this.itemBg.source = "";
        this.getNode.active = false;
        this.itemIcon.source = "";
    }
}