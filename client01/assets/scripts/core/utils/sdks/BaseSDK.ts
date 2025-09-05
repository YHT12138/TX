import { AudioMgr } from "../../../extension/audio/AudioMgr";
import { NativeCaller } from "../../../extension/native/NativeCaller";
import { os2Id } from "../../constant/ClientEnum";
import { PopMgr } from "../../popMessage/PopMgr";
import { ISdkContext } from "./ISdkContext";
import { ISDKInterface } from "./SdkInterface";

export class BaseSDK implements ISDKInterface {

    protected _context: ISdkContext;
    init(context: ISdkContext): void {
        this._context = context;
    };

    login() { };
    loginOut() { };
    purchase(params: any) { };

    // 审核服用充值
    purchaseSS(itemSDKId: string) {
        let msg = {
            "method": "purchaseSS",
            "itemSDKId": itemSDKId,
        }
        NativeCaller.Ins.call(JSON.stringify(msg));
    };

    gameReport(data: { type: string, data: any }) { };
    share(params: any, cb?: Function) { };
    copyToClipBoard(content: string, cb?: Function) { };
    addShortcut(params: any, cb?: Function) { };
    cmd(params: any, cb?: Function) { };

    openURL(url: string) { };

    switchAccount() { };
    restart() { };  //与切换账号不同 是整个游戏重启
    exitGame(params?: any) { };

    getOsCode() {
        return os2Id[cc.sys.os]
    }

    getDeviceId(): string {
        return 'not_unique';
    }

    onShow() {
    }

    onHide() {

    }

    minGame(params?: any) {

    }

    startWatchError(onErrorCb: (message: string, source: string, lineno: number, colno: number, errorStack: string) => any) {
        window.onerror = function (errorMessage, scriptURI, lineNumber, columnNumber, errorObj) {
            onErrorCb(errorMessage.toString(), scriptURI, lineNumber, columnNumber, errorObj && errorObj.stack && errorObj.stack.toString() || "");
        }
    }

    protected callJS(target: any, args: any[]) {
        let info = args && args[0]
        let type = info && info.type
        switch (type) {
            case "showMsg": {
                let data = info.data
                PopMgr.Ins.show(data || "")
                return
            }
        }
    }

    vibrateShort() {

    };


    loadAds() { };
    playAds(params: any) { };
}