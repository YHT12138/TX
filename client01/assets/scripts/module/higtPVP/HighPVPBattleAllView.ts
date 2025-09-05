import { ScrollerListComponent } from "../../component/ui/list/ScrollerListComponent";
import { BaseView } from "../../core/view/compoment/BaseView"

import { List } from "../../extension/basecore/List";
import { RefClass } from "../../extension/basecore/RefDecorator"
import { BtnEventType } from "../../extension/components/GameBtn/BtnEventType";
import { GameButton } from "../../extension/game/GameButton";

import { EEliminationArenaStage_Common_Enum } from "../../proxy/proto/CommonProto";
import { BattleRecord_EliminationArena_S2C } from "../../proxy/proto/EliminationArenaProto";
import { PlayerModule } from "../player/PlayerModule";
import { EliminationArenaModule } from "./EliminationArenaModule";
import { EliminationArenaEventType } from "./comp/EliminationArenaEventType";
import { HighPVPBattleAllItemCompData, HighPVPBattleAllItemComp } from "./comp/HighPVPBattleAllItemComp";
import { HighPVPTabbarItemComp, HighPVPTabbarItemCompData } from "./comp/HighPVPTabbarItemComp";

/**
 * 赛程总览界面
 */
@RefClass
export class HighPVPBattleAllView extends BaseView {

    private _pageView: ScrollerListComponent<HighPVPBattleAllItemCompData>;
    private _preBtn: GameButton;
    private _nextBtn: GameButton;
    private _tabPre: GameButton;
    private _tabNext: GameButton;
    private _curGroup: cc.Label;
    private _tabBar: ScrollerListComponent<HighPVPTabbarItemCompData>;
    private _curIndex: number = 0
    private startScro_pos: cc.Vec2 = undefined;

    private _jumpTimerOut: NodeJS.Timeout = undefined;

    public constructor() {
        super()
        this.skinName = 'highPVP/prefab/highPVPBattleAllView'
    }
    public init(root: cc.Node) {
        super.init(root, false)
        this._pageView = this.ResBase.getComponent("pageView", ScrollerListComponent);
        this._pageView.setItemComponent(HighPVPBattleAllItemComp)
        this._preBtn = this.ResBase.getComponent("preBtn", GameButton);
        this._nextBtn = this.ResBase.getComponent("nextBtn", GameButton);

        this._curGroup = this.ResBase.getComponent("curGroup", cc.Label);
        this._tabBar = this.ResBase.getComponent("tabBar", ScrollerListComponent);
        this._tabBar.setItemComponent(HighPVPTabbarItemComp)
        this._tabNext = this.ResBase.getComponent("tabNext", GameButton);
        this._tabPre = this.ResBase.getComponent("tabPre", GameButton);

    }

    private _stopTimerOut() {
        if (this._jumpTimerOut) {
            clearTimeout(this._jumpTimerOut);
            this._jumpTimerOut = undefined
        }
    }


    public initRunData(args?: any): void {
        this._stopTimerOut();
        EliminationArenaModule.Ins.addListener(EliminationArenaEventType.GetScheduleinfo, this._updataScheduleInfo, this)
        this._curGroup.string = EliminationArenaModule.Ins.getPVPStageNameByConst()
        this.initTabbar()

        EliminationArenaModule.Ins.getPVPScheduleInfo()

    }

    private initTabbar() {
        this._curIndex = 0

        let config: HighPVPTabbarItemCompData[] = []
        for (let i = 0; i < 8; i++) {
            let data: HighPVPTabbarItemCompData = {
                index: i,
                clickFun: this._onTabbarTap.bind(this),
                isSelf: false,
                choose: this._curIndex == i,
                text: `组${i + 1}`,
            }
            config.push(data)
        }
        this._tabBar.dataProvider = config;
        this._scroView()
    }

    private _onTabbarTap(index: number) {
        if (this._curIndex == index) {
            return
        }
        this._updateTab(index);
        this._curIndex = index
        this._scroView()
    }


