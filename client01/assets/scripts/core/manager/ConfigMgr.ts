import { ConstLO } from "../../config/ConstLO";
import { PublicBuyCostLO } from "../../config/PublicBuyCostLO";
export class ConfigMgr {
    static publicBuyCostConfig(type?: number, hasBuyNum = 0) {
        if (type) {
            let ret: PublicBuyCostLO = undefined
            let config = PublicBuyCostLO.store;
            for (let i = 0; i < config.length; i++) {
                const item = config.get(i)

                if (item.type === type) {
                    ret = item
                    if (item.num === hasBuyNum + 1) {
                        return ret
                    }
                }
            }
            return ret
        } else {
            return undefined
        }
    }

    public static getConstValue(name: string) {
        let data = ConstLO.get(name);
        if(data.valueType == 0){
            return Number(data.constValue);
        }else{
            return data.constValue;
        }
    }
}