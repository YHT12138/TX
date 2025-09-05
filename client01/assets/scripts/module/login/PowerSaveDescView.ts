import { PerformType } from "../../core/constant/ClientEnum";
import { SDKMgr } from "../../core/utils/SDKMgr";
import { BaseView } from "../../core/view/compoment/BaseView";
import { RefClass } from "../../extension/basecore/RefDecorator";
import { HangUpModule } from "../hangup/HangUpModule";
import { HangUpModuleEventType } from "../hangup/HangUpModuleEventType";

/*
 * @Descripttion: 
 * @version: 
 * @Author: yf
 * @Date: 2022-08-08 14:38:48
 * @LastEditors: yf
 * @LastEditTime: 2022-08-24 21:33:42
 */
@RefClass
export class PowerSaveDescView extends BaseView {

    private push_now_lb: cc.Label;

    private static readonly PowerSaveFrameRate = 10;
    private static readonly DefaultFrameRate = 60;

    public constructor() {
        super();
        this.skinName = `powerSave/prefabs/view/powerSaveDescView`
        /**忽略刘海屏顶部适配 */
        this.ignoreWidgetTopAdjust = true;
        /**忽略底部适配 */

        this.ignoreWidgetBottomAdjust = true;
        // this.useDefaultAnimation = false;
        // this.isBlockInputEvents = false;

    }

    public init(root: cc.Node) {
        super.init(root);

        this.push_now_lb = this.ResBase.getComponent("push_now_lb", cc.Label);
        // this._masker = this.ResBase.getNode("black_mask");
    }

    /**
     * @description: 一些运行时数据的初始化 会在第一次打开和从缓存中打开时调用
     * @param {*}
     * @return {*}
     */
    public initRunData(args?: any) {
        this.updatePassHandler(null, null);
    }

    protected onOpenAnimationCompleted() {
        cc.game.setFrameRate(PowerSaveDescView.PowerSaveFrameRate);
        super.onOpenAnimationCompleted();
    }

    public addEvents() {
        HangUpModule.Ins.addListener(HangUpModuleEventType.ChallengeInfoUpdate, this.updatePassHandler, this);

        this.root.on(cc.Node.EventType.TOUCH_END, this.onTouch, this);
    }

    public removeEvents() {
        HangUpModule.Ins.removeListener(HangUpModuleEventType.ChallengeInfoUpdate, this.updatePassHandler, this);

        this.root.off(cc.Node.EventType.TOUCH_END, this.onTouch, this);
    }

    private updatePassHandler(target: HangUpModule, args: any[]) {
        if (HangUpModule.Ins.challengeInfo != null) {
            this.push_now_lb.string = i18n`极速推塔中(第${HangUpModule.Ins.challengeInfo.sectionId}关)...`
        } else {
            this.push_now_lb.string = i18n`欢迎回到游戏...`
        }
    }

    private onTouch() {
        this.close();
    }

    /**
     * @description: 关闭窗口
     * @param isDestroy
     */
    public close(isDestroy: boolean = false) {
        cc.game.setFrameRate(SDKMgr.Ins.getPerformConfig(PerformType.FrameRate, PowerSaveDescView.DefaultFrameRate));
        super.close(isDestroy);
    }
}