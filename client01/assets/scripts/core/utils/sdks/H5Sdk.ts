/*
 * @Descripttion:
 * @version:
 * @Author: yf
 * @Date: 2021-11-30 11:43:55
 * @LastEditors: yf
 * @LastEditTime: 2023-07-11 11:12:32
 */

import { AgentConfig } from "../../../AgentConfig";
import { RefClass } from "../../../extension/basecore/RefDecorator"
import { NativeCaller } from "../../../extension/native/NativeCaller";
import { NativeCallerEventType } from "../../../extension/native/NativeCallerEventType";
import { PlayerModule } from "../../../module/player/PlayerModule";
import { SummonerModule } from "../../../module/summoner/SummonerModule";
import { AgentMgr } from "../../agent/AgentMgr";
import { CMD_RESULT, os2Id } from "../../constant/ClientEnum";
import { PopMgr } from "../../popMessage/PopMgr";
import { SDKMgr } from "../SDKMgr";
import { SDKMgrEvents } from "../SDKMgrEvents";
import { BaseSDK } from "./BaseSDK"
import { ISDKInterface } from "./SdkInterface"

@RefClass
export class H5Sdk extends BaseSDK implements ISDKInterface {

    private _platform: any
    constructor() {
        super()
        this._platform = (<any>window)._h5_platform
        if (this._platform) {
            this._platform.callJsFunc = this.callJS.bind(this)
        }
    }

    init(context: any): void {
        super.init(context)
        this._context.jscb("initCB", { "method": "initCB" });
        NativeCaller.Ins.addListener(NativeCallerEventType.Received, this.callJS2, this);
    };

    login() {
        this._platform.login((ret: any) => {
            if (ret.isBlockRecharge) {
                SDKMgr.Ins.blockRechargeFromThirdSdk = true
            }
            if (ret.getOrderExt) {
                SDKMgr.Ins.getOrderExt = ret.getOrderExt
            }
            this._context.jscb("loginCB", {
                err: ret.err,
                errMsg: ret.errMsg,
                cch_id: ret.cch_id,
                app_id: ret.app_id,
                s_uid: ret.openid,
                verify_token: ret.token,
                ext: ret.ext
            })
        })
    };

    loginOut() {
        this._platform && this._platform.loginOut && this._platform.loginOut()
    }

    switchAccount() {

    };

    purchase(jsonStr: string) {
        let params = JSON.parse(jsonStr)
        //参数见 RechargeMgr: sdkPurchase
        this._platform && this._platform.purchase(params)
    };



    gameReport(data: { type: string, data: any }) {
        this._platform && this._platform.gameReport(data, (ret: any) => {

        })
    };

    share(params: any, cb?: Function) {
        this._platform && this._platform.share(params, (ret: any) => {
            // PopMgr.Ins.addMidMsg("分享成功")
        })
    };

    copyToClipBoard(content: string, cb?: Function) {
        try {
            let input = document.createElement("input");
            input.readOnly = true;
            input.value = content;
            document.body.appendChild(input);
            input.select();
            input.setSelectionRange(0, input.value.length);
            document.execCommand("Copy");
            document.body.removeChild(input);
            cb && cb(true)
        } catch (e) {
            console.warn(e)
            cb && cb(false)
        }
    };

    addShortcut(params: any, cb?: Function) {

    };

    cmd(params: any, cb?: Function) {
        this._platform && this._platform.cmd(params, (ret: any) => {
            cb && cb(ret)
        })
    };

    restart() {
        location.reload();
    };

    exitGame(params?: any) {
        cc.game.end();
    };

    getOsCode() {
        return os2Id[cc.sys.os]
    }

    protected callJS(target: any, args: any[]) {
        let info = args && args[0]
        let type = info && info.type
        switch (type) {
            case "Ads": {
                if (info.result == CMD_RESULT.Success) {
                    let data = info && info.data
                    SDKMgr.Ins.dispatchEvent(SDKMgrEvents.AdWatchDone, data)
                } else {
                    if (info.code == -1) {
                        PopMgr.Ins.show(`看完广告，才能获得奖励哦`)
                    } else {
                        PopMgr.Ins.show(`拉起广告失败:${info.code || 0},${info.err || 0},${info.msg}`)
                    }
                }
                return
            }
        }

        super.callJS(target, args)
    }

    protected callJS2(target, args: any[]) {
        let jsonStr = args[0];
        let jsonData = JSON.parse(jsonStr);
        let method = jsonData["method"]
        console.log("收到了sdk回调", method, jsonStr);
        this._context.jscb(method, jsonData);
    }


    openURL(url: string): void {
        window.open(url)
    }


    /**
     * @description: 播之前先调load  收到事件后可以play
     */
    loadAds() {
        SDKMgr.Ins.dispatchEvent(SDKMgrEvents.AdLoadDone)
    };
    /**
     * @description:播放广告
     */
    playAds(params: any) {
        if (AgentConfig.Ins.AGENT_CODE == "test") {
            SDKMgr.Ins.dispatchEvent(SDKMgrEvents.AdWatchDone, params)
        } else {
            let playerInfo = PlayerModule.Ins.playerInfo;
            let level = SummonerModule.Ins.info?.level;
            //这个接口load play一体的
            this._platform.loadAd({
                data: params,
                info: {
                    sid: AgentMgr.Ins.selectServer?.area || '',
                    sname: AgentMgr.Ins.selectServer?.s_name || '',
                    role_id: (playerInfo?.playerId || AgentMgr.Ins.loginR?.role?.playerId || 0).toString(),
                    role_name: playerInfo?.name || "",
                    role_level: (level || playerInfo?.level || 0).toString(),
                    app_ext: ""
                }
            })
        }
    };
}