/*
 * @Author: yg
 * @Date: 2023/02/17
 * @Description: 荣耀殿堂界面
 */

import { ScrollerListComponent } from "../../../component/ui/list/ScrollerListComponent";
import { ITabBarItemData, TabBarComponent } from "../../../component/ui/tabbar/TabBarComponent";
import { ConstLO } from "../../../config/ConstLO";
import { UIMgr } from "../../../core/manager/UIMgr";
import { PopMgr } from "../../../core/popMessage/PopMgr";
import { BaseView } from "../../../core/view/compoment/BaseView";
import { Dictionary } from "../../../extension/basecore/Dictionary";
import { Json } from "../../../extension/basecore/Json";
import { List } from "../../../extension/basecore/List";
import { Mathf } from "../../../extension/basecore/Mathf";
import { RefClass } from "../../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../../extension/components/GameBtn/BtnEventType";
import { GameButton } from "../../../extension/game/GameButton";
import { UILayerType } from "../../../extension/view/types/UILayerType";
import { GetRankByAreaIdR_Qualifying_S2C } from "../../../proxy/proto/QualifyingProto";
import { QualifyingProxy } from "../../../proxy/proxy/QualifyingProxy";
import { CommonButtonComponent } from "../../common/component/CommonButtonComponent";
import { IQualifyHonourRankViewRankItemData, QualifyHonourRankViewRankItem } from "../items/QualifyHonourRankViewRankItem";
import { QualifyHonourRankViewTopItem, IQualifyHonourRankViewTopItemData } from "../items/QualifyHonourRankViewTopItem";
import { QualifyingModule } from "../QualifyingModule";
import { QualifyingModuleEventType } from "../types/QualifyingModuleEventType";
import { QualifyingMainView } from "./QualifyingMainView";

export interface IQualifyHonourRankViewData {
    area?: number;
}

@RefClass
export class QualifyHonourRankView extends BaseView {
    private _secondNode: QualifyHonourRankViewTopItem;
    private _thirdNode: QualifyHonourRankViewTopItem;
    private _firstNode: QualifyHonourRankViewTopItem;
    private _rankList: ScrollerListComponent<IQualifyHonourRankViewRankItemData>;
    private _closeBtn: CommonButtonComponent;
    private _tabBarScrollView: cc.ScrollView;
    private _tabBar: TabBarComponent;
    private _lastBtn: GameButton;
    private _nextBtn: GameButton;
    private _addLb_tips: cc.Label;

    private _curArea: number = -1;
    private _rankListInitHeight: number;

    private _playerIdAndRank: { [playerId: number]: number } = {}

    public constructor() {
        super();
        this.skinName = "qualifying/prefabs/qualifyHonourRankView";
        this.ignoreWidgetTopAdjust = true;
    }

    public init(root: cc.Node): void {
        super.init(root);
        this._secondNode = this.ResBase.getComponent("secondNode", QualifyHonourRankViewTopItem);
        this._thirdNode = this.ResBase.getComponent("thirdNode", QualifyHonourRankViewTopItem);
        this._firstNode = this.ResBase.getComponent("firstNode", QualifyHonourRankViewTopItem);
        this._rankList = this.ResBase.getComponent("rankList", ScrollerListComponent);
        this._rankList.setItemComponent(QualifyHonourRankViewRankItem);
        this._closeBtn = this.ResBase.getComponent("closeBtn", CommonButtonComponent);
        this._tabBarScrollView = this.ResBase.getComponent("tabBarScrollView", cc.ScrollView);
        this._tabBar = this.ResBase.getComponent("tabBar", TabBarComponent);
        this._tabBar.onItemSelectCallback = this._switchArena.bind(this);
        this._lastBtn = this.ResBase.getComponent("lastBtn", GameButton);
        this._nextBtn = this.ResBase.getComponent("nextBtn", GameButton);
        this._addLb_tips = this.ResBase.getComponent("addLb_tips", cc.Label);

        this._rankListInitHeight = this._rankList.scrollerView.node.height;
        this._initTabbar();
    }

    private _initTabbar(): void {
        let listDatas: ITabBarItemData[] = [];
        for (let i = 0; i < QualifyingModule.Ins.qualifyingAreaTotalNum; ++i) {
            let index = i + 1;
            listDatas.push({ index: index, text: i18n`第${index}赛区`, icon: 'qualifying/ui/honourRank/pw_btn_anniu2' });
        }
        this._tabBar.setData(listDatas);
    }

