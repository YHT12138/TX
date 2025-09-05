/*
 * @Descripttion: 
 * @version: 
 * @Author: yf
 * @Date: 2022-05-26 14:50:29
 * @LastEditors: yf
 * @LastEditTime: 2022-10-12 11:45:46
 */

import { BaseItem } from "../../component/ui/item/BaseItem";
import { ScrollerListComponent } from "../../component/ui/list/ScrollerListComponent";
import { ConstLO } from "../../config/ConstLO";
import { FriendCansLO } from "../../config/FriendCansLO";
import { ItemLO } from "../../config/ItemLO";
import { CAN_LEVEL_TO_MODULEID } from "../../core/constant/ClientEnum";
import { TimerManager } from "../../core/manager/TimerManager";
import { UIMgr } from "../../core/manager/UIMgr";
import { PopMgr } from "../../core/popMessage/PopMgr";
import { NumberFormatUtils } from "../../core/utils/NumberFormatUtils";
import { ResPathUtils } from "../../core/utils/ResPathUtils";
import { BasePanel } from "../../core/view/compoment/BasePanel";
import { RefClass } from "../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../extension/components/GameBtn/BtnEventType";
import { GameSprite } from "../../extension/game/GameSprite";
import { UILayerType } from "../../extension/view/types/UILayerType";
import { EEntityType_Common_Enum, MODULE_Common_Enum } from "../../proxy/proto/CommonProto";
import { CanInfo_Friend_S2C } from "../../proxy/proto/FriendProto";
import { Hero_GameDef_S2C } from "../../proxy/proto/GameDefProto";
import { PublicPlayerInfo_PlayerInfo_S2C } from "../../proxy/proto/PlayerInfoProto";
import { FriendProxy } from "../../proxy/proxy/FriendProxy";
import { ColorCostBtnComponent } from "../common/component/ColorCostBtnComponent";
import { CommonButtonComponent } from "../common/component/CommonButtonComponent";
import { IEntityData } from "../common/entites/base/IEntityData";
import { CommonTipsDialog } from "../common/view/CommonTipsDialog";
import { HeroModule } from "../hero/HeroModule";
import { PlayerHeadDataComponent } from "../player/PlayerHeadDataComponent";
import { PlayerModule } from "../player/PlayerModule";
import { PlayerModuleEventType } from "../player/types/PlayerModuleEventType";
import { TeamFormationModule } from "../teamFormation/TeamFormationModule";
import { FriendCanFormationView } from "./FriendCanFormationView";
import { FriendModule } from "./FriendModule";



@RefClass
export class FriendCanInfoPanel extends BasePanel {
    private _lb_canName: cc.Label;
    private _lb_timeTip: cc.Label;
    private _lb_needTime: cc.Label;
    private _gp_nobody: cc.Node;
    private _gp_master: cc.Node;
    private _lb_level: cc.Label;
    private _lb_name: cc.Label;
    private _lb_fightCap: cc.Label;
    private _playerHead: PlayerHeadDataComponent;
    private _gp_formation: cc.Node;
    private _gp_heros: cc.Node;
    private _gp_rewards: ScrollerListComponent<IEntityData>;
    private _btn_giveup: CommonButtonComponent;
    private _btn_speedUp: ColorCostBtnComponent;
    private _btn_capture: CommonButtonComponent;
    private _img_costIcon: GameSprite;
    private _lb_cost: cc.Label;
    private _gp_empty: cc.Node;
    private _btn_close: CommonButtonComponent;

    private canInfo: CanInfo_Friend_S2C
    private ownerId: number
    private leftTime = 0
    private nextChangeTime = 0
    private timer

    public constructor() {
        super()
        this.skinName = `friend/prefabs/friendCanInfoPanel`
    }

