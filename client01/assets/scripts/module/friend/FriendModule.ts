import { CAN_LEVEL_TO_MODULEID, ON_SHOW_DATA_TYPE } from "../../core/constant/ClientEnum";
import { JumpMgr } from "../../core/manager/JumpMgr";
import { TimerManager } from "../../core/manager/TimerManager";
import { UIMgr } from "../../core/manager/UIMgr";
import { PopMgr } from "../../core/popMessage/PopMgr";
import { List } from "../../extension/basecore/List";
import { MVCRegister } from "../../extension/basecore/MVCRegister";
import { RefClass } from "../../extension/basecore/RefDecorator";
import { BaseModule } from "../../extension/module/BaseModule";
import { UpdateMgr } from "../../extension/update/UpdateMgr";
import { UILayerType } from "../../extension/view/types/UILayerType";
import { EBattleType_Battle_Enum } from "../../proxy/proto/BattleProto";
import { MODULE_Common_Enum } from "../../proxy/proto/CommonProto";
import { CanInfo_Friend_S2C, CanRecord_Friend_S2C, FriendGoodsInfo_Friend_S2C, FriendInfo_Friend_S2C, FriendRewardGiveType_Friend_Enum, GetFriendPetCanInfoR_Friend_S2C, GetRecommendListR_Friend_S2C, PetCanInfo_Friend_S2C, PetPlayerInfo_Friend_S2C, PowerInfo_Friend_S2C, RefreshPetListR_Friend_S2C, SelectPetInfo_Friend_S2C } from "../../proxy/proto/FriendProto";
import { FriendProxy } from "../../proxy/proxy/FriendProxy";
import { BattleMgr } from "../battle/BattleMgr";
import { BattleModule } from "../battle/BattleModule";
import { BattlePVPView } from "../battle/view/BattlePVPView";
import { BattleModuleConfig } from "../battle/vos/BattleModuleConfig";
import { CommonModule } from "../common/CommonModule";
import { NoticeMgr } from "../notice/NoticeMgr";
import { NoticeType } from "../notice/NoticeType";
import { OtherPlayerInfoPanel } from "../player/OtherPlayerInfoPanel";
import { PlayerModule } from "../player/PlayerModule";
import { FriendView } from "./FriendView";
import { FriendEventType } from "./types/FriendEventType";

@RefClass
@MVCRegister
export class FriendModule extends BaseModule<FriendEventType> {

    private static _ins: FriendModule;
    public static get Ins(): FriendModule {
        if (!this._ins) {
            this._ins = new FriendModule();
        }
        return this._ins;
    }
    private _updateHandler = undefined
    public friendList: List<FriendInfo_Friend_S2C> = new List();
    public requestList: List<FriendInfo_Friend_S2C> = new List();
    public recommendList: List<FriendInfo_Friend_S2C> = new List();
    // 上一次免费刷新时间
    public lFreeDt?: number;

    // 已刷新次数(不包括免费刷的)
    public refreshTimes?: number;

    public blackList: List<FriendInfo_Friend_S2C> = new List();

    public goodList: List<FriendGoodsInfo_Friend_S2C> = new List();

    // 好友物资信息(自己也在里面)
    public canList: List<PetCanInfo_Friend_S2C> = new List();
    // 自身已占领
    public selfCans: List<PetCanInfo_Friend_S2C> = new List();
    // 体力
    public powerInfo?: PowerInfo_Friend_S2C;
    // 主人
    public master?: PetPlayerInfo_Friend_S2C;
    // 仆从列表
    public petPlayers: List<PetPlayerInfo_Friend_S2C>;
    // 挑战记录列表
    private _records: List<CanRecord_Friend_S2C> = null;
    // 仆从抓取列表
    public petFetchPlayers: List<SelectPetInfo_Friend_S2C> = new List();
    public petFetchTime: number = 0;

    // redpoint
    private _addRecordFlag: boolean = false

    private _nextCanTime = 0
    private _canTimer
    onLoad(): void {
    }

