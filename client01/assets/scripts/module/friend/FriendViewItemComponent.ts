import { ListItemRenderComponent } from "../../component/ui/list/ListItemRenderComponent";
import { FriendCansLO } from "../../config/FriendCansLO";
import { TimerManager } from "../../core/manager/TimerManager";
import { UIMgr } from "../../core/manager/UIMgr";
import { PopMgr } from "../../core/popMessage/PopMgr";
import { NumberFormatUtils } from "../../core/utils/NumberFormatUtils";
import { UIUtils } from "../../core/utils/UIUtils";
import { List } from "../../extension/basecore/List";
import { BtnEventType } from "../../extension/components/GameBtn/BtnEventType";
import { GameSprite } from "../../extension/game/GameSprite";
import { UILayerType } from "../../extension/view/types/UILayerType";
import { FriendInfo_Friend_S2C, CanInfo_Friend_S2C, PetCanInfo_Friend_S2C, FriendGoodsOperationType_Friend_Enum, FriendRewardGiveType_Friend_Enum } from "../../proxy/proto/FriendProto";
import { SReward_GameDef_S2C } from "../../proxy/proto/GameDefProto";
import { FriendProxy } from "../../proxy/proxy/FriendProxy";
import { CommonButtonComponent } from "../common/component/CommonButtonComponent";
import { CommonTipsDialog } from "../common/view/CommonTipsDialog";
import { PlayerHeadDataComponent } from "../player/PlayerHeadDataComponent";
import { FriendCanInfoPanel } from "./FriendCanInfoPanel";
import { FriendModule } from "./FriendModule";
import { FriendViewType } from "./types/FriendViewType";
import { PlayerModule } from "../player/PlayerModule";
import { ResPathUtils } from "../../core/utils/ResPathUtils";
import { ConstLO } from "../../config/ConstLO";
import { GeneralConfig } from "../../core/constant/GeneralConfig";
import { ColorUtils } from "../../extension/utils/ColorUtils";
import { GameButton } from "../../extension/game/GameButton";
import { FriendPetFetchPanel } from "./FriendPetFetchPanel";
import { BTN_COLOR, CAN_LEVEL_TO_MODULEID, ITEM_COLOR_2_FRAME } from "../../core/constant/ClientEnum";
import { FriendView } from "./FriendView";
import { FriendCanType, SortCanType } from "./types/FriendCanType";
import { PlayerModuleEventType } from "../player/types/PlayerModuleEventType";
import { PublicPlayerInfo_PlayerInfo_S2C } from "../../proxy/proto/PlayerInfoProto";

const { ccclass, property } = cc._decorator;
export interface FriendViewItemData {
    viewType: FriendViewType,
    vo: FriendInfo_Friend_S2C,
    canInfo?: PetCanInfo_Friend_S2C,
    isSelfMaster?: boolean,
    tribute?: List<SReward_GameDef_S2C>,
    canType?: FriendCanType,
    sortType?: SortCanType,
    ext?: any,
}


enum GiftStatus {
    Give = 1,
    Get = 2,
}

