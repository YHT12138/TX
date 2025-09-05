import { ScrollerListComponent } from "../../component/ui/list/ScrollerListComponent";
import { RankingRewardLO } from "../../config/RankingRewardLO";
import { BaseView } from "../../core/view/compoment/BaseView"
import { RefClass } from "../../extension/basecore/RefDecorator"
import { EEliminationArenaStage_Common_Enum } from "../../proxy/proto/CommonProto";
import { GetRanksR_EliminationArena_S2C } from "../../proxy/proto/EliminationArenaProto";
import { RankingType_Ranking_Enum } from "../../proxy/proto/RankingProto";

import { EliminationArenaModule } from "./EliminationArenaModule";
import { EliminationArenaEventType } from "./comp/EliminationArenaEventType";
import { HighPVPRewardItemComp, HighPVPRewardItemCompData } from "./comp/HighPVPRewardItemComp";




/**
 * 奖励界面(自己使用，根据状态显示不同奖励)
 *  */
@RefClass
export class HighPVPRewardView extends BaseView {
    private _content: ScrollerListComponent<HighPVPRewardItemCompData>;
    private _self: HighPVPRewardItemComp;
    public constructor() {
        super()
        this.skinName = 'highPVP/prefab/highPVPRewardView'
    }
    public init(root: cc.Node) {
        super.init(root, false)
        this._self = this.ResBase.getComponent("self", HighPVPRewardItemComp);
        this._content = this.ResBase.getComponent("content", ScrollerListComponent);
        this._content.setItemComponent(HighPVPRewardItemComp)
    }

    public updateView(args: any): void {
        EliminationArenaModule.Ins.addListener(EliminationArenaEventType.getRankInfo, this._updateSelf, this)

        //自己有身份，并且自己处于这个赛季
        let self = EliminationArenaModule.Ins.getSelfStage()
        let cur = EliminationArenaModule.Ins.getPVPCurStage()
        if (self && self >= cur) {
            let groupId = 9
            if (cur == EEliminationArenaStage_Common_Enum.GroupStage) {
                groupId = EliminationArenaModule.Ins.getSelfGroup();
                this._self.node.active = false;
            }
            else{
                this._self.node.active = true;
            }

            this._updateList()

            EliminationArenaModule.Ins.getPVPRankInfo(groupId)
        }
        else {

            this._self.node.active = false
            this._updateList()

        }



    }


    protected addEvents(): void {
    }

    protected removeEvents(): void {
        EliminationArenaModule.Ins.removeListener(EliminationArenaEventType.getRankInfo, this._updateSelf, this)
    }

    private _updateList() {
        let type = RankingType_Ranking_Enum.RankingTypeEliminationArenaEliminate
        // if (EliminationArenaModule.Ins.getPVPCurStage() == EEliminationArenaStage_Common_Enum.GroupStage) {
        //     type = RankingType_Ranking_Enum.RankingTypeEliminationArenaGroup
        // }
        let dataList: HighPVPRewardItemCompData[] = []
        let store = RankingRewardLO.store.getValues()
        store.forEach((value) => {
            if (value.type == type) {
                let data: HighPVPRewardItemCompData = {
                    rankLower: value.rankLower,
                    rankUpper: value.rankUpper,
                    reward: JSON.parse(value.rewards)
                }
                dataList.push(data)
            }
        })
        dataList.sort((a, b) => {
            return a.rankLower - b.rankLower
        })
        let selfHeight = this._self.node.active ? 135 : 0

        this._content.scrollerView.node.height = 850 - selfHeight


        this._content.dataProvider = dataList
    }


    private _updateSelf(arg, args2) {
        if (args2 && args2[0]) {
            let info: GetRanksR_EliminationArena_S2C = args2[0]
            if (info.selfRank) {
                let rew = undefined
                for (let i = 0; i < this._content.dataProvider.length; i++) {
                    let value = this._content.dataProvider[i];
                    if (info.selfRank.rank >= value.rankUpper && info.selfRank.rank <= value.rankLower) {
                        rew = value.reward
                        break
                    }
                }
                let data: HighPVPRewardItemCompData = {
                    rankLower: info.selfRank.rank,
                    rankUpper: info.selfRank.rank,
                    reward: rew
                }
                this._self.data = data
            }
        }
    }





}