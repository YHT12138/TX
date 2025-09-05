import { AgentConfig } from "../../AgentConfig";
import { SummonerTitleLO } from "../../config/SummonerTitleLO";
import { AgentMgr } from "../../core/agent/AgentMgr";
import { BTN_ICON_NOTICE_POS, PerformType } from "../../core/constant/ClientEnum";
import { UIMgr } from "../../core/manager/UIMgr";
import { PopMgr } from "../../core/popMessage/PopMgr";
import { NumberFormatUtils } from "../../core/utils/NumberFormatUtils";
import { ResPathUtils } from "../../core/utils/ResPathUtils";
import { SDKMgr } from "../../core/utils/SDKMgr";
import { CmdType } from "../../core/utils/sdks/SdkInterface";
import { UnlockMgr } from "../../core/utils/UnlockMgr";
import { BasePanel } from "../../core/view/compoment/BasePanel";
import { RefClass } from "../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../extension/components/GameBtn/BtnEventType";
import { GameSprite } from "../../extension/game/GameSprite";
import { NativeCaller } from "../../extension/native/NativeCaller";
import { UILayerType } from "../../extension/view/types/UILayerType";
import { MODULE_Common_Enum } from "../../proxy/proto/CommonProto";
import { FriendPetIdentity_Friend_Enum } from "../../proxy/proto/FriendProto";
import { GetPublicPlayerMasterR_PlayerInfo_S2C } from "../../proxy/proto/PlayerInfoProto";
import { PlayerInfoProxy } from "../../proxy/proxy/PlayerInfoProxy";
import { ActView14 } from "../activity/view/ActView14";
import { CommonModule } from "../common/CommonModule";
import { CommonButtonComponent } from "../common/component/CommonButtonComponent";
import { EntityDataLoader } from "../common/entites/EntityDataLoader";
import { CommonModuleEventType } from "../common/types/CommonModuleEventType";
import { AnnouncementPanel, AnnouncementPanelType } from "../common/view/AnnouncementPanel";
import { CommunityWelfareModule } from "../communityWelfare/CommunityWelfareModule";
import { GameLiveSteamEntrance } from "../communityWelfare/view/LiveSteamEntrance";
import { FriendPetModule } from "../friendPet/FriendPetModule";
import { FriendPetRebalPanel } from "../friendPet/views/FriendPetRebalPanel";
import { GuildModule } from "../guild/GuildModule";
import { HangUpModule } from "../hangup/HangUpModule";
import { HeroModule } from "../hero/HeroModule";
import { HeroFormationChangePosItemComp, IHeroFormationChangePosItemCompData } from "../hero/items/HeroFormationChangePosItemComp";
import { KefuPanel } from "../login/KefuPanel";
import { LoginServersPanel } from "../login/LoginServersPanel";
import { UserCenterView } from "../login/UserCenterView";
import { NoticeMgr } from "../notice/NoticeMgr";
import { NoticeType } from "../notice/NoticeType";
import { TittleItemComp } from "../summoner/components/TittleItemComp";
import { SummonerModule } from "../summoner/SummonerModule";
import { BindPhonePanel } from "./BindPhonePanel";
import { ChangeRoleNamePanel } from "./ChangeRoleNamePanel";
import { ModifyAvatarPanel } from "./ModifyAvatarPanel";
import { PlayerHeadDataComponent } from "./PlayerHeadDataComponent";
import { PlayerModule } from "./PlayerModule";
import { SettingPanel } from "./SettingPanel";
import { PlayerModuleEventType } from "./types/PlayerModuleEventType";