    public onEnterGame() {
        JumpMgr.Ins.addModuleJumpConfig(MODULE_Common_Enum.Friend, this.jumpToFriendView);

        FriendProxy.Ins.GetFriendListRequest([])
        FriendProxy.Ins.GetRequestListRequest([])
        // FriendProxy.Ins.GetBlackListRequest([]) // 这个不要
        FriendProxy.Ins.GetRecommendListRequest([])
        FriendProxy.Ins.GetFriendGoodsInfoRequest([])
        FriendProxy.Ins.GetFriendPetCanInfoRequest([])

        BattleMgr.Ins.addListener(EBattleType_Battle_Enum.EBattleTypePvP, this.startBattlePvP, this);
        BattleMgr.Ins.addListener(EBattleType_Battle_Enum.EBattleTypeFriendCan, this.startBattleFriendCan, this);

        //战斗相关
        {
            let newBattleConfig = new BattleModuleConfig();
            newBattleConfig.jumpFun = undefined
            newBattleConfig.isModal = true;
            newBattleConfig.openView = this.openBattleView.bind(this)
            newBattleConfig.closeView = this.closeBattleView.bind(this)
            newBattleConfig.name = i18n("切磋");
            BattleModule.Ins.setConfig(EBattleType_Battle_Enum.EBattleTypePvP, newBattleConfig);
        }

        NoticeMgr.Ins.setChildType(NoticeType.Friend, [
            NoticeType.Friend_Request,
            NoticeType.Friend_Gift,
            NoticeType.Friend_Can,
            NoticeType.Friend_Record,
            NoticeType.FriendPet
        ])
        NoticeMgr.Ins.registerCB(NoticeType.Friend_Request, this.hasRequestNotAgree, this, MODULE_Common_Enum.Friend)
        NoticeMgr.Ins.registerCB(NoticeType.Friend_Gift, this.hasGift, this, MODULE_Common_Enum.Friend)
        NoticeMgr.Ins.registerCB(NoticeType.Friend_Can, this.hasCanReward, this, MODULE_Common_Enum.Friend)
        NoticeMgr.Ins.registerCB(NoticeType.Friend_Record, this.canRecordRed, this, MODULE_Common_Enum.Friend)

        {
            let newBattleConfig = new BattleModuleConfig();
            newBattleConfig.jumpFun = undefined
            newBattleConfig.isModal = true;
            newBattleConfig.name = i18n("抢夺");
            BattleModule.Ins.setConfig(EBattleType_Battle_Enum.EBattleTypeFriendCan, newBattleConfig);
        }

        this._updateHandler = {
            onUpdate: this._updateHandlerFunc.bind(this)
        }
        UpdateMgr.Ins.addUpdateHandler(this._updateHandler)
    }

    onExitGame() {
        JumpMgr.Ins.remoModuleJumpConfig(MODULE_Common_Enum.Friend, this.jumpToFriendView);

        this.friendList.clear()
        this.requestList.clear()
        this.recommendList?.clear()
        this.blackList?.clear()
        this.goodList?.clear()
        this.canList?.clear()
        this.selfCans?.clear()
        this.powerInfo = undefined
        this.master = undefined
        this.petPlayers?.clear()
        BattleMgr.Ins.removeListener(EBattleType_Battle_Enum.EBattleTypePvP, this.startBattlePvP, this);
        BattleModule.Ins.removeConfig(EBattleType_Battle_Enum.EBattleTypePvP);
        BattleMgr.Ins.removeListener(EBattleType_Battle_Enum.EBattleTypeFriendCan, this.startBattleFriendCan, this)
        BattleModule.Ins.removeConfig(EBattleType_Battle_Enum.EBattleTypeFriendCan)


        this._canTimer && clearInterval(this._canTimer)

        UpdateMgr.Ins.removeUpdateHandler(this._updateHandler)
        this._updateHandler = undefined

        this._records = null
    }

    onUpdateData(): void {
        FriendProxy.Ins.GetFriendPetCanInfoRequest([])
    }

