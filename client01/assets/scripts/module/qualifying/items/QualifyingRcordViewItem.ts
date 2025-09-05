/*
 * @Author: yg
 * @Date: 2022/12/05
 * @Description: 排位赛战斗记录item
 */

import { IListItem } from "../../../component/ui/list/ListView";
import { TimerManager } from "../../../core/manager/TimerManager";
import { List } from "../../../extension/basecore/List";
import { BaseComponent } from "../../../extension/components/BaseComponent";
import { BtnEventType } from "../../../extension/components/GameBtn/BtnEventType";
import { GameSprite } from "../../../extension/game/GameSprite";
import { BattlePlayBack_Battle_C2S, EBattleResult_Battle_Enum } from "../../../proxy/proto/BattleProto";
import { BaseInfo_GameDef_S2C, BattleRecord_GameDef_S2C } from "../../../proxy/proto/GameDefProto";
import { BattleProxy } from "../../../proxy/proxy/BattleProxy";
import { CommonButtonComponent } from "../../common/component/CommonButtonComponent";
import { PlayerHeadDataComponent, PlayerHeadInfo } from "../../player/PlayerHeadDataComponent";
import { PlayerModule } from "../../player/PlayerModule";
import { QualifyingBlockArrestTips, QualifyingRecordKeyStr } from "../types/QualifyingEnum";
import { QualifyingUtils } from "../utils/QualifyingUtils";

const { ccclass, property } = cc._decorator;

export interface IQualifyingRcordViewItemData {
    record: BattleRecord_GameDef_S2C;
}

@ccclass
export class QualifyingRcordViewItem extends BaseComponent implements IListItem {
    @property(cc.Node)
    leftPlayerHead: cc.Node = undefined;
    @property(cc.Label)
    leftPlayerName: cc.Label = undefined;
    @property(cc.Label)
    leftPlayerRank: cc.Label = undefined;
    @property(cc.Label)
    leftPlayerStage: cc.Label = undefined;
    @property(CommonButtonComponent)
    watchBtn: CommonButtonComponent = undefined;
    @property(cc.Node)
    rightPlayerHead: cc.Node = undefined;
    @property(cc.Label)
    rightPlayerName: cc.Label = undefined;
    @property(cc.Label)
    rightPlayerRank: cc.Label = undefined;
    @property(cc.Label)
    rightPlayerStage: cc.Label = undefined;
    @property(cc.Label)
    battleDate: cc.Label = undefined;
    @property(GameSprite)
    leftResultImg: GameSprite = undefined;
    @property(GameSprite)
    rightResultImg: GameSprite = undefined;
    @property(GameSprite)
    itemBg: GameSprite = undefined;


    public index: number;
    private _data: IQualifyingRcordViewItemData;

    private _leftPlayer: PlayerHeadDataComponent;
    private _rightPlayer: PlayerHeadDataComponent;

    public get data(): IQualifyingRcordViewItemData {
        return this._data;
    }

    public set data(data: IQualifyingRcordViewItemData) {
        this.setData(data);
    }

