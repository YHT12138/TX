import { ScrollerListComponent } from "../../../component/ui/list/ScrollerListComponent";
import { TimerManager } from "../../../core/manager/TimerManager";
import { BaseView } from "../../../core/view/compoment/BaseView";
import { List } from "../../../extension/basecore/List";
import { RefClass } from "../../../extension/basecore/RefDecorator";
import { TeamType_TeamExpedition_Enum, ApplyRecord_TeamExpedition_S2C } from "../../../proxy/proto/TeamExpeditionProto";
import { TeamExpeditionModule } from "../TeamExpeditionModule";
import { TeamExpeditionModuleEventType } from "../TeamExpeditionModuleEventType";
import { TeamCaptainApplyListItemCompData, TeamCaptainApplyListItemComp } from "./TeamCaptainApplyListItemComp";


/**
 * 申请入队的列表界面（队长才能使用）
 */
@RefClass
export class TeamCaptainApplyView extends BaseView {

    private _sl_root: ScrollerListComponent<TeamCaptainApplyListItemCompData>;
    private teamType: TeamType_TeamExpedition_Enum
    constructor() {
        super();
        this.skinName = 'TeamExpedition/prefabs/Team_Captain_ApplyView'
    }

    public init(root: cc.Node) {
        super.init(root, false);
        this._sl_root = this.ResBase.getComponent("sl_root", ScrollerListComponent);
        this._sl_root.setItemComponent(TeamCaptainApplyListItemComp)


    }

    public initRunData(args: TeamType_TeamExpedition_Enum) {
        if (!args) return
        this.teamType = args
        this.updateList()
    }


    private updateList() {
        let dataList: TeamCaptainApplyListItemCompData[] = []
        let list: List<ApplyRecord_TeamExpedition_S2C> = TeamExpeditionModule.Ins.captain_ApplyDic.getValue(this.teamType)
        if (list && list.length > 0) {
            let find = false
            let cur = TimerManager.Ins.getServerTime()
            let starandTime = 60 * 60
            for (let i = list.length - 1; i >= 0; i--) {
                let one = list.get(i);
                let startTime = one.dt;
                let pass = cur - startTime;
                if (pass > starandTime) {
                    //过期
                    list.removeAt(i);
                    find = true
                }
                else {
                    let aData: TeamCaptainApplyListItemCompData = {
                        playerHeadInfo: one.member.baseInfo,
                        teamType: this.teamType,
                        dtTime: one.dt
                    }
                    dataList.push(aData)
                }
            }
            if (find) {
                TeamExpeditionModule.Ins.dispatchEvent(TeamExpeditionModuleEventType.UpdateTeamHelpRed, this.teamType)
            }
        }


        this._sl_root.replaceAll(dataList)
    }

    protected addEvents() {
        super.addEvents();
        TeamExpeditionModule.Ins.addListener(TeamExpeditionModuleEventType.RefreshApplyList, this._refshView, this)
    }

    protected removeEvents() {
        super.removeEvents();
        TeamExpeditionModule.Ins.removeListener(TeamExpeditionModuleEventType.RefreshApplyList, this._refshView, this)

    }


    private _refshView(source: TeamExpeditionModule, args: any[]) {
        if (args && args[0]) {
            let type = args[0]
            if (type == this.teamType) {
                this.updateList()
            }
        }
    }




}
