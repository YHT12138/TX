/*
 * @Author: yg
 * @Date: 2022/10/19
 * @Description: 跨服竞技场玩家挑战item
 */

import { BaseComponent } from "../../../extension/components/BaseComponent";
import { IListItem } from "../../../component/ui/list/ListView";
import { NumberFormatUtils } from "../../../core/utils/NumberFormatUtils";
import { BtnEventType } from "../../../extension/components/GameBtn/BtnEventType";
import { GameSprite } from "../../../extension/game/GameSprite";
import { SChalInfo_ServerArena_S2C } from "../../../proxy/proto/ServerArenaProto";
import { CommonButtonComponent } from "../../common/component/CommonButtonComponent";
import { PlayerHeadDataComponent, PlayerHeadInfo } from "../../player/PlayerHeadDataComponent";

const { ccclass, property } = cc._decorator;

export interface IServerArenaSubViewChallengeItemData {
    info: SChalInfo_ServerArena_S2C;
    showBg: boolean;
    onClickChallengeBtn: (playerId: number) => any;
}

@ccclass
export class ServerArenaSubViewChallengeItem extends BaseComponent implements IListItem {
    @property(GameSprite)
    itemBg: GameSprite = undefined;
    @property(cc.Node)
    playerHead: cc.Node = undefined;
    @property(cc.Label)
    playerName: cc.Label = undefined;
    @property(cc.Label)
    playerFight: cc.Label = undefined;
    @property(cc.Label)
    playerScore: cc.Label = undefined;
    @property(CommonButtonComponent)
    challengeBtn: CommonButtonComponent = undefined;


    public index: number;
    private _data: IServerArenaSubViewChallengeItemData;

    private _playerHeadComp: PlayerHeadDataComponent;

    public get data(): IServerArenaSubViewChallengeItemData {
        return this._data;
    }

    public set data(data: IServerArenaSubViewChallengeItemData) {
        this.setData(data);
    }

    public setData(data: IServerArenaSubViewChallengeItemData): void {
        if (!data) return;
        this._data = data;

        //this.itemBg.node.active = data.showBg;

        let playerHeadInfo: PlayerHeadInfo = {
            baseInfo: this.data.info.baseInfo,
        };
        if (!this._playerHeadComp) {
            this._playerHeadComp = this.playerHead.getComponent(PlayerHeadDataComponent);
        }
        this._playerHeadComp.data = playerHeadInfo;
        this.playerName.string = this.data.info.baseInfo.name;
        this.playerFight.string = i18n`${NumberFormatUtils.formatNumStyle1(this.data.info.baseInfo.fightCap)}`;
        this.playerScore.string = `${this.data.info.grade}`;
    }

    public onEnable(): void {
        this.challengeBtn.addListener(BtnEventType.OnTouchTap, this._onChallengeBtnClick, this);
    }

    public onDisable(): void {
        this.challengeBtn.removeListener(BtnEventType.OnTouchTap, this._onChallengeBtnClick, this);
    }

    private _onChallengeBtnClick(): void {
        this.data.onClickChallengeBtn(this.data.info.baseInfo.playerId);
    }
}