@ccclass
export class FriendViewItemComponent extends ListItemRenderComponent<FriendViewItemData>{
    @property(GameSprite)
    public img_bg: GameSprite = undefined;
    @property(GameSprite)
    public img_nameBg: GameSprite = undefined;
    @property(cc.Label)
    public lb_name: cc.Label = undefined;
    @property(cc.Label)
    public lb_fightCap: cc.Label = undefined;
    @property(cc.Label)
    public lb_online: cc.Label = undefined;
    @property(cc.Label)
    public lb_risk: cc.Label = undefined;
    @property(cc.Node)
    public gp_friend: cc.Node = undefined;
    @property(cc.Node)
    public yizhan: cc.Node = undefined;
    @property(CommonButtonComponent)
    public btn_capture: CommonButtonComponent = undefined;
    @property(GameSprite)
    public can_img: GameSprite = undefined;
    @property(GameSprite)
    public can_bg: GameSprite = undefined;
    @property(cc.Label)
    public can_playerName: cc.Label = undefined;
    @property(cc.RichText)
    public lb_canTime: cc.RichText = undefined;
    @property(cc.Node)
    public gp_apply: cc.Node = undefined;
    @property(CommonButtonComponent)
    public btn_refuse: CommonButtonComponent = undefined;
    @property(CommonButtonComponent)
    public btn_agree: CommonButtonComponent = undefined;
    @property(cc.Node)
    public gp_recomend: cc.Node = undefined;
    @property(CommonButtonComponent)
    public btn_apply: CommonButtonComponent = undefined;
    @property(cc.Node)
    public gp_pet: cc.Node = undefined;
    @property(CommonButtonComponent)
    public btn_conquer: CommonButtonComponent = undefined;
    @property(GameSprite)
    public img_petBg: GameSprite = undefined;
    @property(cc.Label)
    public lb_petType: cc.Label = undefined;
    @property(cc.Label)
    public lb_devote: cc.Label = undefined;
    @property(cc.Label)
    public lb_devoteDesc: cc.Label = undefined;
    @property(cc.Node)
    public playerHeadNode: cc.Node = undefined;
    @property(CommonButtonComponent)
    public btn_gift: CommonButtonComponent = undefined;
    @property(GameSprite)
    public img_jiantou: GameSprite = undefined;
    @property(cc.Node)
    public gp_noMaster: cc.Node = undefined;
    @property(cc.Node)
    public gp_base: cc.Node = undefined;
    @property(GameSprite)
    public img_devoteIcon: GameSprite = undefined;
    @property(GameSprite)
    public img_devoteBg: GameSprite = undefined;

    @property(GameButton)
    public gp_noPet: GameButton = undefined;
    @property(GameSprite)
    public img_noPetBg: GameSprite = undefined;
    @property(cc.Label)
    public lb_noPet: cc.Label = undefined;
    @property(cc.Node)
    public gp_can: cc.Node = undefined;

    public playerHead: PlayerHeadDataComponent = undefined;
    private _timer
    private _giftStatus = 0
    protected start(): void {
        if (this._data)
            this.dataChanged()
        this.playerHead = this.playerHeadNode.getComponent(PlayerHeadDataComponent)
    }


    onEnable(): void {
        this.btn_apply.addListener(BtnEventType.OnTouchTap, this.onBtnApplyTap, this)
        this.btn_agree.addListener(BtnEventType.OnTouchTap, this.onBtnAgreeTap, this)
        this.btn_refuse.addListener(BtnEventType.OnTouchTap, this.onBtnRejectTap, this)
        this.btn_conquer.addListener(BtnEventType.OnTouchTap, this.onBtnConquerTap, this)
        this.btn_capture.addListener(BtnEventType.OnTouchTap, this.onBtnCaptureCanTap, this)
        this.btn_gift.addListener(BtnEventType.OnTouchTap, this.onBtnGiftTap, this)
        this.gp_noPet.addListener(BtnEventType.OnTouchTap, this.onGpNoPetTap, this)

        PlayerModule.Ins.addListener(PlayerModuleEventType.onPublicPlayerInfoR, this.onPublicPlayerDataCome, this)

        let rewards: number[][] = JSON.parse(ConstLO.get(`FriendHangUpGiveRewards`).constValue)
        let config = GeneralConfig.getEntityConfigByCode(rewards[0][0], rewards[0][1])
        this.img_devoteIcon.source = ResPathUtils.getShuzhiPath(config.icon)

        this.btn_gift.icon.source = "friend/ui/common_icon_gl.png"//ResPathUtils.getShuzhiPath("common_icon_gl.png")
    }


    onDisable(): void {
        this.btn_apply.removeListener(BtnEventType.OnTouchTap, this.onBtnApplyTap, this)
        this.btn_agree.removeListener(BtnEventType.OnTouchTap, this.onBtnAgreeTap, this)
        this.btn_refuse.removeListener(BtnEventType.OnTouchTap, this.onBtnRejectTap, this)
        this.btn_conquer.removeListener(BtnEventType.OnTouchTap, this.onBtnConquerTap, this)
        this.btn_capture.removeListener(BtnEventType.OnTouchTap, this.onBtnCaptureCanTap, this)
        this.btn_gift.removeListener(BtnEventType.OnTouchTap, this.onBtnGiftTap, this)
        this.gp_noPet.removeListener(BtnEventType.OnTouchTap, this.onGpNoPetTap, this)

        PlayerModule.Ins.removeListener(PlayerModuleEventType.onPublicPlayerInfoR, this.onPublicPlayerDataCome, this)

        if (this._timer) clearInterval(this._timer)
    }

