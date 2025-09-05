/*
 * @Author: yg
 * @Date: 2022/08/16
 * @Description:
 */

import { ScrollerListComponent } from "../../../component/ui/list/ScrollerListComponent";
import { commonProgressBar } from "../../../component/ui/progressBar/commonProgressBar";
import { ConstLO } from "../../../config/ConstLO";
import { FriendCansLO } from "../../../config/FriendCansLO";
import { ItemLO } from "../../../config/ItemLO";
import { VipLO } from "../../../config/VipLO";
import { ON_SHOW_DATA_TYPE } from "../../../core/constant/ClientEnum";
import { TimerManager } from "../../../core/manager/TimerManager";
import { UIMgr } from "../../../core/manager/UIMgr";
import { PopMgr } from "../../../core/popMessage/PopMgr";
import { ResPathUtils } from "../../../core/utils/ResPathUtils";
import { SDKMgr } from "../../../core/utils/SDKMgr";
import { UIUtils } from "../../../core/utils/UIUtils";
import { BaseView } from "../../../core/view/compoment/BaseView";
import { RefClass } from "../../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../../extension/components/GameBtn/BtnEventType";
import { GameButton } from "../../../extension/game/GameButton";
import { GameSprite } from "../../../extension/game/GameSprite";
import { UILayerType } from "../../../extension/view/types/UILayerType";
import { EEntityType_Common_Enum, MODULE_Common_Enum } from "../../../proxy/proto/CommonProto";
import { FriendGoodsOperationType_Friend_Enum, FriendRewardGiveType_Friend_Enum, PetCanInfo_Friend_S2C } from "../../../proxy/proto/FriendProto";
import { FriendProxy } from "../../../proxy/proxy/FriendProxy";
import { CommonRulerHelperView, CommonRulerHelperViewVo } from "../../common/CommonRulerHelperView";
import { ColorCostBtnComponent } from "../../common/component/ColorCostBtnComponent";
import { CommonButtonComponent } from "../../common/component/CommonButtonComponent";
import { EntityDataLoader } from "../../common/entites/EntityDataLoader";
import { CommonBuyTimesData, CommonBuyTimesPanel } from "../../common/view/CommonBuyTimesPanel";
import { NoticeMgr } from "../../notice/NoticeMgr";
import { NoticeType } from "../../notice/NoticeType";
import { PlayerHeadDataComponent } from "../../player/PlayerHeadDataComponent";
import { PlayerModule } from "../../player/PlayerModule";
import { FriendCanInfoPanel } from "../FriendCanInfoPanel";
import { FriendCanRecordPanel } from "../FriendCanRecordPanel";
import { FriendModule } from "../FriendModule";
import { FriendViewItemComponent, FriendViewItemData } from "../FriendViewItemComponent";
import { FriendCanType, SortCanType } from "../types/FriendCanType";
import { FriendEventType } from "../types/FriendEventType";
import { FriendViewType } from "../types/FriendViewType";

export interface IFriendMainSubViewData {
    viewType: FriendViewType;
}

@RefClass
export class FriendMainSubView extends BaseView {
    private _lb_life: cc.RichText;
    private _img_liftIcon: GameSprite;
    private _btn_add: CommonButtonComponent;
    private _img_recoverTimeBg: GameSprite;
    private _lb_recoverTime: cc.Label;
    private _list: ScrollerListComponent<FriendViewItemData>;
    private _gp_cans: cc.Node;
    private _gp_can0: GameButton;
    private _gp_can1: GameButton;
    private _gp_can2: GameButton;
    private _btn_giftAll: CommonButtonComponent;
    //private _btn_close: CommonButtonComponent;
    private _btn_agreeAll: CommonButtonComponent;
    private _btn_regectAll: CommonButtonComponent;
    private _btn_refresh: ColorCostBtnComponent;
    private _lb_refreshTime: cc.Label;
    private _lb_friendNum: cc.Label;

