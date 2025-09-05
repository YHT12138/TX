
import { TimerManager } from "../../core/manager/TimerManager"
import { UIMgr } from "../../core/manager/UIMgr"
import { BaseView } from "../../core/view/compoment/BaseView"
import { RefClass } from "../../extension/basecore/RefDecorator"
import { EEliminationArenaStage_Common_Enum } from "../../proxy/proto/CommonProto"
import { GetRanksR_EliminationArena_S2C } from "../../proxy/proto/EliminationArenaProto"
import { PlayerModule } from "../player/PlayerModule"
import { EliminationArenaModule } from "./EliminationArenaModule"
import { HighPVPBattleRecordView } from "./HighPVPBattleRecordView"
import { EliminationArenaEventType, HighPVPBattleData } from "./comp/EliminationArenaEventType"
import { HighPVPBattleListItemCompData, HighPVPBattleListItemComp } from "./comp/HighPVPBattleListItemComp"



/**
 * 当前玩家的对战列表界面淘汰赛和小组赛（自己用）
 */
@RefClass
export class HighPVPBattleListView extends BaseView {

    private _battleNode: cc.Node;

    private _emptyNode: cc.Node;
    private _battleDetailItem1: HighPVPBattleListItemComp;
    private _battleDetailItem2: HighPVPBattleListItemComp;
    private _rankAndScoreLb: cc.Label;
    private _roundTime2: cc.Label;
    private _roundTime1: cc.Label;

    private _remainLb: cc.Label;
    private _curPassLb: cc.Label;

    private _emptyNode2: cc.Node;

    private _passNum: number = 0

    public constructor() {
        super()
        this.skinName = 'highPVP/prefab/highPVPBattleListView'
    }
    public init(root: cc.Node) {
        super.init(root, false)

        this._emptyNode = this.ResBase.getNode("emptyNode");
        this._battleNode = this.ResBase.getNode("battleNode");
        this._battleDetailItem1 = this.ResBase.getComponent("battleDetailItem1", HighPVPBattleListItemComp);
        this._battleDetailItem2 = this.ResBase.getComponent("battleDetailItem2", HighPVPBattleListItemComp);

        this._curPassLb = this.ResBase.getComponent("curPassLb", cc.Label);
        this._remainLb = this.ResBase.getComponent("remainLb", cc.Label);
        this._roundTime1 = this.ResBase.getComponent("roundTime1", cc.Label);
        this._roundTime2 = this.ResBase.getComponent("roundTime2", cc.Label);
        this._rankAndScoreLb = this.ResBase.getComponent("rankAndScoreLb", cc.Label);

        this._emptyNode2 = this.ResBase.getNode("emptyNode2");

    }

    public updateView(args: any): void {
        this._stopLbTimer()
        EliminationArenaModule.Ins.addListener(EliminationArenaEventType.GetBattleList, this._updateList, this)
        EliminationArenaModule.Ins.addListener(EliminationArenaEventType.getRankInfo, this._updateRouneLb, this)
        EliminationArenaModule.Ins.addListener(EliminationArenaEventType.hideTeam, this.updateView, this)

        let myStage = EliminationArenaModule.Ins.getSelfStage()
        let curStage = EliminationArenaModule.Ins.getPVPCurStage()
        //如果是观众或者被淘汰的人，全部显示空界面就好
        if (!myStage || myStage < curStage) {
            this._emptyNode.active = true
            this._battleNode.active = false
            this._emptyNode.y = 76;
            this._emptyNode.children[1].active = curStage > EEliminationArenaStage_Common_Enum.GroupStage
        }
        else {
            let playeId = PlayerModule.Ins.playerInfo.playerId;
            this._emptyNode.active = false
            this._battleNode.active = true
            let useData = EliminationArenaModule.Ins.getPlayerBattleList(playeId, curStage)

            if (useData) {
                //直接刷新界面
                this._updateList(undefined, [useData])
            }
        }
    }