    onPublicPlayerDataCome(source: PlayerModule, args: any[]) {
        let uuid = args[2]
        if (uuid != this.uuid) {
            return
        }
        let c2s = args[1]
        let canInfo = this.data.canInfo?.canInfo
        if (c2s) {
            if (canInfo && c2s.id == canInfo.playerId && c2s.moduleId == CAN_LEVEL_TO_MODULEID[canInfo.level]) {
                //拉取占有者的数据
                let info = args[0] as PublicPlayerInfo_PlayerInfo_S2C
                this.can_playerName.string = info.baseInfo.name
                this.lb_fightCap.string = i18n`` + NumberFormatUtils.formatNumStyle1(info.baseInfo.fightCap)
            } else if (this.data.canInfo && c2s.id == this.data.canInfo.playerId) {
                //拉取持有者的数据
                let s2c = args[0] as PublicPlayerInfo_PlayerInfo_S2C
                this.can_playerName.string = s2c.baseInfo.name
                this.lb_fightCap.string = i18n`` + NumberFormatUtils.formatNumStyle1(s2c.baseInfo.fightCap)
            }
        }

    }

    dataCahanged() {
        if (!this.playerHead)
            this.playerHead = this.playerHeadNode.getComponent(PlayerHeadDataComponent)

        this._timer && clearInterval(this._timer)

        this.img_bg.source = ResPathUtils.getCommonTexturePath("common/common_img_touxiangditu");
        this.img_bg.node.width = 556
        UIUtils.setGrey(this.img_bg.node, false)
        this.img_nameBg.source = `friend/ui/hy_img_zongse`
        this.img_nameBg.node.width = 375
        this.img_devoteBg.source = `friend/ui/hy_img_huangse2`

        this._giftStatus = 0
        this.gp_can.active = false

        this.lb_online.node.active = !(this.data.viewType == FriendViewType.Can)
        if (this.data.vo?.baseInfo) {
            this.gp_noPet.node.active = false
            this.playerHead.node.active = true
            this.gp_base.active = true
            this.gp_noMaster.active = false

            this.updateBase()
            switch (this.data.viewType) {
                case FriendViewType.Friend:
                    this.updateForFriend()
                    break
                case FriendViewType.Request:
                    this.updateForRequest()
                    break
                case FriendViewType.Recommend:
                    this.updateForSearch()
                    break
                case FriendViewType.Can:
                    this.updateForCan()
                    break
            }
        } else {
            this.img_bg.source = ""
            this.gp_noPet.node.active = true

            this.playerHead.node.active = false
            this.gp_base.active = false
            this.gp_noMaster.active = false

            this.gp_apply.active = false
            this.gp_friend.active = false
            this.gp_pet.active = false
            this.gp_recomend.active = false

            this.lb_risk.string = ``

            this.updateForNoPet()
        }

    }

    updateBase() {
        this.playerHead.data = { baseInfo: this.data.vo.baseInfo }
        this.lb_name.node.x = -110
        //this.lb_fightCap.node.x = 160
        this.lb_name.string = this.data.vo.baseInfo.name
        let leaveTime = this.data.vo.baseInfo.offlineTime || 0
        let passTime = TimerManager.Ins.getServerTime() - leaveTime
        if (passTime > 0 && leaveTime != 0 && this.data.vo.baseInfo.playerId != PlayerModule.Ins.playerInfo.playerId) {
            this.lb_online.string = Math.floor(passTime / 86400) > 30 ? i18n`${TimerManager.Ins.getFormatBySecond2(passTime)}以上` : TimerManager.Ins.getFormatBySecond2(passTime)
            // this.lb_online.string = ``
        } else {
            this.lb_online.string = i18n`在线`
        }
        this.lb_fightCap.string = i18n`` + NumberFormatUtils.formatNumStyle1(this.data.vo.baseInfo.fightCap)
    }

