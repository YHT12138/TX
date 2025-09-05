import { SummonerTitleLO } from "../../config/SummonerTitleLO";
import { AgentMgr } from "../../core/agent/AgentMgr";
import { UIMgr } from "../../core/manager/UIMgr";
import { PopMgr } from "../../core/popMessage/PopMgr";
import { NumberFormatUtils } from "../../core/utils/NumberFormatUtils";
import { ResPathUtils } from "../../core/utils/ResPathUtils";
import { UnlockMgr } from "../../core/utils/UnlockMgr";
import { BasePanel } from "../../core/view/compoment/BasePanel";
import { RefClass } from "../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../extension/components/GameBtn/BtnEventType";
import { GameButton } from "../../extension/game/GameButton";
import { GameSprite } from "../../extension/game/GameSprite";
import { UILayerType } from "../../extension/view/types/UILayerType";
import { MODULE_Common_Enum } from "../../proxy/proto/CommonProto";
import { FriendPetIdentity_Friend_Enum } from "../../proxy/proto/FriendProto";
import { GetPublicPlayerMasterR_PlayerInfo_S2C, PublicPlayerInfo_PlayerInfo_S2C } from "../../proxy/proto/PlayerInfoProto";
import { BattleProxy } from "../../proxy/proxy/BattleProxy";
import { FriendProxy } from "../../proxy/proxy/FriendProxy";
import { MailProxy } from "../../proxy/proxy/MailProxy";
import { PlayerInfoProxy } from "../../proxy/proxy/PlayerInfoProxy";
import { CommonButtonComponent } from "../common/component/CommonButtonComponent";
import { EntityDataLoader } from "../common/entites/EntityDataLoader";
import { CommonHeroInfoDetailView } from "../common/view/CommonHeroInfoDetailView";
import { CommonTipsDialog } from "../common/view/CommonTipsDialog";
import { FriendModule } from "../friend/FriendModule";
import { FriendPetModule } from "../friendPet/FriendPetModule";
import { FriendPetUtil } from "../friendPet/utils/FriendPetUtil";
import { FriendPetChallengePanel, IFriendPetChallengePanelData } from "../friendPet/views/FriendPetChallengePanel";
import { FriendPetRebalPanel } from "../friendPet/views/FriendPetRebalPanel";
import { GuildModule } from "../guild/GuildModule";
import { HeroFormationChangePosItemComp, IFormationHeroInfo } from "../hero/items/HeroFormationChangePosItemComp";
import { MailModule } from "../mail/MailModule";
import { EmailEventType } from "../mail/types/EmailEventType";
import { MailPrivateSendPanel } from "../mail/view/MailPrivateSendPanel";
import { TittleItemComp } from "../summoner/components/TittleItemComp";
import { PlayerHeadDataComponent } from "./PlayerHeadDataComponent";
import { PlayerModule } from "./PlayerModule";
import { PlayerModuleEventType } from "./types/PlayerModuleEventType";

@RefClass
export class OtherPlayerInfoPanel extends BasePanel {
    private _lb_name: cc.Label;
    private _playerHead: PlayerHeadDataComponent;
    private _lb_fightCap: cc.Label;
    private _lb_guildName: cc.Label;
    private _lb_riskPass: cc.Label;
    private _lb_id: cc.Label;
    private _btn_chat: CommonButtonComponent;
    private _btn_fight: CommonButtonComponent;
    private _btn_friend: CommonButtonComponent;
    private _img_btn_friend: GameSprite;
    private _lb_server: cc.Label;
    private _formation: HeroFormationChangePosItemComp;
    private _lb_masterName: cc.Label;
    private _img_devoteIcon: GameSprite;
    private _lb_devote: cc.Label;
    private _lb_devoteDesc: cc.Label;
    private _btn_conquer: CommonButtonComponent;
    private _playerHead_master: PlayerHeadDataComponent;
    private _lb_noMaster: cc.Label;
    private _btn_close: CommonButtonComponent;
    private _btn_black: CommonButtonComponent;
    private _img_btn_black: GameSprite;
    private _gp_formationTouch: cc.Node;
    private _masterIdentityImg: cc.Node;