    protected addEvents(): void {
        super.addEvents();
        this._closeBtn.addListener(BtnEventType.OnTouchTap, this._onClickCloseBtn, this);
        this._lastBtn.addListener(BtnEventType.OnTouchTap, this._onClickLastBtn, this);
        this._nextBtn.addListener(BtnEventType.OnTouchTap, this._onClickNextBtn, this);

        this.root.on(cc.Node.EventType.SIZE_CHANGED, this._updateListHeight, this);

        QualifyingModule.Ins.addListener(QualifyingModuleEventType.QualifyingAreaRankDataReturn, this._onRankDataGet, this);
        QualifyingModule.Ins.addListener(QualifyingModuleEventType.AddInfoProxy, this._updateAddInfo, this);
        this._playerIdAndRank = {}
    }

    protected removeEvents(): void {
        super.removeEvents();
        this._closeBtn.removeListener(BtnEventType.OnTouchTap, this._onClickCloseBtn, this);
        this._lastBtn.removeListener(BtnEventType.OnTouchTap, this._onClickLastBtn, this);
        this._nextBtn.removeListener(BtnEventType.OnTouchTap, this._onClickNextBtn, this);

        this.root.off(cc.Node.EventType.SIZE_CHANGED, this._updateListHeight, this);

        QualifyingModule.Ins.removeListener(QualifyingModuleEventType.QualifyingAreaRankDataReturn, this._onRankDataGet, this);
        QualifyingModule.Ins.removeListener(QualifyingModuleEventType.AddInfoProxy, this._updateAddInfo, this);

    }

    public updateView(arg?: IQualifyHonourRankViewData): void {
        this._playerIdAndRank = {}
        super.updateView(arg);
        this._updateAddLabel()
        this._updateListHeight();
        this._updateRankList();
        let area = Mathf.clamp(arg?.area || 1, 1, QualifyingModule.Ins.qualifyingAreaTotalNum);
        setTimeout(() => {
            this._tabBar.setIndex(area);
        }, 0);
    }


    private _updateAddLabel() {
        let all = JSON.parse(ConstLO.get('QualifyingThumbsUp').constValue)[0]
        let have = all - QualifyingModule.Ins.getAddNum()
        this._addLb_tips.string = i18n`今日可点赞次数：${have}/${all}`

    }

    private _updateAddInfo(arg?, arg1?: any[]) {
        this._updateAddLabel()
        if (!arg1) return
        let map: Dictionary<number, number> = arg1[0]
        let curnum = map.getValueByIndex(0)
        let playerId = map.getKeyByIndex(0)
        let rank = this._playerIdAndRank[playerId]
        if (!rank) {
            return
        }
        if (rank > 3) {
            let index = rank - 3 - 1
            let pre = this._rankList.dataProvider[index]
            if (pre.rankData.playerBaseInfo.playerId != playerId) return
            pre.isAdd = true;
            pre.addNum = curnum
            this._rankList.updateItem(index, pre)
        }
        else if (rank == 1) {
            let pre = this._firstNode.data;
            if (pre.rankData.playerBaseInfo.playerId != playerId) return
            pre.isAdd = true;
            pre.addNum = curnum
            this._firstNode.data = pre
        }
        else if (rank == 2) {
            let pre = this._secondNode.data;
            if (pre.rankData.playerBaseInfo.playerId != playerId) return
            pre.isAdd = true;
            pre.addNum = curnum
            this._secondNode.data = pre
        }
        else if (rank == 3) {
            let pre = this._thirdNode.data;
            if (pre.rankData.playerBaseInfo.playerId != playerId) return
            pre.isAdd = true;
            pre.addNum = curnum
            this._thirdNode.data = pre
        }
    }

    private _updateListHeight(): void {
        let rootH = this.root.height;
        let ext = (rootH - 1280) / 2;
        this._rankList.node.parent.parent.height = this._rankListInitHeight + ext;
    }