    //拉取数据回来后界面
    private _updateList(arg, args1) {

        if (UIMgr.Ins.isOpen(HighPVPBattleRecordView)) {
            //查看历史记录也会拉数据，此时不更新这个界面
            return
        }

        let dataList: HighPVPBattleListItemCompData[] = []

        let upBattle: HighPVPBattleListItemCompData = undefined
        let downBattle: HighPVPBattleListItemCompData = undefined
        if (args1 && args1[0]) {
            let info: HighPVPBattleData = args1[0]
            if (info.battleInfo.roundBattleInfos) {
                dataList = EliminationArenaModule.Ins.dealBattleInfo(info.battleInfo, PlayerModule.Ins.playerInfo.playerId)
                //排序   
                if (dataList.length > 0) {
                    dataList.sort((a, b) => {
                        return a.battleDt - b.battleDt
                    })
                }

                let mystage = EliminationArenaModule.Ins.getPVPCurStage()

                if (mystage == EEliminationArenaStage_Common_Enum.GroupStage) {
                    let max = dataList.length - 1
                    upBattle = dataList[max];
                    downBattle = dataList[max - 1]
                }
                else {
                    //第一场，只能看见当前，不知道下一轮是谁
                    if (dataList.length == 1) {
                        upBattle = dataList[0]
                    }
                    else if (dataList.length >= 2) {
                        //上面显示下一场，下面显示打过的最近的
                        let max = dataList.length - 1
                        upBattle = dataList[max];
                        //  downBattle = dataList[max - 1]
                    }
                }
            }
        }
        this._curPassLb.node.opacity = 0
        this._remainLb.node.opacity = 0
        this._rankAndScoreLb.node.opacity = 0
        let curStage = EliminationArenaModule.Ins.getPVPCurStage()
        if (curStage == EEliminationArenaStage_Common_Enum.GroupStage) {
            let myGroupId = EliminationArenaModule.Ins.getSelfGroup()
            let curTime = TimerManager.Ins.getServerTime(false)
            this._passNum = 0
            dataList.forEach((value) => {
                if ((curTime - value.battleDt) >= 5 * 60) {
                    this._passNum++
                }
            })
            if (myGroupId) EliminationArenaModule.Ins.getPVPRankInfo(myGroupId);
        }
        else {
            EliminationArenaModule.Ins.getPVPRankInfo(9);
        }





        this._updateUPBattle(upBattle)
        this._updateDownmBattle(downBattle)
    }

    //上面
    private _updateUPBattle(battle: HighPVPBattleListItemCompData) {
        if (battle) {
            if (battle.stage >= EEliminationArenaStage_Common_Enum.Elimination16) {
                let myId = PlayerModule.Ins.playerInfo.playerId;
                if (myId == battle.leftPlayer.playerId) {
                    //挑战者
                    battle.teamHeroList.forEach((value) => {
                        value.challengerHidden = EliminationArenaModule.Ins.isHideTeam(value.teamId);
                    })
                }
            }


            battle.isNeedShowRank = true
            this._battleDetailItem1.data = battle
            let date = new Date(battle.battleDt * 1000);
            let h = date.getHours();
            let m = String(date.getMinutes());
            if (m.length == 1) {
                m = `0${m}`;
            }
            this._roundTime1.string = i18n`当前轮次:${h}:${m}开始`
        }
    }

    //下面
    private _updateDownmBattle(battle: HighPVPBattleListItemCompData) {
        if (battle) {

            if (battle.stage >= EEliminationArenaStage_Common_Enum.Elimination16) {
                let myId = PlayerModule.Ins.playerInfo.playerId;
                if (myId == battle.leftPlayer.playerId) {
                    //挑战者
                    battle.teamHeroList.forEach((value) => {
                        value.challengerHidden = EliminationArenaModule.Ins.isHideTeam(value.teamId);
                    })
                }
            }



            battle.isNeedShowRank = true
            this._emptyNode2.active = false
            this._battleDetailItem2.node.active = true
            this._battleDetailItem2.data = battle

            let date = new Date(battle.battleDt * 1000);
            let h = date.getHours();
            let m = String(date.getMinutes());
            if (m == '0') m = '00'
            this._roundTime2.string = i18n`上一轮次:${h}:${m}开始`

        }
        else {
            this._emptyNode2.active = true
            this._battleDetailItem2.node.active = false
            this._roundTime2.string = i18n('暂无对阵')
        }
    }