    private _tittleParent: cc.Node;


    private baseData: PublicPlayerInfo_PlayerInfo_S2C
    private playerId: number
    private blockArrest: boolean
    private blockArrestTips: string

    private _canArrest: boolean;
    private _heroTapFunc = []
    public constructor() {
        super()
        this.skinName = `player/prefabs/otherPlayerInfoPanel`
    }

    public init(root: cc.Node) {
        super.init(root);
        this._lb_name = this.ResBase.getComponent("lb_name", cc.Label);
        this._playerHead = this.ResBase.getComponent("playerHead", PlayerHeadDataComponent);
        this._lb_fightCap = this.ResBase.getComponent("lb_fightCap", cc.Label);
        this._lb_guildName = this.ResBase.getComponent("lb_guildName", cc.Label);
        this._lb_riskPass = this.ResBase.getComponent("lb_riskPass", cc.Label);
        this._lb_id = this.ResBase.getComponent("lb_id", cc.Label);
        this._btn_chat = this.ResBase.getComponent("btn_chat", CommonButtonComponent);
        this._btn_fight = this.ResBase.getComponent("btn_fight", CommonButtonComponent);
        this._btn_friend = this.ResBase.getComponent("btn_friend", CommonButtonComponent);
        this._img_btn_friend = this.ResBase.getComponent("img_btn_friend", GameSprite);
        this._lb_server = this.ResBase.getComponent("lb_server", cc.Label);
        this._formation = this.ResBase.getComponent("formation", HeroFormationChangePosItemComp);
        this._lb_masterName = this.ResBase.getComponent("lb_masterName", cc.Label);
        this._img_devoteIcon = this.ResBase.getComponent("img_devoteIcon", GameSprite);
        this._lb_devote = this.ResBase.getComponent("lb_devote", cc.Label);
        this._lb_devoteDesc = this.ResBase.getComponent("lb_devoteDesc", cc.Label);
        this._btn_conquer = this.ResBase.getComponent("btn_conquer", CommonButtonComponent);
        this._playerHead_master = this.ResBase.getComponent("playerHead_master", PlayerHeadDataComponent);
        this._lb_noMaster = this.ResBase.getComponent("lb_noMaster", cc.Label);
        this._btn_close = this.ResBase.getComponent("btn_close", CommonButtonComponent);
        this._btn_black = this.ResBase.getComponent("btn_black", CommonButtonComponent);
        this._img_btn_black = this.ResBase.getComponent("img_btn_black", GameSprite);
        this._gp_formationTouch = this.ResBase.getNode("gp_formationTouch");

        this._tittleParent = this.ResBase.getNode("tittleParent");
        this._masterIdentityImg = this.ResBase.getNode("masterIdentityImg");


        let workReward = FriendPetModule.Ins.workReward;
        let workRewardLoader = EntityDataLoader.Ins.getDataLoaderByTypeCode(workReward[0], workReward[1]);
        this._img_devoteIcon.source = workRewardLoader.icon;
    }

    public updateView(arg: { playerId: number, blockArrest: boolean, blockArrestTips: string }) {
        //没有操作会刷新这个界面 等addEvent之后再去拉数据
        this.playerId = arg?.playerId;
        this.blockArrest = arg?.blockArrest;
        this.blockArrestTips = arg?.blockArrestTips;
        if (!this.playerId) return;

        if (UnlockMgr.Ins.checkPass(MODULE_Common_Enum.PersonalMail, false).allow) {
            this._btn_chat.node.active = true
        } else {
            this._btn_chat.node.active = false
        }
    }


