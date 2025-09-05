import { ScrollerListComponent } from "../../component/ui/list/ScrollerListComponent";
import { TabBarComponent, ITabBarItemData } from "../../component/ui/tabbar/TabBarComponent";
import { TimerManager } from "../../core/manager/TimerManager";
import { ResPathUtils } from "../../core/utils/ResPathUtils";
import { BasePanel } from "../../core/view/compoment/BasePanel";

import { RefClass } from "../../extension/basecore/RefDecorator";

import { EEliminationArenaStage_Common_Enum } from "../../proxy/proto/CommonProto";

import { EliminationArenaModule } from "./EliminationArenaModule";
import { EliminationArenaEventType, HighPVPBattleData } from "./comp/EliminationArenaEventType";
import { HighPVPBattleListItemCompData } from "./comp/HighPVPBattleListItemComp";



export interface HighPVPBattleRecordViewData {
    playerId: number
}


/**
 * 历史战绩界面(传入玩家id即可)
 * 1.玩家自己的历史记录
 * 2.从排行榜查看其他人的历史记录界面
 */
@RefClass
export class HighPVPBattleRecordView extends BasePanel {


    private _tabbar: TabBarComponent;
    private _curIndex = 0
    private _viewData: HighPVPBattleRecordViewData = undefined


    private _list: ScrollerListComponent<HighPVPBattleListItemCompData>;

    public constructor() {
        super()
        this.skinName = 'highPVP/prefab/highPVPBattleRecordView'
    }
    public init(root: cc.Node) {
        super.init(root)

        this._tabbar = this.ResBase.getComponent("tabbar", TabBarComponent);
        this._list = this.ResBase.getComponent("list", ScrollerListComponent);


    }

    public updateView(data: HighPVPBattleRecordViewData): void {
        if (!data) return
        this._viewData = data
        let config: ITabBarItemData[] = []

        EliminationArenaModule.Ins.addListener(EliminationArenaEventType.GetBattleList, this._updateList, this)

        config.push({
            icon: ResPathUtils.getCommonTexturePath('tab/dw_btn_anniu'),
            text: i18n('小组赛'),
            index: 0,
        })
        config.push({
            icon: ResPathUtils.getCommonTexturePath('tab/dw_btn_anniu'),
            text: i18n('淘汰赛'),
            index: 1,
        })


        this._curIndex = -1
        this._tabbar.currentIndex = 0
        this._tabbar.setData(config)
        this._onTabbarTap(0)

    }

    private _onTabbarTap(index: number) {
        if (index == this._curIndex) return
        this._curIndex = index
        switch (index) {
            case 0:
                let stage = EEliminationArenaStage_Common_Enum.GroupStage
                let data1 = EliminationArenaModule.Ins.getPlayerBattleList(this._viewData.playerId, stage);
                if (data1) {
                    this._updateList(undefined, [data1])
                }
                break
            case 1:
                let stage1 = EEliminationArenaStage_Common_Enum.Elimination32
                let data2 = EliminationArenaModule.Ins.getPlayerBattleList(this._viewData.playerId, stage1);
                if (data2) {
                    this._updateList(undefined, [data2])
                }
                break
        }
    }


    private _updateList(arg, args1) {
        let dataList: HighPVPBattleListItemCompData[] = []
        let reallyDataList: HighPVPBattleListItemCompData[] = []
        if (args1 && args1[0]) {
            let info: HighPVPBattleData = args1[0]
            if (info.battleInfo.roundBattleInfos) {
                dataList = EliminationArenaModule.Ins.dealBattleInfo(info.battleInfo, this._viewData.playerId)
            }
            if (dataList.length > 0) {
                //排序    
                dataList.sort((a, b) => {
                    return b.battleDt - a.battleDt
                })
                let curTime = TimerManager.Ins.getServerTime(false)
                //过滤一下
                dataList.forEach((value) => {
                    if ((value.battleDt + 5 * 60) < curTime) {
                        reallyDataList.push(value)
                    }
                })
            }
        }
        this._list.dataProvider = reallyDataList
    }


    protected addEvents(): void {
        this._tabbar.onItemSelectCallback = this._onTabbarTap.bind(this)


    }

    protected removeEvents(): void {
        this._tabbar.onItemSelectCallback = undefined

        EliminationArenaModule.Ins.removeListener(EliminationArenaEventType.GetBattleList, this._updateList, this)

    }





}