    updateForFriend() {
        this.gp_apply.active = false
        this.gp_friend.active = true

        this.gp_pet.active = false
        this.gp_recomend.active = false
        this.lb_risk.string = this.data.vo.baseInfo.riskLayer ? i18n`关卡:${this.data.vo.baseInfo.riskLayer}` : ``

        if (this.data.vo.baseInfo.playerId == PlayerModule.Ins.playerInfo.playerId) {
            this.btn_gift.node.active = false
            this.img_jiantou.node.active = false
        } else {
            this.btn_gift.node.active = true
            if (FriendModule.Ins.canGetGift(this.data.vo.baseInfo.playerId, FriendRewardGiveType_Friend_Enum.Heart)) {
                this._giftStatus |= GiftStatus.Get
                this.img_jiantou.node.active = false
                this.btn_gift.label.string = i18n`领取`
                this.btn_gift.label.getComponent(cc.Label).node.color = ColorUtils.hexToCCColor(0xB0C657)
                UIUtils.setGrey(this.btn_gift.node, false)
            } else if (FriendModule.Ins.canGiveGift(this.data.vo.baseInfo.playerId, FriendRewardGiveType_Friend_Enum.Heart)) {
                this._giftStatus |= GiftStatus.Give
                this.img_jiantou.node.active = false
                this.btn_gift.label.string = i18n`赠送`
                this.btn_gift.label.getComponent(cc.Label).node.color = ColorUtils.hexToCCColor(0xB0C657)
                UIUtils.setGrey(this.btn_gift.node, false)
            } else {
                this.img_jiantou.node.active = false
                this.btn_gift.label.string = ``
                UIUtils.setGrey(this.btn_gift.node, true)
            }
        }
    }
    updateForRequest() {
        this.gp_apply.active = true
        this.gp_friend.active = false
        this.gp_pet.active = false
        this.gp_recomend.active = false

        this.lb_risk.string = i18n`关卡:${this.data.vo.baseInfo.riskLayer}`
    }
    updateForPet() {
        this.gp_apply.active = false
        this.gp_friend.active = false
        this.gp_pet.active = true
        this.gp_recomend.active = false
        this.lb_risk.string = ``
        if (this.data.vo.baseInfo.playerId == FriendModule.Ins.master?.baseInfo.playerId && this.data.isSelfMaster) {
            this.lb_petType.string = i18n`主人`
            this.lb_petType.getComponent(cc.LabelOutline).color = new cc.Color().fromHEX("#421c0c");
            this.img_bg.node.width = 580
            this.img_bg.source = ResPathUtils.getCommonTexturePath("common/common_img_touxiangditu");
            this.img_devoteBg.source = `friend/ui/hy_img_huangse2.png`
            this.img_nameBg.source = `friend/ui/hy_img_zongse.png`
            this.lb_devoteDesc.string = i18n`已上缴`
            this.img_petBg.source = `friend/ui/hy_img_zhuren.png`
            this.btn_conquer.label.string = i18n`反叛`
        } else {
            this.lb_petType.string = i18n`仆从`
            this.lb_petType.getComponent(cc.LabelOutline).color = new cc.Color().fromHEX("#0a4b46");
            this.img_bg.source = ResPathUtils.getCommonTexturePath("common/common_img_touxiangditu");
            this.img_devoteBg.source = `friend/ui/hy_img_huangse.png`
            this.img_nameBg.source = `friend/ui/hy_img_lianghuang.png`
            this.lb_devoteDesc.string = i18n`已征收`
            this.img_petBg.source = `friend/ui/hy_img_mengchong.png`
            this.btn_conquer.label.string = i18n`放生`
        }
        let tribute = this.data.tribute
        let num = tribute?.get(0)?.num || 0
        this.lb_devote.string = num + ""
    }