    private updateByPlayerId(playerId: number) {
        if (!playerId) return;

        // 仆从功能解锁后才可抓捕
        this._canArrest = false;
        PlayerModule.Ins.getPublicPlayerData(playerId, 0, 60, this.root.uuid)
        PlayerInfoProxy.Ins.GetPublicPlayerMasterRequest({ playerId: playerId }, [playerId, this.root.uuid])
    }

    public updateBase(data: PublicPlayerInfo_PlayerInfo_S2C) {
        this.baseData = data;
        this._canArrest = FriendPetUtil.isFriendPetOpen(data);

        this._playerHead.data = data
        this._lb_name.string = data.baseInfo.name
        this._lb_fightCap.string = NumberFormatUtils.formatNumStyle1(data.baseInfo.fightCap)
        this._lb_riskPass.string = data.baseInfo.riskLayer + i18n("关")
        this._lb_id.string = data.baseInfo.playerId + ""
        if (PlayerModule.Ins.isRobot(data.baseInfo.playerId)) {
            this._lb_server.string = AgentMgr.Ins.serverName
            if (GuildModule.Ins.getMemberByPlayerId(data.baseInfo.playerId)) {
                let guild = GuildModule.Ins.playerGuildDetail?.guild
                this._lb_guildName.string = guild?.name || i18n("未加入蝶屋")
            } else {
                this._lb_guildName.string = data.baseInfo.guild?.name || i18n("未加入蝶屋")
            }
        } else {
            this._lb_guildName.string = data.baseInfo.guild?.name || i18n("未加入蝶屋")
            this._lb_server.string = data.baseInfo.serverName
        }


        let id = this.baseData.baseInfo.playerId
        let friend = FriendModule.Ins.getFriend(id)
        if (friend) {
            this._btn_friend.label.string = i18n("删好友")
            this._img_btn_friend.source = `resources/ui/common/entry_icon/common_btn_shanhaoyou`
        } else {
            // let inInBlack = FriendModule.Ins.isInBlackList(id)
            // if (inInBlack) {
            //     this._btn_friend.label.string = "加好友"
            //     this._img_btn_friend.source = `resources/ui/common/entry_icon/common_btn_jiahaoyou`
            // } else {
            this._btn_friend.label.string = i18n("加好友")
            this._img_btn_friend.source = `resources/ui/common/entry_icon/common_btn_jiahaoyou`
            // }
        }

        let map: { [uuid: string]: number } = {}
        this.baseData.heroList?.forEach(e => {
            map[e.uuid] = e.pos
        })
        this._formation.setData({
            /**uuid和出战位置映射表 */
            uuid2PosMap: map,
            /**根据uuid获取英雄信息函数，默认取英雄值 */
            getHeroInfoFunc: (uuid: string) => {
                let ret: IFormationHeroInfo
                this.baseData.heroList?.forEach(e => {
                    if (e.uuid == uuid)
                        ret = {
                            code: e.code,
                            level: e.level,
                            sectionLevel: e.sectionLevel,
                            dermaCode: e.dermaCode,
                            transformLevel: e.transformLevel,
                            profession: e?.profession
                        }
                })
                return ret
            },
        })
        if (data.baseInfo.titleCode) {
            let config = SummonerTitleLO.get(data.baseInfo.titleCode)
            if (config) {
                this._tittleParent.active = true
                this._tittleParent.scale = 0.55
                this._tittleParent.setPosition(-209 - 10, 100)
                this._tittleParent.children[0].getComponent(TittleItemComp).setConfig(config)

            }
            else {
                this._tittleParent.active = false
            }
        }
        else {
            this._tittleParent.active = false
        }

        this._updateBlack()
    }

