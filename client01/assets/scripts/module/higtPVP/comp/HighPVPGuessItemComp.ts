import { IListItem } from "../../../component/ui/list/ListView";
import { TimerManager } from "../../../core/manager/TimerManager";
import { UIMgr } from "../../../core/manager/UIMgr";
import { PopMgr } from "../../../core/popMessage/PopMgr";
import { Dictionary } from "../../../extension/basecore/Dictionary";
import { BtnEventType } from "../../../extension/components/GameBtn/BtnEventType";
import { GameButton } from "../../../extension/game/GameButton";

import { UILayerType } from "../../../extension/view/types/UILayerType";
import { FightPlayerInfo_EliminationArena_S2C } from "../../../proxy/proto/EliminationArenaProto";

import { EliminationArenaModule } from "../EliminationArenaModule";
import { HighPVPGuessUseView, HighPVPGuessUseViewData } from "../HighPVPGuessUseView";
import { HighPVPBattleListItemComp, HighPVPBattleListItemCompData } from "./HighPVPBattleListItemComp";


const { ccclass, property } = cc._decorator;

export interface HighPVPGuessItemCompData {
    battleData: HighPVPBattleListItemCompData

    guessInfo: Dictionary<number, FightPlayerInfo_EliminationArena_S2C>;

    // 给哪个玩家下注, 下注了多少筹码
    betPlayerId: Dictionary<number, number>;

    uuid: string
    maxNum: number
}

@ccclass
export class HighPVPGuessItemComp extends cc.Component implements IListItem {
    index: number;

    @property(cc.Node)
    progressLeft: cc.Node = null;

    @property(cc.Label)
    OddsLbLeft: cc.Label = null;

    @property(cc.Label)
    nameLeft: cc.Label = null;

    @property(GameButton)
    BetBtnLeft: GameButton = null;



    @property(cc.Node)
    progressRight: cc.Node = null;

    @property(cc.Label)
    OddsLbRight: cc.Label = null;
    @property(cc.Label)
    nameRight: cc.Label = null;
    @property(GameButton)
    BetBtnRight: GameButton = null;


    @property(cc.Node)
    battleCompNode: cc.Node = undefined

    @property(cc.Label)
    isUseNode: cc.Label = undefined

    @property(cc.Label)
    redLeft: cc.Label = undefined

    @property(cc.Label)
    redRight: cc.Label = undefined

    private isUseNodeX = 206

    private _maxLength = 328

    private _curNum: number = 0
    private _data: HighPVPGuessItemCompData = undefined

    get data() {
        return this._data
    }

    set data(info: HighPVPGuessItemCompData) {
        this._data = info
        this.battleCompNode.getComponent(HighPVPBattleListItemComp).data = info.battleData

        let leftId = info.battleData.leftPlayer.playerId

        let rigthId = info.battleData.rightPlayer.playerId
        this.nameLeft.string = info.battleData.leftPlayer.name
        this.nameRight.string = info.battleData.rightPlayer.name;

        let leftRate = info.guessInfo.getValue(leftId).betRate
        let rightRate = info.guessInfo.getValue(rigthId).betRate


        this.OddsLbLeft.string = `赔率:${leftRate / 100}`
        this.OddsLbRight.string = `赔率:${rightRate / 100}`


        //赔率高，进度短；
        let all = leftRate + rightRate;
        this.progressLeft.width = this._maxLength * (rightRate / all)
        this.progressRight.width = this._maxLength - this.progressLeft.width


        //找自己投了谁，
        let leftNum = info?.betPlayerId?.getValue(leftId) ?? undefined
        let rightNum = info?.betPlayerId?.getValue(rigthId) ?? undefined

        this._curNum = 1
        if (leftNum || rightNum) {
            this.isUseNode.node.active = true;
            if (leftNum) {
                this.isUseNode.node.x = -this.isUseNodeX
                this.isUseNode.string = `${leftNum}`
                this._curNum = leftNum

            }
            else if (rightNum) {
                this.isUseNode.node.x = this.isUseNodeX
                this.isUseNode.string = `${rightNum}`
                this._curNum = rightNum
            }
        }
        else {

            this.isUseNode.node.active = false
        }

        this.redLeft.string = `人气:${Math.ceil(info.guessInfo.getValue(leftId).heatDegree)}`
        this.redRight.string = `人气:${Math.ceil(info.guessInfo.getValue(rigthId).heatDegree)}`




    }

    protected onEnable(): void {
        this.BetBtnLeft.addListener(BtnEventType.OnTouchEnd, this._clickL, this)
        this.BetBtnRight.addListener(BtnEventType.OnTouchEnd, this._clickR, this)

    }

    protected onDisable(): void {
        this.BetBtnLeft.removeListener(BtnEventType.OnTouchEnd, this._clickL, this)
        this.BetBtnRight.removeListener(BtnEventType.OnTouchEnd, this._clickR, this)

    }


    private _betFun(chooseID: number) {

        //超过时间不显示

        //晚上6到8点才能竞猜

        let curTime = TimerManager.Ins.getServerTime(false)
        let date1 = (new Date(new Date(curTime * 1000).setHours(18, 0, 0)).getTime()) / 1000
        let date2 = (new Date(new Date(curTime * 1000).setHours(20, 0, 0)).getTime()) / 1000
        if (curTime <= date1) {
            PopMgr.Ins.show('竞猜未开始')
        }
        else if (curTime <= date2) {

            if (chooseID) {
                let data: HighPVPGuessUseViewData = {
                    max: this._data.maxNum,
                    playerId: chooseID,
                    clickFun: this._proxyFun.bind(this),
                    uuid: this._data.uuid,
                    curNum: this._curNum
                }
                UIMgr.Ins.open(HighPVPGuessUseView, UILayerType.View, data)
            }

        }
        else {
            PopMgr.Ins.show('竞猜已结束')
        }
    }

    private _clickL() {
        //只允许给一个人竞猜；
        let chooseID = this._data.battleData.leftPlayer.playerId
        this._betFun(chooseID)

    }


    private _clickR() {
        let chooseID = this._data.battleData.rightPlayer.playerId
        this._betFun(chooseID)
    }


    private _proxyFun(useInfo: HighPVPGuessUseViewData, num: number) {

        EliminationArenaModule.Ins.betProxyPVP({ betPlayerId: useInfo.playerId, uuid: useInfo.uuid, chip: num })
    }

}
