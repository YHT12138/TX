import { BaseComponent } from "../../../../extension/components/BaseComponent";
import { IListItem } from "../../../../component/ui/list/ListView";
import { GameSprite } from "../../../../extension/game/GameSprite";
import { IEntityData } from "../../../common/entites/base/IEntityData";

import { IEntityDataLoader } from "../../../common/entites/loader/IEntityDataLoader";

import { EntityDataLoader } from "../../../common/entites/EntityDataLoader";
import { EntityActionType } from "../../../common/entites/types/EntityActionType";
import { ActivityModule } from "../../ActivityModule";
import { BaseItem } from "../../../../component/ui/item/BaseItem";
import { GameSpine } from "../../../../extension/game/GameSpine";
import { DayRewardState } from "../ActView10336";
import { GrayEffect } from "../../../../extension/components/GrayEffect";


const { ccclass, property } = cc._decorator;

export interface ActView336RewardCompData {
    info: IEntityData
    day: number
    canProxy?: boolean


    /**领取用的 */
    actCode?: number
    ///10336用下面的
    dayState?: number
}

@ccclass
export class ActView336RewardComp extends BaseComponent implements IListItem {


    @property(cc.Label)
    num: cc.Label = null;

    @property(BaseItem)
    baseItem: BaseItem = null;

    @property(GameSpine)
    spine: GameSpine = null;

    @property(cc.Node)
    getNode_1: cc.Node = null;

    @property(GrayEffect)
    GrayEffect_1: GrayEffect = null;

    public index
    private _data: ActView336RewardCompData = undefined
    private _loader: IEntityDataLoader = undefined

    get data() {
        return this._data
    }

    set data(value: ActView336RewardCompData) {
        this._data = value
        this.dataChange()
    }

    dataChange() {
        let data = this._data
        this._loader = EntityDataLoader.Ins.getDataLoader(data.info)
        this.baseItem.data = data.info
        this.baseItem.touchEnable = false
        this.num.string = String(this._loader.num)
        if (!data.actCode) {
            if (this._data.canProxy) {
                this.spine.node.active = true
                this.spine.source = "activity/ui/336/spine/ui_wanshengjie_nglq"
                this.spine.play('ui_wanshengjie_nglq', true, true)
            }
            else {
                this.spine.node.active = false
            }

        }
        else {
            if (this._data.dayState == DayRewardState.canProxy) {
                this.spine.node.active = true
                this.spine.source = "activity/ui/10336/spine/ui_shuangshiyiqiandao_1"
                this.spine.play('ui_shuangshiyiqiandao_1', true, true)
            }
            else {
                this.spine.node.active = false
            }

            if (this.getNode_1) {
                this.getNode_1.active = this._data.dayState == DayRewardState.hasGet
            }
            if (this.GrayEffect_1) {
                this.GrayEffect_1.enabled = this._data.dayState == DayRewardState.hasGet


            }
        }

    }

    onEnable() {
        this.node.on(cc.Node.EventType.TOUCH_END, this.onBtnTap, this)
    }

    onDisable() {
        this.node.off(cc.Node.EventType.TOUCH_END, this.onBtnTap, this)
    }


    onBtnTap() {
        if (this._data.canProxy || (this._data.dayState && this._data.dayState == DayRewardState.canProxy)) {
            let code = this._data.actCode ?? 336
            ActivityModule.Ins.getCommonReward({
                code: code,
                jsonArgs: JSON.stringify({ code: this._data.day })
            })
        }
        else {
            this.showItemDeatil()
        }
    }

    showItemDeatil() {
        if (this._loader) {
            this._loader.showDetails(EntityActionType.Detial)
        }
    }

}
