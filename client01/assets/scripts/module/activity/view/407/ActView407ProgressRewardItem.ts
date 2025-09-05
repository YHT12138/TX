/*
 * @Author: yg
 * @Date: 2023/08/10
 * @Description: 七天狂欢进度奖励item
 */

import { BaseItem } from "../../../../component/ui/item/BaseItem";
import { IListItem } from "../../../../component/ui/list/ListView";
import { BaseComponent } from "../../../../extension/components/BaseComponent";
import { GameSprite } from "../../../../extension/game/GameSprite";
import { EntityActionType } from "../../../common/entites/types/EntityActionType";
import { ActivityModule } from "../../ActivityModule";
import { Act407DataType, ActReward } from "../../types/ActivityClientEnum";

const { ccclass, property } = cc._decorator;

export interface IActView407ProgressRewardItemData {
    actCode: number;
    id: number;
    rewards: ActReward;
    needScore: number;
    received: boolean;
    showRed: boolean;
}

@ccclass
export class ActView407ProgressRewardItem extends BaseComponent implements IListItem {
    @property(cc.Node)
    public baseItemNode: cc.Node = undefined;
    @property(cc.Label)
    public pbScoreNum: cc.Label = undefined;
    @property(GameSprite)
    public receiveImg: GameSprite = undefined;
    @property(cc.Node)
    public redGp: cc.Node = undefined;


    public basenode: cc.Node = undefined;

    public index: number;
    private _data: IActView407ProgressRewardItemData;

    private _baseItem: BaseItem;

    public get data(): IActView407ProgressRewardItemData {
        return this._data;
    }

    public set data(data: IActView407ProgressRewardItemData) {

        for (let index = 0; index < data.rewards.length; index++) {
            this.setData(data, index);
        }

    }

    public setData(data: IActView407ProgressRewardItemData, i: number): void {
        if (!data) return;
        this._data = data;
        let showItem = data.rewards[i];
        if (!this._baseItem) {
            this._baseItem = this.baseItemNode.getComponent(BaseItem);
            this._baseItem.touchEnable = false;
            this._baseItem.data = { type: showItem[0], code: showItem[1], num: showItem[2] };
        } else if (i >= 1) {
            this.basenode = cc.instantiate(this.baseItemNode);
            this.baseItemNode.parent.addChild(this.basenode);
            this._baseItem = this.basenode.getComponent(BaseItem);
            this.basenode.setPosition(i * (this.basenode.width - 4), 0);
            this.pbScoreNum.node.setPosition(i * (this.basenode.width - 4) / 3, -49.875)
            this.basenode.getComponent(BaseItem).data = { type: showItem[0], code: showItem[1], num: showItem[2] };
        }

        this.pbScoreNum.string = data.needScore.toString();
        this.receiveImg.node.active = data.received;
        this.redGp.active = data.showRed;
    }

    public onEnable(): void {
        this.node.on(cc.Node.EventType.TOUCH_END, this._onClick, this);
    }



    public onDisable(): void {
        this.node.off(cc.Node.EventType.TOUCH_END, this._onClick, this);
    }

    private _onClick(event: cc.Event.EventTouch): void {
        let data = this.data;
        let id = data.id;
        let needScore = data.needScore;
        let actData: Act407DataType = ActivityModule.Ins.getData(data.actCode);
        let taskProgRecord = Array.isArray(actData?.taskProgRecord) ? actData.taskProgRecord : [];
        if (taskProgRecord.includes(id)) {
            this._showRewardDetail(event);
        } else {
            let curScore = actData?.taskScore ?? 0;
            if (curScore >= needScore) {
                ActivityModule.Ins.doCommonOperation({
                    code: data.actCode,
                    jsonArgs: JSON.stringify({
                        operType: 2,
                        id: id,
                    })
                })
            } else {
                this._showRewardDetail(event);
            }
        }
    }

    private _showRewardDetail(event: cc.Event.EventTouch): void {

        let x = event.touch.getLocationX()
        let y = event.touch.getLocationY()

        let children = this.baseItemNode.parent.children
        for (let i = 0; i < children.length; i++) {
            let localPos = children[i].convertToNodeSpaceAR(new cc.Vec2(x, y))
            if (Math.abs(localPos.x) < children[0].width / 2 && Math.abs(localPos.y) < children[0].height / 2) {
                let loader = children[i].getComponent(BaseItem).loader;
                if (loader) {
                    let worldPos = this.baseItemNode.parent.convertToWorldSpaceAR(this.baseItemNode.position);
                    loader.showDetails(EntityActionType.Detial, new cc.Vec4(worldPos.x, worldPos.y, this.node.width, this.node.height));
                }
            }
        }

    }
}