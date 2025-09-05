import { BaseComponent } from "../../../extension/components/BaseComponent";
import { BaseItem } from "../../../component/ui/item/BaseItem";
import { ListView } from "../../../component/ui/list/ListView";
import { UIUtils } from "../../../core/utils/UIUtils";
import { GameSprite } from "../../../extension/game/GameSprite";
import { IEntityData } from "../../common/entites/base/IEntityData";
import { EntityActionType } from "../../common/entites/types/EntityActionType";
import { ListEvent } from "../../../component/ui/list/event/ListEvent";
import { ActivityModule } from "../ActivityModule";
import { TimerManager } from "../../../core/manager/TimerManager";
import { PopMgr } from "../../../core/popMessage/PopMgr";
import { ResPathUtils } from "../../../core/utils/ResPathUtils";
import { ActView345RewardComp } from "./ActView345RewardComp";
import { GameButton } from "../../../extension/game/GameButton";
import { BtnEventType } from "../../../extension/components/GameBtn/BtnEventType";

export interface ActView345CompData {
    day: number;
    rewards: Array<Array<number>>;
    isReceive: boolean;
    isCanReceive: boolean;
    code: number;
}

const { ccclass, property } = cc._decorator;

@ccclass
export class ActView345Comp extends BaseComponent {
    @property(ListView)
    public reward_list: ListView = undefined;

    @property(GameSprite)
    public item_receive: GameSprite = undefined;

    @property(GameButton)
    public btn_get: GameButton = undefined;

    private _data: ActView345CompData;
    public index = 0;
    private _dirty = false;

    set data(data: ActView345CompData) {
        this._data = data;
        let dataList = [];
        data.rewards?.forEach(value => {
            let data = {
                vo: {
                    type: value[0],
                    code: value[1],
                    num: value[2],
                },
                effect: (!this._data.isReceive && this._data.isCanReceive) ? "activity/ui/336/spine/ui_wanshengjie_nglq" : "",
                setGrey: (this._data.isReceive && this._data.isCanReceive)
            };
            dataList.push(data);
        })

    
        this.node.width = dataList.length * 87.5;


        this.reward_list.dataProvider = dataList;
        if (data.isReceive) {
            this.item_receive.node.active = true;
        } else {
            this.item_receive.node.active = false;
        }
        if (data.isCanReceive && !data.isReceive) {
            this.btn_get.node.active = true;
        } else {
            this.btn_get.node.active = false;
        }
    }

    get data() {
        return this._data;
    }

    onEnable() {
        this.reward_list.setItemComponent(ActView345RewardComp);
        this.btn_get.addListener(BtnEventType.OnTouchTap, this.onTouchItemTap, this);
    }

    onDisable() {
        this.btn_get.removeListener(BtnEventType.OnTouchTap, this.onTouchItemTap, this);
    }

    private onTouchItemTap() {
        if (this._data) {
            let data = this._data;
            if (data.isCanReceive) {
                ActivityModule.Ins.getCommonReward({
                    code: data.code,
                    jsonArgs: JSON.stringify({ day: data.day })
                })
            } else {
                let str: string = data.isReceive ? i18n("已领取") : i18n`请第${i18n(TimerManager.Ins.num2weekDay[data.day])}天领取`;
                PopMgr.Ins.show(str);
            }
        }
    }
}