@RefClass
export class PlayerInfoPanel extends BasePanel {
    private _lb_name: cc.Label;
    private _playerHead: PlayerHeadDataComponent;
    private _lb_fightCap: cc.Label;
    private _lb_guildName: cc.Label;
    private _lb_riskPass: cc.Label;
    private _lb_id: cc.Label;
    private _lb_server: cc.Label;
    private _formation: HeroFormationChangePosItemComp;
    private _lb_masterName: cc.Label;
    private _img_petBg: GameSprite;
    private _lb_petType: cc.Label;
    private _gp_devote: cc.Node;
    private _lb_devote: cc.Label;
    private _lb_devoteDesc: cc.Label;
    private _btn_conquer: CommonButtonComponent;
    private _playerHead_master: PlayerHeadDataComponent;
    private _masterIdentityImg: cc.Node;
    private _lb_noMaster: cc.Label;
    private _img_devoteIcon: GameSprite;
    private _btn_collect: CommonButtonComponent;
    private _btn_liveSteam: CommonButtonComponent;
    private _tittleParent: cc.Node;
    private _gp_master: cc.Node;



    private _btn_changeAvatar: CommonButtonComponent;
    private _btn_changeName: CommonButtonComponent;
    private _btn_setting: CommonButtonComponent;
    private _btn_giftCode: CommonButtonComponent;
    private _btn_kefu: CommonButtonComponent;
    private _btn_bindPhone: CommonButtonComponent;
    private _btn_community: CommonButtonComponent;
    private _btn_switchServer: CommonButtonComponent;
    private _btn_announce: CommonButtonComponent;
    private _btn_close: CommonButtonComponent;

    private _img_switch: GameSprite;

    private playerId: number

    public constructor() {
        super()
        this.skinName = `player/prefabs/playerInfoPanel`
        this.playerId = PlayerModule.Ins.playerInfo.playerId
    }