    private _updateBlack() {
        if (UnlockMgr.Ins.checkPass(MODULE_Common_Enum.PersonalMail, false).allow) {
            this._btn_black.node.active = true
            let id = this.baseData.baseInfo.playerId
            let isInBlackList = MailModule.Ins.isInBlackList(id)
            if (isInBlackList) {
                this._btn_black.label.string = i18n("解除")
                this._img_btn_black.source = `resources/ui/common/entry_icon/common_btn_lahei`
                this._btn_black.getComponent(GameSprite).source = `resources/ui/common/entry_icon/common_icon_rukouk2.png`
            } else {
                this._btn_black.label.string = i18n("拉黑")
                this._img_btn_black.source = `resources/ui/common/entry_icon/common_btn_lahei`
                this._btn_black.getComponent(GameSprite).source = `resources/ui/common/entry_icon/common_icon_rukouk.png`
            }
        } else {
            this._btn_black.node.active = false
        }

    }

    public updateMaster(info: GetPublicPlayerMasterR_PlayerInfo_S2C) {
        if (!info) return;

        if (info.identity == FriendPetIdentity_Friend_Enum.Pet) {
            // 有主人
            let id = info.publicPlayer?.baseInfo?.playerId || 0;
            let isMyPet = id == PlayerModule.Ins.playerInfo.playerId

            let masterInfo = info.publicPlayer.baseInfo;
            this._lb_noMaster.node.active = false;
            this._lb_masterName.node.parent.active = true;
            this._masterIdentityImg.active = false;
            this._btn_conquer.node.active = !isMyPet;
            this._lb_masterName.string = masterInfo.name;

            // this._lb_petType.string = `主人`;
            // this._img_petBg.source = `friend/ui/hy_img_zhuren.png`;

            this._playerHead_master.data = { baseInfo: masterInfo };
            this._lb_devote.string = NumberFormatUtils.formatNumStyle1(info.gives?.get(0)?.num ?? 0);
        } else {
            //没主人
            this._lb_noMaster.node.active = true;
            this._lb_masterName.node.parent.active = false;
            this._btn_conquer.node.active = true;
            this._masterIdentityImg.active = false;
        }
    }

    onBtnChatTap() {
        let id = this.baseData.baseInfo.playerId
        let isInBlackList = MailModule.Ins.isInBlackList(id)
        if (isInBlackList) {
            PopMgr.Ins.show(i18n`对方在你的黑名单中`)
            return
        }


        UIMgr.Ins.open(MailPrivateSendPanel, UILayerType.View, {
            info: this.baseData.baseInfo
        })
    }


    onBtnFriendTap() {
        let id = this.baseData.baseInfo.playerId
        let friend = FriendModule.Ins.getFriend(id)
        if (friend) {
            let params = {
                clickCB: (ret: { type: number }) => {
                    if (ret && ret.type) {
                        FriendProxy.Ins.DelFriendRequest({ friendId: id }, [])
                    }
                },
                commonTips: i18n`确定删除好友${this.baseData.baseInfo.name}?`,
            }
            UIMgr.Ins.open(CommonTipsDialog, UILayerType.View, params);
        } else {
            FriendProxy.Ins.AddFriendRequest({ friendId: id }, [{ friendId: id }])
        }
    }

    onBtnFightTap() {
        let id = this.baseData?.baseInfo?.playerId
        BattleProxy.Ins.ChallengePlayerRequest({ playerId: id }, [])
        this.close()
    }

    onBtnConquerTap() {
        if (this.blockArrest) {
            PopMgr.Ins.show(this.blockArrestTips || '无法抓捕仆从');
            return;
        }

        if (this._canArrest) {
            if (FriendPetModule.Ins.master?.baseInfo?.playerId == this.playerId) {
                UIMgr.Ins.open(FriendPetRebalPanel, UILayerType.View);
            } else {
                let param: IFriendPetChallengePanelData = {
                    playerId: this.playerId
                }
                UIMgr.Ins.open(FriendPetChallengePanel, UILayerType.View, param);
            }
            this.close();
        } else {
            PopMgr.Ins.show(i18n('对方尚未解锁仆从功能'));
        }
    }