    private _updateHandlerFunc() {
        let _window: any = window
        if (_window && _window.onShowQuery && _window.onShowQuery[ON_SHOW_DATA_TYPE.AddFriend]) {
            let data = _window.onShowQuery[ON_SHOW_DATA_TYPE.AddFriend]
            _window.onShowQuery[ON_SHOW_DATA_TYPE.AddFriend] = undefined
            let friendId = data.friendId
            FriendProxy.Ins.AddFriendRequest({
                friendId: friendId,
            }, [{
                friendId: friendId,
            }])
        }



    }

    private jumpToFriendView() {
        CommonModule.Ins.switchMainState(MODULE_Common_Enum.Risk, true);
        UIMgr.Ins.open(FriendView, UILayerType.View);
    }


    private startBattlePvP() {
        BattleMgr.Ins.startBattle(EBattleType_Battle_Enum.EBattleTypePvP);
    }

    private startBattleFriendCan() {
        BattleMgr.Ins.startBattle(EBattleType_Battle_Enum.EBattleTypeFriendCan);
    }
    
    public openBattleView() {

		UIMgr.Ins.open(BattlePVPView, UILayerType.View, { battleType: EBattleType_Battle_Enum.EBattleTypePvP});
	}

    public closeBattleView() {
		let runtime = BattleModule.Ins.getRuntime(EBattleType_Battle_Enum.EBattleTypePvP);
		if (runtime && runtime.isFocus) {
			UIMgr.Ins.close(BattlePVPView, true);
		}	
	}


    public getFriend(playerId: number) {
        let index = this.friendList.getIndexByFunc(e => {
            return e.baseInfo?.playerId == playerId
        })
        if (index >= 0) return this.friendList.get(index)
        else return undefined
    }

    public isInApplyList(playerId: number) {
        let index = this.requestList.getIndexByFunc(e => {
            return e.baseInfo?.playerId == playerId
        })
        return index >= 0
    }
    public isInBlackList(playerId: number) {
        let index = this.blackList.getIndexByFunc(e => {
            return e.baseInfo?.playerId == playerId
        })
        return index >= 0
    }

    public canGetGift(playerId: number, type: number) {
        let friend = this.getFriend(playerId)
        if (!friend) return false
        let ret = false
        this.goodList.forEach(e => {
            if (e.playerId == playerId) {
                let list = e.detailList
                list && list.forEach(e2 => {
                    if (e2.rewardType == type) {
                        ret = !!(e2.hasBeenToken && !e2.hasReceived)
                    }
                })
            }
        })
        return ret
    }

    public canGiveGift(playerId: number, type: number) {
        let friend = this.getFriend(playerId)
        if (!friend) return false
        let ret = undefined
        this.goodList.forEach(e => {
            if (e.playerId == playerId) {
                let list = e.detailList
                list && list.forEach(e2 => {
                    if (e2.rewardType == type) {
                        ret = !e2.hasToken
                    }
                })
            }
        })
        if (ret == undefined) {
            //没记录 等于还没送
            ret = true
        }
        return ret
    }

    public giftCount(type: number) {
        let count = 0
        this.goodList.forEach(e => {
            let list = e.detailList
            list && list.forEach(e2 => {
                if (e2.rewardType == type && e2.hasReceived) {
                    count++
                }
            })

        })
        return count
    }

    public updateFriendList(friendList: List<FriendInfo_Friend_S2C>, deleteAllFirst: boolean) {
        if (!friendList) return
        if (deleteAllFirst) {
            this.friendList = friendList
        } else {
            friendList.forEach(e => {
                this.updateFriend(e, false)
            })
        }
        NoticeMgr.Ins.updateNotice(NoticeType.Friend)
        this.dispatchEvent(FriendEventType.INFO_UPDATE)
    }

    public updateFriend(info?: FriendInfo_Friend_S2C, dispathEvent = true) {
        if (!info || !info.baseInfo) return
        let index = this.friendList.getIndexByFunc(e => {
            return e.baseInfo?.playerId == info.baseInfo?.playerId
        })
        if (index >= 0) {
            this.friendList.removeAt(index)
        }
        this.friendList.add(info)
        if (dispathEvent) {
            this.dispatchEvent(FriendEventType.INFO_UPDATE)
        }
    }

