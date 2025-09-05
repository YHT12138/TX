import { BaseItem } from "../../component/ui/item/BaseItem";
import { ListItemRenderComponent } from "../../component/ui/list/ListItemRenderComponent";
import { ListView } from "../../component/ui/list/ListView";
import { FriendCansLO } from "../../config/FriendCansLO";
import { TimerManager } from "../../core/manager/TimerManager";
import { UIMgr } from "../../core/manager/UIMgr";
import { PopMgr } from "../../core/popMessage/PopMgr";
import { List } from "../../extension/basecore/List";
import { BtnEventType } from "../../extension/components/GameBtn/BtnEventType";
import { GameSprite } from "../../extension/game/GameSprite";
import { UILayerType } from "../../extension/view/types/UILayerType";
import { BattlePlayBack_Battle_C2S, EBattleResult_Battle_Enum } from "../../proxy/proto/BattleProto";
import { EEntityType_Common_Enum } from "../../proxy/proto/CommonProto";
import { CanRecord_Friend_S2C, PetCanInfo_Friend_S2C } from "../../proxy/proto/FriendProto";
import { BaseInfo_GameDef_S2C, SimpleHero_GameDef_S2C } from "../../proxy/proto/GameDefProto";
import { BattleProxy } from "../../proxy/proxy/BattleProxy";
import { CommonButtonComponent } from "../common/component/CommonButtonComponent";
import { PlayerHead } from "../common/component/PlayerHead";
import { IEntityData } from "../common/entites/base/IEntityData";
import { EntityDataLoader } from "../common/entites/EntityDataLoader";
import { HeroDataLoader } from "../common/entites/loader/HeroDataLoader";
import { PlayerHeadDataComponent } from "../player/PlayerHeadDataComponent";
import { PlayerModule } from "../player/PlayerModule";
import { FriendCanInfoPanel } from "./FriendCanInfoPanel";
import { FriendCanRecordPanel } from "./FriendCanRecordPanel";
import { FriendModule } from "./FriendModule";

const { ccclass, property } = cc._decorator;

@ccclass
export class FriendCanRecordItemComponent extends ListItemRenderComponent<CanRecord_Friend_S2C>{
    @property(cc.Label)
    public snatch_name: cc.Label = undefined
    @property(cc.Label)
    public lb_desc_0: cc.Label = undefined
    @property(cc.Label)
    public robbed_name: cc.Label = undefined
    @property(cc.Label)
    public can_name: cc.Label = undefined
    @property(cc.Label)
    public lb_desc_1: cc.Label = undefined
    @property(cc.Node)
    public win_player: cc.Node = undefined
    @property(cc.Label)
    public win_player_name: cc.Label = undefined
    @property(cc.Label)
    public win_player_fightCap: cc.Label = undefined
    @property(CommonButtonComponent)
    public record_btn: CommonButtonComponent = undefined
    @property(cc.Node)
    public gp_heros: cc.Node = undefined

    @property(cc.Node)
    public lose_player: cc.Node = undefined
    @property(cc.Label)
    public lose_player_name: cc.Label = undefined
    @property(cc.Label)
    public lose_player_fightCap: cc.Label = undefined
    @property(CommonButtonComponent)
    public btn_revenge: CommonButtonComponent = undefined
    @property(cc.Label)
    public lb_time: cc.Label = undefined

    public playerHead1: PlayerHeadDataComponent = undefined
    public playerHead2: PlayerHeadDataComponent = undefined

    private _baseItem: BaseItem;

    private hero_list: List<BaseItem> = new List<BaseItem>();
    private playerInfo;

    protected start(): void {
        if (this.data) this.dataChanged()
        this.playerHead1 = this.win_player.children[0].getComponent(PlayerHeadDataComponent)
        this.playerHead2 = this.lose_player.children[0].getComponent(PlayerHeadDataComponent)
    }

    onEnable(): void {
        this.btn_revenge.addListener(BtnEventType.OnTouchTap, this.onBtnRevengeTap, this)
        this.record_btn.addListener(BtnEventType.OnTouchTap, this.onBtnRecordTap, this)
    }

    onDisable(): void {
        this.btn_revenge.removeListener(BtnEventType.OnTouchTap, this.onBtnRevengeTap, this)
        this.record_btn.removeListener(BtnEventType.OnTouchTap, this.onBtnRecordTap, this)
    }

    onBtnRevengeTap() {
        let canList = FriendModule.Ins.canList
        let canInfo = undefined
        canList.forEach(c => {
            if (c.playerId == this.data.tPlayerId) canInfo = c.canInfo
        })
        if (canInfo && canInfo.level > 0) {
            let selfCan = FriendModule.Ins.selfCans
            if (selfCan.length >= 3) {
                PopMgr.Ins.show(i18n`已占领满3个物资`)
                return
            }
            let find = false
            selfCan.forEach(e => {
                if (e.canInfo.level == this.data.level && this.data.tPlayerId != PlayerModule.Ins.playerInfo.playerId)
                    find = true
            })
            if (find) {
                PopMgr.Ins.show(i18n`已占领同等级物资`)
            } else {
                if (canInfo.playerId != this.data.cBaseInfo.playerId) {
                    PopMgr.Ins.show(i18n`该物资已不见了！`)
                } else {
                    UIMgr.Ins.close(FriendCanRecordPanel)
                    UIMgr.Ins.open(FriendCanInfoPanel, UILayerType.View, { canInfo: canInfo, ownerId: this.data.tPlayerId })
                }

            }
        } else {
            PopMgr.Ins.show(i18n`没有可以占领的物资`)
        }
    }

