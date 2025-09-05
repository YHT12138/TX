import { ScrollerListComponent } from "../../component/ui/list/ScrollerListComponent";

import { BasePanel } from "../../core/view/compoment/BasePanel";
import { RefClass } from "../../extension/basecore/RefDecorator";
import { GetBetInfoR_EliminationArena_S2C } from "../../proxy/proto/EliminationArenaProto";
import { EliminationArenaModule } from "./EliminationArenaModule";
import { EliminationArenaEventType } from "./comp/EliminationArenaEventType";
import { HighPVPHisGuessItemComp, HighPVPHisGuessItemCompData } from "./comp/HighPVPHisGuessItemComp";
import { CommonButtonComponent } from "../common/component/CommonButtonComponent";
import { BtnEventType } from "../../extension/components/GameBtn/BtnEventType";


/**
 * 历史竞猜界面
 */
@RefClass
export class HighPVPHisGuessView extends BasePanel {

    private _list: ScrollerListComponent<HighPVPHisGuessItemCompData>;
    private back_btn: CommonButtonComponent;

    public constructor() {
        super()
        this.skinName = 'highPVP/prefab/highPVPHisGuessView'
    }
    public init(root: cc.Node) {
        super.init(root)


        this._list = this.ResBase.getComponent("list", ScrollerListComponent);
        this._list.setItemComponent(HighPVPHisGuessItemComp);
        this.back_btn = this.ResBase.getComponent("back_btn", CommonButtonComponent);

    }


    public updateView(data): void {
        EliminationArenaModule.Ins.addListener(EliminationArenaEventType.GetGuessInfo, this._updateList, this)

        this._list.dataProvider = []
        EliminationArenaModule.Ins.getPVPGuessInfo()
    }



    private _updateList(arg, args1) {
        if (args1 && args1[0]) {
            let dataList = []
            let data: GetBetInfoR_EliminationArena_S2C = args1[0];
            data?.playerInfo?.historyInfos?.forEach((value) => {

                let winNum = value.betResult
                if (winNum == 0) {
                    winNum = value.betPlayerId.getValueByIndex(0) ?? 0
                    winNum *= -1
                }

                let useData: HighPVPHisGuessItemCompData = {
                    leftPlayer: value.betInfo.battleInfo.challenger,
                    rightPlayer: value.betInfo.battleInfo.beChallenger,
                    stage: value.stage,
                    battleInfo: value.betInfo.battleInfo.teamBattleRecords,
                    winNum: winNum,
                    teamList:value.betInfo.battleInfo.heroList
                }
                dataList.push(useData)
            })
            this._list.dataProvider = dataList
        }
    }


    protected addEvents(): void {
        this.back_btn.addListener(BtnEventType.OnTouchEnd, this._onBackBtnTouchEndHandler, this);


    }

    protected removeEvents(): void {
        EliminationArenaModule.Ins.removeListener(EliminationArenaEventType.GetGuessInfo, this._updateList, this)
        this.back_btn.removeListener(BtnEventType.OnTouchEnd, this._onBackBtnTouchEndHandler, this);

    }

    public _onBackBtnTouchEndHandler(){
        this.close();
    }



}