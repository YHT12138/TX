import { ScrollerListComponent } from "../../../component/ui/list/ScrollerListComponent";
import { ConstLO } from "../../../config/ConstLO";
import { UIMgr } from "../../../core/manager/UIMgr";
import { BasePanel } from "../../../core/view/compoment/BasePanel";
import { RefClass } from "../../../extension/basecore/RefDecorator";
import { UILayerType } from "../../../extension/view/types/UILayerType";
import { GuildMemberFightRecordR_GuildFortress_S2C, HistoryGuildMemberFightRecordR_GuildFortress_S2C } from "../../../proxy/proto/GuildFortressProto";
import { GuildFortressProxy } from "../../../proxy/proxy/GuildFortressProxy";
import { GuildFortressModule } from "../GuildFortressModule";
import { GuildFortressGuildWarReportItemComp, GuildFortressGuildWarReportItemCompData } from "../items/GuildFortressGuildWarReportItemComp";
import { GuildFortressModuleEventType } from "../types/GuildFortressModuleEventType";
import { GuildFortressWarDetailView } from "./GuildFortressWarDetailView";
import { CommonButtonComponent } from "../../common/component/CommonButtonComponent";
import { BtnEventType } from "../../../extension/components/GameBtn/BtnEventType";

@RefClass
export class GuildForTressGuildWarReportView extends BasePanel {
    private _ScrollView: ScrollerListComponent<GuildFortressGuildWarReportItemCompData>;
    private _closeBtn: CommonButtonComponent;

    private _gameId: number = 0;

    constructor() {
        super();
        this.skinName = 'guildFortress/prefabs/guildFortressGuildWarReportView'
    }

    public init(root: cc.Node) {
        super.init(root);
        this._ScrollView = this.ResBase.getComponent("ScrollView", ScrollerListComponent);
        this._ScrollView.setItemComponent(GuildFortressGuildWarReportItemComp)
        this._closeBtn = this.ResBase.getComponent("closeBtn", CommonButtonComponent);
    }


    public initRunData(params?: { gameId: number }) {
        if (params) {
            GuildFortressProxy.Ins.HistoryGuildMemberFightRecordRequest({ gameId: params.gameId })
        }
        else {
            GuildFortressProxy.Ins.GuildMemberFightRecordRequest()
        }
        this._gameId = params?.gameId ?? 0;
    }

    protected addEvents() {
        super.addEvents();
        this._closeBtn.addListener(BtnEventType.OnTouchTap, this.close, this);
        GuildFortressModule.Ins.addListener(GuildFortressModuleEventType.GetWarReportInfoList, this._updateList, this)
        GuildFortressModule.Ins.addListener(GuildFortressModuleEventType.GetWarReportInfoListHistory, this._updateListHistory, this)

    }

    protected removeEvents() {
        super.removeEvents();
        GuildFortressModule.Ins.removeListener(GuildFortressModuleEventType.GetWarReportInfoList, this._updateList, this)
        GuildFortressModule.Ins.removeListener(GuildFortressModuleEventType.GetWarReportInfoListHistory, this._updateListHistory, this)
        this._closeBtn.removeListener(BtnEventType.OnTouchTap, this.close, this);
    }

    private _updateListHistory(args, args1) {
        if (!args1 || !args1[0]) {
            return
        }
        let info: HistoryGuildMemberFightRecordR_GuildFortress_S2C = args1[0]
        let dataList: GuildFortressGuildWarReportItemCompData[] = []
        if (info && info.records && info.records.length > 0) {
            info.records.forEach((value) => {
                let c: GuildFortressGuildWarReportItemCompData = {
                    playerId: value.info.playerId,
                    killNum: value?.totalKillCount ?? 0,
                    attactNum: value?.totalCaptureCount ?? 0,
                    playerNama: value.info.name,
                    btnFun: this._itemBtnFun.bind(this),
                    // isCloseBtn:true,
                    gameId: this._gameId,
                }
                dataList.push(c)
            })
        }
        let pvpScore = +ConstLO.get('GuildFortressFightPVPPersonalWinScore')?.constValue ?? 10;
        let pveScore = +ConstLO.get('GuildFortressFightPVEPersonalScore')?.constValue ?? 1;
        dataList.sort((a, b) => {
            let scoreA = a.killNum * pvpScore + a.attactNum * pveScore;
            let scoreB = b.killNum * pvpScore + b.attactNum * pveScore;
            return scoreB - scoreA;
        })
        this._ScrollView.dataProvider = dataList
    }

    private _updateList(args, args1) {
        if (!args1 || !args1[0]) {
            return
        }
        let info: GuildMemberFightRecordR_GuildFortress_S2C = args1[0]
        let dataList: GuildFortressGuildWarReportItemCompData[] = []
        if (info && info.records && info.records.length > 0) {
            info.records.forEach((value) => {
                let c: GuildFortressGuildWarReportItemCompData = {
                    playerId: value.info.playerId,
                    killNum: value?.totalKillCount ?? 0,
                    attactNum: value?.totalCaptureCount ?? 0,
                    playerNama: value.info.name,
                    btnFun: this._itemBtnFun.bind(this),
                    gameId: this._gameId,
                }
                dataList.push(c)
            })
        }
        let pvpScore = +ConstLO.get('GuildFortressFightPVPPersonalWinScore')?.constValue ?? 10;
        let pveScore = +ConstLO.get('GuildFortressFightPVEPersonalScore')?.constValue ?? 1;
        dataList.sort((a, b) => {
            let scoreA = a.killNum * pvpScore + a.attactNum * pveScore;
            let scoreB = b.killNum * pvpScore + b.attactNum * pveScore;
            return scoreB - scoreA;
        })
        this._ScrollView.dataProvider = dataList

    }


    private _itemBtnFun(info: GuildFortressGuildWarReportItemCompData) {
        UIMgr.Ins.open(GuildFortressWarDetailView, UILayerType.View, info)
    }
}