    public init(root: cc.Node) {
        super.init(root);
        this._lb_name = this.ResBase.getComponent("lb_name", cc.Label);
        this._gp_master = this.ResBase.getNode("gp_master");
        this._playerHead = this.ResBase.getComponent("playerHead", PlayerHeadDataComponent);
        this._lb_fightCap = this.ResBase.getComponent("lb_fightCap", cc.Label);
        this._lb_guildName = this.ResBase.getComponent("lb_guildName", cc.Label);
        this._lb_riskPass = this.ResBase.getComponent("lb_riskPass", cc.Label);
        this._lb_id = this.ResBase.getComponent("lb_id", cc.Label);
        this._lb_server = this.ResBase.getComponent("lb_server", cc.Label);
        this._formation = this.ResBase.getComponent("formation", HeroFormationChangePosItemComp);
        this._lb_masterName = this.ResBase.getComponent("lb_masterName", cc.Label);
        this._img_petBg = this.ResBase.getComponent("img_petBg", GameSprite);
        this._lb_petType = this.ResBase.getComponent("lb_petType", cc.Label);
        this._gp_devote = this.ResBase.getNode("gp_devote");
        this._lb_devote = this.ResBase.getComponent("lb_devote", cc.Label);
        this._lb_devoteDesc = this.ResBase.getComponent("lb_devoteDesc", cc.Label);
        this._btn_conquer = this.ResBase.getComponent("btn_conquer", CommonButtonComponent);
        this._playerHead_master = this.ResBase.getComponent("playerHead_master", PlayerHeadDataComponent);
        this._lb_noMaster = this.ResBase.getComponent("lb_noMaster", cc.Label);
        this._img_devoteIcon = this.ResBase.getComponent("img_devoteIcon", GameSprite);

        this._btn_changeAvatar = this.ResBase.getComponent("btn_changeAvatar", CommonButtonComponent);
        this._btn_changeName = this.ResBase.getComponent("btn_changeName", CommonButtonComponent);
        this._btn_setting = this.ResBase.getComponent("btn_setting", CommonButtonComponent);
        this._btn_giftCode = this.ResBase.getComponent("btn_giftCode", CommonButtonComponent);
        this._btn_kefu = this.ResBase.getComponent("btn_kefu", CommonButtonComponent);
        this._btn_bindPhone = this.ResBase.getComponent("btn_bindPhone", CommonButtonComponent);
        this._btn_community = this.ResBase.getComponent("btn_community", CommonButtonComponent);

        this._btn_switchServer = this.ResBase.getComponent("btn_switchServer", CommonButtonComponent);
        this._btn_announce = this.ResBase.getComponent("btn_announce", CommonButtonComponent);
        this._btn_close = this.ResBase.getComponent("btn_close", CommonButtonComponent);

        this._img_switch = this.ResBase.getComponent("img_switch", GameSprite);

        this._btn_collect = this.ResBase.getComponent("btn_collect", CommonButtonComponent);
        this._btn_liveSteam = this.ResBase.getComponent("btn_liveSteam", CommonButtonComponent);

        this._tittleParent = this.ResBase.getNode("tittleParent");
        this._masterIdentityImg = this.ResBase.getNode("masterIdentityImg");

        // if (SDKMgr.Ins.getPerformConfig(PerformType.ForUseWxAvatar, false))
        //     this._img_switch.node.active = false

        if (SDKMgr.Ins.getPerformConfig(PerformType.HideCDKExchange, 0))
            this._btn_giftCode.node.active = false;

        let workReward = FriendPetModule.Ins.workReward;
        let workRewardLoader = EntityDataLoader.Ins.getDataLoaderByTypeCode(workReward[0], workReward[1]);
        this._img_devoteIcon.source = workRewardLoader.icon;

        if (SDKMgr.Ins.getPerformConfig(PerformType.CloseAnnouncement, 1) == 1) {
            this._btn_announce.node.active = true;
        } else {
            this._btn_announce.node.active = false;
        }
        if (SDKMgr.Ins.getPerformConfig(PerformType.QQCollect, 0) == 1) {
            this._btn_collect.node.active = true;
            this._btn_collect.label.string = `收藏`
        } else if (SDKMgr.Ins.getPerformConfig(PerformType.TouTiaoCollect, 0) == 1) {
            this._btn_collect.node.active = true;
            this._btn_collect.label.string = `关注`
        } else {
            this._btn_collect.node.active = false;
        }


        if (SDKMgr.Ins.getPerformConfig(PerformType.LiveSteam, 0) == 1) {
            if (SDKMgr.Ins.getPerformConfig(PerformType.LiveSteamEntranceNeedNotice, false)) {
                this._btn_liveSteam.node.active = !!CommunityWelfareModule.Ins.noticeId
            } else {
                this._btn_liveSteam.node.active = true;
            }
        } else {
            this._btn_liveSteam.node.active = false;
        }

        if (SDKMgr.Ins.getPerformConfig(PerformType.HideKefuBtn, 0) == 1) {
            this._btn_kefu.node.active = false;
        } else {
            this._btn_kefu.node.active = true;
        }

        //审核服配置 个人信息
        if (SDKMgr.Ins.getPerformConfig(PerformType.isShenhe, false)) {
            this._btn_community.node.active = false;
            this._btn_kefu.node.active = false;
            this._btn_switchServer.node.active = false;
            this._btn_giftCode.node.active = false;
            this._btn_setting.node.active = false;
            this._btn_announce.node.active = false;
            this._img_switch.node.active = false;
            this._gp_master.active = false;
        }
    }


    public updateView() {
        this.updateBase()
        this._updateFormation()

        PlayerInfoProxy.Ins.GetPublicPlayerMasterRequest({ playerId: this.playerId }, [this.playerId, this.root.uuid])

    }


    onBtnChangeNameTap() {
        UIMgr.Ins.open(ChangeRoleNamePanel, UILayerType.View);
    }

    onBtnSwitchHeadTap() {
        //审核服配置 更换头像
        if (SDKMgr.Ins.getPerformConfig(PerformType.isShenhe, false)) {
           return
        }

        UIMgr.Ins.open(ModifyAvatarPanel, UILayerType.View);
    }

    onBtnSettingTap() {
        UIMgr.Ins.open(SettingPanel, UILayerType.View)
    }

