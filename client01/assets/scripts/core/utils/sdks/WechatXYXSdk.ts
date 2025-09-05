/*
 * @Descripttion:
 * @version:
 * @Author: yf
 * @Date: 2021-11-30 11:43:55
 * @LastEditors: yf
 * @LastEditTime: 2023-08-21 22:03:48
 */

import { AgentConfig } from "../../../AgentConfig"
import { List } from "../../../extension/basecore/List"
import { RefClass } from "../../../extension/basecore/RefDecorator"
import { UILayerType } from "../../../extension/view/types/UILayerType"
import { ActivityModule } from "../../../module/activity/ActivityModule"
import { ICommonTipsDialogData, CommonTipsDialog } from "../../../module/common/view/CommonTipsDialog"
import { PlayerModule } from "../../../module/player/PlayerModule"
import { QrcodePanel } from "../../../module/recharge/component/QrcodePanel"
import { SummonerModule } from "../../../module/summoner/SummonerModule"
import { TaskSubType_Task_Enum } from "../../../proxy/proto/TaskProto"
import { HangUpSubscriberProxy } from "../../../proxy/proxy/HangUpSubscriberProxy"
import { AgentMgr } from "../../agent/AgentMgr"
import { ADV_FUNTION_NAME_TO_NUM, BTN_COLOR, CMD_RESULT, LOGIN_ERROR_STATUS, os2Id, PerformType } from "../../constant/ClientEnum"
import { UIMgr } from "../../manager/UIMgr"
import { PopMgr } from "../../popMessage/PopMgr"
import { SceenRecordMgr } from "../../screen_record/SceenRecordMgr"
import { UserCacheMgr } from "../../userCache/UserCacheMgr"
import { ReportType } from "../enum/ReportTypeEnum"
import { SDKMgr } from "../SDKMgr"
import { SDKMgrEvents } from "../SDKMgrEvents"
import { BaseSDK } from "./BaseSDK"
import { ISDKInterface } from "./SdkInterface"

@RefClass
export class WechatXYXSdk extends BaseSDK implements ISDKInterface {

    private _xyxPlatform: any

    private _loadAdFailTimes = -1

    constructor() {
        super()
        this._xyxPlatform = (<any>window).xyxPlatform
        this._xyxPlatform.callJsFunc = this.callJS.bind(this)
    }

    init(context: any): void {
        super.init(context)
        this._context.jscb("initCB", { "method": "initCB" });
    };

    login() {
        this._xyxPlatform.login((ret: any) => {
            if (ret.isBlockRecharge) {
                SDKMgr.Ins.blockRechargeFromThirdSdk = true
            }
            if (ret.getOrderExt) {
                SDKMgr.Ins.getOrderExt = ret.getOrderExt
            }
            SDKMgr.Ins.jscb("loginCB", {
                errStatus: ret.err == -1 ? LOGIN_ERROR_STATUS.Cancel : LOGIN_ERROR_STATUS.Error,
                err: ret.err,
                errMsg: ret.errMsg,
                s_uid: ret.openid,
                cch_id: ret.cch_id,
                app_id: ret.app_id,
                verify_token: ret.token,
                ext: ret.ext
            })
        })
    };
    switchAccount() {
        PopMgr.Ins.show(i18n("小游戏不支持直接切换账号"))
    };
    purchase(jsonStr: string) {
        let params = JSON.parse(jsonStr)
        //参数见 RechargeMgr: sdkPurchase
        this._xyxPlatform.purchase(params)
    };



    gameReport(data: { type: string, data: any }) {
        this._xyxPlatform.gameReport(data, (ret: any) => {

        })
    };

    share(params: any, cb?: Function) {
        this._xyxPlatform.share(params, (ret: any) => {
            // PopMgr.Ins.addMidMsg("分享成功")
        })
    };
    copyToClipBoard(content: string, cb?: Function) {
        this._xyxPlatform.copyToClipBoard(content, (ret: any) => {
            cb && cb(ret)
        })
    };
    addShortcut(params: any, cb?: Function) {
        this._xyxPlatform.addShortcut(params, (ret: any) => {

        })
    };
    cmd(params: any, cb?: Function) {
        this._xyxPlatform.cmd(params, (ret: any) => {
            cb && cb(ret)
        })
    };

