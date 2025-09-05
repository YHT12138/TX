import { ScrollerListComponent } from "../../component/ui/list/ScrollerListComponent";
import { NumberFormatUtils } from "../../core/utils/NumberFormatUtils";
import { BasePanel } from "../../core/view/compoment/BasePanel";

import { List } from "../../extension/basecore/List";
import { RefClass } from "../../extension/basecore/RefDecorator"
import { GameLabel } from "../../extension/game/GameLabel";
import { TeamBattleRecord_EliminationArena_S2C, TeamHeroList_EliminationArena_S2C, TeamInfo_EliminationArena_S2C } from "../../proxy/proto/EliminationArenaProto";
import { BaseInfo_GameDef_S2C } from "../../proxy/proto/GameDefProto";
import { PlayerHeadDataComponent } from "../player/PlayerHeadDataComponent";

import { HighPVPBattleRePlayItemCompData, HighPVPBattleRePlayItemComp } from "./comp/HighPVPBattleRePlayItemComp";



export interface HighPVPBattleRePlayViewData {
    leftPlayer: BaseInfo_GameDef_S2C,
    rightPlayer: BaseInfo_GameDef_S2C,
    teamBattleRecords: List<TeamBattleRecord_EliminationArena_S2C>,
    battleDt: number,
    /**阵容数据 */
    teamHeroList: List<TeamHeroList_EliminationArena_S2C>;
}


/**
 * 历史回放记录界面，3场战斗按钮查看对应的回放
 */
@RefClass
export class HighPVPBattleRePlayView extends BasePanel {
    private _list: ScrollerListComponent<HighPVPBattleRePlayItemCompData>;
    private _rightSever: GameLabel;
    private _leftSever: GameLabel;
    private _lose_player_name: GameLabel;
    private _win_player_name: GameLabel;
    private _playerHead: PlayerHeadDataComponent;
    private _playerHeadright: PlayerHeadDataComponent;


    public constructor() {
        super()
        this.skinName = 'highPVP/prefab/highPVPBattleReplayView'
    }
    public init(root: cc.Node) {
        super.init(root)
        this._list = this.ResBase.getComponent("list", ScrollerListComponent);
        this._list.setItemComponent(HighPVPBattleRePlayItemComp)
        this._rightSever = this.ResBase.getComponent("rightSever", GameLabel);
        this._leftSever = this.ResBase.getComponent("leftSever", GameLabel);
        this._lose_player_name = this.ResBase.getComponent("lose_player_name", GameLabel);
        this._win_player_name = this.ResBase.getComponent("win_player_name", GameLabel);
        this._playerHead = this.ResBase.getComponent("playerHead", PlayerHeadDataComponent);
        this._playerHeadright = this.ResBase.getComponent("playerHeadright", PlayerHeadDataComponent);

    }



    public updateView(args: HighPVPBattleRePlayViewData): void {
        let leftPlayerInfo = args.leftPlayer
        this._win_player_name.string = `${leftPlayerInfo.name}   Lv.${leftPlayerInfo.riskLayer}`;
        this._playerHead.data = { baseInfo: leftPlayerInfo }
        let rightPlayerInfo = args.rightPlayer
        this._lose_player_name.string = `Lv.${rightPlayerInfo.riskLayer}   ${rightPlayerInfo.name}`;
        this._playerHeadright.data = { baseInfo: rightPlayerInfo }
        args.teamHeroList.sort((a, b) => {
            return a.teamId - b.teamId;
        })

        let dataList: HighPVPBattleRePlayItemCompData[] = []


        let leftAllFight = 0;
        let rightAllFight = 0;

        args.teamHeroList.forEach((oneTeam, useIdex) => {
            let teamId = oneTeam.teamId
            let challengerTeam: TeamInfo_EliminationArena_S2C = oneTeam.challengerTeam;
            let beChallengerTeam: TeamInfo_EliminationArena_S2C = oneTeam.beChallengerTeam;


            let battle: TeamBattleRecord_EliminationArena_S2C = undefined;
            if (args?.teamBattleRecords && args.teamBattleRecords?.length > 0) {
                for (let i = 0; i < args.teamBattleRecords.length; i++) {
                    let useData = args.teamBattleRecords.get(i);
                    if (useData.teamId == teamId) {
                        battle = useData;
                        break;
                    }
                }
            }

            let data: HighPVPBattleRePlayItemCompData = {
                teamInfo: battle,
                battleDt: args.battleDt,
                beChallengerTeam: beChallengerTeam,
                challengerTeam: challengerTeam,
                teamid: battle?.teamId ?? useIdex + 1,
            }
            dataList.push(data);
            challengerTeam?.attackTeam?.forEach((ccc) => {
                leftAllFight += ccc.fightCap;
            })

            beChallengerTeam?.attackTeam?.forEach((ccc) => {
                rightAllFight += ccc.fightCap;
            })
        })


        this._list.dataProvider = dataList;
        this._leftSever.string = NumberFormatUtils.formatNumStyle1(leftAllFight);
        this._rightSever.string = NumberFormatUtils.formatNumStyle1(rightAllFight);
    }



}