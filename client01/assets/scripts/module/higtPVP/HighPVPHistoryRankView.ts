import { ITabBarItemData, TabBarComponent } from "../../component/ui/tabbar/TabBarComponent";
import { UIMgr } from "../../core/manager/UIMgr";
import { PopMgr } from "../../core/popMessage/PopMgr";
import { BaseView } from "../../core/view/compoment/BaseView"
import { Dictionary } from "../../extension/basecore/Dictionary";
import { List } from "../../extension/basecore/List";
import { RefClass } from "../../extension/basecore/RefDecorator"
import { BtnEventType } from "../../extension/components/GameBtn/BtnEventType";
import { GameButton } from "../../extension/game/GameButton";
import { UILayerType } from "../../extension/view/types/UILayerType";
import { TopDataInfo_EliminationArena_S2C } from "../../proxy/proto/EliminationArenaProto";
import { BaseInfo_GameDef_S2C } from "../../proxy/proto/GameDefProto";
import { CommonButtonComponent } from "../common/component/CommonButtonComponent";
import { EliminationArenaModule } from "./EliminationArenaModule";
import { HighPVPEntranceView } from "./HighPVPEntranceView";
import { EliminationArenaEventType } from "./comp/EliminationArenaEventType";
import { HighPVPHistoryRankItemComp, HighPVPHistoryRankItemCompData } from "./comp/HighPVPHistoryListItemComp";



/**
 *历史前三界面
 */
@RefClass
export class HighPVPHistoryRankView extends BaseView {
    private _player2: HighPVPHistoryRankItemComp;
    private _tabBarScrollView: cc.Node;

    private _player3: HighPVPHistoryRankItemComp;
    private _tabBar: TabBarComponent;

    private _closeBtn: CommonButtonComponent;
    private _tittleLabel: cc.Label;

    private _player1: HighPVPHistoryRankItemComp;
    // private _SeasonLb: cc.Label;
    private _preBtn: GameButton;
    private _nextBtn: GameButton;

    private _curIndex: number = 0

    private _maxSeaNum: number = 1;
    public constructor() {
        super()
        this.skinName = 'highPVP/prefab/highPVPHistoryRankView'
    }
    public init(root: cc.Node) {
        super.init(root, false)

        this._player1 = this.ResBase.getComponent("useNode1", HighPVPHistoryRankItemComp);
        this._player3 = this.ResBase.getComponent("useNode3", HighPVPHistoryRankItemComp);
        this._player2 = this.ResBase.getComponent("useNode2", HighPVPHistoryRankItemComp);
        this._tabBar = this.ResBase.getComponent("tabBar", TabBarComponent);
        this._closeBtn = this.ResBase.getComponent("closeBtn", CommonButtonComponent);
        this._tittleLabel = this.ResBase.getComponent("tittleLabel", cc.Label);
        // this._SeasonLb = this.ResBase.getComponent("SeasonLb", cc.Label);
        this._tabBarScrollView = this.ResBase.getNode("tabBarScrollView");
        this._preBtn = this.ResBase.getComponent("lastBtn", GameButton);
        this._nextBtn = this.ResBase.getComponent("nextBtn", GameButton);

    }

    public updateView(args: any): void {
        EliminationArenaModule.Ins.addListener(EliminationArenaEventType.getTop3Info, this._udpateInfo, this)
        EliminationArenaModule.Ins.addListener(EliminationArenaEventType.topAddUpdate, this._addInfoBack, this)
        this._tabBarScrollView.active = false
        this._tittleLabel.node.active = false
        this._preBtn.node.active = false;
        this._nextBtn.node.active = false
        this._recordInfo = undefined
        // this._SeasonLb.string = EliminationArenaModule.Ins.getPVPSeason() + '赛季'
        this._player2.setEmptyInfo()
        this._player1.setEmptyInfo()
        this._player3.setEmptyInfo()
        EliminationArenaModule.Ins.getHisTop3Info()
    }


    private _udpateInfo() {
        let info = EliminationArenaModule.Ins.top3Info;
        let seaLength = info?.historyTopData?.length;
        if (seaLength && seaLength > 0) {
            this._tabBarScrollView.active = true
            this._tittleLabel.node.active = true
            let config: ITabBarItemData[] = [];
            this._maxSeaNum = 0;
            for (let i = 0; i < seaLength; i++) {
                let data = {
                    index: info?.historyTopData.get(i).season,
                    icon: 'highPVP/ui/auto/wsdh_btn_anniu8',
                    iconSelect: 'highPVP/ui/auto/wsdh_btn_anniu7',
                    text: i18n`第${info?.historyTopData.get(i).season}赛季`,
                }
                config.push(data);
                if (data.index > this._maxSeaNum) {
                    this._maxSeaNum = data.index;
                }
            }
            this._curIndex = -1
            this._tabBar.currentIndex = 0
            config.sort((a, b) => {
                return a.index - b.index
            })
            this._tabBar.setData(config)
            this._tabBar.setIndex(config[config.length - 1].index, false)
            this._onTabbarTap(config[config.length - 1].index)
            if (seaLength == 1) {
                this._tabBarScrollView.active = false
                this._tittleLabel.node.active = false
                this._preBtn.node.active = false;
                this._nextBtn.node.active = false
            }
        }
        else {
            this._tabBarScrollView.active = false
            this._tittleLabel.node.active = false
            this._preBtn.node.active = false;
            this._nextBtn.node.active = false
        }


    }