    private _gp_self: cc.Node;
    private _playerHeadSelf: PlayerHeadDataComponent;
    private _lb_name: cc.Label;
    private _lb_fightCap: cc.Label;
    private _lb_petNum: cc.Label;
    private _btn_help: CommonButtonComponent;

    private _gp_wx: cc.SubContextView;
    private _btn_addMe: CommonButtonComponent;
    private _lb_noCan: cc.Label;
    private _reocord_btn: CommonButtonComponent;
    private _img_di: GameSprite;

    private rewardType = FriendRewardGiveType_Friend_Enum.Heart
    private _curViewType: FriendViewType
    private _leftTimeDts = []
    private _timer
    private powerRecoverLeftTime = 0
    private freeRefreshRecoverLeftTime = 0

    private _tweens: cc.Tween[] = []

    public constructor() {
        super()
        this.skinName = `friend/prefabs/subviews/friendMainSubView`;
    }

    public init(root: cc.Node) {
        super.init(root, false);
        this._img_di = this.ResBase.getComponent("img_di", GameSprite);
        this._lb_life = this.ResBase.getComponent("lb_life", cc.RichText);
        this._img_liftIcon = this.ResBase.getComponent("img_liftIcon", GameSprite);
        this._btn_add = this.ResBase.getComponent("btn_add", CommonButtonComponent);
        this._img_recoverTimeBg = this.ResBase.getComponent("img_recoverTimeBg", GameSprite);
        this._lb_recoverTime = this.ResBase.getComponent("lb_recoverTime", cc.Label);
        this._list = this.ResBase.getComponent("list", ScrollerListComponent);
        this._gp_can0 = this.ResBase.getComponent("gp_can0", GameButton);
        this._gp_can1 = this.ResBase.getComponent("gp_can1", GameButton);
        this._gp_can2 = this.ResBase.getComponent("gp_can2", GameButton);
        this._btn_giftAll = this.ResBase.getComponent("btn_giftAll", CommonButtonComponent);
        //this._btn_close = this.ResBase.getComponent("btn_close", CommonButtonComponent);
        this._btn_agreeAll = this.ResBase.getComponent("btn_agreeAll", CommonButtonComponent);
        this._btn_regectAll = this.ResBase.getComponent("btn_regectAll", CommonButtonComponent);
        this._btn_refresh = this.ResBase.getComponent("btn_refresh", ColorCostBtnComponent);
        this._lb_refreshTime = this.ResBase.getComponent("lb_refreshTime", cc.Label);

        this._gp_cans = this.ResBase.getNode("gp_cans");
        this._gp_self = this.ResBase.getNode("gp_self");
        this._playerHeadSelf = this.ResBase.getComponent("playerHeadSelf", PlayerHeadDataComponent);
        this._lb_name = this.ResBase.getComponent("lb_name", cc.Label);
        this._lb_fightCap = this.ResBase.getComponent("lb_fightCap", cc.Label);
        this._lb_petNum = this.ResBase.getComponent("lb_petNum", cc.Label);
        this._btn_help = this.ResBase.getComponent("btn_help", CommonButtonComponent);
        this._lb_friendNum = this.ResBase.getComponent("lb_friendNum", cc.Label);

        this._gp_wx = this.ResBase.getComponent("gp_wx", cc.SubContextView);
        this._btn_addMe = this.ResBase.getComponent("btn_addMe", CommonButtonComponent);
        this._reocord_btn = this.ResBase.getComponent("record_btn", CommonButtonComponent);

        this._lb_noCan = this.ResBase.getComponent("lb_noCan", cc.Label);

        this._list.setItemComponent(FriendViewItemComponent)
    }

    //在此处初始化界面数据
    public initRunData() {
        let config = ItemLO.get(30000120)
        this._img_liftIcon.source = ResPathUtils.getShuzhiPath(config.icon)
    }

