import { IListItem } from "../../../../component/ui/list/ListView";
import { BaseComponent } from "../../../../extension/components/BaseComponent";
import { BTN_COLOR, ON_SHOW_DATA_TYPE } from "../../../../core/constant/ClientEnum";
import { JumpMgr } from "../../../../core/manager/JumpMgr";
import { TimerManager } from "../../../../core/manager/TimerManager";
import { UIMgr } from "../../../../core/manager/UIMgr";
import { PopMgr } from "../../../../core/popMessage/PopMgr";
import { SDKMgr } from "../../../../core/utils/SDKMgr";
import { BtnEventType } from "../../../../extension/components/GameBtn/BtnEventType";
import { GameRichText } from "../../../../extension/game/GameRichText";
import { TimeMgr } from "../../../../extension/time/TimeMgr";
import { TaskSubType_Task_Enum } from "../../../../proxy/proto/TaskProto";
import { FriendProxy } from "../../../../proxy/proxy/FriendProxy";
import { CommonButtonComponent } from "../../../common/component/CommonButtonComponent";
import { ActEntranceView } from "../../ActEntranceView";
import { ActivityModule } from "../../ActivityModule";
import { Act336TaskConfig } from "./ActView336";

const { ccclass, property } = cc._decorator;

export interface ActView336TaskCompData {
    desc: string
    actCode: number,

    max: number
    cur: number
    config: Act336TaskConfig
}

@ccclass
export class ActView336TaskComp extends BaseComponent implements IListItem {


    @property(GameRichText)
    taskText: cc.Label = null;

    @property(CommonButtonComponent)
    btn: CommonButtonComponent = null;

    public index
    private _data: ActView336TaskCompData = undefined

    get data() {
        return this._data
    }

    set data(value: ActView336TaskCompData) {
        this._data = value
        this.dataChange()
    }

    dataChange() {
        let data = this._data
        let a = `<color=#fefce1>${data.desc}</color>`

        let b = ''
        if (data.cur >= data.max) {
            b = i18n('<color=#5ae9cc>(已完成)</color>')
        }
        else {
            b = data.cur + '/' + data.max
            b = `<color=#f05b27>(${b})</color>`
        }
        this.taskText.string = a + b
        this.updateBtn()
    }

    onEnable() {

        this.btn.addListener(BtnEventType.OnTouchTap, this.jumpView, this)
    }

    jumpView() {
        let data = this._data
        if (this.btn.string == i18n('未开始')) {
            PopMgr.Ins.show(i18n('未开始'))
            return
        }

        if (data.cur >= data.max) {
            PopMgr.Ins.show(i18n('已完成'))
            return
        }


        if (this._data.config.taskSubType == TaskSubType_Task_Enum.FriendShare) {
            SDKMgr.Ins.sdk.share({
                type: ON_SHOW_DATA_TYPE.None,
            });
            TimeMgr.Ins.callLater(2, () => {
                FriendProxy.Ins.FakeFriendShareRequest([]);
            })
            // UIMgr.Ins.close(ActEntranceView)
            return;
        }


        if (this._data.config.jumpId) {
            JumpMgr.Ins.jumpTo(this._data.config.jumpId)
            UIMgr.Ins.close(ActEntranceView)
            return
        }

    }

    updateBtn() {
        let code = this._data.actCode
        let info = ActivityModule.Ins.getInfo(code)
        let startTime = info.startDt;
        let curTime = TimerManager.Ins.getServerTime();
        let a = Math.floor((curTime - startTime) / (60 * 60 * 24))
        let num = a + 1 > 7 ? 7 : a + 1

        if (this._data.config.day > num) {
            this.btn.string = i18n('未开始')
            this.btn.color = BTN_COLOR.GRAY
        }
        else {
            this.btn.string = i18n('前往')
            this.btn.color = BTN_COLOR.YELLOW
        }
    }

    onDisable() {
        this.btn.removeListener(BtnEventType.OnTouchTap, this.jumpView, this)

    }

}
