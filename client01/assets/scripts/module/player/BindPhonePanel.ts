/*
 * @Descripttion:
 * @version:
 * @Author: yf
 * @Date: 2022-08-23 15:38:48
 * @LastEditors: yf
 * @LastEditTime: 2023-01-07 14:15:39
 */
import { AgentConfig, HostType } from "../../AgentConfig";
import { BaseItem } from "../../component/ui/item/BaseItem";
import { ScrollerListComponent } from "../../component/ui/list/ScrollerListComponent";
import { ConstLO } from "../../config/ConstLO";
import { AgentMgr } from "../../core/agent/AgentMgr";
import { CMD_RESULT, os2Id, PerformType } from "../../core/constant/ClientEnum";
import { GameHttp } from "../../core/http/GameHttp";
import { TimerManager } from "../../core/manager/TimerManager";
import { UIMgr } from "../../core/manager/UIMgr";
import { PopMgr } from "../../core/popMessage/PopMgr";
import { EncodeUtils } from "../../core/utils/EncodeUtils";
import { SDKMgr } from "../../core/utils/SDKMgr";
import { CmdType } from "../../core/utils/sdks/SdkInterface";
import { BasePanel } from "../../core/view/compoment/BasePanel";
import { Dictionary } from "../../extension/basecore/Dictionary";
import { RefClass } from "../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../extension/components/GameBtn/BtnEventType";
import { SureBindPhoneSuccess_PlayerInfo_C2S } from "../../proxy/proto/PlayerInfoProto";
import { PlayerInfoProxy } from "../../proxy/proxy/PlayerInfoProxy";
import { CommonButtonComponent } from "../common/component/CommonButtonComponent";
import { IEntityData } from "../common/entites/base/IEntityData";
import { PlayerModule } from "./PlayerModule";



@RefClass
export class BindPhonePanel extends BasePanel {
    private _list_rewards: ScrollerListComponent<IEntityData>;
    private _et_phone: cc.EditBox;
    private _btn_sendCode: CommonButtonComponent;
    private _et_code: cc.EditBox;
    private _btn_bind: CommonButtonComponent;
    private _et_name: cc.EditBox;

    static lastSendDt = 0

    private _leftTime = 0
    private _timer
    private _sendCd = 60
    public constructor() {
        super()
        this.skinName = `player/prefabs/bindPhonePanel`
    }

    public init(root: cc.Node) {
        super.init(root);

        this._list_rewards = this.ResBase.getComponent("list_rewards", ScrollerListComponent);
        this._et_phone = this.ResBase.getComponent("et_phone", cc.EditBox);
        this._btn_sendCode = this.ResBase.getComponent("btn_sendCode", CommonButtonComponent);
        this._et_code = this.ResBase.getComponent("et_code", cc.EditBox);
        this._btn_bind = this.ResBase.getComponent("btn_bind", CommonButtonComponent);
        this._et_name = this.ResBase.getComponent("et_name", cc.EditBox);

        this._list_rewards.setItemComponent(BaseItem)
    }

    public initRunData(args?: any): void {
        if (BindPhonePanel.lastSendDt > 0) {
            let serverTime = TimerManager.Ins.getServerTime()
            this._leftTime = this._sendCd - (serverTime - BindPhonePanel.lastSendDt)
            if (this._leftTime > 0) {
                this._btn_sendCode.label.string = i18n`${this._leftTime}秒`
                this._timer = setInterval(this.countDown.bind(this), 1000)
            } else {
                this._btn_sendCode.label.string = i18n`获取验证码`
            }
        } else {
            this._btn_sendCode.label.string = i18n`获取验证码`
        }

        let config = JSON.parse(ConstLO.get(`BindingRewards`).constValue)
        let arr = []
        config.forEach(e => {
            arr.push({
                type: e[0],
                code: e[1],
                num: e[2]
            })
        })
        this._list_rewards.dataProvider = arr
    }

    private countDown() {
        this._leftTime--
        this._btn_sendCode.label.string = i18n`${this._leftTime}秒`
        if (this._leftTime < 0) {
            this._btn_sendCode.label.string = i18n`获取验证码`
            clearInterval(this._timer)
        }
    }


    protected addEvents() {
        this._btn_bind.addListener(BtnEventType.OnTouchTap, this._onBtnBindTap, this)
        this._btn_sendCode.addListener(BtnEventType.OnTouchTap, this._onBtnSendCodeTap, this)

    }


    protected removeEvents() {
        this._btn_bind.removeListener(BtnEventType.OnTouchTap, this._onBtnBindTap, this)
        this._btn_sendCode.removeListener(BtnEventType.OnTouchTap, this._onBtnSendCodeTap, this)

        if (this._timer)
            clearInterval(this._timer)
    }



