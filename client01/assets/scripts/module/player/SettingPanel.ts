/*
 * @Descripttion:
 * @version:
 * @Author: yf
 * @Date: 2022-05-30 22:00:58
 * @LastEditors: yf
 * @LastEditTime: 2023-07-19 11:49:30
 */

import { AgentConfig } from "../../AgentConfig";
import { ConfigParser } from "../../config/ConfigParser";
import { AgentMgr } from "../../core/agent/AgentMgr";
import { PerformType } from "../../core/constant/ClientEnum";
import { UIMgr } from "../../core/manager/UIMgr";
import { PopMgr } from "../../core/popMessage/PopMgr";
import { SDKMgr } from "../../core/utils/SDKMgr";
import { CmdType } from "../../core/utils/sdks/SdkInterface";
import { BasePanel } from "../../core/view/compoment/BasePanel";
import { RefClass } from "../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../extension/components/GameBtn/BtnEventType";
import { GameButton } from "../../extension/game/GameButton";
import { GameSprite } from "../../extension/game/GameSprite";
import { UILayerType } from "../../extension/view/types/UILayerType";
import { CommonModule } from "../common/CommonModule";
import { CommonButtonComponent } from "../common/component/CommonButtonComponent";
import { ComponentEventHandler } from "../common/component/ComponentEventHandler";
import { ComponentEventHandlerEvent } from "../common/types/ComponentEventHandlerEvent";
import { AnnouncementPanelType } from "../common/view/AnnouncementPanel";
import { GMButton } from "../gm/GMButton";
import { NoticeBoardPanel, NoticeContentType } from "../login/NoticeBoardPanel";
import { UserCenterView } from "../login/UserCenterView";
import { SettingModule } from "../setting/SettingModule";
import { SettingModuleEventType } from "../setting/types/SettingModuleEventType";



@RefClass
export class SettingPanel extends BasePanel {
    private _btn_switchAccount: CommonButtonComponent;
    private _btn_privacyAgreement: CommonButtonComponent;
    private _btn_userAgreement: CommonButtonComponent;
    private _btn_cancellation: CommonButtonComponent;
    private _gp_music: GameButton;
    private _gp_sound: GameButton;
    private _gp_shake: GameButton;
    private _btn_close: GameButton;
    private _lb_switchAccount: cc.Label;
    private _btn_announcement: CommonButtonComponent;
    private _toggleContainer: ComponentEventHandler;
    private _lb_privacyAgreement: cc.Label;
    private gp_bottom_button: cc.Node;


    private _powerSaveIdleTimeConfig = [
        {
            time: 10 * 60,
            desc: "10分钟"
        },
        {
            time: 20 * 60,
            desc: "20分钟"
        },
        {
            time: 30 * 60,
            desc: "30分钟"
        },
        {
            time: Number.MAX_SAFE_INTEGER,
            desc: "永不"
        },
    ]
    public constructor() {
        super()
        this.skinName = `player/prefabs/settingPanel`
    }

