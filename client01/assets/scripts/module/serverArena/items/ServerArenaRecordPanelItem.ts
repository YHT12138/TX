/*
 * @Author: yg
 * @Date: 2022/10/20
 * @Description: 跨服竞技场记录界面item
 */

import { BaseComponent } from "../../../extension/components/BaseComponent";
import { IListItem } from "../../../component/ui/list/ListView";
import { List } from "../../../extension/basecore/List";
import { BtnEventType } from "../../../extension/components/GameBtn/BtnEventType";
import { BattlePlayBack_Battle_C2S, EBattleResult_Battle_Enum } from "../../../proxy/proto/BattleProto";
import { BaseInfo_GameDef_S2C, BattleRecord_GameDef_S2C } from "../../../proxy/proto/GameDefProto";
import { BattleProxy } from "../../../proxy/proxy/BattleProxy";
import { CommonButtonComponent } from "../../common/component/CommonButtonComponent";
import { PlayerHeadDataComponent, PlayerHeadInfo } from "../../player/PlayerHeadDataComponent";
import { GameSprite } from "../../../extension/game/GameSprite";
import { PlayerModule } from "../../player/PlayerModule";

const { ccclass, property } = cc._decorator;

export interface IServerArenaRcordPanelItemData {
    recordInfo: BattleRecord_GameDef_S2C;
}

@ccclass
export class ServerArenaRecordPanelItem extends BaseComponent implements IListItem {
    @property(cc.Node)
    leftPlayerHead: cc.Node = undefined;
    @property(cc.Label)
    leftPlayerName: cc.Label = undefined;
    @property(cc.RichText)
    leftPlayerScore: cc.RichText = undefined;
    @property(CommonButtonComponent)
    watchBtn: CommonButtonComponent = undefined;
    @property(cc.Node)
    rightPlayerHead: cc.Node = undefined;
    @property(cc.Label)
    rightPlayerName: cc.Label = undefined;
    @property(cc.RichText)
    rightPlayerScore: cc.RichText = undefined;
    @property(GameSprite)
    leftResultImg: GameSprite = undefined;
    @property(GameSprite)
    rightResultImg: GameSprite = undefined;
    @property(GameSprite)
    itemBg: GameSprite = undefined;


    public index: number;
    private _data: IServerArenaRcordPanelItemData;

    private _leftPlayer: PlayerHeadDataComponent;
    private _rightPlayer: PlayerHeadDataComponent;

    public get data(): IServerArenaRcordPanelItemData {
        return this._data;
    }

    public set data(data: IServerArenaRcordPanelItemData) {
        this.setData(data);
    }

    public setData(data: IServerArenaRcordPanelItemData): void {
        if (!data) return;
        this._data = data;

        let recordInfo = data.recordInfo;

        let leftPlayer: BaseInfo_GameDef_S2C;
        let leftKeyStr: string;
        let rightPlayer: BaseInfo_GameDef_S2C;
        let rightKeyStr: string;
        let leftRetSource = '';
        let rightRetSource = '';
        let scaleX = 1;
        if (recordInfo.attackBaseInfo.playerId == PlayerModule.Ins.playerInfo.playerId) {
            leftPlayer = recordInfo.attackBaseInfo;
            leftKeyStr = JSON.parse(recordInfo.attackKeyStr);
            rightPlayer = recordInfo.defenceBaseInfo;
            rightKeyStr = JSON.parse(recordInfo.defenceKeyStr);
            
            if (recordInfo.result == EBattleResult_Battle_Enum.EBattleResultWin) {
                leftRetSource = 'serverArena/ui/auto/gj_img_shengli';
                rightRetSource = 'serverArena/ui/auto/gj_img_shibai';
            } else if (recordInfo.result == EBattleResult_Battle_Enum.EBattleResultLose) {
                rightRetSource = 'serverArena/ui/auto/gj_img_shengli';
                leftRetSource = 'serverArena/ui/auto/gj_img_shibai';
                scaleX = -1;
            }
        } else {
            rightPlayer = recordInfo.attackBaseInfo;
            rightKeyStr = JSON.parse(recordInfo.attackKeyStr);
            leftPlayer = recordInfo.defenceBaseInfo;
            leftKeyStr = JSON.parse(recordInfo.defenceKeyStr);

            if (recordInfo.result == EBattleResult_Battle_Enum.EBattleResultWin) {
                rightRetSource = 'serverArena/ui/auto/gj_img_shengli';
                leftRetSource = 'serverArena/ui/auto/gj_img_shibai';
                scaleX = -1;
            } else if (recordInfo.result == EBattleResult_Battle_Enum.EBattleResultLose) {
                leftRetSource = 'serverArena/ui/auto/gj_img_shengli';
                rightRetSource = 'serverArena/ui/auto/gj_img_shibai';
            }
        }

        this._updateLeftPlayer(leftPlayer, leftKeyStr);
        this._updateRightPlayer(rightPlayer, rightKeyStr);
        this.leftResultImg.source = leftRetSource;
        this.rightResultImg.source = rightRetSource;
        this.itemBg.node.scaleX = scaleX;
    }

    private _updateLeftPlayer(playerBaseInfo: BaseInfo_GameDef_S2C, keyInfoStr: string): void {
        if (!this._leftPlayer) {
            this._leftPlayer = this.leftPlayerHead.getComponent(PlayerHeadDataComponent);
        }
        this._updatePlayer(this._leftPlayer, this.leftPlayerName, this.leftPlayerScore, playerBaseInfo, keyInfoStr);
    }

    private _updateRightPlayer(playerBaseInfo: BaseInfo_GameDef_S2C, keyInfoStr: string): void {
        if (!this._rightPlayer) {
            this._rightPlayer = this.rightPlayerHead.getComponent(PlayerHeadDataComponent);
        }
        this._updatePlayer(this._rightPlayer, this.rightPlayerName, this.rightPlayerScore, playerBaseInfo, keyInfoStr);
    }

    private _updatePlayer(playerHead: PlayerHeadDataComponent, playerName: cc.Label, playerScore: cc.RichText, playerBaseInfo: BaseInfo_GameDef_S2C, keyInfoStr: string): void {
        let keyInfo = JSON.parse(keyInfoStr);
        let playerHeadInfo: PlayerHeadInfo = {
            baseInfo: playerBaseInfo,
        };
        playerHead.data = playerHeadInfo;
        playerName.string = playerBaseInfo.name;
        let gradeChange = keyInfo["rKey"] - keyInfo["pKey"];
        let resultStr = i18n`<color=#F5C84C>${keyInfo["rKey"]}</color>`;
        resultStr += gradeChange >= 0 ? `<color=#47d222><outline color=#000000 width=1>(+${gradeChange})</outline></color>` : `<color=#FF4E4E><outline color=#000000 width=1>(${gradeChange})</outline></color>`;
        playerScore.string = resultStr;
    }

    public onEnable(): void {
        this.watchBtn.addListener(BtnEventType.OnTouchTap, this._onWatchBtnClick, this);
    }

    public onDisable(): void {
        this.watchBtn.removeListener(BtnEventType.OnTouchTap, this._onWatchBtnClick, this);
    }

    private _onWatchBtnClick(): void {
        let c2s = new BattlePlayBack_Battle_C2S();
        c2s.uuids = new List<string>().add(this.data.recordInfo.battleUuid);
        BattleProxy.Ins.BattlePlayBackRequest(c2s, []);
    }
}