    private _updataScheduleInfo() {
        //判断是多少强的界面

        let myGorup = undefined;
        let myPlayerId = PlayerModule.Ins.playerInfo.playerId;
        let scheduleInfo = EliminationArenaModule.Ins.scheduleInfo();
        this._stopTimerOut();
        if (scheduleInfo) {


            //有页签的界面
            let reallyData: HighPVPBattleAllItemCompData[] = []
            for (let i = 0; i < 8; i++) {
                let new64_32 = new List<BattleRecord_EliminationArena_S2C>()
                let new32_16 = new List<BattleRecord_EliminationArena_S2C>()
                let new16_8 = new List<BattleRecord_EliminationArena_S2C>()
                // let new8_4 = new List<BattleRecord_EliminationArena_S2C>()

                let newIData: HighPVPBattleAllItemCompData = {
                    battle64_32Info: new64_32,
                    battle32_16Info: new32_16,
                    battle16_8Info: new16_8,
                    // battle8_4Info: new8_4,
                    index: i
                }
                reallyData.push(newIData)
            }

            scheduleInfo.forEach((value) => {
                let allDataList = value.records
                //服务端相邻
                allDataList.sort((a, b) => {
                    return a.groupId - b.groupId
                })
                if (value.stage == EEliminationArenaStage_Common_Enum.Elimination64) {
                    //数据分8份，平均分配给数据--32得4  16得2
                    let baseLength = allDataList.length / 8
                    for (let j = 0; j < 8; j++) {
                        let needData = reallyData[j].battle64_32Info
                        for (let i = 0; i < baseLength; i++) {
                            let index = (j * baseLength) + i
                            let one = allDataList.get(index);
                            needData.push(one);
                            if (!myGorup) {
                                if (one.beChallenger == myPlayerId || one.challenger == myPlayerId) {
                                    myGorup = j + 1;
                                }
                            }
                        }
                    }

                }
                else if (value.stage == EEliminationArenaStage_Common_Enum.Elimination32) {
                    //数据分8份，平均分配给数据--32得4  16得2
                    let baseLength = allDataList.length / 8
                    for (let j = 0; j < 8; j++) {
                        let needData = reallyData[j].battle32_16Info
                        for (let i = 0; i < baseLength; i++) {
                            let index = (j * baseLength) + i
                            let one = allDataList.get(index);
                            needData.push(one)
                        }
                    }
                }
                else if (value.stage == EEliminationArenaStage_Common_Enum.Elimination16) {
                    //数据分8份，平均分配给数据--32得4  16得2
                    let baseLength = allDataList.length / 8
                    for (let j = 0; j < 8; j++) {
                        let needData = reallyData[j].battle16_8Info
                        for (let i = 0; i < baseLength; i++) {
                            let index = (j * baseLength) + i
                            let one = allDataList.get(index);
                            needData.push(one)
                        }
                    }

                }
                // else if (value.stage == EEliminationArenaStage_Common_Enum.Elimination8) {
                //     let baseLength = allDataList.length / 8
                //     for (let j = 0; j < 8; j++) {
                //         let needData = reallyData[j].battle8_4Info
                //         for (let i = 0; i < baseLength; i++) {
                //             let index = (j * baseLength) + i
                //             let one = allDataList.get(index);
                //             needData.push(one)
                //         }
                //     }
                // }
            })

            this._pageView.dataProvider = reallyData;

            if (myGorup) {
                let ccData = this._tabBar.dataProvider[myGorup - 1];
                ccData.isSelf = true;
                this._tabBar.updateItem(myGorup - 1, ccData);

                this._jumpTimerOut = setTimeout(() => {
                    this._stopTimerOut();
                    this._onTabbarTap(myGorup - 1);
                });
            }

        }
    }