    public updateView(params?: IFriendMainSubViewData) {
        if (params && params.viewType != undefined) {
            if (this._curViewType != params.viewType) {
                this._list.hasPlayAnimation = false
            }
            this._curViewType = params.viewType;
        }
        if (this._curViewType == undefined) {
            this._curViewType = FriendViewType.Friend;
        }
        this._lb_recoverTime.node.parent.active = false
        if (this._curViewType == FriendViewType.Can) {
            this._lb_recoverTime.node.parent.active = true
        }
        if (this._curViewType == FriendViewType.WxGame) {
            this._gp_wx.node.active = true
            this._list.scrollerView.node.active = false
            this._btn_addMe.node.active = true
            this._gp_cans.active = false;

            this._btn_agreeAll.node.active = false
            this._btn_regectAll.node.active = false
            this._btn_giftAll.node.active = false
            this._btn_refresh.node.active = false
            this._lb_refreshTime.node.active = false
            this._gp_self.active = false
        } else {
            this._gp_wx.node.active = false
            this._btn_addMe.node.active = false
            this._list.scrollerView.node.active = true


            let list = this.getList()
            this._list.dataProvider = list
            this.updateCans()
            this.updateInfos();
        }
    }

    getList(): FriendViewItemData[] {
        let type = this._curViewType
        let arr: FriendViewItemData[] = []
        let selfInfo = PlayerModule.Ins.playerInfo
        this._list.layout.spacingY = 10
        this._btn_giftAll.node.active = false;
        this._gp_cans.active = false;
        let hasGiftAll = false;
        // this._img_di.node.active = true;
        //this._img_di.node.y = -458
        //this._img_di.node.height = 139
        switch (type) {
            case FriendViewType.Friend: {
                this._btn_giftAll.node.active = true;
                let list = FriendModule.Ins.friendList
                let canList = FriendModule.Ins.canList
                // let selfCan = undefined
                // let notice = false;
                list && list.forEach(e => {
                    let canInfo: PetCanInfo_Friend_S2C = undefined
                    canList.forEach(c => {
                        if (c.playerId == e.baseInfo.playerId)
                            canInfo = c
                    })
                    arr.push({
                        viewType: type,
                        vo: e,
                        canInfo: canInfo
                    })
                    if (!hasGiftAll) {
                        if (FriendModule.Ins.canGetGift(e.baseInfo.playerId, FriendRewardGiveType_Friend_Enum.Heart)) {
                            hasGiftAll = true
                        }
                    }
                    if (!hasGiftAll) {
                        if (FriendModule.Ins.canGiveGift(e.baseInfo.playerId, FriendRewardGiveType_Friend_Enum.Heart)) {
                            hasGiftAll = true
                        }
                    }
                })
                // UIUtils.setGrey(this._btn_giftAll.node, !hasGiftAll)

                canList.forEach(e => {
                    if (e.playerId == selfInfo.playerId) {
                        arr.push({
                            viewType: type,
                            vo: { baseInfo: selfInfo },
                            canInfo: e
                        })
                    }
                })

                arr.sort((a, b) => {
                    let voA = a.vo.baseInfo
                    let voB = b.vo.baseInfo
                    if (voA.offlineTime == 0 && voB.offlineTime == 0) {
                        //都在线
                        return 0
                    } else if (voA.offlineTime) {
                        return 1
                    } else {
                        return -1
                    }
                })
                break;
            }
            case FriendViewType.Can: {
                this._gp_cans.active = true;
                // this._img_di.node.active = false;
                let friendList = FriendModule.Ins.friendList
                let canList = FriendModule.Ins.canList
                let canType = undefined
                let sortType: number = SortCanType.NORMAL

                friendList && friendList.forEach(item => {
                    let canInfo: PetCanInfo_Friend_S2C = undefined
                    canList && canList.forEach(value => {
                        if (value.playerId == item.baseInfo.playerId) canInfo = value
                    })
                    arr.push({
                        viewType: type,
                        vo: item,
                        canInfo: canInfo
                    })
                })

                canList.forEach(item => {
                    if (item.playerId == selfInfo.playerId) {
                        arr.push({
                            viewType: type,
                            vo: { baseInfo: selfInfo },
                            canInfo: item
                        })
                    } else if (!FriendModule.Ins.getFriend(item.playerId)) {
                        //不是自己好友 可能是删了  可能是同账号小号
                        arr.push({
                            viewType: type,
                            vo: { baseInfo: { playerId: item.playerId, moduleBaseList: undefined } },
                            canInfo: item
                        })
                    }
                })

                let serverTime = TimerManager.Ins.getServerTime()
                arr && arr.forEach(item => {
                    let canInfo = item.canInfo?.canInfo
                    if (canInfo && canInfo.level > 0) {
                        let dt = canInfo.openDt
                        let refreshDt = canInfo.refreshDt
                        let leftTime = refreshDt - serverTime
                        if (leftTime > 0) {
                            canType = FriendCanType.NEXT_TIME
                            sortType = SortCanType.SPECIAL
                        } else {
                            if (canInfo.playerId) {
                                if (canInfo.playerId == PlayerModule.Ins.playerInfo.playerId) {
                                    canType = FriendCanType.OCCUPIED
                                    sortType = SortCanType.NORMAL
                                } else {
                                    canType = FriendCanType.SNATCH
                                    sortType = SortCanType.NORMAL
                                }
                            } else {
                                canType = FriendCanType.OCCUPABLE
                                sortType = SortCanType.NORMAL
                            }
                        }
                        item.canType = canType
                        item.sortType = sortType
                    }
                })
                arr.sort((a, b) => {
                    if (a.sortType != b.sortType) {
                        return a.sortType - b.sortType
                    } else {
                        if (b.canInfo.canInfo.level == a.canInfo.canInfo.level) {
                            return a.canType - b.canType
                        } else {
                            return b.canInfo.canInfo.level - a.canInfo.canInfo.level
                        }
                    }

                })
                break;
            }
            case FriendViewType.Request: {
                let list = FriendModule.Ins.requestList
                list && list.forEach(e => {
                    arr.push({
                        viewType: type,
                        vo: e,
                    })
                })
                break;
            }
            case FriendViewType.Recommend: {
                //this._img_di.node.y = -445.5
                //this._img_di.node.height = 164
                let list = FriendModule.Ins.recommendList
                list && list.forEach(e => {
                    arr.push({
                        viewType: type,
                        vo: e,
                    })
                })
                break;
            }
        }
        // this._btn_giftAll.node.active = hasGiftAll;
        UIUtils.setGrey(this._btn_giftAll.node, !hasGiftAll);
        this._list.updateLayout()

        return arr;
    }