    onBtnRecordTap() {
        let c2s: BattlePlayBack_Battle_C2S = new BattlePlayBack_Battle_C2S()
        c2s.uuids = new List<string>().add(this.data.battleUuid)
        BattleProxy.Ins.BattlePlayBackRequest(c2s, []);
    }

    dataChanged() {
        this.hero_list.clear()
        for (let i = 0; i < this.gp_heros.childrenCount; i++) {
            let item = this.gp_heros.children[i].getComponent(BaseItem)
            this.hero_list.add(item)
        }

        let selfInfo = PlayerModule.Ins.playerInfo

        if (!this.playerHead1)
            this.playerHead1 = this.win_player.children[0].getComponent(PlayerHeadDataComponent)
        if (!this.playerHead2)
            this.playerHead2 = this.lose_player.children[0].getComponent(PlayerHeadDataComponent)
        // 挑战时间
        this.lb_time.string = TimerManager.Ins.getFormatBySecond5(this.data.dt)

        let config = FriendCansLO.get(this.data.level)

        this.btn_revenge.node.active = false

        let canList = FriendModule.Ins.canList
        let canInfo = undefined
        canList.forEach(c => {
            if (c.playerId == this.data.tPlayerId) canInfo = c.canInfo
        })

        let lootedName: string = i18n`你`;
        lootedName = this.data.bBaseInfo.playerId != selfInfo.playerId ? this.data.bBaseInfo.name : lootedName

        let winTeam: List<SimpleHero_GameDef_S2C>
        let loseTeam: List<SimpleHero_GameDef_S2C>

        this.snatch_name.string = this.data.cBaseInfo.playerId == selfInfo.playerId ? i18n`你` : this.data.cBaseInfo.name
        this.robbed_name.string = lootedName
        this.can_name.string = config.name

        if (this.data.cBaseInfo.playerId == selfInfo.playerId) {
            //我打别人
            this.playerHead1.data = { baseInfo: this.data.cBaseInfo }
            this.win_player_name.string = this.data.cBaseInfo.name
            this.win_player_fightCap.string = `${this.data.cBaseInfo.fightCap.toString()}`

            this.playerHead2.data = { baseInfo: this.data.bBaseInfo }
            this.lose_player_name.string = this.data.bBaseInfo.name
            this.lose_player_fightCap.string = `${this.data.bBaseInfo.fightCap.toString()}`

            winTeam = this.data.lTeam.team
            loseTeam = this.data.rTeam.team
        } else {
            this.playerHead2.data = { baseInfo: this.data.cBaseInfo }
            this.lose_player_name.string = this.data.cBaseInfo.name
            this.lose_player_fightCap.string = `${this.data.cBaseInfo.fightCap.toString()}`

            this.playerHead1.data = { baseInfo: this.data.bBaseInfo }
            this.win_player_name.string = this.data.bBaseInfo.name
            this.win_player_fightCap.string = `${this.data.bBaseInfo.fightCap.toString()}`

            loseTeam = this.data.lTeam.team
            winTeam = this.data.rTeam.team
        }


        if (this.data.result == EBattleResult_Battle_Enum.EBattleResultWin) {
            this.lb_time.node.parent.getComponent(GameSprite).source
                = this.data.cBaseInfo.playerId == selfInfo.playerId ? `friend/ui/gt_img_qizhisheng` : `friend/ui/gt_img_qizhibai`

            this.lb_desc_0.string = i18n`成功抢夺`

            if (this.data.cBaseInfo.playerId == selfInfo.playerId) {
                this.btn_revenge.node.active = false
                this.lb_desc_1.string = `！`
            } else {
                this.btn_revenge.node.active = true
                this.lb_desc_1.string = i18n`，赶紧复仇吧！`
            }
        } else {
            this.lb_time.node.parent.getComponent(GameSprite).source
                = this.data.cBaseInfo.playerId != selfInfo.playerId ? `friend/ui/gt_img_qizhisheng` : `friend/ui/gt_img_qizhibai`

            this.btn_revenge.node.active = false

            this.lb_desc_0.string = i18n`尝试抢夺`
            this.lb_desc_1.string = i18n`，但是失败了。`
        }

        for (let i = 0; i < 10; i++) {
            let node = this.hero_list[i]
            node.node.active = true
            let data = undefined
            if (i < 5) {
                data = winTeam && winTeam[i]
            } else {
                data = loseTeam && loseTeam[i - 5]
            }
            if (data) {
                let tempData: IEntityData = {
                    type: EEntityType_Common_Enum.EEntityTypeHero,
                    code: data.code,
                }
                let loader = EntityDataLoader.Ins.getDataLoader(tempData) as HeroDataLoader
                loader.showLevel = data.level
                loader.showAvatar = data.dermaCode
                node.loader = loader
            } else {
                node.node.active = false
            }
        }
    }
}