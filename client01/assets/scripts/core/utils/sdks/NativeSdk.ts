/*
 * @Descripttion: 
 * @version: 
 * @Author: yf
 * @Date: 2021-11-30 11:43:55
 * @LastEditors: yf
 * @LastEditTime: 2022-08-18 16:25:39
 */

import { AgentConfig } from "../../../AgentConfig"
import { RefClass } from "../../../extension/basecore/RefDecorator"
import { NativeCaller } from "../../../extension/native/NativeCaller"
import { NativeCallerEventType } from "../../../extension/native/NativeCallerEventType"
import { UILayerType } from "../../../extension/view/types/UILayerType"
import { CommonTipsDialog, ICommonTipsDialogData } from "../../../module/common/view/CommonTipsDialog"
import { BTN_COLOR } from "../../constant/ClientEnum"
import { UIMgr } from "../../manager/UIMgr"
import { ReportType } from "../enum/ReportTypeEnum"
import { BaseSDK } from "./BaseSDK"
import { ISdkContext } from "./ISdkContext"

@RefClass
export class NativeSdk extends BaseSDK {

    init(context: ISdkContext): void {
        super.init(context);
        console.log("初始化NativeSDK");
        NativeCaller.Ins.addListener(NativeCallerEventType.Received, this.callJS, this);
        let msg = {
            "method": "goInit"
        }
        NativeCaller.Ins.call(JSON.stringify(msg));
    }

    login() {
        let msg = {
            "method": "goLogin"
        }
        NativeCaller.Ins.call(JSON.stringify(msg));
    };

    loginOut() {
        let msg = {
            "method": "goLogout"
        }
        NativeCaller.Ins.call(JSON.stringify(msg));
    };

    switchAccount() {
        let msg = {
            "method": "goSwitchUser"
        }
        NativeCaller.Ins.call(JSON.stringify(msg));
    };
    purchase(params: any) {
        //已经转换过了
        NativeCaller.Ins.call(params);
    };


    share(params: any, cb?: Function) {

    };


    openURL(url: string): void {
        let msg = {
            "method": "openURL",
            "url": url
        }
        NativeCaller.Ins.call(JSON.stringify(msg));
    }

    copyToClipBoard(content: string, cb?: Function) {
        let msg = {
            "method": "copyToClipBoard",
            "content": content
        }
        NativeCaller.Ins.call(JSON.stringify(msg));
    };
    gameReport(data: { type: string, data: any }) {
        let msg = undefined;
        if (AgentConfig.Ins.SubPlatform == "cb_ios") {
            msg = {
                "method": "invokeLog",
                "role_name": data.data.role_name,
                "s_name": data.data.s_name,
                "party_name": data.data.party_name,
                "data": data,
            }
        } else {
            msg = {
                "method": "invokeLog",
                "data": data,
            }
        }
        NativeCaller.Ins.call(JSON.stringify(msg));
    };

    addShortcut(params: any, cb?: Function) {

    };

    cmd(params: any, cb?: Function) {
        let msg = {
            "method": "executeCommand",
            "params": params
        }
        NativeCaller.Ins.call(JSON.stringify(msg));
    };

    restart() {
        let msg = {
            "method": "restart"
        }
        NativeCaller.Ins.call(JSON.stringify(msg));
    };

    minGame(params?: any): void {
        let msg = {
            "method": "minGame",
            "params": params
        }
        NativeCaller.Ins.call(JSON.stringify(msg));
    }

    exitGame(params?: any) {
        let viewData: ICommonTipsDialogData = {
            commonTips: `是否确认注销账号，退出游戏？`,
            clickBtnClose: true,
            btnStyle: { cancel: { text: '取消', color: BTN_COLOR.PURPLE }, confirm: { text: '确认', color: BTN_COLOR.YELLOW } },
            clickCB: (ret) => {
                if (ret.type == 1) {
                    let msg = {
                        "method": "onFinallyExitGame"
                    }
                    NativeCaller.Ins.call(JSON.stringify(msg));
                }
            }
        }
        UIMgr.Ins.open(CommonTipsDialog, UILayerType.View, viewData);
    };

    getOsCode() {
        return 5
    }
    // 播放广告
    playAds(params: any) {
        let msg = {
            "method": "playAds",
            "params": params
        }
        NativeCaller.Ins.call(JSON.stringify(msg));
    }


    protected callJS(target, args: any[]) {
        let jsonStr = args[0];
        let jsonData = JSON.parse(jsonStr);
        let method = jsonData["method"]
        console.log("收到了sdk回调", method, jsonStr);
        this._context.jscb(method, jsonData);
    }

}