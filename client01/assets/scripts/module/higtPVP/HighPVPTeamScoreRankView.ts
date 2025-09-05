import { ScrollerListComponent } from "../../component/ui/list/ScrollerListComponent";
import { ITabBarItemData, TabBarComponent } from "../../component/ui/tabbar/TabBarComponent";
import { BaseView } from "../../core/view/compoment/BaseView"
import { RefClass } from "../../extension/basecore/RefDecorator"
import { BtnEventType } from "../../extension/components/GameBtn/BtnEventType";
import { GameButton } from "../../extension/game/GameButton";
import { EEliminationArenaStage_Common_Enum } from "../../proxy/proto/CommonProto";
import { GetRanksR_EliminationArena_S2C } from "../../proxy/proto/EliminationArenaProto";
import { EliminationArenaModule } from "./EliminationArenaModule";
import { EliminationArenaEventType } from "./comp/EliminationArenaEventType";
import { HighPVPTeamScoreRankItemComp, HighPVPTeamScoreRankItemCompData } from "./comp/HighPVPTeamScoreRankItemComp";



/**
 *小组赛积分排行界面
 */
@RefClass
export class HighPVPTeamScoreRankView extends BaseView {
    private _selfRank: HighPVPTeamScoreRankItemComp;
    private _content: ScrollerListComponent<HighPVPTeamScoreRankItemCompData>;

    private _tabBar: TabBarComponent;
    private _tabPre: GameButton;
    private _tabNext: GameButton;

    private _curIndex: number = 0


    public constructor() {
        super()
        this.skinName = 'highPVP/prefab/highPVPTeamScoreRankView'
    }
    public init(root: cc.Node) {
        super.init(root, false)
        this._content = this.ResBase.getComponent("content", ScrollerListComponent);
        this._content.setItemComponent(HighPVPTeamScoreRankItemComp)

        this._selfRank = this.ResBase.getComponent("self", HighPVPTeamScoreRankItemComp);

        this._tabBar = this.ResBase.getComponent("tabBar", TabBarComponent);
        this._tabNext = this.ResBase.getComponent("tabNext", GameButton);
        this._tabPre = this.ResBase.getComponent("tabPre", GameButton);

    }

    private initTabbar() {
        let config: ITabBarItemData[] = []
        let nameArr = ['A', "B", 'C', "D", 'E', 'F', "G", "H"]
        for (let i = 0; i < 8; i++) {
            let data = {
                index: i,
                icon: "highPVP/ui/auto/wsdh_btn_anniuh2",
                iconSelect: "highPVP/ui/auto/wsdh_btn_anniuh1",
                text: `${nameArr[i]}组`,
            }
            config.push(data)
        }


        this._curIndex = -1
        this._tabBar.currentIndex = 0
        this._tabBar.setData(config)

        let myGroupId = EliminationArenaModule.Ins.getSelfGroup() ?? 1

        this._onTabbarTap(myGroupId - 1)
    }

    private _updateNextAndPreBtn() {
        this._tabPre.node.active = this._curIndex != 0
        this._tabNext.node.active = (this._curIndex + 1) < this._tabBar.data.length

    }



    public updateView(args: any): void {
        EliminationArenaModule.Ins.addListener(EliminationArenaEventType.getRankInfo, this._updateList, this)


        // let stage = EliminationArenaModule.Ins.getPVPPrecisionStageEnum()
        let stage = EliminationArenaModule.Ins.getPVPCurStage();

        if (!stage) {
            return
        }
        if (stage != EEliminationArenaStage_Common_Enum.GroupStage) {
            //没有分组的节点
            this._tabPre.node.parent.parent.active = false
            EliminationArenaModule.Ins.getPVPRankInfo(9);
        }
        else {
            this._tabPre.node.parent.parent.active = true
            this.initTabbar()
        }
    }


    private _updateList(arg, info1) {
        if (info1 && info1[0]) {
            let info: GetRanksR_EliminationArena_S2C = info1[0]
            let dataList: HighPVPTeamScoreRankItemCompData[] = []
            if (info.ranks && info.ranks.length > 0) {
                info.ranks.forEach((value) => {
                    let data: HighPVPTeamScoreRankItemCompData = {
                        rankInfo: value
                    }
                    dataList.push(data)
                })
            }
            if (dataList.length > 0) {
                dataList.sort((a, b) => {
                    return a.rankInfo.rank - b.rankInfo.rank
                })
            }
            let tabHeight = this._tabPre.node.parent.parent.active ? 80 : 0

            let stage = EliminationArenaModule.Ins.getPVPCurStage();
            //840总高度
            //自己147，，筛选80
            if (info.selfRank && info.selfRank.playerBaseInfo && stage != EEliminationArenaStage_Common_Enum.GroupStage) {
                let selfRankInfo = info.selfRank;
                this._selfRank.data = { rankInfo: selfRankInfo }
                this._selfRank.node.active = true
            }
            else {
                this._selfRank.node.active = false
            }
            let selfHeight = this._selfRank.node.active ? 135 : 0
            this._content.scrollerView.node.height = 840 - selfHeight - tabHeight
            this._content.dataProvider = dataList

        }
    }


    private _onTabbarTap(index: number) {
        if (index == this._curIndex) return
        this._curIndex = index
        EliminationArenaModule.Ins.getPVPRankInfo(this._curIndex + 1);
        this._tabBar.setIndex(this._curIndex, false)
        let max = -250
        let min = -1075
        let spanx = 164
        let endx = -250
        if (this._curIndex > 1) {
            endx = -250 - (this._curIndex - 1) * spanx
        }
        if (endx > max) endx = max
        if (endx < min) endx = min
        this._tabBar.node.x = endx
        this._updateNextAndPreBtn()
    }


    protected addEvents(): void {
        this._tabBar.onItemSelectCallback = this._onTabbarTap.bind(this)
        this._tabNext.addListener(BtnEventType.OnTouchEnd, this._nextFun, this)
        this._tabPre.addListener(BtnEventType.OnTouchEnd, this._preFun, this)

    }

    protected removeEvents(): void {
        this._tabBar.onItemSelectCallback = undefined

        this._tabNext.removeListener(BtnEventType.OnTouchEnd, this._nextFun, this)
        this._tabPre.removeListener(BtnEventType.OnTouchEnd, this._preFun, this)
        EliminationArenaModule.Ins.removeListener(EliminationArenaEventType.getRankInfo, this._updateList, this)

    }

    private _preFun() {
        this._onTabbarTap(this._curIndex - 1)
    }

    private _nextFun() {
        this._onTabbarTap(this._curIndex + 1)
    }
}