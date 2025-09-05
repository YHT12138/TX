/*
 * @Author: yg
 * @Date: 2022/08/03
 * @Description: 仆从抓捕界面
 */

import { ScrollerListComponent } from "../../../component/ui/list/ScrollerListComponent";
import { BTN_COLOR } from "../../../core/constant/ClientEnum";
import { TimerManager } from "../../../core/manager/TimerManager";
import { PopMgr } from "../../../core/popMessage/PopMgr";
import { BasePanel } from "../../../core/view/compoment/BasePanel";
import { List } from "../../../extension/basecore/List";
import { RefClass } from "../../../extension/basecore/RefDecorator";
import { SortType } from "../../../extension/basecore/SortType";
import { BtnEventType } from "../../../extension/components/GameBtn/BtnEventType";
import { TimeMgr } from "../../../extension/time/TimeMgr";
import { FriendPetIdentity_Friend_Enum } from "../../../proxy/proto/FriendProto";
import { FriendPetProxy } from "../../../proxy/proxy/FriendPetProxy";
import { PlayerInfoProxy } from "../../../proxy/proxy/PlayerInfoProxy";
import { CommonButtonComponent } from "../../common/component/CommonButtonComponent";
import { FriendPetModule } from "../FriendPetModule";
import { FriendPetArrestPanelItem, IFriendPetArrestPanelItemData } from "../items/FriendPetArrestPanelItem";
import { FriendPetModuleEventType } from "../types/FriendPetModuleEventType";
import { FriendPetUtil } from "../utils/FriendPetUtil";

export interface IFriendPetArrestPanelData {

}

const RefreshTiem = 5;

@RefClass
export class FriendPetArrestPanel extends BasePanel {
    private _petList: ScrollerListComponent<IFriendPetArrestPanelItemData>;
    private _refreshBtn: CommonButtonComponent;
    private _arrestTime: cc.Label;
    private _closeBtn: CommonButtonComponent;

    private _timer: number;
    private _leftTime = 0;

    private _isFirst: boolean;

    public constructor() {
        super();
        this.skinName = "friendPet/prefabs/friendPetArrestPanel";
    }

    public init(root: cc.Node): void {
        super.init(root);
        this._petList = this.ResBase.getComponent("content", ScrollerListComponent);
        this._petList.setItemComponent(FriendPetArrestPanelItem);
        this._refreshBtn = this.ResBase.getComponent("refreshBtn", CommonButtonComponent);
        this._arrestTime = this.ResBase.getComponent("arrestTime", cc.Label);
        this._closeBtn = this.ResBase.getComponent("closeBtn", CommonButtonComponent);
    }

    protected addEvents(): void {
        super.addEvents();
        this._refreshBtn.addListener(BtnEventType.OnTouchTap, this._onRefreshBtnClick, this);
        this._closeBtn.addListener(BtnEventType.OnTouchTap, this.close, this);

        FriendPetModule.Ins.addListener(FriendPetModuleEventType.SelectPetListUpdate, this._updateList, this);
        FriendPetModule.Ins.addListener(FriendPetModuleEventType.SelectPetListPullTimeUpdate, this._updateBtnState, this);
        FriendPetModule.Ins.addListener(FriendPetModuleEventType.TimesInfoUpdate, this._updateTimeInfo, this);

        FriendPetModule.Ins.addListener(FriendPetModuleEventType.PetListUpdate, this._checkClose, this);
        FriendPetModule.Ins.addListener(FriendPetModuleEventType.MasterUpdate, this._checkClose, this);
    }

    protected removeEvents(): void {
        super.removeEvents();
        this._refreshBtn.removeListener(BtnEventType.OnTouchTap, this._onRefreshBtnClick, this);
        this._closeBtn.removeListener(BtnEventType.OnTouchTap, this.close, this);

        FriendPetModule.Ins.removeListener(FriendPetModuleEventType.SelectPetListUpdate, this._updateList, this);
        FriendPetModule.Ins.removeListener(FriendPetModuleEventType.SelectPetListPullTimeUpdate, this._updateBtnState, this);
        FriendPetModule.Ins.removeListener(FriendPetModuleEventType.TimesInfoUpdate, this._updateTimeInfo, this);

        FriendPetModule.Ins.removeListener(FriendPetModuleEventType.PetListUpdate, this._checkClose, this);
        FriendPetModule.Ins.removeListener(FriendPetModuleEventType.MasterUpdate, this._checkClose, this);
    }