    onBtnChangeAccountTap() {
        if (AgentConfig.Ins.useThirdSystem) {
            SDKMgr.Ins.sdk.switchAccount();
        } else {
            UIMgr.Ins.open(UserCenterView, UILayerType.View);
        }
    }
    onBtnChangeServerTap() {
        UIMgr.Ins.open(LoginServersPanel, UILayerType.View);
    }
    onBtnGiftCodeTap() {
        UIMgr.Ins.open(ActView14, UILayerType.View);
    }


    protected addEvents() {
        this._btn_liveSteam.addListener(BtnEventType.OnTouchTap, this._onBtnLiveteamTap, this)
        this._btn_collect.addListener(BtnEventType.OnTouchTap, this._onBtnCollectTap, this)
        this._btn_announce.addListener(BtnEventType.OnTouchTap, this._onBtnAnnounceTap, this)
        this._btn_close.addListener(BtnEventType.OnTouchTap, this.close, this)
        this._btn_kefu.addListener(BtnEventType.OnTouchTap, this._onBtnKefuTap, this)
        this._btn_bindPhone.addListener(BtnEventType.OnTouchTap, this._onBtnBindPhoneTap, this)
        this._btn_community.addListener(BtnEventType.OnTouchTap, this.onCommunity, this);

        this._btn_changeName.addListener(BtnEventType.OnTouchTap, this.onBtnChangeNameTap, this)
        this._btn_changeAvatar.addListener(BtnEventType.OnTouchTap, this.onBtnSwitchHeadTap, this)
        this._btn_setting.addListener(BtnEventType.OnTouchTap, this.onBtnSettingTap, this)
        this._btn_conquer.addListener(BtnEventType.OnTouchTap, this.onBtnConquerTap, this)
        this._btn_giftCode.addListener(BtnEventType.OnTouchTap, this.onBtnGiftCodeTap, this)

        // this._btn_changeAccount.addListener(BtnEventType.OnTouchTap, this.onBtnChangeAccountTap, this)
        this._btn_switchServer.addListener(BtnEventType.OnTouchTap, this.onBtnChangeServerTap, this)
        PlayerModule.Ins.addListener(PlayerModuleEventType.PlayerInfoUpdate, this.updateView, this)

        PlayerModule.Ins.addListener(PlayerModuleEventType.onGetPublicPlayerMasterInfoR, this.onGetPublicPlayerMasterInfoR, this);
        PlayerModule.Ins.addListener(PlayerModuleEventType.frameChange, this._updateFrame, this);

        NoticeMgr.Ins.addNoticeListener(NoticeType.PLAYER_AVATAR, this._playerHead.node, { x: 40, y: 40, scale: 0.6 })
        NoticeMgr.Ins.addNoticeListener(NoticeType.LIVE_STEAM_ENTRANCE, this._btn_liveSteam.node, BTN_ICON_NOTICE_POS)
        NoticeMgr.Ins.addNoticeListener(NoticeType.TouTiaoCollect, this._btn_collect.node, BTN_ICON_NOTICE_POS)


        NoticeMgr.Ins.addNoticeListener(NoticeType.BindPhone1, this._btn_bindPhone.node, { x: 40, y: 25, scale: 0.6 })

    }