    updateInfos() {
        let type = this._curViewType
        this._btn_agreeAll.node.active = type == FriendViewType.Request
        this._btn_regectAll.node.active = type == FriendViewType.Request
        // this._btn_giftAll.node.active = type == FriendViewType.Friend
        this._btn_refresh.node.active = type == FriendViewType.Recommend
        this._lb_refreshTime.node.active = type == FriendViewType.Recommend
        this._gp_self.active = false
        this._lb_friendNum.node.parent.active = type == FriendViewType.Friend

        if (type == FriendViewType.Friend) {
            this._list.scrollerView.node.height = 890
            this._list.scrollerView.node.y = -500
        } else if (type == FriendViewType.Can) {
            this._list.scrollerView.node.height = 890
            this._list.scrollerView.node.y = -500
        } else {
            this._list.scrollerView.node.height = 910
            this._list.scrollerView.node.y = -500
        }

        setTimeout(() => {
            this._list?.scrollToIndex(0)
        }, 50);
        switch (type) {
            case FriendViewType.Recommend: {
                let dt = FriendModule.Ins.lFreeDt
                let cd = JSON.parse(ConstLO.get(`FriendFreeRefreshInterval`).constValue)
                let serverTime = TimerManager.Ins.getServerTime()
                if (serverTime >= dt + cd) {
                    this._btn_refresh.cost = undefined
                    this._btn_refresh.setData({
                        label: i18n`免费刷新`
                    })
                    this._lb_refreshTime.string = ""
                } else {
                    this.freeRefreshRecoverLeftTime = dt + cd - serverTime
                    this._lb_refreshTime.string = TimerManager.Ins.getFormatBySecond1(this.freeRefreshRecoverLeftTime) + i18n("后免费")
                    let costs: number[][] = JSON.parse(ConstLO.get("FriendRefreshCosts").constValue)
                    this._btn_refresh.cost = {
                        type: costs[0][0],
                        code: costs[0][1],
                        num: costs[0][2]
                    }
                    this._btn_refresh.setData({
                        label: i18n`刷新`
                    })
                }

                break
            }
            case FriendViewType.Request: {
                this._btn_agreeAll.node.active = this._list.dataProvider.length > 0
                this._btn_regectAll.node.active = this._list.dataProvider.length > 0
            }
            case FriendViewType.Friend: {
                let playerInfo = PlayerModule.Ins.playerVip;
                let vipData = VipLO.get(playerInfo.vipLevel);
                let maxFriendNum = vipData.friendMaxNum
                //去掉自己
                this._lb_friendNum.string = `${this._list.dataProvider.length - 1}/${maxFriendNum}`
            }
        }

        this._lb_life.string = (FriendModule.Ins.powerInfo.power || 0) + ""
        let recoverDt = FriendModule.Ins.powerInfo.recoverDt

        this.powerRecoverLeftTime = 0
        if (recoverDt > 0) {
            let serverTime = TimerManager.Ins.getServerTime()
            let cd = JSON.parse(ConstLO.get(`FriendRecoverPowerCD`).constValue)
            let leftTime = recoverDt + cd - serverTime
            if (leftTime > 0) {
                this.powerRecoverLeftTime = leftTime
                this._lb_recoverTime.string = TimerManager.Ins.getFormatBySecond1(leftTime)
            }
        }
        this._img_recoverTimeBg.node.active = this.powerRecoverLeftTime > 0
        this._lb_recoverTime.node.active = this.powerRecoverLeftTime > 0
    }