    public updateView(arg?: IFriendPetArrestPanelData): void {
        super.updateView(arg);

        if (this._checkClose()) return;

        if (FriendPetModule.Ins.selectPetList.length <= 0) {
            this._isFirst = true;
            FriendPetProxy.Ins.SelectPetListRequest([]);
        }

        this._updateList();
        this._updateTimeInfo();
        this._updateBtnState();
    }

    private _updateList(): void {
        let listData = new List<IFriendPetArrestPanelItemData>();
        let petInfos = FriendPetModule.Ins.selectPetList;
        let playerIds = new List<number>();
        petInfos.forEach((info) => {
            listData.push({
                playerInfo: info.baseInfo,
                masterInfo: info.masterInfo,
                petNum: info.petNum ?? 0,
                identity: FriendPetUtil.getIdentity(info.masterInfo, info.petNum ?? 0),
                online: info.baseInfo.offlineTime ?? 0,
                fightCap: info.baseInfo.fightCap,
                hangup: info.baseInfo.riskLayer
            })
            playerIds.push(info.baseInfo.playerId);
            // PlayerInfoProxy.Ins.GetPublicPlayerMasterRequest({ playerId: info.baseInfo.playerId }, [info.baseInfo.playerId]);
        });
        playerIds.length && PlayerInfoProxy.Ins.GetPublicPlayerMastersRequest({ playerIds: playerIds }, []);
        listData.SortBy(SortType.Lower, 'online')
            .ThenSortBy(SortType.Lower, 'fightCap')
            .ThenSortBy(SortType.Lower, 'hangup');
        this._petList.hasPlayAnimation = false;
        this._petList.dataProvider = listData.getArray();
    }

    private _updateTimeInfo(): void {
        // this._arrestTime.string = `${FriendPetModule.Ins.curArrestTimes}/${FriendPetModule.Ins.maxArrestTimes}`;
    }

    private _updateBtnState(): void {
        let dt = FriendPetModule.Ins.selectPetListPullTime;
        let serverTime = TimerManager.Ins.getServerTime();
        let leftTime = RefreshTiem - (serverTime - dt);
        this._leftTime = leftTime;
        this._clearTimer();
        if (leftTime > 0 && !this._isFirst) {
            this._refreshBtn.string = `${leftTime}s`;
            this._refreshBtn.color = BTN_COLOR.GRAY;
            this._timer = TimeMgr.Ins.callInterval(1, this._countDown.bind(this));
        } else {
            this._refreshBtn.color = BTN_COLOR.YELLOW;
            this._refreshBtn.string = i18n`刷 新`;
        }
    }

    private _countDown(): void {
        this._leftTime--;
        this._refreshBtn.string = `${this._leftTime}s`;
        if (this._leftTime <= 0) {
            this._clearTimer();
            this._refreshBtn.color = BTN_COLOR.YELLOW;
            this._refreshBtn.string = i18n`刷 新`;
        }
    }

    private _checkClose(): boolean {
        // if (FriendPetModule.Ins.identity == FriendPetIdentity_Friend_Enum.Pet) {
        //     this.close();
        //     return true;
        // }
        return false;
    }

    private _clearTimer(): void {
        if (this._timer) {
            TimeMgr.Ins.remove(this._timer);
            this._timer = undefined;
        }
    }

    private _onRefreshBtnClick(): void {
        let dt = FriendPetModule.Ins.selectPetListPullTime;
        let serverTime = TimerManager.Ins.getServerTime();
        let leftTime = RefreshTiem - (serverTime - dt);

        if (leftTime > 0 && !this._isFirst) {
            PopMgr.Ins.show(i18n`${leftTime}秒后可刷新`);
        } else {
            this._isFirst = false;
            FriendPetProxy.Ins.SelectPetListRequest([]);
        }
    }

    protected onClose(): void {
        super.onClose();
        this._clearTimer();
    }
}