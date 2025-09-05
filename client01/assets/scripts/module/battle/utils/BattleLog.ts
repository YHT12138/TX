import { BaseLog } from "../../../extension/log/BaseLog";
import { ClassUtils } from "../../../extension/utils/ClassUtils";

/**
 * 
 * chenxia
 * @export
 * @class BattleLog
 */
export class BattleLog extends BaseLog
{
    private static _enable = true;
    private static _ins: BattleLog;
    public static log( target: any, ...args:any[])
    {
        if(this._enable){
            if (this._ins == null) {
                this._ins = new BattleLog();
            }
        }
        this._ins.logModelName = ClassUtils.getClassName(target);
        this._ins.log(...args);
    }

    public static logWarning( target: any, ...args:any[])
    {
        if(this._enable){
            if (this._ins == null) {
                this._ins = new BattleLog();
            }
        }
        this._ins.logModelName = ClassUtils.getClassName(target);
        this._ins.log(...args);
    }

    public static logError( target: any, ...args:any[])
    {
        if(this._enable){
            if (this._ins == null) {
                this._ins = new BattleLog();
            }
        }
        this._ins.logModelName = ClassUtils.getClassName(target);
        this._ins.logError(...args);
    }
}