    public deleteFriend(friendId: number = 0) {
        if (!friendId) return
        let index = this.friendList.getIndexByFunc(e => {
            return e.baseInfo?.playerId == friendId
        })
        if (index >= 0) {
            this.friendList.removeAt(index)
            UIMgr.Ins.close(OtherPlayerInfoPanel)

            let selfId = PlayerModule.Ins.playerInfo.playerId
            let canIndex = this.canList.getIndexByFunc(e => {
                //删掉那个人的且不是自己占着的物资
                return e.playerId == friendId && e.canInfo.playerId != selfId
            })
            if (canIndex >= 0) {
                this.canList.removeAt(canIndex)
            }

            this.dispatchEvent(FriendEventType.INFO_UPDATE)
            this.dispatchEvent(FriendEventType.CAN_UPDATE)
        }
    }

    public updateRecommendList(s2c: GetRecommendListR_Friend_S2C) {
        if (!s2c) {
            return;
        }
        this.recommendList = s2c.recommendList
        this.refreshTimes = s2c.refreshTimes
        this.lFreeDt = s2c.lFreeDt
        this.dispatchEvent(FriendEventType.RECOMMEND_UPDATE)
    }
    public deleteRecommendById(id: number) {
        this.recommendList?.forEach(e => {
            if (e.baseInfo.playerId == id) {
                this.recommendList.remove(e)
            }
        })
        this.dispatchEvent(FriendEventType.RECOMMEND_UPDATE)
    }


    public updateRequestList(friendList: List<FriendInfo_Friend_S2C>, deleteAllFirst: boolean) {
        if (!friendList) return
        if (deleteAllFirst) {
            this.requestList = friendList
        } else {
            friendList.forEach(e => {
                this.updateRequestPlayer(e, false)
            })
        }
        this.dispatchEvent(FriendEventType.REQUEST_UPDATE)
        NoticeMgr.Ins.updateNotice(NoticeType.Friend_Request)
    }

    public updateRequestPlayer(info?: FriendInfo_Friend_S2C, dispathEvent = true) {
        if (!info || !info.baseInfo) return
        let index = this.requestList.getIndexByFunc(e => {
            return e.baseInfo?.playerId == info.baseInfo?.playerId
        })
        if (index >= 0) {
            this.requestList.removeAt(index)
        }
        this.requestList.add(info)
        if (dispathEvent) {
            this.dispatchEvent(FriendEventType.REQUEST_UPDATE)
        }
        NoticeMgr.Ins.updateNotice(NoticeType.Friend_Request)
    }

    public deleteRequestPlayer(friendId: number = 0) {
        if (!friendId) return
        let index = this.requestList.getIndexByFunc(e => {
            return e.baseInfo?.playerId == friendId
        })
        if (index >= 0) {
            this.requestList.removeAt(index)
        }
        this.dispatchEvent(FriendEventType.REQUEST_UPDATE)
        NoticeMgr.Ins.updateNotice(NoticeType.Friend_Request)
    }


    public updateBlackList(friendList: List<FriendInfo_Friend_S2C>, deleteAllFirst: boolean) {
        if (!friendList) return
        if (deleteAllFirst) {
            this.blackList = friendList
        } else {
            friendList.forEach(e => {
                this.updateBlackPlayer(e, false)
            })
        }
        this.dispatchEvent(FriendEventType.BLACK_UPDATE)
    }

    public updateBlackPlayer(info?: FriendInfo_Friend_S2C, dispathEvent = true) {
        if (!info || !info.baseInfo) return
        let index = this.blackList.getIndexByFunc(e => {
            return e.baseInfo?.playerId == info.baseInfo?.playerId
        })
        if (index >= 0) {
            this.blackList.removeAt(index)
        }
        this.blackList.add(info)
        PopMgr.Ins.show(i18n("拉黑成功"))
        if (dispathEvent)
            this.dispatchEvent(FriendEventType.BLACK_UPDATE)
    }

