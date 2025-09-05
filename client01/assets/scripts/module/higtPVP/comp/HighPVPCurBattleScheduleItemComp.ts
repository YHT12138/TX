import { IListItem } from "../../../component/ui/list/ListView";

import { PopMgr } from "../../../core/popMessage/PopMgr";
import { GrayEffect } from "../../../extension/components/GrayEffect";
import { GameSprite } from "../../../extension/game/GameSprite";
import { EEliminationArenaStage_Common_Enum } from "../../../proxy/proto/CommonProto";
import { EliminationArenaModule } from "../EliminationArenaModule";
import { EliminationArenaEventType, scheduleStage } from "./EliminationArenaEventType";


const { ccclass, property } = cc._decorator;




export interface HighPVPCurBattleScheduleItemCompData {
    stage: EEliminationArenaStage_Common_Enum
    bgSource: string
    stageName: string

    openStage: scheduleStage,
    isTop: boolean
}

@ccclass
export class HighPVPCurBattleScheduleItemComp extends cc.Component implements IListItem {

    index: number;

    @property(cc.Label)
    labelStage: cc.Label = null;

    @property(cc.Label)
    labelStaus: cc.Label = null;


    @property(cc.Label)
    labelTime: cc.Label = null;


    @property(GameSprite)
    bg: GameSprite = null;


    @property(GrayEffect)
    garyEffect: GrayEffect = null;

    private _data: HighPVPCurBattleScheduleItemCompData = undefined
    get data() {
        return this._data
    }
    set data(value: HighPVPCurBattleScheduleItemCompData) {
        this._data = value
        this.labelStage.string = this._data.stageName
        this.bg.source = this._data.bgSource
        this._updateTimeLb()
    }


    private _updateTimeLb() {

        let startTime = EliminationArenaModule.Ins.getPVPOpenTime()
        if (startTime) {
            //stage当前的0点
            let offDay = this._data.stage - 1


            //考虑是否跨月
            let date = new Date(startTime * 1000);

            let M = i18n`${date.getMonth() + 1}月`;

            let D = date.getDate();

            D += offDay;

            //跨月
            let max = this._getMonthDayMax(date.getMonth() + 1)
            if (D > max) {
                D -= max
                let M_new = date.getMonth() + 2
                if (M_new > 12) {
                    M_new -= 12
                }
                M = i18n`${M_new}月`
            }
            this.labelTime.string = `${M}${D}日 20:00`

            // '#6CFFA3'
            // '#F13758'

            // let curTime = TimerManager.Ins.getServerTime();
            // let stageStartTime = startTime + (offDay * 24 * 60 * 60) + (20 * 60 * 60);
            // let stagePassTime = stageStartTime + (60 * 60);

            if (this._data.openStage == scheduleStage.unOpen) {
                this.labelStaus.string = '未开始'
                if (this.garyEffect) this.garyEffect.enabled = true

                this.labelStaus.node.color = (new cc.Color()).fromHEX('2BC4C6')
            }
            else if (this._data.openStage == scheduleStage.openIng) {
                this.labelStaus.string = '进行中'
                if (this.garyEffect) this.garyEffect.enabled = false
                this.labelStaus.node.color = (new cc.Color()).fromHEX('DEC758')

            }
            else if (this._data.openStage == scheduleStage.pass) {
                this.labelStaus.string = '已结束'
                if (this.garyEffect) this.garyEffect.enabled = false
                this.labelStaus.node.color = (new cc.Color()).fromHEX('DC2A2A')

            }



        }
        else {
            this.labelTime.string = ''
            this.labelStaus.string = ''
        }
    }


    private _getMonthDayMax(num: number) {
        if (num == 2) {
            return 28
        }
        else if (num == 4 || num == 6 || num == 9 || num == 11) {
            return 30
        }
        else {
            return 31
        }

    }


    protected onEnable(): void {
        this.node.on(cc.Node.EventType.TOUCH_END, this.click, this)
    }

    protected onDisable(): void {
        this.node.off(cc.Node.EventType.TOUCH_END, this.click, this)

    }


    private click() {
        if (this._data.isTop) {
            EliminationArenaModule.Ins.dispatchEvent(EliminationArenaEventType.jumpToSchduleView)
            return
        }

        if (this._data.openStage == scheduleStage.unOpen) {
            PopMgr.Ins.show('比赛尚未开始')
        }
        else if (this._data.openStage == scheduleStage.pass) {
            EliminationArenaModule.Ins.dispatchEvent(EliminationArenaEventType.jumpToSchduleView, this._data.stage)
        }
        else if (this._data.openStage == scheduleStage.openIng) {
            EliminationArenaModule.Ins.dispatchEvent(EliminationArenaEventType.jumpToSchduleView, this._data.stage)
        }

    }


}