    public setData(data: IQualifyingRcordViewItemData): void {
        if (!data) return;
        this._data = data;

        let recordInfo = data.record;
        let myPlayerId = PlayerModule.Ins.playerInfo.playerId;
        let leftPlayerBaseInfo: BaseInfo_GameDef_S2C;
        let leftPlayerKeyStr: string;
        let rightPlayerBaseInfo: BaseInfo_GameDef_S2C;
        let rightPlayerKeyStr: string;
        if (recordInfo.attackBaseInfo.playerId == myPlayerId) {
            leftPlayerBaseInfo = recordInfo.attackBaseInfo;
            leftPlayerKeyStr = recordInfo.attackKeyStr;
            rightPlayerBaseInfo = recordInfo.defenceBaseInfo;
            rightPlayerKeyStr = recordInfo.defenceKeyStr;
        } else {
            leftPlayerBaseInfo = recordInfo.defenceBaseInfo;
            leftPlayerKeyStr = recordInfo.defenceKeyStr;
            rightPlayerBaseInfo = recordInfo.attackBaseInfo;
            rightPlayerKeyStr = recordInfo.attackKeyStr;
        }

        let leftPlayerRetSource: string = '';
        let rightPlayerRetSource: string = '';
        let itemBgScaleX: number = 1;
        if (recordInfo.result == EBattleResult_Battle_Enum.EBattleResultWin) {
            leftPlayerRetSource = 'qualifying/ui/auto/gj_img_shengli';
            rightPlayerRetSource = 'qualifying/ui/auto/gj_img_shibai';
        } else if (recordInfo.result == EBattleResult_Battle_Enum.EBattleResultLose) {
            leftPlayerRetSource = 'qualifying/ui/auto/gj_img_shibai';
            rightPlayerRetSource = 'qualifying/ui/auto/gj_img_shengli';
            itemBgScaleX = -1;
        } else {
            // 平局
        }

        // 左侧
        this._updateLeftPlayer(leftPlayerBaseInfo, leftPlayerKeyStr);

        // 右侧
        this._updateRightPlayer(rightPlayerBaseInfo, rightPlayerKeyStr);

        this.battleDate.string = TimerManager.Ins.getFormatBySecond5(recordInfo.battleDt);
        this.leftResultImg.source = leftPlayerRetSource;
        this.rightResultImg.source = rightPlayerRetSource;
        this.itemBg.node.scaleX = itemBgScaleX;
    }

    private _updateLeftPlayer(playerBaseInfo: BaseInfo_GameDef_S2C, keyInfoStr: string): void {
        if (!this._leftPlayer) {
            this._leftPlayer = this.leftPlayerHead.getComponent(PlayerHeadDataComponent);
            this._leftPlayer.blockArrest = true;
            this._leftPlayer.blockArrestTips = QualifyingBlockArrestTips;
        }
        this._updatePlayer(this._leftPlayer, this.leftPlayerName, this.leftPlayerRank, this.leftPlayerStage, playerBaseInfo, keyInfoStr);
    }

    private _updateRightPlayer(playerBaseInfo: BaseInfo_GameDef_S2C, keyInfoStr: string): void {
        if (!this._rightPlayer) {
            this._rightPlayer = this.rightPlayerHead.getComponent(PlayerHeadDataComponent);
            this._rightPlayer.blockArrest = true;
            this._rightPlayer.blockArrestTips = QualifyingBlockArrestTips;
        }
        this._updatePlayer(this._rightPlayer, this.rightPlayerName, this.rightPlayerRank, this.rightPlayerStage, playerBaseInfo, keyInfoStr);
    }

    private _updatePlayer(playerHead: PlayerHeadDataComponent, playerName: cc.Label, playerRank: cc.Label, playerStage: cc.Label, playerBaseInfo: BaseInfo_GameDef_S2C, keyInfoStr: string): void {
        let keyInfo: QualifyingRecordKeyStr = JSON.parse(keyInfoStr);
        let playerHeadInfo: PlayerHeadInfo = {
            baseInfo: playerBaseInfo,
        };
        playerHead.data = playerHeadInfo;
        playerName.string = playerBaseInfo.name;
        // playerRank.string = `排名：${keyInfo.newRank ?? '未上榜'}`;
        playerStage.string = QualifyingUtils.getLevelCfg(keyInfo.oldLevel)?.strName ?? '';
    }

    public onEnable(): void {
        this.watchBtn.addListener(BtnEventType.OnTouchTap, this._onWatchBtnClick, this);
    }

    public onDisable(): void {
        this.watchBtn.removeListener(BtnEventType.OnTouchTap, this._onWatchBtnClick, this);
    }

    private _onWatchBtnClick(): void {
        let c2s = new BattlePlayBack_Battle_C2S();
        c2s.uuids = new List<string>().add(this.data.record.battleUuid);
        BattleProxy.Ins.BattlePlayBackRequest(c2s, []);
    }
}