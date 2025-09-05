import { List } from "../../../extension/basecore/List";
import { SAutoBuyInfoVO } from "./SAutoBuyInfoVO";
import { SBuyRecordVO } from "./SBuyRecordVO";

export class SShopInfoVO {
    public buyRecords: Array<SBuyRecordVO>//兑换记录
    public count: number; // 剩余免费刷新次数
    public buyCount: number; // 今日已兑换刷新次数
    public lRCD: number; // 上次回复时间
    public autoBuyInfo: SAutoBuyInfoVO; // 记录勾选自动购买的商品id

    public adRefreshTimes: number ;//广告剩余次数
    public adRefreshDt: number //广告剩余时间

    public type: number;	// 手动记录type

    public constructor(params?) {
        this.buyRecords = new Array<SBuyRecordVO>()
        params && this.update(params)
    }

    public update(params) {
        this.count = params.count
        this.buyCount = params.buyCount
        this.lRCD = params.lRCD
        this.adRefreshTimes = params.adRefreshTimes;
        this.adRefreshDt = params.adRefreshDt;

        this.autoBuyInfo = new SAutoBuyInfoVO(params.autoBuyInfo)

        this.buyRecords.splice(0)

        if (params.buyRecords) {
            for (let index = 0; index < params.buyRecords.length; index++) {
                let item = params.buyRecords.get(index);
                this.buyRecords.push(new SBuyRecordVO(item))

            }
        }
    }
}