    protected removeEvents() {
        this._btn_liveSteam.removeListener(BtnEventType.OnTouchTap, this._onBtnLiveteamTap, this)
        this._btn_collect.removeListener(BtnEventType.OnTouchTap, this._onBtnCollectTap, this)
        this._btn_announce.removeListener(BtnEventType.OnTouchTap, this._onBtnAnnounceTap, this)
        this._btn_close.removeListener(BtnEventType.OnTouchTap, this.close, this)
        this._btn_kefu.removeListener(BtnEventType.OnTouchTap, this._onBtnKefuTap, this)
        this._btn_bindPhone.removeListener(BtnEventType.OnTouchTap, this._onBtnBindPhoneTap, this)
        this._btn_community.removeListener(BtnEventType.OnTouchTap, this.onCommunity, this);


        this._btn_changeName.removeListener(BtnEventType.OnTouchTap, this.onBtnChangeNameTap, this)
        this._btn_changeAvatar.removeListener(BtnEventType.OnTouchTap, this.onBtnSwitchHeadTap, this)
        this._btn_setting.removeListener(BtnEventType.OnTouchTap, this.onBtnSettingTap, this)
        this._btn_conquer.removeListener(BtnEventType.OnTouchTap, this.onBtnConquerTap, this)
        this._btn_giftCode.removeListener(BtnEventType.OnTouchTap, this.onBtnGiftCodeTap, this)

        // this._btn_changeAccount.removeListener(BtnEventType.OnTouchTap, this.onBtnChangeAccountTap, this)
        this._btn_switchServer.removeListener(BtnEventType.OnTouchTap, this.onBtnChangeServerTap, this)
        PlayerModule.Ins.removeListener(PlayerModuleEventType.PlayerInfoUpdate, this.updateView, this)

        PlayerModule.Ins.removeListener(PlayerModuleEventType.onGetPublicPlayerMasterInfoR, this.onGetPublicPlayerMasterInfoR, this);


        PlayerModule.Ins.removeListener(PlayerModuleEventType.frameChange, this._updateFrame, this);
        NoticeMgr.Ins.removeNoticeListener(NoticeType.PLAYER_AVATAR)
        NoticeMgr.Ins.removeNoticeListener(NoticeType.LIVE_STEAM_ENTRANCE)
        NoticeMgr.Ins.removeNoticeListener(NoticeType.TouTiaoCollect)
        NoticeMgr.Ins.removeNoticeListener(NoticeType.BindPhone1)

    }

    private _updateFrame() {
        let data = PlayerModule.Ins.playerInfo
        this._playerHead.data = { baseInfo: data }

    }

    public onGetPublicPlayerMasterInfoR(source: PlayerModule, args: any[]) {
        if (this.playerId && this.root && this.root.active) {
            let info: GetPublicPlayerMasterR_PlayerInfo_S2C = args[0];
            let playerId = args[1]
            let uuid = args[2]
            if (playerId == this.playerId && uuid == this.root.uuid) {
                this.updateMaster(info)
            }
        }
    }

    public updateBase() {
        let data = PlayerModule.Ins.playerInfo
        let guild = GuildModule.Ins.playerGuildDetail?.guild
        let maxRiskLayer = HangUpModule.Ins.challengeInfo.sectionId

        this._playerHead.data = { baseInfo: data }
        this._lb_name.string = data.name
        this._lb_fightCap.string = NumberFormatUtils.formatNumStyle1(data.fightCap)
        this._lb_guildName.string = guild?.name || i18n("未加入蝶屋")
        this._lb_riskPass.string = maxRiskLayer + i18n("关")
        this._lb_id.string = data.playerId + ""
        this._lb_server.string = AgentMgr.Ins.serverName

        if (SDKMgr.Ins.getPerformConfig(PerformType.BindPhone, 0) == 1 && PlayerModule.Ins.hasBindPhoneQualification) {
            this._btn_bindPhone.node.active = true;
        } else {
            this._btn_bindPhone.node.active = false;
        }
        let titleCode = SummonerModule.Ins.info.titleCode

        if (titleCode) {
            let config = SummonerTitleLO.get(titleCode)
            if (config) {
                this._tittleParent.active = true
                this._tittleParent.scale = 0.55
                this._tittleParent.setPosition(-225 - 10, 100)
                this._tittleParent.children[0].getComponent(TittleItemComp).setConfig(config)

            }
            else {
                this._tittleParent.active = false
            }
        }
        else {
            this._tittleParent.active = false
        }

    }

