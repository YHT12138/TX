import { IListItem } from "../../../component/ui/list/ListView";
import { UIMgr } from "../../../core/manager/UIMgr";
import { NumberFormatUtils } from "../../../core/utils/NumberFormatUtils";
import { BtnEventType } from "../../../extension/components/GameBtn/BtnEventType";
import { GameButton } from "../../../extension/game/GameButton";
import { GameSprite } from "../../../extension/game/GameSprite";
import { UILayerType } from "../../../extension/view/types/UILayerType";
import { CommonRankItem_GameDef_S2C } from "../../../proxy/proto/GameDefProto";
import { CommonButtonComponent } from "../../common/component/CommonButtonComponent";
import { PlayerHeadDataComponent } from "../../player/PlayerHeadDataComponent";
import { HighPVPBattleRecordView, HighPVPBattleRecordViewData } from "../HighPVPBattleRecordView";



const { ccclass, property } = cc._decorator;

export interface HighPVPTeamScoreRankItemCompData {
    rankInfo: CommonRankItem_GameDef_S2C

}

@ccclass
export class HighPVPTeamScoreRankItemComp extends cc.Component implements IListItem {

    @property(cc.Label)
    playerName: cc.Label = undefined

    @property(cc.Label)
    serverLb: cc.Label = undefined

    @property(GameSprite)
    rankImg: GameSprite = undefined

    @property(cc.Label)
    rankLb: cc.Label = undefined

    @property(cc.Label)
    fightLb: cc.Label = undefined

    @property(cc.Label)
    scoreLb: cc.Label = undefined

    @property(CommonButtonComponent)
    rePlayBtn: CommonButtonComponent = undefined

    @property(cc.Node)
    playerNode: cc.Node = undefined


    index: number;

    private _data: HighPVPTeamScoreRankItemCompData

    get data() {
        return this._data
    }

    set data(value: HighPVPTeamScoreRankItemCompData) {
        this._data = value
        if (value.rankInfo.rank > 3) {
            this.rankImg.node.opacity = 0
            this.rankLb.node.opacity = 255
            this.rankLb.string = String(value.rankInfo.rank)
        }
        else {
            this.rankLb.node.opacity = 0
            this.rankImg.node.opacity = 255
            if (value.rankInfo.rank == 1) {
                this.rankImg.source = 'highPVP/ui/auto/phb_img_diyiming'
            }
            else if (value.rankInfo.rank == 2) {
                this.rankImg.source = 'highPVP/ui/auto/phb_img_dierming'
            }
            else {
                this.rankImg.source = 'highPVP/ui/auto/phb_img_disanming'
            }
            this.rankImg.node.scale = 0.8

        }

        this.playerName.string = ` ${value.rankInfo.playerBaseInfo.name}`;

        let comp = this.playerNode.getComponent(PlayerHeadDataComponent);

        let GButton = this.playerNode.getComponent(GameButton);
        
        if (GButton) {
            GButton.enabled = false;
        }


        comp.data = { baseInfo: value.rankInfo.playerBaseInfo }
        comp.blockArrest = true;

        this.playerNode.scale = 0.85;

        let num = JSON.parse(value.rankInfo.additionInfo)?.fightCap ?? 0
        this.fightLb.string = NumberFormatUtils.formatNumStyle1(num)

        this.scoreLb.string = String(value.rankInfo.key) ?? ''

        this.serverLb.string = ` [${this._data.rankInfo.playerBaseInfo.serverId}]服`

    }


    protected onEnable(): void {
        this.rePlayBtn.addListener(BtnEventType.OnTouchEnd, this._openHisToryView, this)
    }

    protected onDisable(): void {
        this.rePlayBtn.removeListener(BtnEventType.OnTouchEnd, this._openHisToryView, this)

    }

    private _openHisToryView() {
        let c: HighPVPBattleRecordViewData = {
            playerId: this._data.rankInfo.playerBaseInfo.playerId
        }
        UIMgr.Ins.open(HighPVPBattleRecordView, UILayerType.View, c)
    }


}
