import { IListItem } from "../../../component/ui/list/ListView";
import { BTN_COLOR } from "../../../core/constant/ClientEnum";
import { TimerManager } from "../../../core/manager/TimerManager";
import { PopMgr } from "../../../core/popMessage/PopMgr";
import { NumberFormatUtils } from "../../../core/utils/NumberFormatUtils";
import { BaseComponent } from "../../../extension/components/BaseComponent";
import { BtnEventType } from "../../../extension/components/GameBtn/BtnEventType";
import { BaseInfo_GameDef_S2C } from "../../../proxy/proto/GameDefProto";
import { TeamType_TeamExpedition_Enum } from "../../../proxy/proto/TeamExpeditionProto";
import { CommonButtonComponent } from "../../common/component/CommonButtonComponent";
import { PlayerHeadDataComponent } from "../../player/PlayerHeadDataComponent";
import { PlayerModule } from "../../player/PlayerModule";
import { TeamExpeditionModule } from "../TeamExpeditionModule";



const { ccclass, property } = cc._decorator;


export interface TeamCaptainInviteListItemCompData {
    playerInfo: BaseInfo_GameDef_S2C
    teamType: TeamType_TeamExpedition_Enum
}

/**
 *
 * 组队活动--队长--邀请玩家itemComp
 */
@ccclass
export class TeamCaptainInviteListItemComp extends BaseComponent implements IListItem {

    @property(cc.Label)
    fightLb: cc.Label = null;

    @property(cc.Label)
    nameLb: cc.Label = null;

    @property(cc.Label)
    onlineLb: cc.Label = null;

    @property(cc.Label)
    levelLb: cc.Label = null;

    @property(CommonButtonComponent)
    inviteBtn: CommonButtonComponent = null;




    @property(cc.Node)
    playerInfo: cc.Node = null


    public index: number;

    private _data: TeamCaptainInviteListItemCompData = undefined
    set data(value: TeamCaptainInviteListItemCompData) {
        this._data = value

        let baseInfo = this._data.playerInfo



        this.fightLb.string =`战力：${NumberFormatUtils.formatNumStyle1(baseInfo.fightCap)}`
        this.nameLb.string = baseInfo.name


        let leaveTime = baseInfo.offlineTime || 0
        let passTime = TimerManager.Ins.getServerTime() - leaveTime
        if (passTime > 0 && leaveTime != 0 && baseInfo.playerId != PlayerModule.Ins.playerInfo.playerId) {
            this.onlineLb.string = Math.floor(passTime / 86400) > 30 ? i18n`${TimerManager.Ins.getFormatBySecond2(passTime)}以上` : TimerManager.Ins.getFormatBySecond2(passTime)

        } else {
            this.onlineLb.string = i18n`在线`
        }


        this.levelLb.string = `通关关卡：${baseInfo.riskLayer}`
        this.playerInfo.getComponent(PlayerHeadDataComponent).data = this._data.playerInfo

        if (TeamExpeditionModule.Ins.checkPlayerIsInvite(this._data.teamType, this._data.playerInfo.playerId)) {
            this.inviteBtn.string = '已邀请'
            this.inviteBtn.color = BTN_COLOR.SMALL_GREY

        }
        else {
            this.inviteBtn.string = '邀请'
            this.inviteBtn.color = BTN_COLOR.SMALL_BROWN

        }

    }

    get data() {
        return this._data
    }


    protected onEnable(): void {
        this.inviteBtn.addListener(BtnEventType.OnTouchEnd, this.btnFun, this)
    }

    protected onDisable(): void {
        this.inviteBtn.removeListener(BtnEventType.OnTouchEnd, this.btnFun, this)
    }


    /**邀请入队 */
    private btnFun() {
        if (this.inviteBtn.string === '已邀请') {
            PopMgr.Ins.show('已邀请')
            return
        }

        let funsuccsee = () => {
            this.inviteBtn.string = '已邀请'
            this.inviteBtn.color = BTN_COLOR.SMALL_GREY
        };


        TeamExpeditionModule.Ins.inviteFriendRequest(this._data.teamType, this._data.playerInfo.playerId, funsuccsee)
    }


}