    public init(root: cc.Node) {
        super.init(root);
        this._btn_switchAccount = this.ResBase.getComponent("btn_switchAccount", CommonButtonComponent);
        this._btn_privacyAgreement = this.ResBase.getComponent("btn_privacyAgreement", CommonButtonComponent);
        this._btn_userAgreement = this.ResBase.getComponent("btn_userAgreement", CommonButtonComponent);
        this._btn_cancellation = this.ResBase.getComponent("btn_cancellation", CommonButtonComponent);
        this._gp_music = this.ResBase.getComponent("gp_music", GameButton);
        this._gp_sound = this.ResBase.getComponent("gp_effect", GameButton);
        this._gp_shake = this.ResBase.getComponent("gp_shake", GameButton);
        this._btn_close = this.ResBase.getComponent("btn_close", GameButton);
        this._lb_switchAccount = this.ResBase.getComponent("lb_switchAccount", cc.Label);
        this._lb_privacyAgreement = this.ResBase.getComponent("lb_privacyAgreement", cc.Label);
        this._btn_announcement = this.ResBase.getComponent("btn_announcement", CommonButtonComponent);

        this._toggleContainer = this.ResBase.getComponent("toggleContainer", ComponentEventHandler);
        this.gp_bottom_button = this.ResBase.getNode("gp_bottom_button");

        let vStr = `[C${AgentConfig.Ins.jsVer}.${AgentConfig.Ins.packageVer}_R${AgentConfig.Ins.resourceVer}_N${ConfigParser.branch}${ConfigParser.version}]\n[S${AgentMgr.Ins.loginGameR.codeVersion}_${AgentMgr.Ins.loginGameR.configVersion}]`

        this.ResBase.getComponent("lb_ver1", cc.Label).string = vStr;

        let channel = SDKMgr.Ins.getPerformConfig(PerformType.UserAndPrivacy, "default")
        let needHide = SDKMgr.Ins.getPerformConfig(PerformType.HideUserAndPrivacyEntrance, 0)
        if (needHide || channel == "") {
            let btn0 = this.gp_bottom_button.children[0];
            if (btn0) {
                btn0.active = false;
            }
            let btn1 = this.gp_bottom_button.children[1];
            if (btn1) {
                btn1.active = false;
            }
        }

    }


    public updateView() {
        this.bgmEnableUpdate(null, null);
        this.soundEnableUpdate(null, null);
        this.shakeEnableUpdate(null, null);
        this.powerSaveIdleTimeUpdate(null, null);

        if (SDKMgr.Ins.getPerformConfig(PerformType.SwitchAccount, 0)) {
            this._btn_switchAccount.node.parent.active = true;
        } else {
            this._btn_switchAccount.node.parent.active = false;
        }
        if (SDKMgr.Ins.getPerformConfig(PerformType.CBiOSLogout, 0) || SDKMgr.Ins.getPerformConfig(PerformType.ExitBtn, 0)) {
            this._btn_cancellation.node.parent.active = true;
        } else {
            this._btn_cancellation.node.parent.active = false;
        }
    }


    onBtnChangeAccountTap() {
        if (SDKMgr.Ins.getPerformConfig(PerformType.SwitchAccount, 0)) {
            SDKMgr.Ins.sdk.switchAccount();
        } else {
            UIMgr.Ins.open(UserCenterView, UILayerType.View);
        }
    }
    onBtnCancelAcctounTap() {
        if (SDKMgr.Ins.getPerformConfig(PerformType.CBiOSLogout, 0)) {
            SDKMgr.Ins.sdk.cmd({
                type: CmdType.CBOpenCancelBtn
            })
        } else if (SDKMgr.Ins.getPerformConfig(PerformType.ExitBtn, 0)) {
            SDKMgr.Ins.sdk.exitGame()
        }
    }
    onBtnprivacyAgreementTap() {
        UIMgr.Ins.open(NoticeBoardPanel, UILayerType.View, { type: NoticeContentType.PrivacyProto })
    }
    onBtnUserAgreementTap() {
        UIMgr.Ins.open(NoticeBoardPanel, UILayerType.View, { type: NoticeContentType.UserProto })
    }
    onBtnMusicTap() {
        SettingModule.Ins.bgmEnable = !SettingModule.Ins.bgmEnable;
    }
    onBtnEffectTap() {
        SettingModule.Ins.soundEnable = !SettingModule.Ins.soundEnable;
    }
    onBtnShakeTap() {
        SettingModule.Ins.shakeEnable = !SettingModule.Ins.shakeEnable;
    }

    onLbPrivacyAgreementTap() {
        if (SDKMgr.Ins.getPerformConfig(PerformType.OpenGM2, 0) == 1) {
            UIMgr.Ins.open(GMButton, UILayerType.GM);
        }
    }