    updateCans() {
        let selfCans = FriendModule.Ins.selfCans
        let serverTime = TimerManager.Ins.getServerTime()
        this._leftTimeDts.length = 0
        let hasOne = false
        for (let i = 0; i < 3; i++) {
            if (this._tweens[i]) {
                this._tweens[i].stop()
                this._tweens[i] = undefined
            }
            let node = this[`_gp_can${i}`].node as cc.Node
            // let img_timeBg = node.children[1]
            let img_can = node.children[1]
            let lb_time = node.children[4]
            let img_notice = node.children[2]
            let proBar = node.children[3]
            let canInfo = selfCans.get(i)?.canInfo
            img_notice.active = false
            if (canInfo) {
                hasOne = true
                // img_timeBg.active = true
                img_can.active = true
                img_can.rotation = 0
                let config = FriendCansLO.get(canInfo.level)
                // let openDts: number[] = JSON.parse(config.openDts)
                // let hasOpenTimes = FriendModule.Ins.powerInfo.capCount
                let needTime = canInfo.totalDt
                // if (needTime && needTime > 0) { } else {
                //     needTime = openDts[openDts.length - 1]
                // }

                lb_time.active = true
                let openDt = canInfo.openDt
                proBar.getComponent(commonProgressBar).maxValue = needTime
                proBar.getComponent(commonProgressBar).curValue = (needTime - (openDt - serverTime))
                if (serverTime >= openDt) {
                    proBar.active = false
                    img_notice.active = true
                    img_can.getComponent(GameSprite).source = ResPathUtils.getShuzhiPath(`${config.icon}2`)
                    lb_time.getComponent(cc.RichText).string = i18n`<color=#FFFFFF><outline color=black width=2>可领取</outline></color>`
                    // lb_time.getComponent(cc.Label).node.color = ColorUtils.hexToCCColor(0xFF7A38)
                    // lb_time.getComponent(cc.Label).string = `可领取`
                    let tween = cc.tween(img_can).repeatForever(
                        cc
                            .tween(img_can)
                            .repeat(3, cc.tween(img_can).to(0.1, { rotation: 5 }).to(0.1, { rotation: -5 }))
                            .delay(0.4)
                    );
                    this._tweens[i] = tween
                    tween.start()
                } else {
                    img_can.getComponent(GameSprite).source = ResPathUtils.getShuzhiPath(`${config.icon}`)
                    proBar.active = true
                    let leftTime = openDt - serverTime
                    this._leftTimeDts[i] = leftTime
                    lb_time.getComponent(cc.RichText).string = i18n`<color=#FFFFFF>${TimerManager.Ins.getFormatBySecond1(leftTime)}<color=#FFFFFF>后领取</color>`
                    proBar.getComponent(commonProgressBar).curValue = (needTime - leftTime)
                    // lb_time.getComponent(cc.Label).node.color = ColorUtils.hexToCCColor(0x4DC657)
                    // lb_time.getComponent(cc.Label).string = TimerManager.Ins.getFormatBySecond1(leftTime)
                }
                // console.log(" img_can.getComponent(GameSprite).source ", img_can.getComponent(GameSprite).source )
            } else {
                // img_timeBg.active = false
                // img_can.active = false
                proBar.active = false
                lb_time.active = false
                img_can.rotation = 0
                img_can.getComponent(GameSprite).source = ResPathUtils.getShuzhiPath("gt_img_guantou");
            }
        }
        this._lb_noCan.node.active = !hasOne
    }