    restart() {
        this._xyxPlatform.restart()
    };
    exitGame(params?: any) {
        let viewData: ICommonTipsDialogData = {
            commonTips: `是否确认退出游戏？`,
            clickBtnClose: true,
            btnStyle: { cancel: { text: '取消', color: BTN_COLOR.PURPLE }, confirm: { text: '确认', color: BTN_COLOR.YELLOW } },
            clickCB: (ret) => {
                if (ret.type == 1) {
                    this._xyxPlatform.exitGame()
                }
            }
        }
        UIMgr.Ins.open(CommonTipsDialog, UILayerType.View, viewData);

    };
    getOsCode() {
        return this._xyxPlatform.getOsCode()
    }

    getDeviceId(): string {
        return '';
    }

    onShow(): void {
        super.onShow()
        AgentConfig.Ins.checkJsVer()
    }

    startWatchError(onErrorCb: (message: string, source: string, lineno: number, colno: number, errorStack: string) => any): void {
        this._xyxPlatform.startWatchError(onErrorCb);
    }

    protected callJS(target: any, args: any[]) {
        let info = args && args[0]
        let type = info && info.type
        switch (type) {
            case "requestSubscribeMessage": {
                let data = info.data
                HangUpSubscriberProxy.Ins.SubscriberRequest({
                    appId: data.appId + "",
                    cchId: data.cchId + "",
                    openId: data.openId + "",
                    templateId: data.templateId + ""
                }, [])
                return
            }
            case "GameClub": {
                let data = info.data
                let subType = info.subType
                switch (subType) {
                    case "enter": {
                        if (info.result == "success") {
                            ActivityModule.Ins.updateGameClubData([[TaskSubType_Task_Enum.ActivityGameCommunitySignIn, 1]])
                        } else {
                            PopMgr.Ins.show(i18n`打开游戏圈失败, ${data.code}:${data.msg}`)
                        }
                        break
                    }
                    case "updateData": {
                        if (info.result == "success") {
                            let params: number[][] = []
                            for (let type in data) {
                                let item = data[type]
                                let key = item.key
                                switch (type) {
                                    case "Enter":
                                        params.push([TaskSubType_Task_Enum.ActivityGameCommunitySignIn, key])
                                        break
                                    case "Time":
                                        params.push([TaskSubType_Task_Enum.ActivityGameCommunitySubscribe, key])
                                        break
                                    case "Like":
                                        params.push([TaskSubType_Task_Enum.ActivityGameCommunityLike, key])
                                        break
                                    case "Publish":
                                        params.push([TaskSubType_Task_Enum.ActivityGameCommunityPost, key])
                                        break
                                    case "Comment":
                                        params.push([TaskSubType_Task_Enum.ActivityGameCommunityComment, key])
                                        break
                                    case "Sidebar":
                                        params.push([TaskSubType_Task_Enum.ActivityOpenSidebar, key])
                                        break
                                }
                            }
                            ActivityModule.Ins.updateGameClubData(params)
                        } else {
                            PopMgr.Ins.show(i18n`游戏圈数据获取失败, ${data.code}:${data.msg}`)
                        }
                        break
                    }
                }
                return
            }
            case "blockPay": {
                //0代表开启支付  1代表屏蔽支付
                //true代表屏蔽
                SDKMgr.Ins.blockRechargeFromThirdSdk = info.result == 1
                return
            }
            case "GameRecorder": {
                let subType = info.data
                switch (subType) {
                    case "start":
                        SceenRecordMgr.Ins.onSDKRecordStartCallBack()
                        break
                    case "stop":
                        SceenRecordMgr.Ins.onSDKRecordFinishCallBack()
                        break
                    case "shareDone":
                        break
                    case "error":
                        SceenRecordMgr.Ins.onSDKRecordErrorCallBack()
                        break
                }

                return
            }

            case "Ads": {
                if (info.result == CMD_RESULT.Success) {
                    let data = info && info.data
                    SDKMgr.Ins.dispatchEvent(SDKMgrEvents.AdWatchDone, data)
                } else {
                    if (info.code == -1) {
                        PopMgr.Ins.show(`看完广告，才能获得奖励哦`)
                    } else {

                        let ignoreCode = [1002, 1003, 1004, -2, 2]
                        if (ignoreCode.indexOf(info.code) >= 0) {
                            PopMgr.Ins.show(`暂无可播放的广告，请稍后再试`)
                            this._loadAdFailTimes++
                            UserCacheMgr.Ins.saveTodayData("WechatXyxAdFail", new List(this._loadAdFailTimes))
                        }
                        else
                            PopMgr.Ins.show(`拉起广告失败:${info.code || 0},${info.err || 0},${info.msg}`)
                    }
                }
                return
            }

            case "purchaseCB": {
                //客户端的回调 不能作为支付成功的依据
                let osCode = SDKMgr.Ins.sdk.getOsCode()
                if (osCode == os2Id[cc.sys.OS_WINDOWS]) {
                    let data = info.data
                    if (data.qrCode && data.platform == "wechat") {
                        UIMgr.Ins.open(QrcodePanel, UILayerType.View, { qrCode: data.qrCode, orderId: data.orderId })
                    } else {
                        console.error("数据错误", data)
                    }
                }
                return
            }

            case "AdReport": {
                //广告打点
                const subType: string = info.subType || ""
                const ad_position: string = info.ad_position || ""
                const ads_type = ADV_FUNTION_NAME_TO_NUM[ad_position] || 0
                switch (subType) {
                    case "RequestAds":
                        SDKMgr.Ins.nodeRecord(ReportType.RequestAds, { ads_type: ads_type })
                        break
                    case "RequestAdsSuccess":
                        SDKMgr.Ins.nodeRecord(ReportType.RequestAdsSuccess, { ads_type: ads_type })
                        break
                    case "RequestAdsFail":
                        SDKMgr.Ins.nodeRecord(ReportType.RequestAdsFail, { ads_type: ads_type })
                        break
                    case "LoadAds":
                        SDKMgr.Ins.nodeRecord(ReportType.LoadAds, { ads_type: ads_type })
                        break
                    case "LoadAdsSuccess":
                        SDKMgr.Ins.nodeRecord(ReportType.LoadAdsSuccess, { ads_type: ads_type })
                        break
                    case "LoadAdsFail":
                        SDKMgr.Ins.nodeRecord(ReportType.LoadAdsFail, { ads_type: ads_type })
                        break
                    case "PlayAds":
                        SDKMgr.Ins.nodeRecord(ReportType.PlayAds, { ads_type: ads_type })
                        break
                    case "PlayAdsFinish":
                        SDKMgr.Ins.nodeRecord(ReportType.PlayAdsFinish, { ads_type: ads_type })
                        break
                }
                return
            }

            case "checkIsAddedToMyMiniProgram": {
                let params: number[][] = []
                let aData = [TaskSubType_Task_Enum.ActivityGameCommunityAddProcedure, 0]
                if (info.result == "success") {
                    if (info.data) {
                        //已添加
                        aData[1] = 1
                        PopMgr.Ins.show('已添加至我的小程序')
                        params.push(aData)
                        ActivityModule.Ins.updateGameClubData(params)
                    } else {
                        PopMgr.Ins.show('未添加')
                    }
                }
                else {
                    PopMgr.Ins.show('获取添加小程序失败')
                }
            }
        }

        super.callJS(target, args)
    }


    vibrateShort() {
        if (this._xyxPlatform.vibrateShort)
            this._xyxPlatform.vibrateShort()
    };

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
        if (this._loadAdFailTimes < 0) {
            let cache: List<number> = UserCacheMgr.Ins.getTodayData("WechatXyxAdFail") || (new List())
            this._loadAdFailTimes = cache.get(0) || 0
        }
        let PlayAdsFailTimes = SDKMgr.Ins.getPerformConfig(PerformType.PlayAdsFailTimes, Number.MAX_SAFE_INTEGER)

        if (this._loadAdFailTimes >= PlayAdsFailTimes) {
            setTimeout(() => {
                this.callJS(this, [{
                    type: "Ads",
                    data: params,
                    result: "success",
                }])
            }, 0);
            return
        }

        let playerInfo = PlayerModule.Ins.playerInfo;
        let level = SummonerModule.Ins.info?.level;
        //这个接口load play一体的
        this._xyxPlatform.loadAd({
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
    };
}