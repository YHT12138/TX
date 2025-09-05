/*
 * @Author: yg
 * @Date: 2023/04/21
 * @Description: 
 */

import { IListItem } from "../../../../component/ui/list/ListView";
import { REWARD_STATUS } from "../../../../core/constant/ClientEnum";
import { ResPathUtils } from "../../../../core/utils/ResPathUtils";
import { BaseComponent } from "../../../../extension/components/BaseComponent";
import { GameSpine } from "../../../../extension/game/GameSpine";

const { ccclass, property } = cc._decorator;

export interface IActView375ItemData {
    code: number;
    num: number;
    state: REWARD_STATUS;
    onClick: (code: number, worldPos: cc.Vec3) => any;
}

@ccclass
export class ActView375Item extends BaseComponent implements IListItem {
    @property(cc.Node)
    public getNode: cc.Node = undefined;
    @property(cc.Label)
    public num: cc.Label = undefined;
    @property(GameSpine)
    public effect: GameSpine = undefined;
    @property(cc.Node)
    public touchNode: cc.Node = undefined;


    public index: number;
    private _data: IActView375ItemData;

    public get data(): IActView375ItemData {
        return this._data;
    }

    public set data(data: IActView375ItemData) {
        this.setData(data);
    }

    public setData(data: IActView375ItemData): void {
        if (!data) return;
        this._data = data;

        let state = data.state;
        this.getNode.active = state == REWARD_STATUS.RECEIVED;
        this.num.string = data.num.toString();

        if (state == REWARD_STATUS.AVAILABLE) {
            this.effect.node.active = true;
            this.effect.source = ResPathUtils.getNewUIEffectPath('ui_wupinkuang');
            this.effect.play('ui_wupinkuang', true, false);
        } else {
            this.effect.node.active = false;
        }
    }

    public onEnable(): void {
        this.touchNode.on(cc.Node.EventType.TOUCH_END, this._onClick, this);
    }

    public onDisable(): void {
        this.touchNode.off(cc.Node.EventType.TOUCH_END, this._onClick, this);
    }

    private _onClick(): void {
        let data = this.data;
        let worldPos = this.node.parent.convertToWorldSpaceAR(this.node.position);
        data?.onClick?.(data?.code, worldPos);
    }
}