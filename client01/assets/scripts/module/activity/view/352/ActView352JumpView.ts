

import { ListView } from "../../../../component/ui/list/ListView";
import { TimerManager } from "../../../../core/manager/TimerManager";
import { PopMgr } from "../../../../core/popMessage/PopMgr";
import { BasePanel } from "../../../../core/view/compoment/BasePanel";
import { RefClass } from "../../../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../../../extension/components/GameBtn/BtnEventType";
import { GameLabel } from "../../../../extension/game/GameLabel";
import { GameSpine } from "../../../../extension/game/GameSpine";
import { EActivityType_Activity_Enum } from "../../../../proxy/proto/ActivityProto";
import { CommonButtonComponent } from "../../../common/component/CommonButtonComponent";
import { IEntityData } from "../../../common/entites/base/IEntityData";
import { ActivityModule } from "../../ActivityModule";

@RefClass
export class ActView352JumpView extends BasePanel {
    private _lb_time: GameLabel;
    private _gp_rewards: ListView;
    private _btn_go: CommonButtonComponent;
    private _btn_close: CommonButtonComponent;
    private _spine1: GameSpine;
    private _spine2: GameSpine;
    private _spine3: GameSpine;

    private code = undefined
    private timer: NodeJS.Timer = undefined

    public init(root: cc.Node): void {
        super.init(root)
        this._lb_time = this.ResBase.getComponent("lb_time", GameLabel);
        this._gp_rewards = this.ResBase.getComponent("gp_rewards", ListView);
        this._btn_go = this.ResBase.getComponent("btn_go", CommonButtonComponent);
        this._btn_close = this.ResBase.getComponent("btn_close", CommonButtonComponent);
        this._spine1 = this.ResBase.getComponent("spine1", GameSpine);
        this._spine2 = this.ResBase.getComponent("spine2", GameSpine);
        this._spine3 = this.ResBase.getComponent("spine3", GameSpine);
    }

    constructor() {
        super()
        this.skinName = 'activity/prefabs/views/352/ActView352JumpView'
    }

    initRunData() {
        this._spine1.play("ui_fudai_1", false, true)

        this._spine2.source = `activity/ui/16/spine/ui_fudai_2_01/ui_fudai_2_01`
        this._spine2.play("ui_fudai_2_01", true, true)

        this._spine3.source = `activity/ui/16/spine/ui_fudai_2_02/ui_fudai_2_02`
        this._spine3.play("ui_fudai_2_02", true, true)
    }

    public updateView(params?: any): void {
        if (!params) {
            PopMgr.Ins.show('请传入活动code')
            return
        }
        super.updateView(params)
        this.code = params
        this.decorateTimer(this._lb_time)
        let info = ActivityModule.Ins.getInfo(this.code)
        let config = info.config[0]
        let list = []
        for (let i = 0; i < config.length; i++) {
            let typeCodeNum = config[i][2][0]
            let a: IEntityData = {
                type: typeCodeNum[0],
                code: typeCodeNum[1],
            }
            list.push(a)
        }
        this._gp_rewards.dataProvider = list
    }

    private decorateTimer(lb_time: cc.Label) {
        this.stopTimer()
        let endDt = ActivityModule.Ins.getActivityEndDt(this.code)
        let serverTime = TimerManager.Ins.getServerTime()
        let leftTime = endDt - serverTime
        lb_time.string = TimerManager.Ins.getFormatBySecond3(leftTime)
        this.timer = setInterval(() => {
            leftTime--
            lb_time.string = TimerManager.Ins.getFormatBySecond3(leftTime)
        }, 1000)
    }

    private stopTimer() {
        if (this.timer) {
            clearInterval(this.timer)
            this.timer = undefined
        }
    }

    protected addEvents(): void {
        this._btn_go.addListener(BtnEventType.OnTouchTap, this.btnFun, this);
        this._btn_close.addListener(BtnEventType.OnTouchTap, this.close, this);
    }

    protected removeEvents(): void {
        this.stopTimer()
        this._btn_go.removeListener(BtnEventType.OnTouchTap, this.btnFun, this);
        this._btn_close.removeListener(BtnEventType.OnTouchTap, this.close, this);
    }

    btnFun() {
        this.close()
        ActivityModule.Ins.openViewByCode(this.code)
    }
}