/*
 * @Author: yg
 * @Date: 2023/07/31
 * @Description: 开服排名配套悬赏活动搬运
 */

import { ListView } from "../../../component/ui/list/ListView";
import { TimerManager } from "../../../core/manager/TimerManager";
import { PopMgr } from "../../../core/popMessage/PopMgr";
import { BasePanel } from "../../../core/view/compoment/BasePanel";
import { RefClass } from "../../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../../extension/components/GameBtn/BtnEventType";
import { GameLabel } from "../../../extension/game/GameLabel";
import { GameSpine } from "../../../extension/game/GameSpine";
import { GameSprite } from "../../../extension/game/GameSprite";
import { EActivityType_Activity_Enum } from "../../../proxy/proto/ActivityProto";
import { CommonButtonComponent } from "../../common/component/CommonButtonComponent";
import { ActivityModule } from "../ActivityModule";

export interface IActView405JumpViewData {
    code: EActivityType_Activity_Enum;
}

@RefClass
export class ActView405JumpView extends BasePanel {
    private _lb_time: GameLabel;
    private _gp_rewards: ListView;
    private _btn_go: CommonButtonComponent;
    private _spine1: GameSpine;
    private _spine2: GameSpine;
    private _spine3: GameSpine;
    private _timeTipsTxt: GameLabel;
    private _titleTxt: cc.Label;
    private _tipsTxt1: cc.Label;
    private _tipsTxt2: cc.Label;
    private _tipsTxt3: cc.Label;
    private _tipsTxt4: cc.Label;
    private _img_bg: GameSprite;

    private code: EActivityType_Activity_Enum = undefined
    private timer: NodeJS.Timer = undefined

    public constructor() {
        super();
        this.skinName = "activity/prefabs/views/352/ActView352JumpView";
    }

    public init(root: cc.Node): void {
        super.init(root);
        this._lb_time = this.ResBase.getComponent("lb_time", GameLabel);
        this._gp_rewards = this.ResBase.getComponent("gp_rewards", ListView);
        this._btn_go = this.ResBase.getComponent("btn_go", CommonButtonComponent);
        this._spine1 = this.ResBase.getComponent("spine1", GameSpine);
        this._spine2 = this.ResBase.getComponent("spine2", GameSpine);
        this._spine3 = this.ResBase.getComponent("spine3", GameSpine);
        this._timeTipsTxt = this.ResBase.getComponent("timeTipsTxt", GameLabel);
        this._titleTxt = this.ResBase.getComponent("titleTxt", cc.Label);
        this._tipsTxt1 = this.ResBase.getComponent("tipsTxt1", cc.Label);
        this._tipsTxt2 = this.ResBase.getComponent("tipsTxt2", cc.Label);
        this._tipsTxt3 = this.ResBase.getComponent("tipsTxt3", cc.Label);
        this._tipsTxt4 = this.ResBase.getComponent("tipsTxt4", cc.Label);
        this._img_bg = this.ResBase.getComponent("img_bg", GameSprite);

        this._timeTipsTxt.string = i18n(' 后消失');
        this._tipsTxt1.string = i18n('开服限时');
    }

    initRunData() {
        this._spine1.play("ui_fudai_1", false, true)

        this._spine2.source = `activity/ui/16/spine/ui_fudai_2_01/ui_fudai_2_01`
        this._spine2.play("ui_fudai_2_01", true, true)

        this._spine3.source = `activity/ui/16/spine/ui_fudai_2_02/ui_fudai_2_02`
        this._spine3.play("ui_fudai_2_02", true, true)
    }

    protected addEvents(): void {
        super.addEvents();
        this._btn_go.addListener(BtnEventType.OnTouchTap, this.btnFun, this)
    }

    protected removeEvents(): void {
        super.removeEvents();
        this.stopTimer()
        this._btn_go.removeListener(BtnEventType.OnTouchTap, this.btnFun, this)
    }

    public updateView(arg?: IActView405JumpViewData): void {
        super.updateView(arg);

        if (!arg.code) {
            PopMgr.Ins.show('请传入活动code')
            return
        }
        this.code = arg.code
        this.decorateTimer(this._lb_time)

        let info = ActivityModule.Ins.getInfo(this.code)
        let content = JSON.parse(info.content)
        this._titleTxt.string = i18n(content[1][0][7])
        this._tipsTxt2.string = i18n(content[1][0][10])

        // 根据 title 替换背景图
        if (this._titleTxt.string.includes("魂火")) {
            this._img_bg.source = "activity/ui/352/auto/sjbz_img_tcdk_2";
        } else if (this._titleTxt.string.includes("选拔")) {
            this._img_bg.source = "activity/ui/352/auto/sjbz_img_tcdk_3";
        } else {
            this._img_bg.source = "activity/ui/352/auto/sjbz_img_tcdk_1";
        }
        
        let config = info.config[0]
        let dataCfg = config[0][1][0][2]
        let list = []
        dataCfg.forEach(data => {
            list.push({
                type: data[0],
                code: data[1],
                num: data[2]
            })
        })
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

    btnFun() {
        this.close()
        ActivityModule.Ins.openViewByCode(this.code)
    }

    private stopTimer() {
        if (this.timer) {
            clearInterval(this.timer)
            this.timer = undefined
        }
    }
}