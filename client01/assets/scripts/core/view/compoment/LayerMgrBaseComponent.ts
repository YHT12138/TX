import { UIMgr } from "../../../core/manager/UIMgr";
import { BaseComponent } from "../../../extension/components/BaseComponent";
import { UIEventType } from "../../../extension/view/types/UIEventType";
import { CommonModule } from "../../../module/common/CommonModule";
import { CommonModuleEventType } from "../../../module/common/types/CommonModuleEventType";

/*
 * @Descripttion:
 * @version:
 * @Author: yf
 * @Date: 2022-05-17 14:53:09
 * @LastEditors: yf
 * @LastEditTime: 2022-11-23 18:02:30
 */
const { ccclass, property } = cc._decorator
@ccclass
export class LayerMgrBaseComponent extends BaseComponent {

    protected _layer: number = 0

    onEnable() {
        UIMgr.Ins.addListener(UIEventType.Open, this.onViewOpen, this)
        UIMgr.Ins.addListener(UIEventType.ViewLoadDone, this.onViewLoadDone, this)
        UIMgr.Ins.addListener(UIEventType.OpenAnimationDone, this.onViewOpenDone, this)
        UIMgr.Ins.addListener(UIEventType.StartCloseAnimation, this.onViewCloseAnimationStart, this)
        UIMgr.Ins.addListener(UIEventType.Close, this.onViewCloseDone, this)

        CommonModule.Ins.addListener(CommonModuleEventType.BeforeRestart, this.onBeforeRestart, this)
    }
    onDisable() {
        UIMgr.Ins.removeListener(UIEventType.Open, this.onViewOpen, this)
        UIMgr.Ins.removeListener(UIEventType.ViewLoadDone, this.onViewLoadDone, this)
        UIMgr.Ins.removeListener(UIEventType.OpenAnimationDone, this.onViewOpenDone, this)
        UIMgr.Ins.removeListener(UIEventType.StartCloseAnimation, this.onViewCloseAnimationStart, this)
        UIMgr.Ins.removeListener(UIEventType.Close, this.onViewCloseDone, this)

        CommonModule.Ins.removeListener(CommonModuleEventType.BeforeRestart, this.onBeforeRestart, this)
    }

    protected onViewOpen(source: UIMgr, args: any[]) {

    }
    protected onViewLoadDone(source: UIMgr, args: any[]) {

    }
    protected onViewOpenDone(source: UIMgr, args: any[]) {

    }
    protected onViewCloseAnimationStart(source: UIMgr, args: any[]) {

    }
    protected onViewCloseDone(source: UIMgr, args: any[]) {

    }
    protected onBeforeRestart(source: CommonModule, args: any[]) {

    }
}
