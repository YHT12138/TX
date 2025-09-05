/*
 * @Author: yg
 * @Date: 2022/08/09
 * @Description: 仆从广播记录页面
 */

import { ListView } from "../../../component/ui/list/ListView";
import { NumberFormatUtils } from "../../../core/utils/NumberFormatUtils";
import { BasePanel } from "../../../core/view/compoment/BasePanel";
import { RefClass } from "../../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../../extension/components/GameBtn/BtnEventType";
import { FriendPetProxy } from "../../../proxy/proxy/FriendPetProxy";
import { CommonButtonComponent } from "../../common/component/CommonButtonComponent";
import { PlayerHeadDataComponent } from "../../player/PlayerHeadDataComponent";
import { PlayerModule } from "../../player/PlayerModule";
import { FriendPetModule } from "../FriendPetModule";
import { FriendPetBroadcastRecordPanelItem, IFriendPetBroadcastRecordPanelItemData } from "../items/FriendPetBroadcastRecordPanelItem";
import { FriendPetModuleEventType } from "../types/FriendPetModuleEventType";

export interface IFriendPetBroadcastRecordPanelData {

}

@RefClass
export class FriendPetBroadcastRecordPanel extends BasePanel {
    private _playerName: cc.Label;
    private _playerFight: cc.Label;
    private _commendMyTimes: cc.Label;
    private _commendOtherTimes: cc.Label;
    private _playerHeadSelf: PlayerHeadDataComponent;
    private _recordList: ListView;
    private _closeBtn: CommonButtonComponent;

    public constructor() {
        super();
        this.skinName = "friendPet/prefabs/friendPetBroadcastRecordPanel";
    }

    public init(root: cc.Node): void {
        super.init(root);
        this._playerName = this.ResBase.getComponent("playerName", cc.Label);
        this._playerFight = this.ResBase.getComponent("playerFight", cc.Label);
        this._commendMyTimes = this.ResBase.getComponent("commendMyTimes", cc.Label);
        this._commendOtherTimes = this.ResBase.getComponent("commendOtherTimes", cc.Label);
        this._playerHeadSelf = this.ResBase.getComponent("playerHeadSelf", PlayerHeadDataComponent);
        this._recordList = this.ResBase.getComponent("recordList", ListView);
        this._recordList.setItemComponent(FriendPetBroadcastRecordPanelItem);
        this._closeBtn = this.ResBase.getComponent("closeBtn", CommonButtonComponent);
    }

    protected addEvents(): void {
        super.addEvents();
        this._closeBtn.addListener(BtnEventType.OnTouchTap, this.close, this);

        FriendPetModule.Ins.addListener(FriendPetModuleEventType.BroadcastListUpdate, this._onBroadcastListUpdate, this);
    }

    protected removeEvents(): void {
        super.removeEvents();
        this._closeBtn.removeListener(BtnEventType.OnTouchTap, this.close, this);

        FriendPetModule.Ins.removeListener(FriendPetModuleEventType.BroadcastListUpdate, this._onBroadcastListUpdate, this);
    }

    public updateView(arg?: IFriendPetBroadcastRecordPanelData): void {
        super.updateView(arg);

        FriendPetProxy.Ins.GetBroadcastRecordsRequest([]);
        this._updateMyInfo();
        this._updateList();
    }

    private _updateMyInfo(): void {
        let myInfo = PlayerModule.Ins.playerInfo;
        this._playerHeadSelf.data = { baseInfo: myInfo };
        this._playerName.string = myInfo.name;
        this._playerFight.string = i18n`战力:${NumberFormatUtils.formatNumStyle1(myInfo.fightCap)}`;
        this._commendMyTimes.string = i18n`获赞次数：${FriendPetModule.Ins.likeCountInfo?.likedCount ?? 0}`;
        this._commendOtherTimes.string = i18n`点赞次数：${FriendPetModule.Ins.likeCountInfo?.likeRewardCount ?? 0}/${FriendPetModule.Ins.maxLikeRewardTimes}`;
    }

    private _updateList(): void {
        let listData: IFriendPetBroadcastRecordPanelItemData[] = [];
        FriendPetModule.Ins.broadcastRecordList.forEach((info) => {
            listData.push({ info: info });
        })
        listData.sort((a, b) => {
            return b.info.dt - a.info.dt;
        });
        this._recordList.reSetDataProvider = listData;
    }

    private _onBroadcastListUpdate(): void {
        this._updateMyInfo();
        this._updateList();
    }
}