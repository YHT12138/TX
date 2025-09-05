
import { ListItemRenderComponent } from "../../../component/ui/list/ListItemRenderComponent";
import { List } from "../../../extension/basecore/List";
import { SelectFilterItemDataComponent } from "../../bag/view/SelectFilterItemDataComponent";
import { RankDataInfo } from "./RankDataComponent";
import { RankModule } from "../RankModule";
import { RankingType_Ranking_Enum } from "../../../proxy/proto/RankingProto";
import { CommonRankItem_GameDef_S2C } from "../../../proxy/proto/GameDefProto";
import { PlayerModule } from "../../player/PlayerModule";
import { GuildModule } from "../../guild/GuildModule";
import { RankTypeToKeyName } from "../types/RankEnumType";


const { ccclass } = cc._decorator;

interface RankListDataInfo {
    rankType: number,
    rankSubType?: number,
}

@ccclass
export class RankListDataComponent extends ListItemRenderComponent<RankListDataInfo> {
    public typeList = [
        {
            vo: { "type": RankingType_Ranking_Enum.RankingTypeLevel },
            "iconSource": "ui/common/btn_yq/common_yeqian_dengjii_0",
            "choseSource": "ui/common/btn_yq/common_yeqian_dengjii_1",
            chosen: false,
        },
        {
            vo: { "type": RankingType_Ranking_Enum.RankingTypeFightCap },
            "iconSource": "ui/common/btn_yq/common_yeqian_zhanli_0",
            "choseSource": "ui/common/btn_yq/common_yeqian_zhanli_1",
            chosen: false,
        },

    ]

    private rankData?: {
        // 玩家自己的排名信息
        selfRank?: CommonRankItem_GameDef_S2C,
        //排行榜
        ranks: List<CommonRankItem_GameDef_S2C>,
        //获取排行榜的时间
        dt?: number,
    }

    dataChanged() {
        if (!this.data) return
        this.rankData = RankModule.Ins.getLocalRankList(this.data.rankType)
        if (!this.rankData) {
            this.rankData = {
                selfRank: {
                    rank: 0,
                    key: 0,
                    playerBaseInfo: PlayerModule.Ins.playerInfo,
                    // guildBaseInfo: GuildModule.Ins.playerGuildDetail,
                    additionInfo: "",
                },
                ranks: new List(),
                dt: 0
            }
        }
        if (this.rankData)
            super.dataChanged()
    }

    topNData(rank = "") {
        if (!this.data) return undefined
        let rankData = this.rankData
        if (rankData) {
            let ranks = rankData.ranks
            let targetRank = JSON.parse(rank || "9999")
            let ret: RankDataInfo | undefined
            ranks && ranks.forEach(e => {
                if (e.rank == targetRank) {
                    ret = { info: e, rankType: this.data?.rankType || 0 }
                }
            })
            if (ret)
                return { data: ret }
            else return { data: { rankType: this.data?.rankType || 0 } }
        }
    }

    selfRankData() {
        if (!this.data) return undefined
        let rankData = this.rankData
        if (rankData) {
            let selfRank = rankData.selfRank
            let ret: RankDataInfo | undefined
            if (selfRank)
                ret = { info: selfRank, rankType: this.data?.rankType || 0 }
            if (ret) {
                return { data: ret }
            }
        }
    }

    lb_selfRank() {
        if (!this.data) return undefined
        let rankData = this.rankData
        if (rankData) {
            let selfRank = rankData.selfRank
            let keyText = i18n(RankTypeToKeyName[this.data.rankType])
            if (!rankData.selfRank.rank) {
                return { string: i18n`未上榜` }
            } else {
                return { string: `${selfRank.rank}` }
            }
        }
    }

    lb_selfKey() {
        if (!this.data) return undefined
        let rankData = this.rankData
        if (rankData) {
            let selfRank = rankData.selfRank
            if (!rankData.selfRank.key) {
                return { string: `0` }
            } else {
                return { string: `${selfRank.key}` }
            }
        }
    }

    lb_keyText() {
        let keyText = i18n(RankTypeToKeyName[this.data.rankType])
        return { string: keyText }
    }

    rankList(exclusiveListString = "[]") {
        if (!this.data) return
        let exclusiveList = JSON.parse(exclusiveListString) as Array<number>
        let rankData = this.rankData
        if (rankData) {
            let arr: any[] = []
            let ranks = rankData.ranks
            ranks && ranks.forEach(e => {
                if (exclusiveList.indexOf(e.rank || 0) < 0) {
                    arr.push({ info: e, rankType: this.data?.rankType || 0 })
                }
            })
            return { dataProvider: arr }
        }
    }

    getTypeList() {
        let arr = this.typeList
        arr.forEach(e => {
            e.chosen = e.vo.type == this.data?.rankType
        })
        return {
            dataProvider: arr
        }
    }

    changeType(param: any, targetNode: cc.Node) {
        let selectFilterItemDataComponent = targetNode.getComponent(SelectFilterItemDataComponent)
        let vo = selectFilterItemDataComponent?.data?.vo
        if (vo && this.data) {
            this.data.rankType = vo.type
            this.dataChanged()
        }
    }
}