    public init(root: cc.Node) {
        super.init(root);

        this._lb_canName = this.ResBase.getComponent("lb_canName", cc.Label);
        this._lb_timeTip = this.ResBase.getComponent("lb_timeTip", cc.Label);
        this._lb_needTime = this.ResBase.getComponent("lb_needTime", cc.Label);
        this._gp_nobody = this.ResBase.getNode("gp_nobody");
        this._gp_master = this.ResBase.getNode("gp_master");
        this._lb_level = this.ResBase.getComponent("lb_level", cc.Label);
        this._lb_name = this.ResBase.getComponent("lb_name", cc.Label);
        this._lb_fightCap = this.ResBase.getComponent("lb_fightCap", cc.Label);
        this._playerHead = this.ResBase.getComponent("playerHead", PlayerHeadDataComponent);
        this._gp_formation = this.ResBase.getNode("gp_formation");
        this._gp_heros = this.ResBase.getNode("gp_heros");
        this._gp_rewards = this.ResBase.getComponent("gp_rewards", ScrollerListComponent);
        this._btn_giveup = this.ResBase.getComponent("btn_giveup", CommonButtonComponent);
        this._btn_speedUp = this.ResBase.getComponent("btn_speedUp", ColorCostBtnComponent);
        this._btn_capture = this.ResBase.getComponent("btn_capture", CommonButtonComponent);
        this._img_costIcon = this.ResBase.getComponent("img_costIcon", GameSprite);
        this._lb_cost = this.ResBase.getComponent("lb_cost", cc.Label);
        this._gp_empty = this.ResBase.getNode("gp_empty");
        this._btn_close = this.ResBase.getComponent("btn_close", CommonButtonComponent);

        this._gp_rewards.setItemComponent(BaseItem)
    }

    //在此处初始化界面数据
    public initRunData(params?: any) {
        let costs = JSON.parse(ConstLO.get(`FriendRobCansPower`).constValue)
        this._lb_cost.string = `${costs}`
        if (params && params.canInfo) {
            this.canInfo = params.canInfo
            this.ownerId = params.ownerId
        }

        let config = ItemLO.get(30000120)
        this._img_costIcon.source = ResPathUtils.getShuzhiPath(config.icon)
    }