    private _updateNextAndPreBtn() {
        this._preBtn.node.active = this._curIndex != 0
        this._nextBtn.node.active = (this._curIndex + 1) < this._pageView.dataProvider.length
        this._tabNext.node.active = this._nextBtn.node.active
        this._tabPre.node.active = this._preBtn.node.active

        this._tabBar.scrollToIndex(this._curIndex);


        // let max = -250
        // let min = -1075
        // let spanx = 164
        // let endx = -250
        // if (this._curIndex > 1) {
        //     endx = -250 - (this._curIndex - 1) * spanx
        // }
        // if (endx > max) endx = max
        // if (endx < min) endx = min
        // this._tabBar.node.x = endx
    }

    private _preFun() {
        this._updateTab(this._curIndex - 1);
        this._curIndex--
        this._scroView()
    }

    private _nextFun() {
        this._updateTab(this._curIndex + 1);
        this._curIndex++
        this._scroView()
    }

    private _scroView() {
        // this._pageView.scrollerView.horizontal = true
        this._pageView.scrollToIndex(this._curIndex, 0.15)
        // this._pageView.scrollerView.horizontal = false

        this._updateNextAndPreBtn()
    }


    protected addEvents(): void {
        this._nextBtn.addListener(BtnEventType.OnTouchEnd, this._nextFun, this)
        this._preBtn.addListener(BtnEventType.OnTouchEnd, this._preFun, this)
        this._tabNext.addListener(BtnEventType.OnTouchEnd, this._nextFun, this)
        this._tabPre.addListener(BtnEventType.OnTouchEnd, this._preFun, this)
        this._pageView.scrollerView.node.on("scroll-began", this._onScrollBegin, this);
        this._pageView.scrollerView.node.on("scroll-ended", this._onScrollEnd, this);

    }
    protected removeEvents(): void {
        this._nextBtn.removeListener(BtnEventType.OnTouchEnd, this._nextFun, this)
        this._preBtn.removeListener(BtnEventType.OnTouchEnd, this._preFun, this)
        EliminationArenaModule.Ins.removeListener(EliminationArenaEventType.GetScheduleinfo, this._updataScheduleInfo, this)
        this._pageView.scrollerView.node.off("scroll-began", this._onScrollBegin, this);
        this._pageView.scrollerView.node.off("scroll-ended", this._onScrollEnd, this);
        this.startScro_pos = undefined
        this._tabNext.removeListener(BtnEventType.OnTouchEnd, this._nextFun, this)
        this._tabPre.removeListener(BtnEventType.OnTouchEnd, this._preFun, this)
        this._stopTimerOut();

    }


    private _updateTab(newIndex: number) {
        let pIndex = this._curIndex;
        let pData = this._tabBar.dataProvider[pIndex];
        pData.choose = false;
        this._tabBar.updateItem(pIndex, pData);

        let nData = this._tabBar.dataProvider[newIndex];
        nData.choose = true;
        this._tabBar.updateItem(newIndex, nData);

    }


    private _onScrollBegin() {
        this.startScro_pos = this._pageView.scrollerView.getScrollOffset()
    }

    private _onScrollEnd(event) {




        let endScro_pos = this._pageView.scrollerView.getScrollOffset()
        if (this.startScro_pos) {
            //取中心点
            let x2 = Math.abs(endScro_pos.x) + 345
            let minX = 999999
            let day = undefined
            let parent = this._pageView.content.children
            for (let i = 0; i < parent.length; i++) {
                let node = parent[i]
                let comp = node.getComponent(HighPVPBattleAllItemComp)
                let dex = Math.abs(node.x - x2)
                if (dex < minX) {
                    minX = dex
                    day = comp.data.index
                }
            }
            this.startScro_pos = undefined

            this._pageView.scrollToIndex(day, 0.15)

            if (day == this._curIndex) return;
            this._updateTab(day);
            this._curIndex = day
            this._updateNextAndPreBtn()

        }
        else {
            this._updateNextAndPreBtn()

        }

    }


}