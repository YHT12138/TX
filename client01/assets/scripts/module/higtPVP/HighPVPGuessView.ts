
import { UIMgr } from "../../core/manager/UIMgr";
import { BaseView } from "../../core/view/compoment/BaseView"
import { RefClass } from "../../extension/basecore/RefDecorator"
import { BtnEventType } from "../../extension/components/GameBtn/BtnEventType";
import { GameButton } from "../../extension/game/GameButton";
import { GameLabel } from "../../extension/game/GameLabel";
import { GameSprite } from "../../extension/game/GameSprite";
import { UILayerType } from "../../extension/view/types/UILayerType";


import { GetBetInfoR_EliminationArena_S2C } from "../../proxy/proto/EliminationArenaProto";
import { CommonButtonComponent } from "../common/component/CommonButtonComponent";
import { EliminationArenaModule } from "./EliminationArenaModule";
import { HighPVPEntranceView } from "./HighPVPEntranceView";
import { HighPVPHisGuessView } from "./HighPVPHisGuessView";
import { HighPVPMainView } from "./HighPVPMainView";
import { EliminationArenaEventType } from "./comp/EliminationArenaEventType";
import { HighPVPBattleListItemCompData } from "./comp/HighPVPBattleListItemComp";
import { HighPVPGuessItemComp, HighPVPGuessItemCompData } from "./comp/HighPVPGuessItemComp";

/**
 * 竞猜界面
 */
@RefClass
export class HighPVPGuessView extends BaseView {
    private _emptyNode: GameSprite;
    private _haveNode: cc.Node;
    private _haveNum: GameLabel;
    private _hisGuessBtn: CommonButtonComponent;
    private _closeBtn: GameButton;

    private _haveNumIcon: GameSprite;
    private _nextTime: GameLabel;

    private _guessNode1: HighPVPGuessItemComp;
    private _guessNode2: HighPVPGuessItemComp;


    private _proxyGuessInfo: GetBetInfoR_EliminationArena_S2C = undefined

    public constructor() {
        super()
        this.skinName = 'highPVP/prefab/highPVPGuessView'
    }
    public init(root: cc.Node) {
        super.init(root, false)
        this._guessNode2 = this.ResBase.getComponent("guessNode2", HighPVPGuessItemComp);
        this._guessNode1 = this.ResBase.getComponent("guessNode1", HighPVPGuessItemComp);
        this._nextTime = this.ResBase.getComponent("nextTime", GameLabel);
        this._haveNumIcon = this.ResBase.getComponent("haveNumIcon", GameSprite);
        this._haveNum = this.ResBase.getComponent("haveNum", GameLabel);
        this._emptyNode = this.ResBase.getComponent("emptyNode", GameSprite);
        this._haveNode = this.ResBase.getNode("haveNode");
        this._hisGuessBtn = this.ResBase.getComponent("hisGuessBtn", CommonButtonComponent);
        this._closeBtn = this.ResBase.getComponent("closeBtn", GameButton);

    }




    public updateView(args: any): void {
        EliminationArenaModule.Ins.addListener(EliminationArenaEventType.GetGuessInfo, this._updateInfo, this)

        this._emptyNode.node.active = false
        this._haveNode.active = false
        EliminationArenaModule.Ins.getPVPGuessInfo()
    }

    private _updateInfo(args, args1) {

        if (UIMgr.Ins.isOpen(HighPVPHisGuessView)) {
            return
        }

        if (args1 && args1[0]) {
            let info: GetBetInfoR_EliminationArena_S2C = args1[0]
            this._proxyGuessInfo = info
            let haveBetNum = info?.playerInfo?.betChip ?? 0
            this._haveNum.string = `x${haveBetNum}`
            if (info.betInfos && info.betInfos.length > 0) {
                this._emptyNode.node.active = false
                this._haveNode.active = true

                for (let i = 0; i < 2; i++) {
                    let one = info.betInfos.get(i);
                    let comp: HighPVPGuessItemComp = this[`_guessNode${i + 1}`]
                    if (one && one.battleInfo && one.battleInfo.challenger) {
                        let useBattleInfo = one.battleInfo
                        let battleData: HighPVPBattleListItemCompData = {
                            leftPlayer: useBattleInfo.challenger,
                            rightPlayer: useBattleInfo.beChallenger,
                            battleDt: useBattleInfo.battleDt,
                            teamBattleRecords: useBattleInfo.teamBattleRecords,
                            round: useBattleInfo.round,
                            stage: info.stage,
                            isGuessView: true,
                            teamHeroList: one.battleInfo.heroList,
                            leftRank: one.fightPlayers.getValue(useBattleInfo.challenger.playerId).rank,
                            rightRank: one.fightPlayers.getValue(useBattleInfo.beChallenger.playerId).rank,
                            battleResult: EliminationArenaModule.Ins.checkResult2(useBattleInfo.teamBattleRecords),
                            isNeedShowRank: true
                        }
                        let maxUseNum = haveBetNum
                        let leftBetNum = info?.playerInfo?.betPlayerId?.getValue(useBattleInfo.challenger.playerId)
                        if (leftBetNum) maxUseNum += leftBetNum;
                        let rightBetNum = info?.playerInfo?.betPlayerId?.getValue(useBattleInfo.beChallenger.playerId)
                        if (rightBetNum) maxUseNum += rightBetNum;

                        let useData: HighPVPGuessItemCompData = {
                            battleData: battleData,
                            guessInfo: one.fightPlayers,
                            betPlayerId: info.playerInfo?.betPlayerId,
                            maxNum: maxUseNum,
                            uuid: one.uuid
                        }
                        comp.node.active = true
                        this[`_guessNode${i + 1}`].data = useData
                    }
                    else {
                        comp.node.active = false
                    }
                }
            }
            else {
                this._emptyNode.node.active = true
                this._haveNode.active = false
            }
        }
        else {
            this._emptyNode.node.active = true
            this._haveNode.active = false
        }
    }



    protected addEvents(): void {

        this._hisGuessBtn.addListener(BtnEventType.OnTouchEnd, this._clickHisGusee, this)
        // this._closeBtn.addListener(BtnEventType.OnTouchEnd, this._exitView, this)

    }

    private _exitView() {
        UIMgr.Ins.open(HighPVPEntranceView, UILayerType.FullScreen);
        UIMgr.Ins.close(HighPVPMainView);

    }

    protected removeEvents(): void {
        EliminationArenaModule.Ins.removeListener(EliminationArenaEventType.GetGuessInfo, this._updateInfo, this)
        this._hisGuessBtn.removeListener(BtnEventType.OnTouchEnd, this._clickHisGusee, this)
        this._closeBtn.removeListener(BtnEventType.OnTouchEnd, this._exitView, this)

        this._proxyGuessInfo = undefined
    }

    private _clickHisGusee() {
        UIMgr.Ins.open(HighPVPHisGuessView, UILayerType.View)
    }
    // private _updateBetInfo(args, args1) {
    //     if (args1 && args1[0]) {
    //         let info: EliminationArenaBetR_EliminationArena_S2C = args1[0];
    //         let chipNum = info?.betChip ?? 0
    //         this._haveNum.string = `x${chipNum}`

    //         //还要更新，本地下注的那个数据
    //         let cData: EliminationArenaBet_EliminationArena_C2S = args1[1]
    //         for (let i = 0; i < 2; i++) {
    //             let comp: HighPVPGuessItemComp = this[`_guessNode${i + 1}`]
    //             let data: HighPVPGuessItemCompData = comp.data
    //             if (data.uuid == cData.uuid) {
    //                 data.



    //             }
    //         }
    //     }
    // }


}