    public updateView(params?: any) {
        this._lb_timeTip.node.active = true
        this._lb_needTime.node.x = 66

        this.timer && clearInterval(this.timer)
        let config = FriendCansLO.get(this.canInfo.level)
        if (this.canInfo.playerId) {
            this._gp_formation.active = true
            this._gp_master.active = true
            this._gp_nobody.active = false
            let dt = this.canInfo.openDt
            this.leftTime = dt - TimerManager.Ins.getServerTime()
            if (this.leftTime > 0) {
                this._lb_needTime.string = TimerManager.Ins.getFormatBySecond1(this.leftTime)
                this.timer = setInterval(this.countDown.bind(this), 1000)
            } else {
                this._lb_needTime.string = TimerManager.Ins.getFormatBySecond1(0)
            }
            if (this.canInfo.playerId == PlayerModule.Ins.playerInfo.playerId) {
                this._btn_capture.node.active = false
                this._btn_giveup.node.active = true
                this._btn_speedUp.node.active = true

                // [60,[[1,1,20]]]
                let quickCap = JSON.parse(config.quickCap)
                let interval = quickCap[0]
                let cost = quickCap[1][0]
                let times = Math.ceil(this.leftTime / interval)
                this.nextChangeTime = (times - 1) * interval
                cost[2] *= times
                this._btn_speedUp.cost = {
                    type: cost[0],
                    code: cost[1],
                    num: cost[2],
                }

                let moduleId = CAN_LEVEL_TO_MODULEID[this.canInfo.level]
                let team = TeamFormationModule.Ins.getTeamInfoByModuleId(moduleId)
                let heros = team?.heroList
                for (let i = 1; i <= 5; i++) {
                    let uuid = ""
                    heros?.forEach(e => {
                        if (e.pos == i)
                            uuid = e.uuid
                    })
                    let node = this._gp_heros.children[i - 1].children[0]
                    let emptyNode = this._gp_empty.children[i - 1]
                    let component = node.getComponent(BaseItem)
                    component.isShowNumLabel = false
                    if (uuid) {
                        let hero = HeroModule.Ins.getHero(uuid)
                        component.data = {
                            type: EEntityType_Common_Enum.EEntityTypeHero,
                            code: hero.code,
                            uuid: uuid
                        }
                        emptyNode.active = false
                    } else {
                        emptyNode.active = true
                        component.reset()
                    }
                }

                let selfInfo = PlayerModule.Ins.playerInfo
                this._lb_name.string = selfInfo.name
                this._lb_level.string = `LV:${selfInfo.level}`
                this._lb_fightCap.string = i18n`${NumberFormatUtils.formatNumStyle1(selfInfo.fightCap)}`;
                this._playerHead.data = { baseInfo: selfInfo }
                this._btn_speedUp.node.getChildByName("Label").y = 3
            } else {
                this._btn_capture.node.active = true
                this._btn_giveup.node.active = false
                this._btn_speedUp.node.active = false

                PlayerModule.Ins.getPublicPlayerData(this.canInfo.playerId, CAN_LEVEL_TO_MODULEID[this.canInfo.level], 10, {
                    id: this.canInfo.playerId,
                    moduleId: CAN_LEVEL_TO_MODULEID[this.canInfo.level]
                })
            }
        } else {
            this._gp_formation.active = false
            this._gp_master.active = false
            this._gp_nobody.active = true

            this._btn_capture.node.active = true
            this._btn_giveup.node.active = false
            this._btn_speedUp.node.active = false

            let openDts: number[] = JSON.parse(config.openDts)
            let hasOpenTimes = FriendModule.Ins.powerInfo.capCount
            let needTime = openDts[hasOpenTimes]
            if (needTime && needTime > 0) {
            } else {
                needTime = openDts[openDts.length - 1]
            }
            this._lb_needTime.string = TimerManager.Ins.getFormatBySecond1(needTime)
        }

        this._lb_canName.string = config.name
        let pools: number[][] = JSON.parse(config.showRewards)
        let rewards: IEntityData[] = []
        pools.forEach(e => {
            rewards.push({
                type: e[0],
                code: e[1],
            })
        })

        this._gp_rewards.dataProvider = rewards
    }


    countDown() {
        if (this.leftTime > 0) {
            this.leftTime--
            this._lb_needTime.string = TimerManager.Ins.getFormatBySecond1(this.leftTime)
            if (this.leftTime < this.nextChangeTime || this.leftTime <= 0) {
                this.updateView()
            }
        }
    }

    onBtnCaptureCanTap() {
        let canInfo = this.canInfo
        if (canInfo && canInfo.level > 0) {
            let dt = canInfo.openDt
            //有罐子
            if (canInfo.playerId) {
                if (dt > 0) {
                    let serverTime = TimerManager.Ins.getServerTime()
                    let leftTime = dt - serverTime
                    if (leftTime > 0) {
                        UIMgr.Ins.open(FriendCanFormationView, UILayerType.View, { canInfo: this.canInfo, ownerId: this.ownerId })
                    } else {
                        //可以开了不能抢
                        PopMgr.Ins.show(i18n`午时已到，不可抢夺`)
                    }
                } else {
                    PopMgr.Ins.show(i18n`没有可以占领的物资`)
                }
            } else {
                UIMgr.Ins.open(FriendCanFormationView, UILayerType.View, { canInfo: this.canInfo, ownerId: this.ownerId })
            }
        } else {
            PopMgr.Ins.show(i18n`没有可以占领的物资`)
        }
    }

    onBtnGiveupTap() {
        let params = {
            clickCB: (ret: { type: number }) => {
                if (ret && ret.type) {
                    FriendProxy.Ins.GiveUpCanRequest({ level: this.canInfo.level }, [])
                    this.close()
                }
            },
            commonTips: i18n`确定放弃该物资？`,
        }
        UIMgr.Ins.open(CommonTipsDialog, UILayerType.View, params);
    }