    countDown() {
        let selfCans = FriendModule.Ins.selfCans

        for (let i = 0; i < 3; i++) {
            let canInfo = selfCans.get(i)?.canInfo
            if (canInfo) {
                let config = FriendCansLO.get(canInfo.level)
                let openDts: number[] = JSON.parse(config.openDts)
                // let hasOpenTimes = FriendModule.Ins.powerInfo.capCount
                // let needTime = openDts[hasOpenTimes]
                // if (needTime && needTime > 0) { } else {
                //     needTime = openDts[openDts.length - 1]
                // }
                let needTime = canInfo.totalDt
                let node = this[`_gp_can${i}`].node as cc.Node
                if (this._leftTimeDts[i] == 0) {
                    this.updateCans()
                } else if (this._leftTimeDts[i]) {
                    this._leftTimeDts[i]--
                    let lb_time = node.children[4]
                    let proBar = node.children[3]
                    lb_time.active = true
                    proBar.getComponent(commonProgressBar).curValue = (needTime - this._leftTimeDts[i])
                    lb_time.getComponent(cc.RichText).string = i18n`<color=#FFFFFF>${TimerManager.Ins.getFormatBySecond1(this._leftTimeDts[i])}<color=#FFFFFF>后领取</color>`
                }
            }
        }

        if (this.powerRecoverLeftTime > 0) {
            this.powerRecoverLeftTime--
            this._lb_recoverTime.string = TimerManager.Ins.getFormatBySecond1(this.powerRecoverLeftTime)
            if (this.powerRecoverLeftTime <= 0) {
                FriendModule.Ins.powerInfo.power++
                this.updateView()
                setTimeout(() => {
                    FriendProxy.Ins.GetFriendPetCanInfoRequest([])
                }, 2000);
            }
        }

        if (this.freeRefreshRecoverLeftTime > 0) {
            this.freeRefreshRecoverLeftTime--
            this._lb_refreshTime.string = TimerManager.Ins.getFormatBySecond1(this.freeRefreshRecoverLeftTime) + i18n("后免费")
            if (this.freeRefreshRecoverLeftTime <= 0) {
                this.updateView()
            }
        }
    }

