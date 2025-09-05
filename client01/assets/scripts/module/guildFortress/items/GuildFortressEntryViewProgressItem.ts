/*
 * @Author: yg
 * @Date: 2023/05/24
 * @Description: 堡垒战进度item
 */

import { IListItem } from "../../../component/ui/list/ListView";
import { GameMgr } from "../../../core/manager/GameMgr";
import { BaseComponent } from "../../../extension/components/BaseComponent";
import { GameSprite } from "../../../extension/game/GameSprite";
import { RoundInfo_GuildFortress_S2C } from "../../../proxy/proto/GuildFortressProto";
import { GuildFortressFightType } from "../types/GuildFortressModuleEnum";

const { ccclass, property } = cc._decorator;

export interface IGuildFortressEntryViewProgressItemData {
    isCur: boolean;
    roundInfo: RoundInfo_GuildFortress_S2C;
    fightType: GuildFortressFightType;
    onClick: (gameId: number, fightType: GuildFortressFightType) => any;
}

@ccclass
export class GuildFortressEntryViewProgressItem extends BaseComponent implements IListItem {
    @property(GameSprite)
    public itemBg: GameSprite = undefined;
    @property(cc.Label)
    public dateTxt: cc.Label = undefined;
    @property(GameSprite)
    public arrowImg: GameSprite = undefined;

    private _originArrowY: number;


    public index: number;
    private _data: IGuildFortressEntryViewProgressItemData;

    public get data(): IGuildFortressEntryViewProgressItemData {
        return this._data;
    }

    public set data(data: IGuildFortressEntryViewProgressItemData) {
        this.setData(data);
    }

    public setData(data: IGuildFortressEntryViewProgressItemData): void {
        if (!data) return;
        this._data = data;

        let info = data.roundInfo;
        let date = new Date(GameMgr.Ins.changeLocalTime(info.startZeroTime) * 1000);
        let month = date.getMonth() + 1;
        let day = date.getDate();
        this.dateTxt.string = `${month}.${day}\n${this._getFightTxt(data.fightType)}`;

        let arrowNode = this.arrowImg.node;
        arrowNode.active = data.isCur;
        cc.Tween.stopAllByTarget(arrowNode);
        if (data.isCur) {
            if (this._originArrowY == undefined) {
                this._originArrowY = arrowNode.y;
            }
            arrowNode.y = this._originArrowY;
            this._flowNode(arrowNode, this._originArrowY, this._originArrowY + 5);
        }
    }

    private _getFightTxt(fightType: GuildFortressFightType): string {
        if (fightType == GuildFortressFightType.Month) {
            return '巅峰赛';
        } else {
            return '精英赛';
        }
    }

    private _flowNode(node: cc.Node, originY: number, trgetY: number): void {
        cc.tween(node).sequence(cc.tween().to(0.5, { y: trgetY }), cc.tween().to(0.5, { y: originY }))
            .repeatForever()
            .start();
    }

    public onEnable(): void {
        this.node.on(cc.Node.EventType.TOUCH_END, this._onClick, this);
    }

    public onDisable(): void {
        this.node.off(cc.Node.EventType.TOUCH_END, this._onClick, this);
    }

    private _onClick(): void {
        let data = this.data;
        if (!data?.roundInfo) return;
        data.onClick(data.roundInfo.gameId, data.fightType);
    }
}