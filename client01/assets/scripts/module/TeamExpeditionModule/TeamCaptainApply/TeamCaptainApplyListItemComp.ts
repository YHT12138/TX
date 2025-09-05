import { IListItem } from "../../../component/ui/list/ListView";
import { TimerManager } from "../../../core/manager/TimerManager";
import { NumberFormatUtils } from "../../../core/utils/NumberFormatUtils";
import { BaseComponent } from "../../../extension/components/BaseComponent";
import { BtnEventType } from "../../../extension/components/GameBtn/BtnEventType";
import { GameButton } from "../../../extension/game/GameButton";
import { BaseInfo_GameDef_S2C } from "../../../proxy/proto/GameDefProto";
import { TeamType_TeamExpedition_Enum } from "../../../proxy/proto/TeamExpeditionProto";
import { PlayerHeadInfo, PlayerHeadDataComponent } from "../../player/PlayerHeadDataComponent";
import { PlayerModule } from "../../player/PlayerModule";
import { TeamExpeditionModule } from "../TeamExpeditionModule";
import { TeamExpeditionModuleEventType } from "../TeamExpeditionModuleEventType";



const { ccclass, property } = cc._decorator;


export interface TeamCaptainApplyListItemCompData {
    playerHeadInfo: BaseInfo_GameDef_S2C,
    teamType: TeamType_TeamExpedition_Enum,
    dtTime: number
}

/**
 *
 * 组队活动--队长--申请加入列表itemComp
 */

@ccclass
export class TeamCaptainApplyListItemComp extends BaseComponent implements IListItem {

    @property(cc.Label)
    teamName: cc.Label = null;

    @property(cc.Label)
    onlineLb: cc.Label = null;

    @property(cc.Label)
    levelLb: cc.Label = null;

    @property(cc.Label)
    teamFight: cc.Label = null;

    @property(GameButton)
    yesBtn: GameButton = null;

    @property(GameButton)
    noBtn: GameButton = null;

    @property(cc.Node)
    playerInfo: cc.Node = null;

    public index: number;

    private _timer: NodeJS.Timer = undefined

    private _data: TeamCaptainApplyListItemCompData = undefined
    set data(value: TeamCaptainApplyListItemCompData) {
        this.stopTime()
        this._data = value
        let aInfo = this._data.playerHeadInfo
        this.teamName.string = aInfo.name
        this.teamFight.string = `战力：${NumberFormatUtils.formatNumStyle1(aInfo.fightCap)}`
        this.levelLb.string = `通关关卡：${aInfo.riskLayer}`
        let leaveTime = aInfo.offlineTime || 0
        let passTime = TimerManager.Ins.getServerTime() - leaveTime
        if (passTime > 0 && leaveTime != 0 && aInfo.playerId != PlayerModule.Ins.playerInfo.playerId) {
            this.onlineLb.string = Math.floor(passTime / 86400) > 30 ? i18n`${TimerManager.Ins.getFormatBySecond2(passTime)}以上` : TimerManager.Ins.getFormatBySecond2(passTime)

        } else {
            this.onlineLb.string = i18n`在线`
        }

        this.playerInfo.getComponent(PlayerHeadDataComponent).data = aInfo

        //定时器检查过期


        this._timer = setInterval(() => {

            let cur = TimerManager.Ins.getServerTime()
            let starandTime = 60 * 60
            let start = this._data.dtTime
            //消失
            if (cur - start > starandTime) {
                TeamExpeditionModule.Ins.dispatchEvent(TeamExpeditionModuleEventType.RefreshApplyList, this._data.teamType)
                this.stopTime()
            }

        }, 2000)
    }

    get data() {
        return this._data
    }


    protected onEnable(): void {
        this.yesBtn.addListener(BtnEventType.OnTouchEnd, this._yesFun, this)
        this.noBtn.addListener(BtnEventType.OnTouchEnd, this._noFun, this)

    }

    protected onDisable(): void {
        this.yesBtn.removeListener(BtnEventType.OnTouchEnd, this._yesFun, this)
        this.noBtn.removeListener(BtnEventType.OnTouchEnd, this._noFun, this)
        this.stopTime()
    }


    private stopTime() {
        if (this._timer) {
            clearInterval(this._timer)
            this._timer = undefined
        }
    }


    private _yesFun() {
        TeamExpeditionModule.Ins.captainAgreeMemberRequest(this._data.teamType, this._data.playerHeadInfo.playerId)
    }


    private _noFun() {
        TeamExpeditionModule.Ins.captainRejectMemberRequest(this._data.teamType, this._data.playerHeadInfo.playerId)
    }

}