    updateForNoPet() {
        let ext = this.data.ext

        if (ext.unlock) {
            UIUtils.setGrey(this.img_bg.node, false)
            this.lb_noPet.string = i18n`点击征服仆从`
            this.lb_noPet.node.color = ColorUtils.hexToCCColor(0x76ebcb)
            this.lb_noPet.getComponent(cc.LabelOutline).color = ColorUtils.hexToCCColor(0x39230e)
        } else {
            UIUtils.setGrey(this.img_bg.node, true)
            this.lb_noPet.string = i18n`探险通关${ext.unlockId}关可解锁`
            this.lb_noPet.node.color = ColorUtils.hexToCCColor(0xcb6a54)
            this.lb_noPet.getComponent(cc.LabelOutline).color = ColorUtils.hexToCCColor(0x39230e)
        }
    }

    updateForSearch() {
        this.gp_apply.active = false
        this.gp_friend.active = false
        this.gp_pet.active = false
        this.gp_recomend.active = true
        this.lb_risk.string = i18n`关卡:${this.data.vo.baseInfo.riskLayer}`
    }

    updateForCan() {
        this.gp_can.active = true

        this.btn_capture.node.active = true
        this.btn_capture.enabled = true
        this.btn_capture.color = BTN_COLOR.TASK_DAILY
        this.btn_capture.label.string = i18n`占 领`

        this.gp_apply.active = false
        this.gp_friend.active = false
        this.gp_pet.active = false
        this.gp_recomend.active = false
        this.playerHead.node.active = false
        this.lb_risk.string = ``

        this.img_nameBg.node.width = 300
        this.lb_name.node.x = -110
        this.lb_fightCap.node.x = -45
        let canInfo = this.data.canInfo?.canInfo

        let serverTime = TimerManager.Ins.getServerTime()

        if (canInfo && canInfo.level > 0) {
            let config = FriendCansLO.get(canInfo.level)
            // this.lb_name.node.color = ColorUtils.hexToCCColor(0xffffff)
            this.can_img.source = ResPathUtils.getShuzhiPath(config.icon)
            this.lb_name.string = config.name
            let sourceStr: string = ""
            switch (config.level) {
                case 1:
                    sourceStr = ITEM_COLOR_2_FRAME[2]
                    break
                case 2:
                    sourceStr = ITEM_COLOR_2_FRAME[4]
                    break
                case 3:
                    sourceStr = ITEM_COLOR_2_FRAME[6]
                    break
                default:
                    sourceStr = ITEM_COLOR_2_FRAME[2]
                    break
            }
            this.can_bg.source = sourceStr
            // this.can_playerName.string = this.data.vo.baseInfo.name
            if (canInfo.playerId == PlayerModule.Ins.playerInfo.playerId) {
                this.can_playerName.string = PlayerModule.Ins.playerInfo.name
                this.lb_fightCap.string = i18n`` + NumberFormatUtils.formatNumStyle1(PlayerModule.Ins.playerInfo.fightCap)
            } else {
                if (canInfo.playerId) {
                    PlayerModule.Ins.getPublicPlayerData(canInfo.playerId, CAN_LEVEL_TO_MODULEID[canInfo.level], 10, {
                        id: canInfo.playerId,
                        moduleId: CAN_LEVEL_TO_MODULEID[canInfo.level]
                    }, this.uuid)
                } else if (this._data.vo.baseInfo.name && this._data.vo.baseInfo.fightCap) {
                    //自己好友的
                    this.can_playerName.string = this._data.vo.baseInfo.name
                    this.lb_fightCap.string = i18n`` + NumberFormatUtils.formatNumStyle1(this._data.vo.baseInfo.fightCap)
                } else if (this._data.canInfo.playerId) {
                    //自己小号的 长时间不会变动 存久点
                    PlayerModule.Ins.getPublicPlayerData(this._data.canInfo.playerId, 0, 180, {
                        id: this._data.canInfo.playerId,
                        moduleId: 0
                    }, this.uuid)
                }

                // this.can_playerName.string = FriendModule.Ins.getFriend(canInfo.playerId) ? FriendModule.Ins.getFriend(canInfo.playerId).baseInfo.name : this._data.vo.baseInfo.name
                // this.lb_fightCap.string = FriendModule.Ins.getFriend(canInfo.playerId) ? `战力:` + NumberFormatUtils.formatNumStyle1(FriendModule.Ins.getFriend(canInfo.playerId).baseInfo.fightCap) : `战力:` + NumberFormatUtils.formatNumStyle1(this._data.vo.baseInfo.fightCap)
            }
            let dt = canInfo.openDt
            let refreshDt = canInfo.refreshDt
            let leftTime = refreshDt - serverTime
            if (leftTime > 0) {
                // 没刷新
                this.lb_canTime.node.x = 1.5
                this.btn_capture.enabled = false
                this.btn_capture.color = BTN_COLOR.TASK_DAILY
                this.btn_capture.label.string = i18n`运送中`;
                this.lb_canTime.string = i18n`<color=#81FF7B><outline color=#574B3F width=1>${TimerManager.Ins.getFormatBySecond1(leftTime)}</outline>color></color><color=#766246>后出现</color>`
                this._timer = setInterval(() => {
                    leftTime--
                    this.lb_canTime.string = i18n`<color=#81FF7B><outline color=#574B3F width=1>${TimerManager.Ins.getFormatBySecond1(leftTime)}</outline></color><color=#766246>后出现</color>`
                    if (leftTime <= 0) this.dataCahanged()
                }, 1000)
            } else {
                // 有罐子
                this.btn_capture.node.active = true
                this.yizhan.active = false
                this.lb_canTime.node.x = 1.5
                if (canInfo.playerId) {
                    if (dt > 0) {
                        let leftTime = dt - serverTime
                        if (leftTime > 0) {
                            if (canInfo.playerId == PlayerModule.Ins.playerInfo.playerId) {
                                this.btn_capture.color = BTN_COLOR.TASK_DAILY
                                this.btn_capture.label.string = i18n`已占领`
                                this.btn_capture.node.active = false
                                this.yizhan.active = true
                            } else {
                                this.btn_capture.color = BTN_COLOR.TASK_DAILY
                                this.btn_capture.label.string = i18n`可抢夺`
                            }
                            this.lb_canTime.string = i18n`<color=#81FF7B><outline color=#574B3F width=1>${TimerManager.Ins.getFormatBySecond1(leftTime)}</outline></color><color=#766246>后消失</color>`
                            this._timer = setInterval(() => {
                                leftTime--
                                this.lb_canTime.string = i18n`<color=#81FF7B><outline color=#574B3F width=1>${TimerManager.Ins.getFormatBySecond1(leftTime)}</outline></color><color=#766246>后消失</color>`
                                if (leftTime <= 0) this.dataCahanged()
                            }, 1000)
                        } else {
                            // 可以开了不能抢
                            this.btn_capture.node.active = false

                            this.lb_canTime.node.color = ColorUtils.hexToCCColor(0xC62323)
                            let refreshDt = canInfo.refreshDt
                            let leftTime = refreshDt - serverTime
                            this.lb_canTime.string = TimerManager.Ins.getFormatBySecond1(leftTime) + i18n("后出现")
                            this._timer = setInterval(() => {
                                leftTime--
                                this.lb_canTime.string = TimerManager.Ins.getFormatBySecond1(leftTime) + i18n("后出现")
                                if (leftTime <= 0) this.dataCahanged()
                            }, 1000)
                        }
                    }
                } else {
                    this.btn_capture.color = BTN_COLOR.TASK_DAILY
                    this.btn_capture.label.string = i18n`可占领`
                    this.lb_canTime.node.color = ColorUtils.hexToCCColor(0x81FF7B)
                    this.lb_canTime.string = i18n`可占领`
                    this.lb_canTime.node.x = 45
                }
            }
        }
    }

