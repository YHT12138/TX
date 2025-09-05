/*
 * @Author: yg
 * @Date: 2022/10/20
 * @Description: 跨服竞技场战斗记录界面
 */

import { ScrollerListComponent } from "../../../component/ui/list/ScrollerListComponent";
import { BasePanel } from "../../../core/view/compoment/BasePanel";
import { List } from "../../../extension/basecore/List";
import { RefClass } from "../../../extension/basecore/RefDecorator";
import { BattleRecord_GameDef_S2C } from "../../../proxy/proto/GameDefProto";
import { GetBattleRecordR_ServerArena_S2C } from "../../../proxy/proto/ServerArenaProto";
import { ServerArenaProxy } from "../../../proxy/proxy/ServerArenaProxy";
import { IServerArenaRcordPanelItemData, ServerArenaRecordPanelItem } from "../items/ServerArenaRecordPanelItem";
import { ServerArenaModule } from "../ServerArenaModule";
import { ServerArenaModuleEventType } from "../types/ServerArenaModuleEventType";

export interface IServerArenaRcordPanelData {

}

@RefClass
export class ServerArenaRecordPanel extends BasePanel {
    private _recordList: ScrollerListComponent<IServerArenaRcordPanelItemData>;

    public constructor() {
        super();
        this.skinName = "serverArena/prefabs/serverArenaRcordPanel";
    }

    public init(root: cc.Node): void {
        super.init(root);
        this._recordList = this.ResBase.getComponent("recordList", ScrollerListComponent);
        this._recordList.setItemComponent(ServerArenaRecordPanelItem);
    }

    protected addEvents(): void {
        super.addEvents();

        ServerArenaModule.Ins.addListener(ServerArenaModuleEventType.GetBattleRecordRResponse, this._onGetBattleRecordRResponse, this);
    }

    protected removeEvents(): void {
        super.removeEvents();

        ServerArenaModule.Ins.removeListener(ServerArenaModuleEventType.GetBattleRecordRResponse, this._onGetBattleRecordRResponse, this);

    }

    public updateView(arg?: IServerArenaRcordPanelData): void {
        super.updateView(arg);

        ServerArenaProxy.Ins.GetBattleRecordRequest([]);
        this._updateRecordList();
    }

    private _updateRecordList(records?: List<BattleRecord_GameDef_S2C>): void {
        let listData: IServerArenaRcordPanelItemData[] = [];
        records?.forEach((record) => {
            listData.push({ recordInfo: record });
        });
        this._recordList.dataProvider = listData;
    }

    private _onGetBattleRecordRResponse(target: ServerArenaModule, args: any[]): void {
        let s2c: GetBattleRecordR_ServerArena_S2C = args[0];
        this._updateRecordList(s2c?.records);
    }
}