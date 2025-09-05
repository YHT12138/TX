import { IListItem } from "../../../component/ui/list/ListView";
import { TimerManager } from "../../../core/manager/TimerManager";
import { NumberFormatUtils } from "../../../core/utils/NumberFormatUtils";
import { Dictionary } from "../../../extension/basecore/Dictionary";
import { BtnEventType } from "../../../extension/components/GameBtn/BtnEventType";
import { GameButton } from "../../../extension/game/GameButton";
import { GameLabel } from "../../../extension/game/GameLabel";
import { EBattleResult_Battle_Enum } from "../../../proxy/proto/BattleProto";
import { TeamBattleRecord_EliminationArena_S2C, TeamInfo_EliminationArena_S2C } from "../../../proxy/proto/EliminationArenaProto";
import { SBasePet_GameDef_S2C } from "../../../proxy/proto/GameDefProto";
import { CommonButtonComponent } from "../../common/component/CommonButtonComponent";
import { EliminationArenaModule } from "../EliminationArenaModule";
import { HighPVPHeroItemCompData, HighPVPHeroItemComp } from "./HighPVPHeroItemComp";



const { ccclass, property } = cc._decorator;

export interface HighPVPBattleRePlayItemCompData {

    teamid: number
    teamInfo: TeamBattleRecord_EliminationArena_S2C,
    battleDt: number

    //挑战玩家队伍
    challengerTeam: TeamInfo_EliminationArena_S2C;

    //对手玩家队伍
    beChallengerTeam: TeamInfo_EliminationArena_S2C;

}


@ccclass
export class HighPVPBattleRePlayItemComp extends cc.Component implements IListItem {


    @property(GameLabel)
    teamString: GameLabel = undefined

    @property(cc.Node)
    winTagNode: cc.Node = null;

    @property(cc.Node)
    loseTagNode: cc.Node = null;

    @property(cc.Node)
    heroContent: cc.Node = null;


    @property(CommonButtonComponent)
    replayBtn: CommonButtonComponent = null;


    @property(GameLabel)
    leftNameAndRank: GameLabel = null;

    @property(GameLabel)
    rightNameAndRank: GameLabel = null;

    index: number;

    private _data: HighPVPBattleRePlayItemCompData = undefined



    set data(value: HighPVPBattleRePlayItemCompData) {
        let comp = this.node.getComponent(GameButton)
        if (comp) comp.enabled = false
        this._data = value
        this._updateHeroNode();

        this._updateWinTag()
    }


    private _updateWinTag() {
        let teamId = this._data.teamid
        this.teamString.string = `${NumberFormatUtils.formatToCNNum(teamId)}队`
        if (!this._data.teamInfo) {
            this.replayBtn.node.active = false;
            this.winTagNode.active = false;
            this.loseTagNode.active = false;
            return
        }



        let passTime = 3 * 60 * teamId;
        let curTime = TimerManager.Ins.getServerTime(false);
        if (curTime - this._data.battleDt > passTime) {
            this.replayBtn.node.active = true
        }
        else {
            this.replayBtn.node.active = false
        }

        let result = this._data.teamInfo.result;

        if (result == EBattleResult_Battle_Enum.EBattleResultLose) {
            this.winTagNode.x = 71
            this.loseTagNode.x = -71

        }
        else if (result == EBattleResult_Battle_Enum.EBattleResultWin) {

            this.winTagNode.x = -71
            this.loseTagNode.x = 71
        }

        this.winTagNode.active = this.replayBtn.node.active
        this.loseTagNode.active = this.replayBtn.node.active

    }


    private _updateHeroNode() {
        let leftHero = this._data.challengerTeam;
        let posLeftDic = new Dictionary<number, SBasePet_GameDef_S2C>();

        let num = 0;

        leftHero?.attackTeam?.forEach((value) => {
            posLeftDic.setValue(value.pos, value);
            num += value.fightCap;
        })

        this.leftNameAndRank.string = `战力：${NumberFormatUtils.formatNumStyle1(num)}`;
        num = 0;

        let rightHero = this._data.beChallengerTeam;
        let posRightDic = new Dictionary<number, SBasePet_GameDef_S2C>();
        rightHero?.attackTeam?.forEach((value) => {
            posRightDic.setValue(value.pos, value);
            num += value.fightCap;
        })

        this.rightNameAndRank.string = `战力：${NumberFormatUtils.formatNumStyle1(num)}`


        this.heroContent.children.forEach((value, index) => {
            let data_1: HighPVPHeroItemCompData = {
                nodeScale: 1,
                nodeInfo: undefined
            }
            if (index <= 4) {
                //左边的
                let posIndex = index + 1;
                data_1.nodeInfo = posLeftDic.getValue(posIndex)
            }
            else {
                //右边的
                let pos = index - 4
                data_1.nodeInfo = posRightDic.getValue(pos)
            }
            let heroItemComp = value.children[0].getComponent(HighPVPHeroItemComp);
            heroItemComp.data = data_1
        })
    }

    get data() {
        return this._data
    }

    protected onEnable(): void {
        this.replayBtn.addListener(BtnEventType.OnTouchEnd, this._click, this)
    }

    protected onDisable(): void {
        this.replayBtn.removeListener(BtnEventType.OnTouchEnd, this._click, this)
    }

    private _click() {
        if (this._data.teamInfo) {
            EliminationArenaModule.Ins.requestBattleReplay(this._data.teamInfo);
        }
    }

}