    onBtnApplyTap() {
        let id = this.data?.vo.baseInfo?.playerId
        if (id) {
            // let vo = FriendModule.Ins.getFriend(id)
            // if (vo) {
            //     let params = {
            //         clickCB: (ret: { type: number }) => {
            //             if (ret && ret.type) {
            //                 FriendProxy.Ins.DelFriendRequest({ friendId: id }, [])
            //             }
            //         },
            //         commonTips: `确定删除好友${vo.baseInfo.name}?`,
            //     }
            //     UIMgr.Ins.open(CommonTipsDialog, UILayerType.View, params);
            // } else {
            FriendProxy.Ins.AddFriendRequest({ friendId: id }, [{ friendId: id }])
            // }
        }
        return
    }
    onBtnAgreeTap() {
        if (this.data && this.data.vo.baseInfo && this.data.vo.baseInfo.playerId)
            FriendProxy.Ins.AgreeRequestRequest({ friendId: this.data.vo.baseInfo.playerId }, [{ friendId: this.data.vo.baseInfo.playerId }])
    }
    onBtnRejectTap() {
        if (this.data && this.data.vo.baseInfo && this.data.vo.baseInfo.playerId)
            FriendProxy.Ins.RejectRequestRequest({ friendId: this.data.vo.baseInfo.playerId }, [{ friendId: this.data.vo.baseInfo.playerId }])
    }
    onBtnConquerTap() {
        if (this.data && this.data.vo.baseInfo && this.data.vo.baseInfo.playerId) {
            if (this.data.vo.baseInfo.playerId == FriendModule.Ins.master?.baseInfo.playerId) {
                FriendProxy.Ins.ChalMasterRequest([])
            } else {
                let params = {
                    clickCB: (ret: { type: number }) => {
                        if (ret && ret.type) {
                            FriendProxy.Ins.FreePetPlayerRequest({ playerId: this.data.vo.baseInfo.playerId }, [{ playerId: this.data.vo.baseInfo.playerId }])
                        }
                    },
                    commonTips: i18n`确定放生仆从${this.data.vo.baseInfo.name}?`,
                }
                UIMgr.Ins.open(CommonTipsDialog, UILayerType.View, params);
            }
        }
    }
    onBtnCaptureCanTap() {
        let canInfo = this.data.canInfo?.canInfo
        if (canInfo && canInfo.level > 0) {
            let selfCan = FriendModule.Ins.selfCans
            if (selfCan.length >= 3) {
                PopMgr.Ins.show(i18n`已占领满3个物资`)
                return
            }
            let find = false
            selfCan.forEach(e => {
                if (e.canInfo.level == canInfo.level && canInfo.playerId != PlayerModule.Ins.playerInfo.playerId)
                    find = true
            })
            if (find) {
                PopMgr.Ins.show(i18n`已占领同等级物资`)
            } else {
                UIMgr.Ins.open(FriendCanInfoPanel, UILayerType.View, { canInfo: canInfo, ownerId: this.data.vo.baseInfo.playerId })
            }
        } else {
            PopMgr.Ins.show(i18n`没有可以占领的物资`)
        }
    }
    onBtnGiftTap() {
        if (this._giftStatus & GiftStatus.Get) {
            FriendProxy.Ins.OperateFriendGoodsRequest({
                operationType: FriendGoodsOperationType_Friend_Enum.GetOperation,
                friendId: this.data.vo.baseInfo.playerId,
                rewardType: FriendRewardGiveType_Friend_Enum.Heart
            }, [{
                operationType: FriendGoodsOperationType_Friend_Enum.GetOperation,
                friendId: this.data.vo.baseInfo.playerId,
                rewardType: FriendRewardGiveType_Friend_Enum.Heart
            }])
        } else if (this._giftStatus & GiftStatus.Give) {
            FriendProxy.Ins.OperateFriendGoodsRequest({
                operationType: FriendGoodsOperationType_Friend_Enum.GiveOperation,
                friendId: this.data.vo.baseInfo.playerId,
                rewardType: FriendRewardGiveType_Friend_Enum.Heart
            }, [{
                operationType: FriendGoodsOperationType_Friend_Enum.GiveOperation,
                friendId: this.data.vo.baseInfo.playerId,
                rewardType: FriendRewardGiveType_Friend_Enum.Heart
            }])
        } else {
        }
    }

    onGpNoPetTap() {
        let ext = this.data.ext

        if (ext.unlock) {
            UIMgr.Ins.open(FriendPetFetchPanel, UILayerType.View)
        } else {
            PopMgr.Ins.show(i18n`探险通关${ext.unlockId}关解锁`)
        }
    }

    onUpdateComponentDone(keys: string[] = []) {
        this.dataCahanged()
    }
}
