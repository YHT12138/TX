import { IListItem } from "../../component/ui/list/ListView";
import { BaseComponent } from "../../extension/components/BaseComponent";
import { GameLabel } from "../../extension/game/GameLabel";
import { GameSprite } from "../../extension/game/GameSprite";
import { EMiniGameType_Common_Enum } from "../../proxy/proto/CommonProto";
import { BaseInfo_GameDef_S2C } from "../../proxy/proto/GameDefProto";
import { RankInfo_MiniGame_S2C } from "../../proxy/proto/MiniGameProto";
import { PlayerHeadDataComponent } from "../player/PlayerHeadDataComponent";
import { PlayerModule } from "../player/PlayerModule";
import { GameHallModule } from "./GameHallModule";


const { ccclass, property } = cc._decorator;

export interface MiniGameRankItemData {
    info: RankInfo_MiniGame_S2C,
    type: EMiniGameType_Common_Enum,
    level: number,
    isSelf: boolean
}

@ccclass
export class MiniGameRankItem extends BaseComponent implements IListItem {


    @property(GameLabel)
    rankNum: GameLabel = null

    @property(GameSprite)
    rankImg: GameSprite = null

    @property(GameLabel)
    useTimeLb: GameLabel = null
    @property(GameLabel)
    severId: GameLabel = null
    @property(GameLabel)
    nameLb: GameLabel = null
    @property(cc.Node)
    HeadDataComponent: cc.Node = null

    public index: number;

    private _data: MiniGameRankItemData

    get data() {
        return this._data
    }

    set data(value: MiniGameRankItemData) {
        this._data = value
        this.severId.node.active = false
        let info = value.info
        let fontSize = 50
        if (!value.isSelf) {
            this.rankNum.string = String(info.rank)
            this.nameLb.string = info.info.playerName
            this.useTimeLb.string = String(info?.useTime) + '秒'

            let comp = this.HeadDataComponent.getComponent(PlayerHeadDataComponent)
            let baseInfo: BaseInfo_GameDef_S2C = {
                avatar: info.info.avatar,
                playerId: info.info.playerId,
                moduleBaseList: null
            }
            comp.data = { playerId: info.info.playerId, baseInfo: baseInfo }

        }
        else {
            this.nameLb.string = PlayerModule.Ins.playerInfo.name
            if (info) {
                this.rankNum.string = String(info.rank)
                this.useTimeLb.string = String(info?.useTime) + '秒'

            }
            else {
                this.rankNum.string = '未上榜'
                fontSize = 40
                this.useTimeLb.string = (GameHallModule.Ins.getRankUseTimeByTypeAndLevel(this._data.type, this._data.level)) + '秒'
            }
            let comp = this.HeadDataComponent.getComponent(PlayerHeadDataComponent)
            let baseInfo: BaseInfo_GameDef_S2C = {
                avatar: PlayerModule.Ins.playerInfo.avatar,
                playerId: PlayerModule.Ins.playerInfo.playerId,
                moduleBaseList: null
            }
            comp.data = { playerId: PlayerModule.Ins.playerInfo.playerId, baseInfo: baseInfo }
        }
        this.rankNum.fontSize = fontSize

        if (info && info.rank <= 3) {
            this.rankNum.node.opacity = 0
            this.rankImg.node.opacity = 255
            if (info.rank == 1) {
                this.rankImg.source = 'GameHall/ui/auto/phb_img_diyiming'
            }
            else if (info.rank == 2) {
                this.rankImg.source = 'GameHall/ui/auto/phb_img_dierming'

            } else if (info.rank == 3) {
                this.rankImg.source = 'GameHall/ui/auto/phb_img_disanming'

            }
        }
        else {
            this.rankNum.node.opacity = 255
            this.rankImg.node.opacity = 0
        }


    }



}
