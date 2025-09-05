/*
 * @Author: yg
 * @Date: 2022/10/20
 * @Description: 小额礼包item
 */

import { BaseComponent } from "../../../extension/components/BaseComponent";
import { IListItem } from "../../../component/ui/list/ListView";
import { REWARD_STATUS } from "../../../core/constant/ClientEnum";
import { GameSpine } from "../../../extension/game/GameSpine";
import { GameSprite } from "../../../extension/game/GameSprite";

const { ccclass, property } = cc._decorator;

export interface IActView341ComponentData {
    day: number;
    giftIconSource: string;
    giftEffectSource: string;
    status: REWARD_STATUS;
    selected: boolean;
    onItemClick: (day: number) => any;
}

@ccclass
export class ActView341Component extends BaseComponent implements IListItem {
    @property(GameSprite)
    public giftIcon: GameSprite = undefined;
    @property(GameSprite)
    public getImg: GameSprite = undefined;
    @property(GameSprite)
    public selectImg: GameSprite = undefined;
    @property(cc.Label)
    public dayTxt: cc.Label = undefined;
    @property(cc.Label)
    public tipsTxt: cc.Label = undefined;
    @property(GameSpine)
    public giftEffect: GameSpine = undefined;


    public index: number;
    private _data: IActView341ComponentData;

    public get data(): IActView341ComponentData {
        return this._data;
    }

    public set data(data: IActView341ComponentData) {
        this.setData(data);
    }

    public setData(data: IActView341ComponentData): void {
        if (!data) return;
        this._data = data;

        this.dayTxt.string = i18n`第${data.day}日`;
        this.giftIcon.source = data.giftIconSource;
        this.giftEffect.source = data.giftEffectSource;
        this.getImg.node.active = data.status == REWARD_STATUS.RECEIVED;
        this.selectImg.node.active = data.selected;
        this._updateTipsTxt(data.status);
        if (this.giftEffect.source) {
            let splitStrs = this.giftEffect.source.split("/");
            let actionName = splitStrs[splitStrs.length - 1];
            this.giftEffect.play(actionName, true);
        }
    }

    private _updateTipsTxt(status: REWARD_STATUS): void {
        let tipsStr: string;
        let tipsTxtColor: string;
        switch (status) {
            case REWARD_STATUS.AVAILABLE:
                tipsStr = i18n('可购买');
                tipsTxtColor = '#86ffb1';
                break;
            case REWARD_STATUS.FADE_AVAILABLE:
                tipsStr = i18n('未解锁');
                tipsTxtColor = '#ff7955';
                break;
            case REWARD_STATUS.UNAVAILABLE:
                tipsStr = i18n('未开启');
                tipsTxtColor = '#ff7955';
                break;
            case REWARD_STATUS.RECEIVED:
                tipsStr = i18n('已购买');
                tipsTxtColor = '#86ffb1';
                break;
        }
        this.tipsTxt.string = tipsStr;
        this.tipsTxt.node.color = cc.color().fromHEX(tipsTxtColor);
    }

    public onEnable(): void {
        this.node.on(cc.Node.EventType.TOUCH_END, this._onItemClick, this);
    }

    public onDisable(): void {
        this.node.off(cc.Node.EventType.TOUCH_END, this._onItemClick, this);
    }

    private _onItemClick(): void {
        this.data.onItemClick(this.data.day);
    }
}