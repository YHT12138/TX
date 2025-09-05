import { UIMgr } from "../../core/manager/UIMgr";
import { BaseView } from "../../core/view/compoment/BaseView";
import { RefClass } from "../../extension/basecore/RefDecorator";
import { TimeMgr } from "../../extension/time/TimeMgr";
import { UILayerType } from "../../extension/view/types/UILayerType";
import { SettingModule } from "../setting/SettingModule";
import { SettingModuleEventType } from "../setting/types/SettingModuleEventType";
import { PowerSaveDescView } from "./PowerSaveDescView";

/*
 * @Descripttion: 
 * @version: 
 * @Author: yf
 * @Date: 2022-08-08 14:38:48
 * @LastEditors: yf
 * @LastEditTime: 2022-08-08 14:48:30
 */
@RefClass
export class PowerSavePanel extends BaseView {

    private _touchTimestamp: number = 0;

    private static PowerSaveIdleTime = 10 * 60;

    public constructor() {
        super()
        this.skinName = `powerSave/prefabs/view/powerSaveView`

        /**忽略刘海屏顶部适配 */
        this.ignoreWidgetTopAdjust = true;
        /**忽略底部适配 */
        this.ignoreWidgetBottomAdjust = true;

        UIMgr.Ins.addCloseExclude(PowerSavePanel);
    }

    public init(root: cc.Node) {
        super.init(root);
        this.isBlockInputEvents = false;

        this._touchTimestamp = TimeMgr.Ins.timestamp;

        this._updatePowerSaveIdleTime()

        TimeMgr.Ins.callLater(0.1, () => {
            if ((<any>this.root)._touchListener)
                (<any>this.root)._touchListener.setSwallowTouches(false);

            TimeMgr.Ins.callInterval(1, this.TimeHandler.bind(this));
        });
    }

    private _maskActive: boolean = false;
    private get maskActive(): boolean {
        return this._maskActive;
    }
    private set maskActive(value: boolean) {
        if (this._maskActive == value) {
            return;
        }

        this._maskActive = value;
        if (this._maskActive) {
            UIMgr.Ins.open(PowerSaveDescView, UILayerType.SideCover);
        } else {
            UIMgr.Ins.close(PowerSaveDescView);
        }
    }


    private _updatePowerSaveIdleTime() {
        PowerSavePanel.PowerSaveIdleTime = SettingModule.Ins.powerSaveIdleTime || 600
    }

    public addEvents() {
        this.root.on(cc.Node.EventType.TOUCH_END, this.onTouch, this);
        SettingModule.Ins.addListener(SettingModuleEventType.PowerSaveIdleTimeUpdate, this._updatePowerSaveIdleTime, this)
    }
    public removeEvents() {
        this.root.off(cc.Node.EventType.TOUCH_END, this.onTouch, this);
        SettingModule.Ins.removeListener(SettingModuleEventType.PowerSaveIdleTimeUpdate, this._updatePowerSaveIdleTime, this)
    }

    private onTouch() {
        this._touchTimestamp = TimeMgr.Ins.timestamp;

        if (this.maskActive) {
            this.maskActive = false;
        }
    }

    private TimeHandler() {
        if (this.maskActive) {
            return;
        }

        if (this._touchTimestamp + PowerSavePanel.PowerSaveIdleTime < TimeMgr.Ins.timestamp) {
            //超时
            this.maskActive = true;
        }
    }
}