    private _updateRankList(info?: GetRankByAreaIdR_Qualifying_S2C): void {
        this._firstNode.data = {};
        this._secondNode.data = {};
        this._thirdNode.data = {};
        this._playerIdAndRank = {}
        let addMap = info?.rankThumbsUpRecordMap ?? undefined
        let listData: IQualifyHonourRankViewRankItemData[] = [];
        info?.ranks?.forEach((rank) => {
            let rankNum = rank.rank ?? 0;
            if (rankNum) {
                let idAdd = QualifyingModule.Ins.checkHasAddPlayerById(rank.playerBaseInfo.playerId)
                let addNum = 0
                if (addMap) {
                    addNum = addMap.getValue(rank.playerBaseInfo.playerId)
                }
                switch (rankNum) {
                    case 1:
                        this._firstNode.data = { rankData: rank, clickFun: this._addFunProxy.bind(this), isAdd: idAdd, addNum: addNum };
                        break;
                    case 2:
                        this._secondNode.data = { rankData: rank, clickFun: this._addFunProxy.bind(this), isAdd: idAdd, addNum: addNum };
                        break;
                    case 3:
                        this._thirdNode.data = { rankData: rank, clickFun: this._addFunProxy.bind(this), isAdd: idAdd, addNum: addNum };
                        break;
                    default:
                        listData.push({ rankData: rank, clickFun: this._addFunProxy.bind(this), isAdd: idAdd, addNum: addNum });
                }
                this._playerIdAndRank[rank.playerBaseInfo.playerId] = rank.rank
            }
        })
        this._rankList.dataProvider = listData;
    }

    private _addFunProxy(data: IQualifyHonourRankViewRankItemData | IQualifyHonourRankViewTopItemData) {
        let all = JSON.parse(ConstLO.get('QualifyingThumbsUp').constValue)[0]
        let have = all - QualifyingModule.Ins.getAddNum()
        if (have <= 0) {
            PopMgr.Ins.show(i18n('今天点赞次数已用完，请明天再来'))
            return
        }

        
        if (data.isAdd) {
            PopMgr.Ins.show(i18n('今天已经点赞过该玩家啦，请明天再来'))
        }
        else {
            //请求服务端点赞
            QualifyingProxy.Ins.ThumbsUpPlayerRequest({ playerId: data.rankData.playerBaseInfo.playerId, times: 1 }, [this._curArea])
        }
    }

    private _updateBtnVisible(): void {
        this._lastBtn.node.active = this._curArea > 1;
        this._nextBtn.node.active = this._curArea < QualifyingModule.Ins.qualifyingAreaTotalNum;
    }

    private _switchArena(index: number, data?: ITabBarItemData): void {
        if (this._curArea == index) return;

        this._curArea = index;
        this._updateBtnVisible();
        QualifyingModule.Ins.getQualifyingAreaRankData(this._curArea);
    }

    private _onRankDataGet(target: QualifyingModule, args: any[]): void {
        let areaId = args[0];
        if (areaId != this._curArea) return;

        let info: GetRankByAreaIdR_Qualifying_S2C = args[1];
        if (!info) {
            info = {
                ranks: new List(),
                rankThumbsUpRecordMap: undefined
            };
        }

        this._updateRankList(info);

        if (!info?.ranks?.length) {
            PopMgr.Ins.show(i18n('最强传说暂无排名数据'));
        }
    }

    private _scrollTabBarToIndex(index: number): void {
        let tabBarItemWidth = this._tabBar.tabItemNode?.width ?? 131;
        let spaceX = this._tabBar.getComponent(cc.Layout)?.spacingX ?? 0;
        let targetX = (tabBarItemWidth + spaceX) * index;
        let offset = this._tabBarScrollView.getScrollOffset();
        offset.x = targetX;
        this._tabBarScrollView.scrollToOffset(offset, 0);
    }

    private _onClickLastBtn(): void {
        if (this._curArea > 1) {
            this._tabBar.setIndex(this._curArea - 1);
            this._updateBtnVisible();
            this._scrollTabBarToIndex(this._curArea - 1);
        }
    }

    private _onClickNextBtn(): void {
        if (this._curArea < QualifyingModule.Ins.qualifyingAreaTotalNum) {
            this._tabBar.setIndex(this._curArea + 1);
            this._updateBtnVisible();
            this._scrollTabBarToIndex(this._curArea - 1);
        }
    }

    private _onClickCloseBtn(): void {
        UIMgr.Ins.open(QualifyingMainView, UILayerType.FullScreen);
        this.close();
    }

    protected onClose(): void {
        super.onClose();
        this._curArea = -1;
    }
}