import { MainWayLO } from "../../config/MainWayLO";

/**
 * 工具类
 * @export
 * @class ConfigUtils
 */
export class ConfigUtils
{
  
    static getMainWayConfigByIdAndEntityType(code: number, entityType: number): Array<any> {
        let ret = []
        let store = MainWayLO.store;
        for (let i = 0; i < store.length; i++) {
            let c = store.get(i);
            if ( c && c.code === code && c.entityType === entityType) {
                if (c.way != "")
                    ret = (JSON.parse(c.way))
                break
            }
        }
        return ret
    }
}