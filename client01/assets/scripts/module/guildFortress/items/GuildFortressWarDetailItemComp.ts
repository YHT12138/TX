import { IListItem } from "../../../component/ui/list/ListView";
import { NumberFormatUtils } from "../../../core/utils/NumberFormatUtils";
import { List } from "../../../extension/basecore/List";
import { BtnEventType } from "../../../extension/components/GameBtn/BtnEventType";
import { GameLabel } from "../../../extension/game/GameLabel";
import { GameSprite } from "../../../extension/game/GameSprite";
import { DateUtils } from "../../../extension/utils/DateUtils";
import { BattlePlayBack_Battle_C2S, EBattleResult_Battle_Enum } from "../../../proxy/proto/BattleProto";
import { AOIMemberInfo_GuildFortress_S2C, PersonalFightRecord_GuildFortress_S2C } from "../../../proxy/proto/GuildFortressProto";
import { BattleProxy } from "../../../proxy/proxy/BattleProxy";
import { CommonButtonComponent } from "../../common/component/CommonButtonComponent";
import { GuildFortressBattleMgr } from "../battle/GuildFortressBattleMgr";
import { GuildFortressBattleBuildInfoVo } from "../battle/vos/GuildFortressBattleBuildInfoVo";
import { GuildFortressPlayerItem } from "./GuildFortressPlayerItem";


const { ccclass, property } = cc._decorator;

export interface GuildFortressWarDetailItemCompData {
    mainInfo: PersonalFightRecord_GuildFortress_S2C;
    playerItemCustomClick?: (playerId: number) => any;
}


@ccclass
export class GuildFortressWarDetailItemComp extends cc.Component implements IListItem {
    index: number;

    @property(GameSprite)
    resultLeft: GameSprite = undefined

    @property(GameLabel)
    fightLeft: GameLabel = undefined

    @property(GameLabel)
    nameLeft: GameLabel = undefined

    @property(GameLabel)
    serverLeft: GameLabel = undefined


    @property(cc.Node)
    playerLeft: cc.Node = undefined

    //////

    @property(GameSprite)
    resultRight: GameSprite = undefined

    @property(GameLabel)
    fightRight: GameLabel = undefined

    @property(GameLabel)
    nameRight: GameLabel = undefined

    @property(GameLabel)
    serverRight: GameLabel = undefined

    @property(cc.Node)
    playerRight: cc.Node = undefined

    /////

    @property(GameLabel)
    dateLb: GameLabel = undefined


    @property(CommonButtonComponent)
    detail_Btn: CommonButtonComponent = undefined;


    @property(GameSprite)
    buildImg: GameSprite = undefined



    private _data: GuildFortressWarDetailItemCompData = undefined

    get data(): GuildFortressWarDetailItemCompData {
        return this._data
    }


    set data(value: GuildFortressWarDetailItemCompData) {
        this._data = value

        this.dateLb.string = DateUtils.formatTime(value.mainInfo.dt * 1000, i18n("yyyy年MM月dd日hh:mm:ss"))

        let mainInfo = value.mainInfo
        let leftPlayer: AOIMemberInfo_GuildFortress_S2C = undefined;
        let rightPlayer: AOIMemberInfo_GuildFortress_S2C = undefined
        let leftWin: EBattleResult_Battle_Enum = EBattleResult_Battle_Enum.EBattleResultDraw

      
        leftPlayer = mainInfo.attacker;
        rightPlayer = mainInfo.defender
        leftWin = mainInfo.fightResult


        //结果
        if (leftWin == EBattleResult_Battle_Enum.EBattleResultWin) {
            this.resultLeft.source = 'guildFortress/ui/auto/gj_img_shengli'
            this.resultRight.source = 'guildFortress/ui/auto/gj_img_shibai'
        }
        else if (leftWin == EBattleResult_Battle_Enum.EBattleResultLose) {
            this.resultRight.source = 'guildFortress/ui/auto/gj_img_shengli'
            this.resultLeft.source = 'guildFortress/ui/auto/gj_img_shibai'
        }
        else if (leftWin == EBattleResult_Battle_Enum.EBattleResultDraw) {
            this.resultRight.source = 'guildFortress/ui/auto/gj_img_shengli'
            this.resultLeft.source = 'guildFortress/ui/auto/gj_img_shengli'
        }


        this.fightLeft.string = NumberFormatUtils.formatNumStyle1(leftPlayer.fightCap)
        this.serverLeft.string = `【${leftPlayer.serverId}服】`
        this.nameLeft.string = leftPlayer.name
        this.playerLeft.getComponent(GuildFortressPlayerItem).data = { playerId: leftPlayer.playerId, customClick: value.playerItemCustomClick }




        //看是玩家还是堡垒
        if (rightPlayer) {
            //战力
            this.fightRight.string = NumberFormatUtils.formatNumStyle1(rightPlayer.fightCap)
            //服务器
            this.serverRight.string = `【${rightPlayer.serverId}服】`
            //名字
            this.nameRight.string = rightPlayer.name
            this.playerRight.getComponent(GuildFortressPlayerItem).data = { playerId: rightPlayer.playerId, customClick: value.playerItemCustomClick }
            this.buildImg.node.parent.parent.active = false
            this.playerRight.active = true
            this.detail_Btn.node.active = true
        }
        else {
            this.buildImg.node.parent.parent.active = true
            this.playerRight.active = false
            let id = leftPlayer.gridId
            let ad: GuildFortressBattleBuildInfoVo = GuildFortressBattleMgr.Ins.getBuildInfo(id)
            if (ad) {
                this.fightRight.string = ''
                this.serverRight.string = ''
                this.nameRight.string = ad.name
            }
            this.detail_Btn.node.active = false
        }

    }

    protected onEnable(): void {
        this.detail_Btn.addListener(BtnEventType.OnTouchEnd, this._click, this)
    }
    protected onDisable(): void {
        this.detail_Btn.removeListener(BtnEventType.OnTouchEnd, this._click, this)

    }
    private _click() {
        let c2s: BattlePlayBack_Battle_C2S = new BattlePlayBack_Battle_C2S();
        c2s.uuids = new List<string>().add(this._data.mainInfo.fightUuid);
        BattleProxy.Ins.BattlePlayBackRequest(c2s, []);

    }
}
