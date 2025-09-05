import { IListItem } from "../../../component/ui/list/ListView";
import { UIMgr } from "../../../core/manager/UIMgr";
import { List } from "../../../extension/basecore/List";
import { BtnEventType } from "../../../extension/components/GameBtn/BtnEventType";
import { GameButton } from "../../../extension/game/GameButton";
import { GameLabel } from "../../../extension/game/GameLabel";
import { UILayerType } from "../../../extension/view/types/UILayerType";
import { EBattleResult_Battle_Enum } from "../../../proxy/proto/BattleProto";
import { EEliminationArenaStage_Common_Enum } from "../../../proxy/proto/CommonProto";
import { TeamBattleRecord_EliminationArena_S2C, TeamHeroList_EliminationArena_S2C } from "../../../proxy/proto/EliminationArenaProto";
import { BaseInfo_GameDef_S2C } from "../../../proxy/proto/GameDefProto";

import { PlayerHeadDataComponent } from "../../player/PlayerHeadDataComponent";
import { EliminationArenaModule } from "../EliminationArenaModule";
import { HighPVPBattleRePlayViewData, HighPVPBattleRePlayView } from "../HighPVPBattleReplayView";



const { ccclass, property } = cc._decorator;



export interface HighPVPHisGuessItemCompData {
    leftPlayer: BaseInfo_GameDef_S2C,
    rightPlayer: BaseInfo_GameDef_S2C,

    winNum: number
    stage: number,
    battleInfo: List<TeamBattleRecord_EliminationArena_S2C>

    teamList: List<TeamHeroList_EliminationArena_S2C>;

}


@ccclass
export class HighPVPHisGuessItemComp extends cc.Component implements IListItem {

    @property(cc.Node)
    winNode: cc.Node = null;

    @property(GameButton)
    replayBtn: GameButton = null;

    @property(GameLabel)
    stageLb: GameLabel = null;


    @property(GameLabel)
    nameL: GameLabel = null;


    @property(GameLabel)
    nameR: GameLabel = null;
    @property(GameLabel)
    numLb: GameLabel = null;


    @property(cc.Node)
    leftNode: cc.Node = null;

    @property(cc.Node)
    rightNode: cc.Node = null;


    index


    get data() {
        return this._data
    }

    private _data: HighPVPHisGuessItemCompData = undefined

    set data(value: HighPVPHisGuessItemCompData) {
        this._data = value;



        let leftComp = this.leftNode.children[0].getComponent(PlayerHeadDataComponent)
        leftComp.data = { baseInfo: this._data.leftPlayer }
        leftComp.blockArrest = true;


        let rightComp = this.rightNode.children[0].getComponent(PlayerHeadDataComponent)
        rightComp.data = { baseInfo: this._data.rightPlayer }
        rightComp.blockArrest = true;
        
        this.nameL.string = this._data.leftPlayer.name
        this.nameR.string = this._data.rightPlayer.name


        switch (this._data.stage) {

            case EEliminationArenaStage_Common_Enum.Elimination64:
                this.stageLb.string = '32强'
                break
            case EEliminationArenaStage_Common_Enum.Elimination32:
                this.stageLb.string = '16强'
                break
            case EEliminationArenaStage_Common_Enum.Elimination16:
                this.stageLb.string = '8强'
                break
            case EEliminationArenaStage_Common_Enum.Elimination8:
                this.stageLb.string = '4强'
                break
            case EEliminationArenaStage_Common_Enum.SemifinalStage:
                this.stageLb.string = '半决赛'
                break
            case EEliminationArenaStage_Common_Enum.FinalStage:
                this.stageLb.string = '总决赛'
                break
        }

        let winNum = 0
        this._data.battleInfo.forEach((value) => {
            if (value.result == EBattleResult_Battle_Enum.EBattleResultWin) {
                winNum++
            } else {
                winNum--
            }
        })
        if (winNum > 0) {
            this.winNode.x = -241
        }
        else {
            this.winNode.x = -53
        }

        if (this._data.winNum > 0) {
            this.numLb.string = `+${this._data.winNum}`
        }
        else {
            this.numLb.string = String(this._data.winNum)
        }

    }

    private _click() {
        if (this._data.battleInfo.length == 1) {
            EliminationArenaModule.Ins.requestBattleReplay(this._data.battleInfo.get(0))
        }
        else {

            let use: HighPVPBattleRePlayViewData = {
                leftPlayer: this._data.leftPlayer,
                rightPlayer: this._data.rightPlayer,
                teamBattleRecords: this._data.battleInfo,
                battleDt: 0,
                teamHeroList: this._data.teamList
            }

            UIMgr.Ins.open(HighPVPBattleRePlayView, UILayerType.View, use)
        }
    }


    protected onEnable(): void {
        this.replayBtn.addListener(BtnEventType.OnTouchEnd, this._click, this)
    }

    protected onDisable(): void {
        this.replayBtn.removeListener(BtnEventType.OnTouchEnd, this._click, this)

    }

}