    private _lbTimer: NodeJS.Timer = undefined;

    private _stopLbTimer() {
        if (this._lbTimer) {
            clearInterval(this._lbTimer)
            this._lbTimer = undefined
        }
    }
    private _updateRouneLb(arg, args1) {
        if (args1 && args1[0]) {
            let info: GetRanksR_EliminationArena_S2C = args1[0]
            let curStage = EliminationArenaModule.Ins.getPVPCurStage()
            if (curStage == EEliminationArenaStage_Common_Enum.GroupStage) {
                if (info?.ranks) {
                    let allNum = info.ranks.length - 1
                    let passNum = this._passNum
                    this._curPassLb.node.opacity = 255
                    this._remainLb.node.opacity = 255
                    this._curPassLb.string = i18n`小组赛已进行${passNum}场`;
                    this._remainLb.string = i18n`剩余(${allNum - passNum}场)`
                }

            }
            else if (curStage) {
                this._curPassLb.node.opacity = 255
                //显示锁阵容倒计时;
                let curTime = TimerManager.Ins.getServerTime(false);
                let useT1 = (new Date(new Date(curTime * 1000).setHours(18, 0, 0)).getTime()) / 1000
                let useT2 = (new Date(new Date(curTime * 1000).setHours(21, 0, 0)).getTime()) / 1000

                if (curTime <= useT1) {
                    //倒计时
                    this._deTimerLb(useT1 - curTime)
                }
                else if (curTime <= useT2) {
                    //已经锁了
                    this._curPassLb.string = i18n('已锁阵')
                }
                else {
                    //只要不是最后一天，就显示倒计时
                    let openTime = EliminationArenaModule.Ins.getPVPOpenTime();
                    if (curTime - openTime > (6 * 24 * 60 * 60 + 21 * 60 * 60)) {
                        this._curPassLb.node.opacity = 0
                    }
                    else {
                        this._deTimerLb(useT1 + (24 * 60 * 60) - curTime)
                    }
                }
            }
            if (info.selfRank) {
                this._rankAndScoreLb.node.opacity = 255
                this._rankAndScoreLb.string = i18n`我的积分：${info.selfRank.key}   我的排名：${info.selfRank.rank}`
            }
        }
    }

    private _deTimerLb(leftTime: number) {
        this._stopLbTimer()
        this._curPassLb.string = i18n`锁阵倒计时：${TimerManager.Ins.getFormatBySecond1(leftTime)}`

        this._lbTimer = setInterval(() => {
            leftTime--
            if (leftTime >= 0) {
                this._curPassLb.string = i18n`锁阵倒计时：${TimerManager.Ins.getFormatBySecond1(leftTime)}`
            }
            //到结束更新数据
            else if (leftTime < 0) {
                this._stopLbTimer();
                let playeId = PlayerModule.Ins.playerInfo.playerId;
                let curStage = EliminationArenaModule.Ins.getPVPCurStage()
                EliminationArenaModule.Ins.getPlayerBattleList(playeId, curStage, true)
                this._curPassLb.string = i18n('已锁阵');
            }
        }, 1000)

    }



    protected addEvents(): void {



    }

    protected removeEvents(): void {
        EliminationArenaModule.Ins.removeListener(EliminationArenaEventType.GetBattleList, this._updateList, this)
        EliminationArenaModule.Ins.removeListener(EliminationArenaEventType.getRankInfo, this._updateRouneLb, this)

        EliminationArenaModule.Ins.removeListener(EliminationArenaEventType.hideTeam, this.updateView, this)


        this._stopLbTimer()

    }




}