    onBtnSpeedUpTap() {
        let cost = this._btn_speedUp.cost
        let params = {
            cost: [[cost.type, cost.code, cost.num]],
            clickCB: (ret: { type: number }) => {
                if (ret && ret.type) {
                    FriendProxy.Ins.OpenCanRequest({ level: this.canInfo.level }, [])
                    this.close()
                }
            },
            costTips: i18n`立即打开该物资`,
        }
        UIMgr.Ins.open(CommonTipsDialog, UILayerType.View, params);
    }

    onPublicPlayerDataCome(source: PlayerModule, args: any[]) {
        let c2s = args[1]
        if (c2s.id == this.canInfo.playerId && c2s.moduleId == CAN_LEVEL_TO_MODULEID[this.canInfo.level]) {
            let info = args[0] as PublicPlayerInfo_PlayerInfo_S2C

            this._lb_name.string = info.baseInfo.name
            this._lb_level.string = `LV:${info.baseInfo.level}`
            this._lb_fightCap.string = i18n`${NumberFormatUtils.formatNumStyle1(info.baseInfo.fightCap)}`;
            this._playerHead.data = { baseInfo: info.baseInfo }

            let heros = info.heroList
            for (let i = 1; i <= 5; i++) {
                let hero: Hero_GameDef_S2C = undefined
                heros.forEach(e => {
                    if (e.pos == i) {
                        hero = e
                    }
                })

                let node = this._gp_heros.children[i - 1].children[0]
                let component = node.getComponent(BaseItem)
                component.isShowNumLabel = false
                let emptyNode = this._gp_empty.children[i - 1]
                if (hero) {
                    component.data = {
                        type: EEntityType_Common_Enum.EEntityTypeHero,
                        code: hero.code,
                        uuid: hero.uuid,
                        playerId: this.canInfo.playerId,
                        originData: hero
                    }
                    emptyNode.active = false
                } else {
                    emptyNode.active = true
                    component.reset()
                }
            }
        }

    }

    addEvents() {
        this._btn_capture.addListener(BtnEventType.OnTouchTap, this.onBtnCaptureCanTap, this)
        this._btn_giveup.addListener(BtnEventType.OnTouchTap, this.onBtnGiveupTap, this)
        this._btn_speedUp.addListener(BtnEventType.OnTouchTap, this.onBtnSpeedUpTap, this)
        this._btn_close.addListener(BtnEventType.OnTouchTap, this.close, this)

        PlayerModule.Ins.addListener(PlayerModuleEventType.onPublicPlayerInfoR, this.onPublicPlayerDataCome, this)

        if (this.canInfo.playerId) {
            if (this.canInfo.playerId != PlayerModule.Ins.playerInfo.playerId) {
                PlayerModule.Ins.getPublicPlayerData(this.canInfo.playerId, CAN_LEVEL_TO_MODULEID[this.canInfo.level], 10, {
                    id: this.canInfo.playerId,
                    moduleId: CAN_LEVEL_TO_MODULEID[this.canInfo.level]
                })
            }
        }

    }

    removeEvents() {
        this.timer && clearInterval(this.timer)

        this._btn_capture.removeListener(BtnEventType.OnTouchTap, this.onBtnCaptureCanTap, this)
        this._btn_giveup.removeListener(BtnEventType.OnTouchTap, this.onBtnGiveupTap, this)
        this._btn_speedUp.removeListener(BtnEventType.OnTouchTap, this.onBtnSpeedUpTap, this)
        this._btn_close.removeListener(BtnEventType.OnTouchTap, this.close, this)

        PlayerModule.Ins.removeListener(PlayerModuleEventType.onPublicPlayerInfoR, this.onPublicPlayerDataCome, this)
    }
}