    private _onBtnSendCodeTap() {
        let mobile = this._et_phone.string
        if (!mobile) {
            PopMgr.Ins.show(i18n`请输入手机号`)
            return
        }
        if (this._leftTime > 0) {
            PopMgr.Ins.show(i18n`发送频繁，请${this._leftTime}秒后再试`)
            return
        }
        let serverTime = TimerManager.Ins.getServerTime()


        if (SDKMgr.Ins.getPerformConfig(PerformType.BindPhoneBySdk, false)) {
            SDKMgr.Ins.sdk.cmd({
                type: CmdType.BindPhoneBySdk,
                subType: "sendCode",
                data: {
                    phone: this._et_phone.string || "",
                }
            }, (ret: any) => {
                if (ret && ret.result == CMD_RESULT.Success) {
                    PopMgr.Ins.show(i18n`验证码发送成功`)
                } else {
                    PopMgr.Ins.show(ret.msg || i18n`未知错误：${ret.code}`)
                }
            })
        } else {
            let args = new Dictionary<string, string>()
            let loginExt = AgentMgr.Ins.loginExtData
            let app_id = loginExt.app_id
            let cch_id = loginExt.cch_id
            let openid = AgentMgr.Ins.account
            args.setValue("action", "mobile_api")
            args.setValue("app_id", app_id)
            args.setValue("cch_id", cch_id)
            args.setValue("openid", openid)
            args.setValue("mobile", mobile)
            args.setValue("tm", serverTime + "")
            GameHttp.get(HostType.ExchangeCode, args, (err: Error, context: string, args?: any[]) => {
                let data = JSON.parse(context)
                if (data.code == 200) {
                    PopMgr.Ins.show(i18n`验证码发送成功`)
                } else {
                    PopMgr.Ins.show(data.msg || i18n`未知错误：${data.code}`)
                }
            })
        }
        BindPhonePanel.lastSendDt = serverTime
    }

    private _onBtnBindTap() {
        let code = this._et_code.string
        if (!code) {
            PopMgr.Ins.show(i18n`请输入验证码`)
            return
        }
        let name = this._et_name.string
        if (!name) {
            PopMgr.Ins.show(i18n`请输入姓名`)
            return
        }
        let args = new Dictionary<string, string>()
        let loginExt = AgentMgr.Ins.loginExtData
        let app_id = loginExt.app_id
        let cch_id = loginExt.cch_id
        let openid = AgentMgr.Ins.account
        args.setValue("action", "mobile_api")
        args.setValue("app_id", app_id)
        args.setValue("cch_id", cch_id)
        args.setValue("openid", openid)
        args.setValue("mobile", this._et_phone.string)
        args.setValue("vcode", code)
        args.setValue("ext", EncodeUtils.encodeBase64(JSON.stringify({
            user_name: this._et_name.string
        })))

        let os = "android"
        if (SDKMgr.Ins.sdk.getOsCode() == os2Id[cc.sys.OS_IOS]) {
            os = "ios"
        }
        args.setValue("os", os)

        let playerId = PlayerModule.Ins.playerInfo.playerId
        let sreverId = AgentMgr.Ins.selectServer?.area || 0
        args.setValue("playerId", playerId + "")
        args.setValue("serverId", sreverId + "")

        if (AgentConfig.Ins.AGENT_CODE == "test" || AgentConfig.Ins.AGENT_CODE == "stable") {
            PopMgr.Ins.show(i18n`绑定成功，即可领取奖励`)
            PlayerModule.Ins.cacheBindPhone = this._et_phone.string;
            PlayerModule.Ins.hasBindPhone = true
            UIMgr.Ins.close(BindPhonePanel)
        } else {
            if (SDKMgr.Ins.getPerformConfig(PerformType.BindPhoneBySdk, false)) {
                SDKMgr.Ins.sdk.cmd({
                    type: CmdType.BindPhoneBySdk,
                    subType: "bind",
                    data: {
                        phone: this._et_phone.string || "",
                        code: code || "",
                    }
                }, (ret: any) => {
                    if (ret && ret.result == CMD_RESULT.Success) {
                        PopMgr.Ins.show(i18n`绑定成功，即可领取奖励`)
                        PlayerModule.Ins.cacheBindPhone = this._et_phone.string;
                        PlayerModule.Ins.hasBindPhone = true
                        UIMgr.Ins.close(BindPhonePanel)
                    } else {
                        PopMgr.Ins.show(ret.msg || i18n`未知错误：${ret.code}`)
                    }
                })
            } else {
                GameHttp.get(HostType.ExchangeCode, args, (err: Error, context: string, args?: any[]) => {
                    let data = JSON.parse(context)
                    if (data.code == 200) {
                        PopMgr.Ins.show(i18n`绑定成功，即可领取奖励`)
                        PlayerModule.Ins.cacheBindPhone = this._et_phone.string;
                        PlayerModule.Ins.hasBindPhone = true
                        UIMgr.Ins.close(BindPhonePanel)
                    } else {
                        PopMgr.Ins.show(data.msg || i18n`未知错误：${data.code}`)
                    }
                })
            }
        }


    }
}
