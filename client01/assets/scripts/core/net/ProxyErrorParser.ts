import { ErrorCodeLO } from "../../config/ErrorCodeLO";
import { LogMgr } from "../../extension/log/LogMgr";
import { IErrorParser } from "../../extension/proxys/IErrorParser";
import { SocketMgr } from "../../extension/socket/SocketMgr";
import { SocketEventType } from "../../extension/socket/types/SocketEventType";
import { PopMgr } from "../popMessage/PopMgr";

export class ProxyErrorParser implements IErrorParser {
    /**
     * @description: 错误提示
     * @param code
     */
    public error(module:number, cmd:number, code:number) {
        let errorData = ErrorCodeLO.get(code);
        if(errorData){
            if(errorData.showServerMsg > 0){
                PopMgr.Ins.show(errorData.errorStr || "")
            } else {
                LogMgr.logWarning(`服务端返回错误: [module:${SocketMgr.Ins.getModuleName(module)}]  [cmd${cmd}]  [code${code}]`);
            }
        } else{
            LogMgr.logError(`未定义的返回错误: [module:${SocketMgr.Ins.getModuleName(module)}]  [cmd${cmd}]  [code${code}]`);
        }
    }
}