    public deleteBlackPlayer(friendId: number = 0) {
        if (!friendId) return
        let index = this.blackList.getIndexByFunc(e => {
            return e.baseInfo?.playerId == friendId
        })
        if (index >= 0) {
            this.blackList.removeAt(index)
        }
        PopMgr.Ins.show(i18n("解除成功"))
        this.dispatchEvent(FriendEventType.BLACK_UPDATE)
    }


    public updateGoodList(goodList: List<FriendGoodsInfo_Friend_S2C>) {
        if (!goodList) return
        goodList.forEach(e => {
            this.updateGood(e)
        })
        this.dispatchEvent(FriendEventType.GIFT_UPDATE)
        NoticeMgr.Ins.updateNotice(NoticeType.Friend_Gift)
    }

    public updateGood(info?: FriendGoodsInfo_Friend_S2C) {
        if (!info) return
        let id = info.playerId
        let index = this.goodList.getIndexByFunc(e => {
            return e.playerId == id
        })
        if (index >= 0) {
            this.goodList.set(index, info)
        } else {
            this.goodList.push(info)
        }
    }


    public updateCanInfo(s2c: GetFriendPetCanInfoR_Friend_S2C) {
        if (!s2c) return
        if (s2c.friendInfos) {
            this.canList = s2c.friendInfos
        }
        if (s2c.capCans) {
            this.updateSelfCanList(s2c.capCans)
        }

        this.updatePowerInfo(s2c.powerInfo)
        this.updateMasterId(s2c.master)
        this.updatePetPlayers(s2c.petPlayers)
        NoticeMgr.Ins.updateNotice(NoticeType.Friend_Can)
    }

    public updateFriendCanList(info: List<PetCanInfo_Friend_S2C>) {
        if (!info) return
        info.forEach(e => {
            this.addCanList(e)
        })
    }

    public updateCanList(info: List<PetCanInfo_Friend_S2C>) {
        if (!info) return
        info.forEach(e => {
            let find = false
            this.canList.forEach(old => {
                if (old.playerId == e.playerId) {
                    find = true
                    old.canInfo = e.canInfo
                    old.masterId = e.masterId
                }
            })
            if (!find) {
                this.canList.push(e)
            }
            this.selfCans.forEach((self, index) => {
                if (self.playerId == e.playerId
                    && self.canInfo.level == e.canInfo.level
                    && e.canInfo.playerId != PlayerModule.Ins.playerInfo.playerId
                ) {
                    setTimeout(() => {
                        let serverTime = TimerManager.Ins.getServerTime()
                        if (!(serverTime >= self.canInfo.openDt)) {
                            //可以开了 是刷了个新的下来 不用移除
                            this.selfCans.removeAt(index)
                        }
                    }, 1000)
                }
            })
        })
        NoticeMgr.Ins.updateNotice(NoticeType.Friend_Can)
        this.dispatchEvent(FriendEventType.CAN_UPDATE)
    }

    public addCanList(info: PetCanInfo_Friend_S2C) {
        if (!info) return
        let find = false
        this.canList.forEach(old => {
            if (old.playerId == info.playerId) {
                old.canInfo = info.canInfo
                old.masterId = info.masterId
                find = true
            }
        })
        if (!find) {
            this.canList.push(info)
        }
        NoticeMgr.Ins.updateNotice(NoticeType.Friend_Can)
        this.dispatchEvent(FriendEventType.CAN_UPDATE)
    }
    public updateSelfCanList(info: List<CanInfo_Friend_S2C>) {
        this.selfCans.clear()
        let id = PlayerModule.Ins.playerInfo.playerId
        if (info) {
            info.forEach(e => {
                this.selfCans.push({
                    playerId: e.playerId,
                    canInfo: {
                        level: e.level,
                        playerId: id,
                        openDt: e.openDt,
                        refreshDt: e.refreshDt,
                        totalDt: e.totalDt,
                    }
                })
            })
        }
        let levelMap = {}
        this.selfCans.forEach(e => {
            levelMap[e.canInfo.level] = true
        })
        this.canList.forEach(e => {
            if (e.canInfo.playerId == id && !levelMap[e.canInfo.level]) {
                e.canInfo.playerId = 0
            }
        })
        NoticeMgr.Ins.updateNotice(NoticeType.Friend_Can)
        this.dispatchEvent(FriendEventType.CAN_UPDATE)
    }

