
import { EntranceTimeLO } from "../../config/EntranceTimeLO";
import { TimerManager } from "../../core/manager/TimerManager";
import { UIMgr } from "../../core/manager/UIMgr";
import { BaseView } from "../../core/view/compoment/BaseView";
import { RefClass } from "../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../extension/components/GameBtn/BtnEventType";
import { GameButton } from "../../extension/game/GameButton";
import { GameLabel } from "../../extension/game/GameLabel";
import { RoleSpine } from "../../extension/game/RoleSpine";
import { UILayerType } from "../../extension/view/types/UILayerType";
import { MODULE_Common_Enum } from "../../proxy/proto/CommonProto";
import { CommonModule } from "../common/CommonModule";
import { CommonRulerHelperView, CommonRulerHelperViewVo } from "../common/CommonRulerHelperView";
import { CommonButtonComponent } from "../common/component/CommonButtonComponent";
import { SummonerModelHelpComp } from "../summoner/SummonerModelHelpComp";
import { SummonerSkinModule } from "../summoner/SummonerSkinModule";
import { SummonerModuleEventType } from "../summoner/types/SummonerModuleEventType";
import { SummonerUtils } from "../summoner/utils/SummonerUtils";
import { MineClearanceModule } from "./MineClearanceModule";
import { MineClearanceView } from "./MineClearanceView";
import { MineFormationView } from "./MineFormationView";




@RefClass
export class MinePreView extends BaseView {
    private hero_model: RoleSpine;
    private back_btn: CommonButtonComponent;
    private _tips_use: GameLabel;
    private _countdown_lb: GameLabel;
    private _btn_help: CommonButtonComponent;

    private _challenge_btn_1: GameButton;

    private _buyTimes: GameLabel;
    private zhujue_tip_node: cc.Node;


    private timer: NodeJS.Timer = undefined
    private _tipsTimeOut: NodeJS.Timer = undefined
    public init(root: cc.Node): void {
        super.init(root)
        this.hero_model = this.ResBase.getComponent("hero_model", RoleSpine);
        let comp123 = this.hero_model.getComponent(SummonerModelHelpComp) ?? this.hero_model.addComponent(SummonerModelHelpComp);
        this.updateModule();
        this.back_btn = this.ResBase.getComponent("back_btn", CommonButtonComponent);
        this._tips_use = this.ResBase.getComponent("tips_use", GameLabel);
        this._countdown_lb = this.ResBase.getComponent("countdown_lb", GameLabel);
        this._challenge_btn_1 = this.ResBase.getComponent("challenge_btn", GameButton);

        this._btn_help = this.ResBase.getComponent("btn_help", CommonButtonComponent);
        this._buyTimes = this.ResBase.getComponent("buyTimes", GameLabel);
        this.zhujue_tip_node = this.ResBase.getNode("zhujue_tip_node");

    }

    constructor() {
        super()
        this.skinName = 'MineClearance/prefabs/mine_preView'
        this.isOpaque = true;
        this.ignoreWidgetTopAdjust = true;
    }

    public initRunData(args?: any): void {
        this.updateTips()
        this.updateTime()
        let layer = MineClearanceModule.Ins.getModuleData().count
        this._buyTimes.string = i18n`进入次数:${layer}`
        // this.hero_model.node.x = 250;
        // this.hero_model.node.y = -350
        // this.zhujue_tip_node.y = 0

    }
    /**更新模型 */
    updateModule() {
        this.hero_model.source = SummonerUtils.getSummonerSkinPath(); //"model/ZHUJUE_01/ZHUJUE_01";
    }


    addEvents() {
        SummonerSkinModule.Ins.addListener(SummonerModuleEventType.SummonerSkinPutOn, this.updateModule, this);
        this.back_btn.addListener(BtnEventType.OnTouchEnd, this._onBackBtnTouchEndHandler, this);
        this._challenge_btn_1.addListener(BtnEventType.OnTouchEnd, this.btnFunc, this)
        this._btn_help.addListener(BtnEventType.OnTouchEnd, this.onBtnHelpTap, this);

    }

