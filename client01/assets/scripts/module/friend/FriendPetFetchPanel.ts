/*
 * @Descripttion: 
 * @version: 
 * @Author: yf
 * @Date: 2022-05-26 14:50:29
 * @LastEditors: yf
 * @LastEditTime: 2022-07-14 17:09:14
 */

import { ScrollerListComponent } from "../../component/ui/list/ScrollerListComponent";
import { BTN_COLOR } from "../../core/constant/ClientEnum";
import { TimerManager } from "../../core/manager/TimerManager";
import { PopMgr } from "../../core/popMessage/PopMgr";
import { BasePanel } from "../../core/view/compoment/BasePanel";
import { RefClass } from "../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../extension/components/GameBtn/BtnEventType";
import { FriendProxy } from "../../proxy/proxy/FriendProxy";
import { CommonButtonComponent } from "../common/component/CommonButtonComponent";
import { FriendModule } from "./FriendModule";
import { FriendPetFetchPanelItem } from "./FriendPetFetchPanelItem";
import { FriendViewItemData } from "./FriendViewItemComponent";
import { FriendEventType } from "./types/FriendEventType";




@RefClass
export class FriendPetFetchPanel extends BasePanel {
    private _list: ScrollerListComponent<FriendViewItemData>;
    private _btn_refresh: CommonButtonComponent;
    private _lb_refreshTime: cc.Label;

    private _leftTime = 0
    private timer: any
    public constructor() {
        super()
        this.skinName = `friend/prefabs/friendPetFetchPanel`
    }

    public init(root: cc.Node) {
        super.init(root);
        this._list = this.ResBase.getComponent("list", ScrollerListComponent);
        this._btn_refresh = this.ResBase.getComponent("btn_refresh", CommonButtonComponent);
        this._lb_refreshTime = this.ResBase.getComponent("lb_refreshTime", cc.Label);

        this._list.setItemComponent(FriendPetFetchPanelItem)
    }

    //在此处初始化界面数据
    public initRunData(params?: any) {
        if (FriendModule.Ins.petFetchPlayers?.length <= 0) {
            FriendProxy.Ins.RefreshPetListRequest([])
        }
    }

    public updateView(params?: any) {
        if (this.timer) {
            clearInterval(this.timer)
        }
        let arr: FriendViewItemData[] = []
        this._list.hasPlayAnimation = false
        let list = FriendModule.Ins.petFetchPlayers
        list.forEach(e => {
            arr.push({
                viewType: 1,
                vo: { baseInfo: e.baseInfo }
            })
        })

        this._list.dataProvider = arr

        let dt = FriendModule.Ins.petFetchTime
        let serverTime = TimerManager.Ins.getServerTime()
        let leftTime = 5 - (serverTime - dt)
        this._leftTime = leftTime
        if (leftTime > 0) {
            this._btn_refresh.label.string = `${leftTime}s`
            this._btn_refresh.color = BTN_COLOR.GRAY
            this.timer = setInterval(this.countDown.bind(this), 1000)
        } else {
            this._btn_refresh.color = BTN_COLOR.YELLOW
            this._btn_refresh.label.string = i18n`刷 新`
        }
    }


    countDown() {
        this._leftTime--
        this._btn_refresh.label.string = `${this._leftTime}s`
        if (this._leftTime <= 0) {
            clearInterval(this.timer)
            this._btn_refresh.color = BTN_COLOR.YELLOW
            this._btn_refresh.label.string = i18n`刷 新`
        }
    }

    addEvents() {
        this._btn_refresh.addListener(BtnEventType.OnTouchTap, this._onBtnRefreshTap, this)
        FriendModule.Ins.addListener(FriendEventType.S_PET_INFO_UPDATE, this.updateView, this)
    }

    removeEvents() {
        this._btn_refresh.removeListener(BtnEventType.OnTouchTap, this._onBtnRefreshTap, this)
        FriendModule.Ins.removeListener(FriendEventType.S_PET_INFO_UPDATE, this.updateView, this)
    }

    private _onBtnRefreshTap() {
        let dt = FriendModule.Ins.petFetchTime
        let serverTime = TimerManager.Ins.getServerTime()
        let leftTime = 5 - (serverTime - dt)

        if (leftTime > 0) {
            PopMgr.Ins.show(i18n`${leftTime}秒后可刷新`)
        } else {
            FriendProxy.Ins.RefreshPetListRequest([])
        }
    }
}