    onBtnAddTap() {
        let cur = FriendModule.Ins.powerInfo?.power || 0
        let viewData: CommonBuyTimesData = {
            moduleId: MODULE_Common_Enum.FriendPower,
            curNum: cur,
            hasBuyNum: FriendModule.Ins.powerInfo?.buyPowerTimes || 0,
            tips: i18n("兑换一点体力"),
            itemCfg: { type: EEntityType_Common_Enum.EEntityTypeItem, code: 30000120 },
            buyCB: (num: number) => {
                FriendProxy.Ins.BuyPowerRequest({
                    num: num,
                }, [])
            },
        };
        UIMgr.Ins.open(CommonBuyTimesPanel, UILayerType.View, viewData);
    }
    onBtnGiftAllTap() {
        let list = FriendModule.Ins.friendList;
        let hasGiftAll: boolean = false;
        list && list.forEach(e => {
            if (!hasGiftAll) {
                if (FriendModule.Ins.canGiveGift(e.baseInfo.playerId, FriendRewardGiveType_Friend_Enum.Heart))
                    hasGiftAll = true;
            }
        })
        FriendProxy.Ins.OperateFriendGoodsRequest({
            operationType: FriendGoodsOperationType_Friend_Enum.QuickGetAndGiveOperation,
            friendId: 0,
            rewardType: this.rewardType
        }, [{
            operationType: FriendGoodsOperationType_Friend_Enum.QuickGetAndGiveOperation,
            friendId: 0,
            rewardType: this.rewardType,
            canGive: hasGiftAll
        }])
    }
    onBtnAgreeAllTap() {
        FriendProxy.Ins.AgreeRequestRequest({
            friendId: 0,
        }, [])
    }
    onBtnRegectAllTap() {
        FriendProxy.Ins.RejectRequestRequest({
            friendId: 0,
        }, [{
            friendId: 0,
        }])
    }
    onBtnRefreshTap() {
        let dt = FriendModule.Ins.lFreeDt
        let cd = JSON.parse(ConstLO.get(`FriendFreeRefreshInterval`).constValue)
        let serverTime = TimerManager.Ins.getServerTime()
        if (serverTime >= dt + cd) {
            //免费的
            FriendProxy.Ins.RefreshRecommendListRequest([])
            return;
        }
        let costs: number[][] = JSON.parse(ConstLO.get("FriendRefreshCosts").constValue)

        if (!EntityDataLoader.Ins.checkEnough(costs)) {
            return;
        }
        FriendProxy.Ins.RefreshRecommendListRequest([])

    }
    onBtnHelpTap() {
        let vo: CommonRulerHelperViewVo = {
            moduleId: MODULE_Common_Enum.Friend,
            worldPos: this._btn_help.node.convertToWorldSpaceAR(cc.v2(0, 0)),
        }
        UIMgr.Ins.open(CommonRulerHelperView, UILayerType.Tooltip, vo);
    }

    onBtnRecordTap() {
        UIMgr.Ins.open(FriendCanRecordPanel, UILayerType.View);
    }

    openCan(index: number) {
        let canList = FriendModule.Ins.selfCans
        let canInfo = canList.get(index)?.canInfo
        if (canInfo) {
            let openDt = canInfo.openDt
            let serverTime = TimerManager.Ins.getServerTime()
            if (serverTime >= openDt) {
                FriendProxy.Ins.OpenCanRequest({
                    level: canInfo.level
                }, [])
            } else {
                UIMgr.Ins.open(FriendCanInfoPanel, UILayerType.View, { canInfo: canInfo, ownerId: PlayerModule.Ins.playerInfo.playerId })
            }
        } else {
            PopMgr.Ins.show(i18n`没有物资，快去占领一个吧`)
        }
    }


    openCan0() {
        this.openCan(0)
    }
    openCan1() {
        this.openCan(1)
    }
    openCan2() {
        this.openCan(2)
    }

