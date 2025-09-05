/*
 * @Descripttion: 兑换码活动
 * @version: 
 * @Author: yf
 * @Date: 2021-10-19 11:38:43
 * @LastEditors: yf
 * @LastEditTime: 2022-06-17 15:34:53
 */

import { HostType } from "../../../AgentConfig";
import { AgentMgr } from "../../../core/agent/AgentMgr";
import { GameHttp } from "../../../core/http/GameHttp";
import { PopMgr } from "../../../core/popMessage/PopMgr";
import { BasePanel } from "../../../core/view/compoment/BasePanel";
import { Dictionary } from "../../../extension/basecore/Dictionary";
import { RefClass } from "../../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../../extension/components/GameBtn/BtnEventType";
import { CommonButtonComponent } from "../../common/component/CommonButtonComponent";
import { PlayerModule } from "../../player/PlayerModule";
import { ActivityBaseView } from "../base/ActivityBaseView";


@RefClass
export class ActView14 extends BasePanel {
    private _btn_ope: CommonButtonComponent;
    private _editBox: cc.EditBox;

    private lockTimer
    public constructor() {
        super()
        this.skinName = `activity/prefabs/views/ActView14`
    }

    init(root: cc.Node) {
        super.init(root)
        this._btn_ope = this.ResBase.getComponent("btn_ope", CommonButtonComponent);
        this._editBox = this.ResBase.getComponent("editBox", cc.EditBox);
    }

    private _unlockBtn() {
        clearTimeout(this.lockTimer)
        this.lockTimer = null
    }

    private _lockBtn() {
        if (this.lockTimer) clearTimeout(this.lockTimer)
        this.lockTimer = setTimeout(() => {
            this.lockTimer = 0
        }, 5000)
    }

    addEvents() {
        super.addEvents()
        this._btn_ope.addListener(BtnEventType.OnTouchTap, this.onbtnTap, this)
    }

    removeEvents() {
        super.removeEvents()
        this._unlockBtn()
        this._btn_ope.removeListener(BtnEventType.OnTouchTap, this.onbtnTap, this)
    }


    onbtnTap() {
        if (this.lockTimer) {
            PopMgr.Ins.show(i18n`请求中，请稍后再试`)
            return
        }
        if (this._editBox.string === "") {
            PopMgr.Ins.show(i18n`请输入内容`)
        } else {
            this._lockBtn()
            let input = this._editBox.string.replace(" ", "")
            let args = new Dictionary<string, string>()
            args.setValue("action", "get_code")
            args.setValue("player_id", PlayerModule.Ins.playerInfo.playerId + "")
            args.setValue("code_id", input)
            args.setValue("platform", AgentMgr.Ins.platform)
            args.setValue("area", AgentMgr.Ins.selectServer.s_id + "")
            GameHttp.get(HostType.ExchangeCode, args, (err, jsonStr) => {
                let data = JSON.parse(jsonStr)
                if (data.success === 1) {
                    PopMgr.Ins.show(i18n`兑换成功`)
                } else {
                    PopMgr.Ins.show(data.msg)
                }
                this._editBox.string = ""
            })
        }

    }



}