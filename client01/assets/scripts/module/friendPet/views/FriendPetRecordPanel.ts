/*
 * @Author: yg
 * @Date: 2022/08/09
 * @Description: 仆从记录页面
 */

import { ListView } from "../../../component/ui/list/ListView";
import { BasePanel } from "../../../core/view/compoment/BasePanel";
import { List } from "../../../extension/basecore/List";
import { RefClass } from "../../../extension/basecore/RefDecorator";
import { GetRecordsR_FriendPet_S2C, PetReocrd_FriendPet_S2C } from "../../../proxy/proto/FriendPetProto";
import { FriendPetProxy } from "../../../proxy/proxy/FriendPetProxy";
import { FriendPetRecordPanelItem, IFriendPetRecordPanelItemData } from "../items/FriendPetRecordPanelItem";

export interface IFriendPetRecordPanelData {

}

@RefClass
export class FriendPetRecordPanel extends BasePanel {
    private _recordList: ListView;

    public constructor() {
        super();
        this.skinName = "friendPet/prefabs/friendPetRecordPanel";
    }

    public init(root: cc.Node): void {
        super.init(root);
        this._recordList = this.ResBase.getComponent("recordList", ListView);
        this._recordList.setItemComponent(FriendPetRecordPanelItem);
    }

    protected addEvents(): void {
        super.addEvents();
    }

    protected removeEvents(): void {
        super.removeEvents();
    }

    public updateView(arg?: IFriendPetRecordPanelData): void {
        super.updateView(arg);

        this._updateList();
        FriendPetProxy.Ins.GetRecordsRequest([(s2c: GetRecordsR_FriendPet_S2C) => {
            this._updateList(s2c.petRecords);
        }])
    }

    private _updateList(petRecords?: List<PetReocrd_FriendPet_S2C>): void {
        let listData: IFriendPetRecordPanelItemData[] = [];
        if (petRecords?.length) {
            petRecords.forEach((recordInfo) => {
                listData.push({ recordInfo: recordInfo });
            })
        }
        listData.sort((a, b) => {
            return b.recordInfo.dt - a.recordInfo.dt;
        });
        this._recordList.dataProvider = listData;
    }

    protected onClose(): void {
        super.onClose();
        if(this._recordList){
            this._recordList.content.node.destroyAllChildren();
        }
    }
}