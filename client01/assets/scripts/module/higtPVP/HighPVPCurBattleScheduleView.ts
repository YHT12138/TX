import { ScrollerListComponent } from "../../component/ui/list/ScrollerListComponent";
import { TimerManager } from "../../core/manager/TimerManager";
import { BaseView } from "../../core/view/compoment/BaseView"
import { RefClass } from "../../extension/basecore/RefDecorator"
import { EEliminationArenaStage_Common_Enum } from "../../proxy/proto/CommonProto";
import { EliminationArenaModule } from "./EliminationArenaModule";
import { scheduleStage } from "./comp/EliminationArenaEventType";
import { HighPVPCurBattleScheduleItemComp, HighPVPCurBattleScheduleItemCompData } from "./comp/HighPVPCurBattleScheduleItemComp";

/**
 * 当前赛程界面
 */
@RefClass
export class HighPVPCurBattleScheduleView extends BaseView {
    private _content: ScrollerListComponent<HighPVPCurBattleScheduleItemCompData>;
    private _curScheduleComp: HighPVPCurBattleScheduleItemComp;
    public constructor() {
        super()
        this.skinName = 'highPVP/prefab/highPVPCurBattleScheduleView'
    }
    public init(root: cc.Node) {
        super.init(root, false)
        this._content = this.ResBase.getComponent("content", ScrollerListComponent);
        this._content.setItemComponent(HighPVPCurBattleScheduleItemComp)
        this._curScheduleComp = this.ResBase.getComponent("Node", HighPVPCurBattleScheduleItemComp);

    }


    public updateView(args: any): void {
        let config: HighPVPCurBattleScheduleItemCompData[] = []

        let nameArr = [i18n('三十二强'), i18n('十六强'), i18n('八强'), i18n('四强'), i18n('半决赛'), i18n('决赛')]

        let stage = [
            EEliminationArenaStage_Common_Enum.Elimination64,
            EEliminationArenaStage_Common_Enum.Elimination32,
            EEliminationArenaStage_Common_Enum.Elimination16,
            EEliminationArenaStage_Common_Enum.Elimination8,
            EEliminationArenaStage_Common_Enum.SemifinalStage,
            EEliminationArenaStage_Common_Enum.FinalStage,
        ]

        let curData: HighPVPCurBattleScheduleItemCompData = undefined
        let curStage = EliminationArenaModule.Ins.getPVPCurStage();

        nameArr.forEach((value, index) => {
            let source = `highPVP/ui/auto2/wsdh_img_hengdi${index + 1}`
            let data: HighPVPCurBattleScheduleItemCompData = {
                stage: stage[index],
                stageName: value,
                bgSource: source,
                openStage: 1,
                isTop: false
            }
            data.openStage = this._checkOpen(data);
            if (curStage == data.stage) {
                curData = data
            }
            else {
                config.push(data)
            }
        })
        config.sort((a, b) => {
            return a.openStage - b.openStage
        })
        this._content.dataProvider = config
        if (curData) {
            curData.isTop = true
            this._curScheduleComp.data = curData
        }
    }


    private _checkOpen(data: HighPVPCurBattleScheduleItemCompData): scheduleStage {

        let startTime = EliminationArenaModule.Ins.getPVPOpenTime()
        if (startTime) {
            //stage当前的0点
            let offDay = data.stage - 1
            let curTime = TimerManager.Ins.getServerTime(false);
            let stageStartTime = startTime + (offDay * 24 * 60 * 60) + (20 * 60 * 60);
            let stagePassTime = stageStartTime + (60 * 60);

            if (curTime < stageStartTime) {
                return scheduleStage.unOpen
            }
            else if (curTime < stagePassTime) {
                return scheduleStage.openIng
            }
            else if (curTime > stagePassTime) {
                return scheduleStage.pass

            }



        }

        return 1

    }






}