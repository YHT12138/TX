/*
 * @Author: yg
 * @Date: 2023/02/21
 * @Description: 狗神送花活动奖励item
 */

import { BaseItem } from "../../../component/ui/item/BaseItem";
import { IListItem } from "../../../component/ui/list/ListView";
import { REWARD_STATUS } from "../../../core/constant/ClientEnum";
import { ResPathUtils } from "../../../core/utils/ResPathUtils";
import { UIUtils } from "../../../core/utils/UIUtils";
import { BaseComponent } from "../../../extension/components/BaseComponent";
import { GameSpine } from "../../../extension/game/GameSpine";
import { GameSprite } from "../../../extension/game/GameSprite";
import { ActivityModule } from "../ActivityModule";

const { ccclass, property } = cc._decorator;

export interface IActView356RewardItemData {
    reward: number[];
    needNum: number;
    state: REWARD_STATUS;
    code: number;
}

@ccclass
export class ActView356RewardItem extends BaseComponent implements IListItem {
    @property(cc.Node)
    public baseItemNode: cc.Node = undefined;
    @property(cc.Label)
    public rewardNum: cc.Label = undefined;
    @property(GameSprite)
    public gotImg: GameSprite = undefined;
    @property(GameSpine)
    public effect: GameSpine = undefined;
    @property(GameSprite)
    public redImg: GameSprite = undefined;


    private _baseItem: BaseItem;

    public index: number;
    private _data: IActView356RewardItemData;

    public get data(): IActView356RewardItemData {
        return this._data;
    }

    public set data(data: IActView356RewardItemData) {
        this.setData(data);
    }

    public setData(data: IActView356RewardItemData): void {
        if (!data) return;
        this._data = data;

        if (!this._baseItem) {
            this._baseItem = this.baseItemNode.getComponent(BaseItem);
        }
        this._baseItem.data = { type: data.reward[0], code: data.reward[1], num: data.reward[2] };
        this.rewardNum.string = data.needNum.toString();

        let state = data.state;
        this._baseItem.touchEnable = state != REWARD_STATUS.AVAILABLE;
        let received = state == REWARD_STATUS.RECEIVED;
        this.gotImg.node.active = received;
        UIUtils.setGrey(this.baseItemNode, received);
        if (state == REWARD_STATUS.AVAILABLE) {
            this.effect.node.active = true;
            this.redImg.node.active = true;
            this.effect.source = ResPathUtils.getNewUIEffectPath('ui_wupinkuang');
            this.effect.play('ui_wupinkuang', true, false);
        } else {
            this.effect.node.active = false;
            this.redImg.node.active = false;
        }
    }

    public onEnable(): void {
        this.baseItemNode.on(cc.Node.EventType.TOUCH_END, this._onClick, this);
    }

    public onDisable(): void {
        this.baseItemNode.off(cc.Node.EventType.TOUCH_END, this._onClick, this);
    }

    private _onClick(): void {
        let state = this.data?.state;
        let code = this.data?.code;
        if (state == undefined || !code) return;

        if (state == REWARD_STATUS.AVAILABLE) {
            ActivityModule.Ins.doCommonOperation({
                code: code,
                jsonArgs: JSON.stringify({ id: 3 })
            })
        }
    }
}