    private _updateNextAndPreBtn() {
        let max = this._tabBar.data.length ?? 1
        max -= 1;

        let index = undefined;

        for (let i = 0; i < this._tabBar.data.length; i++) {
            if (this._tabBar.data[i].index == this._curIndex) {
                index = i
                break
            }
        }

        if (index != undefined) {
            this._nextBtn.node.active = index >= max ? false : true
            this._preBtn.node.active = index == 0 ? false : true

        }
        else {
            this._nextBtn.node.active = false
            this._preBtn.node.active = false

        }


    }


    private _preFun() {

        let index = undefined;

        for (let i = 0; i < this._tabBar.data.length; i++) {
            if (this._tabBar.data[i].index == this._curIndex) {
                index = i
                break
            }
        };




        this._tabBar.setIndex(this._tabBar.data[index - 1].index, true)
    }
    private _nextFun() {

        let index = undefined;

        for (let i = 0; i < this._tabBar.data.length; i++) {
            if (this._tabBar.data[i].index == this._curIndex) {
                index = i
                break
            }
        };



        this._tabBar.setIndex(this._tabBar.data[index + 1].index, true)

        // this._tabBar.setIndex(this._curIndex + 1, true)

    }


    protected addEvents(): void {
        this._tabBar.onItemSelectCallback = this._onTabbarTap.bind(this)

        this._closeBtn.addListener(BtnEventType.OnTouchEnd, this._onClickCloseBtn, this)


        this._preBtn.addListener(BtnEventType.OnTouchEnd, this._preFun, this)
        this._nextBtn.addListener(BtnEventType.OnTouchEnd, this._nextFun, this)

    }

    protected removeEvents(): void {
        this._tabBar.onItemSelectCallback = undefined

        this._closeBtn.removeListener(BtnEventType.OnTouchEnd, this._onClickCloseBtn, this)

        EliminationArenaModule.Ins.removeListener(EliminationArenaEventType.getTop3Info, this._udpateInfo, this)
        EliminationArenaModule.Ins.removeListener(EliminationArenaEventType.topAddUpdate, this._addInfoBack, this)
        this._recordInfo = undefined
        this._preBtn.removeListener(BtnEventType.OnTouchEnd, this._preFun, this)
        this._nextBtn.removeListener(BtnEventType.OnTouchEnd, this._nextFun, this)
    }



    private _onClickCloseBtn(): void {
        UIMgr.Ins.open(HighPVPEntranceView, UILayerType.FullScreen);
        this.close();
    }


    private _onTabbarTap(index: number) {
        if (this._curIndex == index) {
            return
        }
        this._curIndex = index
        this._updateNextAndPreBtn()
        let info = EliminationArenaModule.Ins.top3Info;
        this._tittleLabel.string =  i18n`第${info?.historyTopData.get(this._curIndex).season}赛季`
        let playerDic = new Dictionary<number, BaseInfo_GameDef_S2C>()
        info.baseInfos.forEach((value) => {
            playerDic.setValue(value.playerId, value)
        })

        let seaNum = this._curIndex

        let seaData: List<TopDataInfo_EliminationArena_S2C> = undefined
        for (let i = 0; i < info.historyTopData.length; i++) {
            let hisOne = info.historyTopData.get(i)
            if (hisOne.season == seaNum) {
                seaData = hisOne.topDataInfo
                break
            }
        }


        seaData.forEach((value) => {
            let id = value.playerId;
            let addNum = value.thumbsUpTimes;
            let topPlayerInfo: HighPVPHistoryRankItemCompData = {
                playerInfo: playerDic.getValue(id),
                clickFun: this._clickFun.bind(this),
                isAdd: EliminationArenaModule.Ins.isPlayerAdd(id, seaNum),
                addNum: addNum,
                rank: value.rank,
                seaNum: seaNum,
                isShowAddBtn: seaNum == this._maxSeaNum
            }
            this[`_player${value.rank}`].data = topPlayerInfo
        })
    }


    private _addInfoBack(args, args1) {
        if (args1 && args1[0]) {
            let backInfo: Dictionary<number, number> = args1[0]
            if (this._recordInfo) {
                let preData: HighPVPHistoryRankItemCompData = this._recordInfo
                preData.isAdd = true;
                preData.addNum = backInfo.getValue(preData.playerInfo.playerId)
                this[`_player${this._recordInfo.rank}`].data = preData
            }
        }
    }


    private _recordInfo: HighPVPHistoryRankItemCompData = undefined

    private _clickFun(data: HighPVPHistoryRankItemCompData) {
        if (data.isAdd) {
            PopMgr.Ins.show(i18n('今天已经点赞过该玩家啦，请明天再来'))
        }
        else {
            this._recordInfo = data
            EliminationArenaModule.Ins.topAddRequest(data.playerInfo.playerId, this._curIndex)
        }
    }

}