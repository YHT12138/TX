
import { IListItem } from "../../../../component/ui/list/ListView";
import { REWARD_STATUS } from "../../../../core/constant/ClientEnum";
import { ResPathUtils } from "../../../../core/utils/ResPathUtils";
import { BaseComponent } from "../../../../extension/components/BaseComponent";
import { GrayEffect } from "../../../../extension/components/GrayEffect";
import { GameLabel } from "../../../../extension/game/GameLabel";
import { GameSpine } from "../../../../extension/game/GameSpine";
import { GameSprite } from "../../../../extension/game/GameSprite";
import { IEntityData } from "../../../common/entites/base/IEntityData";


const { ccclass, property } = cc._decorator;

export interface rewardScrItemCompData {
    itemData: IEntityData[],
    num: number,
    onClick?(data: rewardScrItemCompData, pos: cc.Vec3): void,
    id?: number,
    status?: REWARD_STATUS,
    itemTouchClose?: boolean,
    closeImg?: string,
    openImg?: string
    isLastItem?: boolean
}

@ccclass
export class RewardScrItemComp extends BaseComponent implements IListItem {


    @property(GameLabel)
    public mark: GameLabel = undefined;

    // @property(cc.Node)
    // public getNode: cc.Node = undefined;

    @property(cc.Node)
    public spineShow: cc.Node = undefined;


    @property(cc.Node)
    public clickNode: cc.Node = undefined;

    @property(GameSprite)
    public itemImg: GameSprite = undefined;

    @property(cc.Node)
    public isLastItem: cc.Node = undefined;;

    @property(cc.Node)
    public getEffect: cc.Node = undefined;;

    public index: number;

    private _data: rewardScrItemCompData = null
    get data() {
        return this._data
    }

    set data(value: rewardScrItemCompData) {
        this._data = value;

        this.mark.string = String(this._data.num)
        // if (this.getNode) {
        //     this.getNode.active = value.status == REWARD_STATUS.RECEIVED
        // }
        if (this.spineShow) {
            this.spineShow.active = value.status == REWARD_STATUS.AVAILABLE
        }


        if (value.status == REWARD_STATUS.RECEIVED) {
            this.itemImg.source = ResPathUtils.getShuzhiPath(this._data.openImg)
        }
        else {
            this.itemImg.source = ResPathUtils.getShuzhiPath(this._data.closeImg)
        }

        if (this.isLastItem && value.isLastItem) {
            this.isLastItem.active = value.isLastItem;
            if (this.isLastItem.getComponent(GrayEffect)) {
                this.isLastItem.getComponent(GrayEffect).enabled = !(value.status == REWARD_STATUS.RECEIVED || value.status == REWARD_STATUS.AVAILABLE);
            }

        }
    }


    protected onEnable(): void {
        this.clickNode.on(cc.Node.EventType.TOUCH_END, this.clickFun, this)
    }

    protected onDisable(): void {
        this.clickNode.off(cc.Node.EventType.TOUCH_END, this.clickFun, this)

    }

    clickFun() {
        if (this._data.onClick) {
            let pos = this.node.parent.convertToWorldSpaceAR(this.node.position)

            if (this._data.status == REWARD_STATUS.AVAILABLE && this._data.isLastItem && this.getEffect && this.getEffect.getComponent(GameSpine)) {
                this.getEffect.active = true;
                this.getEffect.getComponent(GameSpine).setCompleteListener(() => {
                    this.getEffect.active = false;
                    this._data.onClick(this._data, pos);
                    this.getEffect.getComponent(GameSpine).setCompleteListener(null);
                });
                this.getEffect.getComponent(GameSpine).play("ui_jfcc", false, true);
            } else {
                this._data.onClick(this._data, pos)
            }
        }
    }




}