    public updatePowerInfo(info: PowerInfo_Friend_S2C) {
        this.powerInfo = info;
        NoticeMgr.Ins.updateNotice(NoticeType.FriendPetArrest);
        this.dispatchEvent(FriendEventType.POWER_INFO_UPDATE);
    }
    public updateMasterId(info: PetPlayerInfo_Friend_S2C) {
        this.master = info
    }
    public updatePetPlayers(list: List<PetPlayerInfo_Friend_S2C>) {
        if (list) {
            this.petPlayers = list
        }
    }
    public deletePetPlayers(id: number) {
        let index = this.petPlayers.getIndexByFunc(e => {
            return e.baseInfo.playerId == id
        })
        if (index >= 0)
            this.petPlayers.removeAt(index)
    }

    public updateSelectPet(s2c: RefreshPetListR_Friend_S2C) {
        if (!s2c) return
        this.petFetchPlayers = s2c.petInfos || new List()
        this.petFetchTime = s2c.lRefreshDt
        this.dispatchEvent(FriendEventType.S_PET_INFO_UPDATE)
    }





    hasRequestNotAgree() {
        return this.requestList.length > 0
    }
    hasGift() {
        let ret = false
        this.friendList.forEach(e => {
            if (!ret && this.canGetGift(e.baseInfo.playerId, FriendRewardGiveType_Friend_Enum.Heart)) {
                ret = true
            }
            if (!ret && this.canGiveGift(e.baseInfo.playerId, FriendRewardGiveType_Friend_Enum.Heart)) {
                ret = true
            }
        })
        return ret
    }
    hasCanReward() {
        this._canTimer && clearInterval(this._canTimer)
        this._nextCanTime = 0
        let minTime = 0
        let ret = false
        let map = {}
        let serverTime = TimerManager.Ins.getServerTime()
        this.selfCans.forEach(e => {
            map[e.canInfo.level] = true
            let dt = e.canInfo.openDt
            if (serverTime > dt) {
                ret = true
            } else {
                if (minTime == 0) {
                    minTime = dt
                } else {
                    minTime = Math.min(minTime, dt)
                }
            }
        })
        if (ret || this._addRecordFlag) {
            return true
        }
        this.canList.forEach(e => {
            if (e.canInfo.level > 0 && !map[e.canInfo.level] && !e.canInfo.playerId && e.canInfo.refreshDt < serverTime) {
                //没占领同等级的
                ret = true
            }
        })
        if (ret || this._addRecordFlag) {
            return true
        } else if (minTime > 0) {
            this._nextCanTime = minTime - serverTime
            this._canTimer = setInterval(this.countDown.bind(this), 1000)
        }
    }

    canRecordRed() {
        return this._addRecordFlag
    }

    private countDown() {
        if (this._nextCanTime > 0) {
            this._nextCanTime--
            if (this._nextCanTime <= 0) {
                NoticeMgr.Ins.updateNotice(NoticeType.Friend_Can)
            }
        }
    }

    public get records() {
        return this._records
    }

    public set records(records: List<CanRecord_Friend_S2C>) {
        this._records = records;
        this.dispatchEvent(FriendEventType.CAN_RECORD_UPDATE)
    }

    // 添加新战报
    public addRecordList(records: List<CanRecord_Friend_S2C>): void {
        if (records == null)
            return;
        let len = records?.length ?? 0;
        for (let i = 0; i < len; i++) {
            if (this.records && records.get(i) && !this.records.contains(records.get(i)))
                this.records.insert(0, records.get(i))
        }
        len > 0 && this.dispatchEvent(FriendEventType.CAN_RECORD_UPDATE)
    }

    public get addRecordFlag() {
        return this._addRecordFlag
    }

    public set addRecordFlag(flag: boolean) {
        this._addRecordFlag = flag
        NoticeMgr.Ins.updateNotice(NoticeType.Friend_Record)
        NoticeMgr.Ins.updateNotice(NoticeType.Friend_Can)
    }
}