    private bgmEnableUpdate(target: SettingModule, args: any[]) {
        let node = this._gp_music.node
        let imgBg = node.children[0].getComponent(GameSprite)
        let imgIcon = node.children[1].getComponent(GameSprite)
        let lb = node.children[2].getComponent(cc.Label)
        if (SettingModule.Ins.bgmEnable) {
            lb.string = i18n`开`
            imgIcon.node.x = -30;
            imgIcon.node.color = new cc.Color(168, 255, 148);
            lb.node.x = 30;
            imgBg.source = `player/ui/sz_img_anjiandi2.png`
        } else {
            imgBg.source = `player/ui/sz_img_anjiandi.png`
            imgIcon.node.x = 30;
            imgIcon.node.color = cc.Color.WHITE;
            lb.node.x = -30;
            lb.string = i18n`关`;
        }
    }

    private soundEnableUpdate(target: SettingModule, args: any[]) {
        let node = this._gp_sound.node
        let imgBg = node.children[0].getComponent(GameSprite)
        let imgIcon = node.children[1].getComponent(GameSprite)
        let lb = node.children[2].getComponent(cc.Label)
        if (SettingModule.Ins.soundEnable) {
            lb.string = i18n`开`
            imgBg.source = `player/ui/sz_img_anjiandi2.png`;
            imgIcon.node.x = -30;
            imgIcon.node.color = new cc.Color(168, 255, 148);
            lb.node.x = 30;
        } else {
            imgBg.source = `player/ui/sz_img_anjiandi.png`;
            imgIcon.node.x = 30;
            imgIcon.node.color = cc.Color.WHITE;
            lb.node.x = -30;
            lb.string = i18n`关`;
        }
    }

    private shakeEnableUpdate(target: SettingModule, args: any[]) {
        let node = this._gp_shake.node
        let imgBg = node.children[0].getComponent(GameSprite)
        let imgIcon = node.children[1].getComponent(GameSprite)
        let lb = node.children[2].getComponent(cc.Label)
        if (SettingModule.Ins.shakeEnable) {
            lb.string = i18n`开`
            imgIcon.node.x = -30;
            imgIcon.node.color = new cc.Color(168, 255, 148);
            lb.node.x = 30;
            imgBg.source = `player/ui/sz_img_anjiandi2.png`
        } else {
            imgBg.source = `player/ui/sz_img_anjiandi.png`
            imgIcon.node.x = 30;
            imgIcon.node.color = cc.Color.WHITE;
            lb.node.x = -30;
            lb.string = i18n`关`;
        }
    }
    private powerSaveIdleTimeUpdate(target: SettingModule, args: any[]) {
        let time = SettingModule.Ins.powerSaveIdleTime
        let config = this._powerSaveIdleTimeConfig
        let toggleIndex = -1
        config.forEach((c, index) => {
            if (c.time == time)
                toggleIndex = index
        })
        let children = this._toggleContainer.node.children
        let child = children[toggleIndex]
        if (child) {
            let compoment = child.getComponent(cc.Toggle)
            compoment.isChecked = true
        } else {
            //校正成默认值
            SettingModule.Ins.powerSaveIdleTime = config[0].time
        }
    }


