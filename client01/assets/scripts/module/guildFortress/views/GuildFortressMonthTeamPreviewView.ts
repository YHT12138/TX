/*
 * @Author: yg
 * @Date: 2023/08/16
 * @Description: 堡垒战月赛入围界面
 */

import { ListView } from "../../../component/ui/list/ListView";
import { NumberFormatUtils } from "../../../core/utils/NumberFormatUtils";
import { BasePanel } from "../../../core/view/compoment/BasePanel";
import { List } from "../../../extension/basecore/List";
import { RefClass } from "../../../extension/basecore/RefDecorator";
import { SortType } from "../../../extension/basecore/SortType";
import { BtnEventType } from "../../../extension/components/GameBtn/BtnEventType";
import { GetHistoryWinnersR_GuildFortress_S2C, GuildWinner_GuildFortress_S2C } from "../../../proxy/proto/GuildFortressProto";
import { GuildFortressProxy } from "../../../proxy/proxy/GuildFortressProxy";
import { CommonButtonComponent } from "../../common/component/CommonButtonComponent";
import { GuildFortressModule } from "../GuildFortressModule";
import { IGuildFortressMonthTeamPreviewViewGuildItemData } from "../items/GuildFortressMonthTeamPreviewViewGuildItem";
import { GuildFortressMonthTeamPreviewViewWeekItem, IGuildFortressMonthTeamPreviewViewWeekItemData } from "../items/GuildFortressMonthTeamPreviewViewWeekItem";
import { GuildFortressModuleEventType } from "../types/GuildFortressModuleEventType";

@RefClass
export class GuildFortressMonthTeamPreviewView extends BasePanel {
    private _weekList: ListView;
    private _closeBtn: CommonButtonComponent;

    public constructor() {
        super();
        this.skinName = "guildFortress/prefabs/guildFortressMonthTeamPreviewView";
    }

    public init(root: cc.Node): void {
        super.init(root);
        this._weekList = this.ResBase.getComponent("weekList", ListView);
        this._weekList.setItemComponent(GuildFortressMonthTeamPreviewViewWeekItem);
        this._closeBtn = this.ResBase.getComponent("closeBtn", CommonButtonComponent);
    }

    protected addEvents(): void {
        super.addEvents();
        this._closeBtn.addListener(BtnEventType.OnTouchTap, this.close, this);

        GuildFortressModule.Ins.addListener(GuildFortressModuleEventType.GetPreViewInfo, this._onGetHistoryWinnersRequest, this);
    }

    protected removeEvents(): void {
        super.removeEvents();
        this._closeBtn.removeListener(BtnEventType.OnTouchTap, this.close, this);

        GuildFortressModule.Ins.removeListener(GuildFortressModuleEventType.GetPreViewInfo, this._onGetHistoryWinnersRequest, this);
    }

    public updateView(arg?: any): void {
        super.updateView(arg);

        GuildFortressProxy.Ins.GetHistoryWinnersRequest({ isMonth: true }, [{ isMonth: true }]);
        this._updateWeekList();
    }

    private _updateWeekList(winners?: List<GuildWinner_GuildFortress_S2C>): void {
        let listData: IGuildFortressMonthTeamPreviewViewWeekItemData[] = [];
        let roundInfo = GuildFortressModule.Ins.warRoundInfo?.roundInfos;
        roundInfo?.SortBy(SortType.Upper, 'gameId');
        roundInfo?.forEach((info, index) => {
            if (info.isMonth) return;

            let guildDataList: IGuildFortressMonthTeamPreviewViewGuildItemData[] = [];
            winners?.forEach((winner) => {
                if (winner.gameId == info.gameId) {
                    guildDataList.push({ guildName: `【${winner.serverId}服】${winner.name}` });
                }
            })
            for (let i = guildDataList.length; i < 6; ++i) {
                guildDataList.push({ guildName: '虚位以待' });
            }
            listData.push({
                titleTxt: `第${NumberFormatUtils.formatToCNNum(index + 1)}周`,
                guildDataList: guildDataList,
            })
        })
        this._weekList.dataProvider = listData;
    }

    private _onGetHistoryWinnersRequest(target: GuildFortressModule, args: any[]): void {
        let extInfo: { isMonth: boolean } = args[1];
        if (!extInfo?.isMonth) return;

        let s2c: GetHistoryWinnersR_GuildFortress_S2C = args[0];
        if (!s2c) return;

        this._updateWeekList(s2c.winners);
    }
}