    private _updateFormation(): void {
        let formationData: IHeroFormationChangePosItemCompData;

        formationData = {
            uuid2PosMap: HeroModule.Ins.getUuid2BattlePosMap(),
        }

        this._formation.setData(formationData);
    }

    private _onBtnBindPhoneTap() {
        UIMgr.Ins.open(BindPhonePanel, UILayerType.View);
    }

    private onCommunity() {
		cc.sys.openURL(SDKMgr.Ins.getPerformConfig(PerformType.GameBBSUrl, ""));
	}

    public updateMaster(info: GetPublicPlayerMasterR_PlayerInfo_S2C) {
        if (!info) return;

        if (info.identity == FriendPetIdentity_Friend_Enum.Pet) {
            // 有主人
            let masterInfo = info.publicPlayer.baseInfo;
            this._lb_noMaster.node.active = false;
            this._lb_masterName.node.parent.active = true;
            this._btn_conquer.node.active = true;
            this._masterIdentityImg.active = false;
            this._lb_masterName.string = masterInfo.name;

            this._lb_petType.string = i18n`主人`;
            this._img_petBg.source = `friend/ui/hy_img_zhuren.png`;

            this._playerHead_master.data = { baseInfo: masterInfo };
            this._lb_devote.string = NumberFormatUtils.formatNumStyle1(info.gives?.get(0)?.num ?? 0);
        } else {
            //没主人
            this._lb_noMaster.node.active = true;
            this._lb_masterName.node.parent.active = false;
            this._masterIdentityImg.active = false;
            this._btn_conquer.node.active = false;
        }
    }

    onBtnConquerTap() {
        if (FriendPetModule.Ins.master) {
            UIMgr.Ins.open(FriendPetRebalPanel, UILayerType.View);
        }
        this.close();
    }


    private _onBtnKefuTap() {
        if (SDKMgr.Ins.getPerformConfig(PerformType.KefuInfoSwitch, 0)) {
            UIMgr.Ins.open(KefuPanel, UILayerType.View)
        } else if (SDKMgr.Ins.getPerformConfig(PerformType.KefuInfoSwitch2, 0)) {
            SDKMgr.Ins.sdk.cmd({
                type: "kefu",
            })
        } else if (SDKMgr.Ins.getPerformConfig(PerformType.KefuInfoSwitch3, 0)) {
            SDKMgr.Ins.sdk.cmd({
                type: "kefu3",
            })
        } else {
            if (SDKMgr.Ins.getPerformConfig(PerformType.CBKefu, 0)) {
                let msg = {
                    "method": "kefu"
                }
                NativeCaller.Ins.call(JSON.stringify(msg));
            } else {
                PopMgr.Ins.show(i18n`敬请期待`)
            }
        }
    }


    private _onBtnAnnounceTap() {
        if (UnlockMgr.Ins.checkPass(MODULE_Common_Enum.Notice, true).allow)
            CommonModule.Ins.getAnnouncementAndOpen(AnnouncementPanelType.Game, false, true)
    }


    private _onBtnCollectTap() {
        if (SDKMgr.Ins.getPerformConfig(PerformType.QQCollect, 0) == 1) {
            SDKMgr.Ins.sdk.cmd({
                type: CmdType.SaveAppToDesktop
            })
            SDKMgr.Ins.sdk.cmd({
                type: CmdType.ApplyAddToMyApps
            })
            SDKMgr.Ins.sdk.cmd({
                type: CmdType.AddRecentColorSign
            })
        } else if (SDKMgr.Ins.getPerformConfig(PerformType.TouTiao, 0) == 1) {
            SDKMgr.Ins.sdk.cmd({
                type: CmdType.Collect,
                subType: "attention"
            }, () => {
                NoticeMgr.Ins.updateNotice(NoticeType.TouTiaoCollect)
            })
        }

    }

    private _onBtnLiveteamTap() {
        UIMgr.Ins.open(GameLiveSteamEntrance, UILayerType.View);
    }
}