    public onPublicPlayerInfoR(playermodule: any, args: any[]) {
        if (this.playerId && this.root && this.root.active) {
            let info: PublicPlayerInfo_PlayerInfo_S2C = args[0];
            let uuid = args[1]
            if (info && info.baseInfo.playerId == this.playerId && uuid == this.root.uuid) {
                this.updateBase(info)
            }
        }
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

    addEvents() {
        this._btn_black.addListener(BtnEventType.OnTouchTap, this._onBtnBlackTap, this)
        this._btn_close.addListener(BtnEventType.OnTouchTap, this.close, this)
        this._btn_chat.addListener(BtnEventType.OnTouchTap, this.onBtnChatTap, this)
        this._btn_friend.addListener(BtnEventType.OnTouchTap, this.onBtnFriendTap, this)
        this._btn_fight.addListener(BtnEventType.OnTouchTap, this.onBtnFightTap, this)
        this._btn_conquer.addListener(BtnEventType.OnTouchTap, this.onBtnConquerTap, this)

        PlayerModule.Ins.addListener(PlayerModuleEventType.onPublicPlayerInfoR, this.onPublicPlayerInfoR, this)
        PlayerModule.Ins.addListener(PlayerModuleEventType.onGetPublicPlayerMasterInfoR, this.onGetPublicPlayerMasterInfoR, this)

        MailModule.Ins.addListener(EmailEventType.BlackListUpdate, this._updateBlack, this)

        //在updateView执行的话没有addListener
        this.updateByPlayerId(this.playerId)

        for (let i = 1; i <= 5; i++) {
            this._heroTapFunc.push(this.onHeroTap.bind(this, i))
        }
        this._gp_formationTouch.children.forEach((e, index) => {
            let c = e.getComponent(GameButton)
            c.addListener(BtnEventType.OnTouchTap, this._heroTapFunc[index], this)
        })
    }

    removeEvents() {
        this._btn_black.removeListener(BtnEventType.OnTouchTap, this._onBtnBlackTap, this)
        this._btn_close.removeListener(BtnEventType.OnTouchTap, this.close, this)
        this._btn_chat.removeListener(BtnEventType.OnTouchTap, this.onBtnChatTap, this)
        this._btn_friend.removeListener(BtnEventType.OnTouchTap, this.onBtnFriendTap, this)
        this._btn_fight.removeListener(BtnEventType.OnTouchTap, this.onBtnFightTap, this)
        this._btn_conquer.removeListener(BtnEventType.OnTouchTap, this.onBtnConquerTap, this)

        PlayerModule.Ins.removeListener(PlayerModuleEventType.onPublicPlayerInfoR, this.onPublicPlayerInfoR, this)
        PlayerModule.Ins.removeListener(PlayerModuleEventType.onGetPublicPlayerMasterInfoR, this.onGetPublicPlayerMasterInfoR, this)

        MailModule.Ins.removeListener(EmailEventType.BlackListUpdate, this._updateBlack, this)

        if (this._heroTapFunc.length > 0) {
            this._gp_formationTouch.children.forEach((e, index) => {
                let c = e.getComponent(GameButton)
                c.removeListener(BtnEventType.OnTouchTap, this._heroTapFunc[index], this)
            })
            this._heroTapFunc.length = 0
        }
    }


    private _onBtnBlackTap() {
        let id = this.baseData.baseInfo.playerId
        let isInBlackList = MailModule.Ins.isInBlackList(id)
        if (isInBlackList) {
            MailProxy.Ins.TickOutMailBlackListRequest({
                blackId: id,
            }, [])
        } else {
            MailProxy.Ins.JoinMailBlackListRequest({
                blackId: id,
            }, [])
        }
    }

    private onHeroTap(pos: number) {
        if (this._formation.uuidListOnPos[pos - 1]) {
            UIMgr.Ins.open(CommonHeroInfoDetailView, UILayerType.View, {
                playerId: this.playerId,
                moduleId: 0,
                pos: pos
            })
        }
    }
}