    removeEvents() {
        SummonerSkinModule.Ins.removeListener(SummonerModuleEventType.SummonerSkinPutOn, this.updateModule, this);
        this.back_btn.removeListener(BtnEventType.OnTouchEnd, this._onBackBtnTouchEndHandler, this);
        this._challenge_btn_1.removeListener(BtnEventType.OnTouchEnd, this.btnFunc, this)
        this._btn_help.removeListener(BtnEventType.OnTouchEnd, this.onBtnHelpTap, this);

        this.stopTimer()
        this.stopTime_time()
    }

    onBtnHelpTap() {
        let vo: CommonRulerHelperViewVo = {
            moduleId: MODULE_Common_Enum.AbyssMaze,
            worldPos: this._btn_help.node.convertToWorldSpaceAR(cc.v2(0, 0)),
        }
        UIMgr.Ins.open(CommonRulerHelperView, UILayerType.Tooltip, vo)
    }

    private _onBackBtnTouchEndHandler() {
        CommonModule.Ins.switchMainState(MODULE_Common_Enum.Campaign, true);
        this.close();
    }

    protected onClose(): void {
        this.stopTimer()
        this.stopTime_time()
        super.onClose();
    }

    btnFunc() {
        UIMgr.Ins.open(MineFormationView, UILayerType.View);
        // this.close()
    }

    updateTips() {
        this.stopTimer()
        let a = ['前方迷宫凶险，请务必准备充分再进行挑战！', '当翻开迷宫地块为地雷陷阱时，会造成伤害哦~', '挑战BOSS成功，即可前往下一层探索哦~']
        let index = 0
        this._tips_use.string = i18n(a[index])
        cc.tween(this.zhujue_tip_node)
            .repeatForever(
                cc.tween(this.zhujue_tip_node)
                    .to(0.3, { opacity: 255 })
                    .delay(4)
                    .to(0.3, { opacity: 0 })
                    .call(() => {
                        index++;
                        if (index > a.length - 1) {
                            index = 0
                        }
                        this._tips_use.string = i18n(a[index])
                    })
                    .delay(4))
            .start();

        // this.timer = setInterval(() => {

        // }, 5000)
    }

    updateTime() {
        this.stopTime_time()
        let timeInf = JSON.parse(EntranceTimeLO.get(MODULE_Common_Enum.AbyssMaze).timeConfig)
        let curDate: Date = new Date(TimerManager.Ins.getServerTime(false) * 1000);
        let curDay = curDate.getDay() == 0 ? 7 : curDate.getDay();
        let timeIndex = undefined
        for (let i = 0; i < timeInf.length; i++) {
            let config = timeInf[i]
            if (config[2].includes(curDay)) {
                timeIndex = i
                break
            }
        }
    
        let leftTime = TimerManager.Ins.getLeftTime([24, 0, 0]);
        if (timeIndex != undefined) {
            let curConfig = timeInf[timeIndex]
            let endDay = curConfig[2][curConfig[2].length - 1]
            //整天剩余
            let haveDay = endDay - curDay
            let allTime = leftTime + (haveDay) * 24 * 60 * 60
            this._countdown_lb.string = TimerManager.Ins.getFormatBySecond1(allTime)
            this._tipsTimeOut = setInterval(() => {
                allTime--
                if (allTime <= 0) {
                    this._onBackBtnTouchEndHandler()
                }
                this._countdown_lb.string = TimerManager.Ins.getFormatBySecond1(allTime)
            }, 1000)
        }

    }

    stopTimer() {
        if (this.timer) {
            clearInterval(this.timer);
            this.timer = undefined
            this.zhujue_tip_node.stopAllActions()
        }
    }

    stopTime_time() {
        if (this._tipsTimeOut) {
            clearInterval(this._tipsTimeOut)
            this._tipsTimeOut = undefined
        }
    }







}
