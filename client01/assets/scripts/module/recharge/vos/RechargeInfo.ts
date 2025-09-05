import { HangUpModule } from "../../hangup/HangUpModule";
import { HangUpModuleEventType } from "../../hangup/HangUpModuleEventType";

export class RechargeInfo {
    public count: number = 0;
    public trueRechargeTimes: number = 0;
    public record: any = {};
    public totalMoney: number = 0;

    public update(params: any) {
        this.count = params.count;
        this.trueRechargeTimes = params.trueRechargeTimes;
        this.totalMoney = params.totalMoney;
        this.record = JSON.parse(params.record);

        //有个活动绑定充值次数
        HangUpModule.Ins.dispatchEvent(HangUpModuleEventType.UpdateBtns)
    }

    public clear() {
        this.count = 0;
        this.trueRechargeTimes = 0;
        this.totalMoney = 0;
        this.record = {};
    }
}