    protected addEvents() {
        this._btn_announcement.addListener(BtnEventType.OnTouchTap, this._onBtnAnnouncementTap, this)
        this._btn_privacyAgreement.addListener(BtnEventType.OnTouchTap, this.onBtnprivacyAgreementTap, this)
        this._btn_userAgreement.addListener(BtnEventType.OnTouchTap, this.onBtnUserAgreementTap, this)
        this._btn_switchAccount.addListener(BtnEventType.OnTouchTap, this.onBtnChangeAccountTap, this)
        this._btn_cancellation.addListener(BtnEventType.OnTouchTap, this.onBtnCancelAcctounTap, this)

        this._gp_music.addListener(BtnEventType.OnTouchTap, this.onBtnMusicTap, this)
        this._gp_sound.addListener(BtnEventType.OnTouchTap, this.onBtnEffectTap, this)
        this._gp_shake.addListener(BtnEventType.OnTouchTap, this.onBtnShakeTap, this)
        this._btn_close.addListener(BtnEventType.OnTouchTap, this.close, this)

        SettingModule.Ins.addListener(SettingModuleEventType.BgmEnableUpdate, this.bgmEnableUpdate, this);
        SettingModule.Ins.addListener(SettingModuleEventType.SoundEnableUpdate, this.soundEnableUpdate, this);
        SettingModule.Ins.addListener(SettingModuleEventType.ShakeUpdate, this.shakeEnableUpdate, this);
        SettingModule.Ins.addListener(SettingModuleEventType.PowerSaveIdleTimeUpdate, this.powerSaveIdleTimeUpdate, this);


        this._lb_privacyAgreement.getComponent(GameButton).addListener(BtnEventType.OnTouchTap, this.onLbPrivacyAgreementTap, this);

        this._toggleContainer.addListener(ComponentEventHandlerEvent.Event1, this._onToggleTap, this)
    }

    protected removeEvents() {
        this._btn_announcement.removeListener(BtnEventType.OnTouchTap, this._onBtnAnnouncementTap, this)
        this._btn_privacyAgreement.removeListener(BtnEventType.OnTouchTap, this.onBtnprivacyAgreementTap, this)
        this._btn_userAgreement.removeListener(BtnEventType.OnTouchTap, this.onBtnUserAgreementTap, this)
        this._btn_switchAccount.removeListener(BtnEventType.OnTouchTap, this.onBtnChangeAccountTap, this)
        this._btn_cancellation.removeListener(BtnEventType.OnTouchTap, this.onBtnCancelAcctounTap, this)
        
        this._btn_close.removeListener(BtnEventType.OnTouchTap, this.close, this)
        this._gp_music.removeListener(BtnEventType.OnTouchTap, this.onBtnMusicTap, this)
        this._gp_sound.removeListener(BtnEventType.OnTouchTap, this.onBtnEffectTap, this)
        this._gp_shake.removeListener(BtnEventType.OnTouchTap, this.onBtnShakeTap, this)

        SettingModule.Ins.removeListener(SettingModuleEventType.BgmEnableUpdate, this.bgmEnableUpdate, this);
        SettingModule.Ins.removeListener(SettingModuleEventType.SoundEnableUpdate, this.soundEnableUpdate, this);
        SettingModule.Ins.removeListener(SettingModuleEventType.ShakeUpdate, this.shakeEnableUpdate, this);
        SettingModule.Ins.removeListener(SettingModuleEventType.PowerSaveIdleTimeUpdate, this.powerSaveIdleTimeUpdate, this);
        this._lb_privacyAgreement.getComponent(GameButton).removeListener(BtnEventType.OnTouchTap, this.onLbPrivacyAgreementTap, this);
        this._toggleContainer.removeListener(ComponentEventHandlerEvent.Event1, this._onToggleTap, this)
    }

    private _onToggleTap() {
        let children = this._toggleContainer.node.children
        let toggleIndex = -1
        children.forEach((c, index) => {
            let compoment = c.getComponent(cc.Toggle)
            if (compoment.isChecked) {
                toggleIndex = index
            }
        })
        if (toggleIndex >= 0) {
            let config = this._powerSaveIdleTimeConfig[toggleIndex]
            if (config) {
                let time = config.time
                SettingModule.Ins.powerSaveIdleTime = time
            } else {
                PopMgr.Ins.show(i18n`配置不存在`)
            }
        }
    }

    private _onBtnAnnouncementTap() {
        CommonModule.Ins.getAnnouncementAndOpen(AnnouncementPanelType.Game, false, true)
    }
}