    addEvents() {
        this._btn_addMe.addListener(BtnEventType.OnTouchTap, this._onBtnAddeTap, this)
        this._btn_add.addListener(BtnEventType.OnTouchTap, this.onBtnAddTap, this)
        this._btn_agreeAll.addListener(BtnEventType.OnTouchTap, this.onBtnAgreeAllTap, this)
        //this._btn_close.addListener(BtnEventType.OnTouchTap, this.close, this)
        this._btn_giftAll.addListener(BtnEventType.OnTouchTap, this.onBtnGiftAllTap, this)
        this._btn_refresh.addListener(BtnEventType.OnTouchTap, this.onBtnRefreshTap, this)
        this._btn_regectAll.addListener(BtnEventType.OnTouchTap, this.onBtnRegectAllTap, this)
        this._btn_help.addListener(BtnEventType.OnTouchTap, this.onBtnHelpTap, this)
        this._reocord_btn.addListener(BtnEventType.OnTouchTap, this.onBtnRecordTap, this)

        FriendModule.Ins.addListener(FriendEventType.INFO_UPDATE, this.updateView, this)
        FriendModule.Ins.addListener(FriendEventType.REQUEST_UPDATE, this.updateView, this)
        FriendModule.Ins.addListener(FriendEventType.CAN_UPDATE, this.updateView, this)
        FriendModule.Ins.addListener(FriendEventType.GIFT_UPDATE, this.updateView, this)
        FriendModule.Ins.addListener(FriendEventType.RECOMMEND_UPDATE, this.updateView, this)
        FriendModule.Ins.addListener(FriendEventType.PET_UPDATE, this.updateView, this)

        this._gp_can0.addListener(BtnEventType.OnTouchTap, this.openCan0, this)
        this._gp_can1.addListener(BtnEventType.OnTouchTap, this.openCan1, this)
        this._gp_can2.addListener(BtnEventType.OnTouchTap, this.openCan2, this)

        NoticeMgr.Ins.addNoticeListener(NoticeType.Friend_Record, this._reocord_btn.node, { showNum: false, onlyCountOne: true });

        if (!this._timer) {
            this._timer = setInterval(this.countDown.bind(this), 1000);
        }
    }

    removeEvents() {
        this._btn_addMe.removeListener(BtnEventType.OnTouchTap, this._onBtnAddeTap, this)
        this._btn_add.removeListener(BtnEventType.OnTouchTap, this.onBtnAddTap, this)
        this._btn_agreeAll.removeListener(BtnEventType.OnTouchTap, this.onBtnAgreeAllTap, this)
        //this._btn_close.removeListener(BtnEventType.OnTouchTap, this.close, this)
        this._btn_giftAll.removeListener(BtnEventType.OnTouchTap, this.onBtnGiftAllTap, this)
        this._btn_refresh.removeListener(BtnEventType.OnTouchTap, this.onBtnRefreshTap, this)
        this._btn_regectAll.removeListener(BtnEventType.OnTouchTap, this.onBtnRegectAllTap, this)
        this._btn_help.removeListener(BtnEventType.OnTouchTap, this.onBtnHelpTap, this)
        this._reocord_btn.removeListener(BtnEventType.OnTouchTap, this.onBtnRecordTap, this)

        FriendModule.Ins.removeListener(FriendEventType.INFO_UPDATE, this.updateView, this)
        FriendModule.Ins.removeListener(FriendEventType.REQUEST_UPDATE, this.updateView, this)
        FriendModule.Ins.removeListener(FriendEventType.CAN_UPDATE, this.updateView, this)
        FriendModule.Ins.removeListener(FriendEventType.GIFT_UPDATE, this.updateView, this)
        FriendModule.Ins.removeListener(FriendEventType.RECOMMEND_UPDATE, this.updateView, this)
        FriendModule.Ins.removeListener(FriendEventType.PET_UPDATE, this.updateView, this)

        this._gp_can0.removeListener(BtnEventType.OnTouchTap, this.openCan0, this)
        this._gp_can1.removeListener(BtnEventType.OnTouchTap, this.openCan1, this)
        this._gp_can2.removeListener(BtnEventType.OnTouchTap, this.openCan2, this)

        NoticeMgr.Ins.removeNoticeListener(NoticeType.Friend_Record);

        if (this._timer) {
            clearInterval(this._timer);
            this._timer = undefined;
        }
    }

    private _onBtnAddeTap() {
        SDKMgr.Ins.sdk.share({
            type: ON_SHOW_DATA_TYPE.AddFriend,
            friendId: PlayerModule.Ins.playerInfo.playerId
        })
    }
}