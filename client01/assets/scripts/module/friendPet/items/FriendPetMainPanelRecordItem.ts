/*
 * @Author: yg
 * @Date: 2022/08/10
 * @Description: 仆从主界面记录item
 */

import { BaseComponent } from "../../../extension/components/BaseComponent";
import { IListItem } from "../../../component/ui/list/ListView";
import { FriendPetInteractLO } from "../../../config/FriendPetInteractLO";
import { TimerManager } from "../../../core/manager/TimerManager";
import { PetReocrd_FriendPet_S2C } from "../../../proxy/proto/FriendPetProto";
import { FriendPetIdentity_Friend_Enum, FriendPetRecordType_Friend_Enum } from "../../../proxy/proto/FriendProto";
import { FriendPetModule } from "../FriendPetModule";
import { FriendPetUtil } from "../utils/FriendPetUtil";

const { ccclass, property } = cc._decorator;

export interface IFriendPetMainPanelRecordItemData {
    record: PetReocrd_FriendPet_S2C;
}

@ccclass
export class FriendPetMainPanelRecordItem extends BaseComponent implements IListItem {
    @property(cc.RichText)
    public recordTxt: cc.RichText = undefined;


    public index: number;
    private _data: IFriendPetMainPanelRecordItemData;

    public get data(): IFriendPetMainPanelRecordItemData {
        return this._data;
    }

    public set data(data: IFriendPetMainPanelRecordItemData) {
        this.setData(data);
    }

    public setData(data: IFriendPetMainPanelRecordItemData): void {
        if (!data) return;
        this._data = data;

        let record = data.record;
        if (record.type != FriendPetRecordType_Friend_Enum.Interact) {
            this.recordTxt.string = i18n('数据错误');
        } else {
            let cfg = FriendPetInteractLO.get(record.id);
            // let tips = FriendPetModule.Ins.identity == FriendPetIdentity_Friend_Enum.Master ? cfg.desc1 : cfg.desc2;
            let tips = cfg.desc1;
            let outlineColor = '2f1207';
            let timeTxt = FriendPetUtil.addOutline(FriendPetUtil.addColor(`[${TimerManager.Ins.getFormatBySecond5(record.dt).split(' ')[1]}]`, 'a9ddfb'), outlineColor, 2);
            let richTxt = FriendPetUtil.decorateTips(tips, 0, record.pet?.name, record.master?.name, record.other?.name, '91e4d5', 'ffe594', outlineColor, 2) + timeTxt;
            this.recordTxt.string = FriendPetUtil.richTxtChangeLine(richTxt, 24);
        }
    }
}