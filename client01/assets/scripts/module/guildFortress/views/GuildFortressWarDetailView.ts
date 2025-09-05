


import { ScrollerListComponent } from "../../../component/ui/list/ScrollerListComponent";
import { JumpMgr } from "../../../core/manager/JumpMgr";
import { BasePanel } from "../../../core/view/compoment/BasePanel";
import { RefClass } from "../../../extension/basecore/RefDecorator";
import { GetPersonalFightRecordR_GuildFortress_S2C } from "../../../proxy/proto/GuildFortressProto";
import { GuildFortressProxy } from "../../../proxy/proxy/GuildFortressProxy";
import { OtherPlayerInfoPanel } from "../../player/OtherPlayerInfoPanel";
import { PlayerInfoPanel } from "../../player/PlayerInfoPanel";
import { PlayerModule } from "../../player/PlayerModule";
import { GuildFortressModule } from "../GuildFortressModule";
import { GuildFortressGuildWarReportItemCompData } from "../items/GuildFortressGuildWarReportItemComp";
import { GuildFortressWarDetailItemCompData, GuildFortressWarDetailItemComp } from "../items/GuildFortressWarDetailItemComp";
import { GuildFortressModuleEventType } from "../types/GuildFortressModuleEventType";


@RefClass
export class GuildFortressWarDetailView extends BasePanel {
    private _ScrollView: ScrollerListComponent<GuildFortressWarDetailItemCompData>;

    private _gameId: number = 0;

    constructor() {
        super();
        this.skinName = 'guildFortress/prefabs/guildFortressWarDetailView'
    }

    public init(root: cc.Node) {
        super.init(root);

        this._ScrollView = this.ResBase.getComponent("ScrollView", ScrollerListComponent);

    }


    public initRunData(params?: GuildFortressGuildWarReportItemCompData) {
        super.initRunData(params);
        if (!params) {
            return
        }
        GuildFortressProxy.Ins.GetPersonalFightRecordRequest({ playerId: params.playerId, gameId: params.gameId })
        this._gameId = params.gameId ?? 0;
    }

    protected addEvents() {
        super.addEvents();
        GuildFortressModule.Ins.addListener(GuildFortressModuleEventType.GetWarReportInfoPerson, this._updateList, this)

    }

    protected removeEvents() {
        super.removeEvents();
        GuildFortressModule.Ins.removeListener(GuildFortressModuleEventType.GetWarReportInfoPerson, this._updateList, this)

    }


    private _updateList(arg, args1) {
        if (!args1 || !args1[0]) {
            return
        }
        let info: GetPersonalFightRecordR_GuildFortress_S2C = args1[0]
        let dataList: GuildFortressWarDetailItemCompData[] = []
        if (info && info.records && info.records.length > 0) {
            info.records.forEach((value) => {
                let c: GuildFortressWarDetailItemCompData = {
                    mainInfo: value,
                    playerItemCustomClick: this._gameId ? this._onNormalPlayerItemCilck : undefined,
                }
                dataList.push(c)
            })
        }
        if (dataList.length > 1) {
            dataList.sort((a: GuildFortressWarDetailItemCompData, b: GuildFortressWarDetailItemCompData) => {
                return b.mainInfo.dt - a.mainInfo.dt
            })
        }

        this._ScrollView.dataProvider = dataList
    }

    private _onNormalPlayerItemCilck(playerId: number): void {
        if (playerId) {
            if (playerId != PlayerModule.Ins.playerInfo?.playerId) {
                JumpMgr.Ins.jumpTo(OtherPlayerInfoPanel, { playerId: playerId });
            } else {
                JumpMgr.Ins.jumpTo(PlayerInfoPanel);
            }
        }
    }
}

