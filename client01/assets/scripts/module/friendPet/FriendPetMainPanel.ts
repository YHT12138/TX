/*
 * @Author: yg
 * @Date: 2022/08/03
 * @Description: 仆从主界面
 */

import { ListView } from "../../component/ui/list/ListView";
import { ConstLO } from "../../config/ConstLO";
import { HangUpLO } from "../../config/HangUpLO";
import { JumpMgr } from "../../core/manager/JumpMgr";
import { TimerManager } from "../../core/manager/TimerManager";
import { UIMgr } from "../../core/manager/UIMgr";
import { PopMgr } from "../../core/popMessage/PopMgr";
import { NumberFormatUtils } from "../../core/utils/NumberFormatUtils";
import { ResPathUtils } from "../../core/utils/ResPathUtils";
import { UIUtils } from "../../core/utils/UIUtils";
import { BaseView } from "../../core/view/compoment/BaseView";
import { RefClass } from "../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../extension/components/GameBtn/BtnEventType";
import { GameButton } from "../../extension/game/GameButton";
import { GameLabel } from "../../extension/game/GameLabel";
import { GameSpine } from "../../extension/game/GameSpine";
import { GameSprite } from "../../extension/game/GameSprite";
import { TimeMgr } from "../../extension/time/TimeMgr";
import { UILayerType } from "../../extension/view/types/UILayerType";
import { MODULE_Common_Enum } from "../../proxy/proto/CommonProto";
import { FriendPetIdentity_Friend_Enum } from "../../proxy/proto/FriendProto";
import { GetPublicPlayerMasterR_PlayerInfo_S2C, PublicPlayerInfo_PlayerInfo_S2C } from "../../proxy/proto/PlayerInfoProto";
import { FriendPetProxy } from "../../proxy/proxy/FriendPetProxy";
import { FriendProxy } from "../../proxy/proxy/FriendProxy";
import { PlayerInfoProxy } from "../../proxy/proxy/PlayerInfoProxy";
import { CommonRulerHelperView, CommonRulerHelperViewVo } from "../common/CommonRulerHelperView";
import { ColorCostBtnComponent } from "../common/component/ColorCostBtnComponent";
import { CommonButtonComponent } from "../common/component/CommonButtonComponent";
import { EntityDataLoader } from "../common/entites/EntityDataLoader";
import { CommonBuyTimesData, CommonBuyTimesPanel } from "../common/view/CommonBuyTimesPanel";
import { CommonTipsDialog, ICommonTipsDialogData } from "../common/view/CommonTipsDialog";
import { FriendModule } from "../friend/FriendModule";
import { FriendEventType } from "../friend/types/FriendEventType";
import { HangUpModule } from "../hangup/HangUpModule";
import { HorseSummonerItemComp } from "../horse/comp/HorseSummonerItemComp";
import { OtherPlayerInfoPanel } from "../player/OtherPlayerInfoPanel";
import { PlayerModule } from "../player/PlayerModule";
import { PlayerModuleEventType } from "../player/types/PlayerModuleEventType";
import { FriendPetModule } from "./FriendPetModule";
import { FriendPetMainViewPetItem, IFriendPetMainViewPetItemData } from "./items/FriendPetMainViewPetItem";
import { FriendPetModuleEventType } from "./types/FriendPetModuleEventType";
import { FriendPetArrestPanel } from "./views/FriendPetArrestPanel";
import { FriendPetMailMainPanel } from "./views/FriendPetMailMainPanel";
import { FriendPetRebalPanel } from "./views/FriendPetRebalPanel";

export interface IFriendPetMainViewData {

}

@RefClass
export class FriendPetMainPanel extends BaseView {
    private _noPetImg: GameSprite;
    private _topWorkInfoGroup: cc.Node;
    private _rewardIcon: GameSprite;
    private _curPetName: cc.Label;
    private _curPetFight: cc.Label;
    private _rewardNum: cc.Label;
    private _masterName: cc.Label;
    private _masterFight: cc.Label;
    private _helpBtn: CommonButtonComponent;
    private _petList: ListView;
    private _rebelBtn: CommonButtonComponent;
    private _releaseBtn: CommonButtonComponent;
    private _arrestBtn: ColorCostBtnComponent;
    private _workEffect: GameSpine;
    private _workSprite: GameSprite;
    private _model: HorseSummonerItemComp;
    private _masterHead: GameButton;
    private _masterIcon: GameSprite;
    private _upRewardImg: GameSprite;
    private _upRewardNum: cc.Label;
    private _noMasterTips: cc.Label;
    private _powerIcon: GameSprite;
    private _powerNum: cc.Label;
    private _btn_add: CommonButtonComponent;
    private _powerTimeInfoGroup: cc.Node;
    private _recoverTime: cc.Label;
    private _masterNameBg: GameSprite;
    private _upRewardTips: cc.Label;
    private _masterInfoGroup: cc.Node;
    private _mailBtn: GameButton;
    private _newMailImg: GameSprite;
    private _arrestTips: GameLabel;

    private _curIndex = 0;

    private _powerTimer: number;
    private _powerRecoverLeftTime = 0;

    private _firstUpdatePetList = true;

    private _curPlayerInfo: PublicPlayerInfo_PlayerInfo_S2C | undefined;

    public constructor() {
        super();
        this.skinName = "friendPet/prefabs/friendPetMainPanel";
    }

    public init(root: cc.Node): void {
        super.init(root, false);
        this._noPetImg = this.ResBase.getComponent("noPetImg", GameSprite);
        this._topWorkInfoGroup = this.ResBase.getNode("topWorkInfoGroup");
        this._rewardIcon = this.ResBase.getComponent("rewardIcon", GameSprite);
        this._curPetName = this.ResBase.getComponent("curPetName", cc.Label);
        this._curPetFight = this.ResBase.getComponent("curPetFight", cc.Label);
        this._rewardNum = this.ResBase.getComponent("rewardNum", cc.Label);
        this._masterName = this.ResBase.getComponent("masterName", cc.Label);
        this._masterFight = this.ResBase.getComponent("masterFight", cc.Label);
        this._helpBtn = this.ResBase.getComponent("helpBtn", CommonButtonComponent);
        this._petList = this.ResBase.getComponent("petList", ListView);
        this._petList.setItemComponent(FriendPetMainViewPetItem);
        this._rebelBtn = this.ResBase.getComponent("rebelBtn", CommonButtonComponent);
        this._releaseBtn = this.ResBase.getComponent("releaseBtn", CommonButtonComponent);
        this._arrestBtn = this.ResBase.getComponent("arrestBtn", ColorCostBtnComponent);
        this._workEffect = this.ResBase.getComponent("workEffect", GameSpine);
        this._workSprite = this.ResBase.getComponent("workSprite", GameSprite);
        this._model = this.ResBase.getComponent("model", HorseSummonerItemComp);
        this._masterHead = this.ResBase.getComponent("masterHead", GameButton);
        this._masterIcon = this.ResBase.getComponent("masterIcon", GameSprite);
        this._upRewardImg = this.ResBase.getComponent("upRewardImg", GameSprite);
        this._upRewardNum = this.ResBase.getComponent("upRewardNum", cc.Label);
        this._noMasterTips = this.ResBase.getComponent("noMasterTips", cc.Label);
        this._powerIcon = this.ResBase.getComponent("powerIcon", GameSprite);
        this._powerNum = this.ResBase.getComponent("powerNum", cc.Label);
        this._btn_add = this.ResBase.getComponent("btn_add", CommonButtonComponent);
        this._powerTimeInfoGroup = this.ResBase.getNode("powerTimeInfoGroup");
        this._recoverTime = this.ResBase.getComponent("recoverTime", cc.Label);
        this._masterNameBg = this.ResBase.getComponent("masterNameBg", GameSprite);
        this._upRewardTips = this.ResBase.getComponent("upRewardTips", cc.Label);
        this._masterInfoGroup = this.ResBase.getNode("masterInfoGroup");
        this._mailBtn = this.ResBase.getComponent("mailBtn", GameButton);
        this._newMailImg = this.ResBase.getComponent("newMailImg", GameSprite);
        this._arrestTips = this.ResBase.getComponent("arrestTips", GameLabel);

        let workReward = FriendPetModule.Ins.workReward;
        let workRewardLoader = EntityDataLoader.Ins.getDataLoaderByTypeCode(workReward[0], workReward[1]);
        this._rewardIcon.source = workRewardLoader.icon;
        this._upRewardImg.source = workRewardLoader.icon;

        let powerItem = FriendPetModule.Ins.powerItem;
        let powerItemLoader = EntityDataLoader.Ins.getDataLoader(powerItem);
        this._powerIcon.source = powerItemLoader.icon;

        this._arrestBtn.costIcon.source = powerItemLoader.icon;
        this._arrestBtn.costNum.string = FriendPetModule.Ins.arrestPowerCost.toString();
    }

    protected addEvents(): void {
        super.addEvents();
        this._helpBtn.addListener(BtnEventType.OnTouchTap, this._onHelpBtnClick, this);
        this._releaseBtn.addListener(BtnEventType.OnTouchTap, this._onReleaseBtnClick, this);
        this._arrestBtn.addListener(BtnEventType.OnTouchTap, this._onArrestBtnClick, this);
        this._btn_add.addListener(BtnEventType.OnTouchTap, this._onBtnAddTap, this);
        this._masterHead.addListener(BtnEventType.OnTouchTap, this._onMasterHeadClick, this);
        this._mailBtn.addListener(BtnEventType.OnTouchTap, this._onMailBtnClick, this);
        this._rebelBtn.addListener(BtnEventType.OnTouchTap, this._onRebelBtnClick, this);

        FriendPetModule.Ins.addListener(FriendPetModuleEventType.PetListUpdate, this._onPetListUpdate, this);
        FriendPetModule.Ins.addListener(FriendPetModuleEventType.MasterUpdate, this._onMasterInfoUpdate, this);
        FriendPetModule.Ins.addListener(FriendPetModuleEventType.PetEffectUpdate, this._updateCurPetWorkInfo, this);
        FriendPetModule.Ins.addListener(FriendPetModuleEventType.PetMailListUpdate, this._updateNewMailState, this);

        PlayerModule.Ins.addListener(PlayerModuleEventType.onPublicPlayerInfoR, this._onPublicPlayerDataCome, this);
        PlayerModule.Ins.addListener(PlayerModuleEventType.onGetPublicPlayerMasterInfoR, this._onGetPublicPlayerMasterInfoR, this);

        FriendModule.Ins.addListener(FriendEventType.POWER_INFO_UPDATE, this._updatePowerInfo, this);

        FriendPetModule.Ins.mainViewOpen = true
    }

    protected removeEvents(): void {
        super.removeEvents();
        this._helpBtn.removeListener(BtnEventType.OnTouchTap, this._onHelpBtnClick, this);
        this._releaseBtn.removeListener(BtnEventType.OnTouchTap, this._onReleaseBtnClick, this);
        this._arrestBtn.removeListener(BtnEventType.OnTouchTap, this._onArrestBtnClick, this);
        this._btn_add.removeListener(BtnEventType.OnTouchTap, this._onBtnAddTap, this);
        this._masterHead.removeListener(BtnEventType.OnTouchTap, this._onMasterHeadClick, this);
        this._mailBtn.removeListener(BtnEventType.OnTouchTap, this._onMailBtnClick, this);
        this._rebelBtn.removeListener(BtnEventType.OnTouchTap, this._onRebelBtnClick, this);

        FriendPetModule.Ins.removeListener(FriendPetModuleEventType.PetListUpdate, this._onPetListUpdate, this);
        FriendPetModule.Ins.removeListener(FriendPetModuleEventType.MasterUpdate, this._onMasterInfoUpdate, this);
        FriendPetModule.Ins.removeListener(FriendPetModuleEventType.PetEffectUpdate, this._updateCurPetWorkInfo, this);
        FriendPetModule.Ins.removeListener(FriendPetModuleEventType.PetMailListUpdate, this._updateNewMailState, this);

        PlayerModule.Ins.removeListener(PlayerModuleEventType.onPublicPlayerInfoR, this._onPublicPlayerDataCome, this);
        PlayerModule.Ins.removeListener(PlayerModuleEventType.onGetPublicPlayerMasterInfoR, this._onGetPublicPlayerMasterInfoR, this);

        FriendModule.Ins.removeListener(FriendEventType.POWER_INFO_UPDATE, this._updatePowerInfo, this);

        // viewStack组件不会调用onClose
        this._clear();

        FriendPetModule.Ins.mainViewOpen = false

    }

    public updateView(arg?: IFriendPetMainViewData): void {
        super.updateView(arg);

        this._delayShowMasterInfo(2);
        this._updateMasterInfo();
        this._updatePowerInfo();
        this._updatePetList();
        this._updateCurPetAllInfo();
        this._updateNewMailState();
    }

    private _delayShowMasterInfo(frame: number): void {
        cc.director.once(cc.Director.EVENT_AFTER_UPDATE, () => {
            frame--;
            if (frame <= 0) {
                this._masterInfoGroup.active = true;
            } else {
                this._delayShowMasterInfo(frame);
            }
        }, this);
    }

    private _updateMasterInfo(): void {
        let masterInfo = FriendPetModule.Ins.master;
        let haveMaster = !!masterInfo;
        this._masterIcon.node.active = haveMaster;
        this._noMasterTips.node.active = !haveMaster;
        this._rebelBtn.node.active = haveMaster;
        this._upRewardNum.node.parent.active = haveMaster;
        this._upRewardTips.node.active = haveMaster;
        this._masterFight.node.active = haveMaster;
        this._masterHead.node.active = haveMaster;
        this._masterName.node.active = haveMaster;
        this._masterNameBg.node.active = false;
        if (masterInfo) {
            let avatar = masterInfo.baseInfo.avatar;
            if (!avatar) avatar = JSON.parse(ConstLO.get("DefaultAvatar").constValue)[0];
            if (avatar.indexOf("https://") >= 0) {
                this._masterIcon.source = avatar;
            } else {
                this._masterIcon.source = ResPathUtils.getShuzhiPath(avatar);
            }
            this._masterName.string = masterInfo.baseInfo.name;
            this._masterFight.string = i18n`战力:${NumberFormatUtils.formatNumStyle1(masterInfo.baseInfo.fightCap)}`;
            let playerId = PlayerModule.Ins.playerInfo.playerId;
            PlayerInfoProxy.Ins.GetPublicPlayerMasterRequest({ playerId: playerId }, [playerId]);
        }
    }

    private _updatePowerInfo(): void {
        let curPower = FriendModule.Ins.powerInfo.power || 0;
        this._powerNum.string = curPower.toString();
        let recoverDt = FriendModule.Ins.powerInfo.recoverDt;
        this._powerRecoverLeftTime = 0;
        if (recoverDt > 0) {
            let serverTime = TimerManager.Ins.getServerTime();
            let cd = JSON.parse(ConstLO.get(`FriendRecoverPowerCD`).constValue);
            let leftTime = recoverDt + cd - serverTime;
            if (leftTime > 0) {
                this._powerRecoverLeftTime = leftTime;
                this._recoverTime.string = TimerManager.Ins.getFormatBySecond1(leftTime);
            }
        }
        this._powerTimeInfoGroup.active = this._powerRecoverLeftTime > 0;
        this._clearPowerTimer();
        if (this._powerRecoverLeftTime > 0) {
            this._powerTimer = TimeMgr.Ins.callInterval(1, this._updatePowerTimeInfo.bind(this));
        }
        UIUtils.setGrey(this._arrestBtn.node, curPower < FriendPetModule.Ins.arrestPowerCost);
    }

    private _updatePowerTimeInfo(): void {
        if (this._powerRecoverLeftTime > 0) {
            this._powerRecoverLeftTime--;
            this._recoverTime.string = TimerManager.Ins.getFormatBySecond1(this._powerRecoverLeftTime);
            if (this._powerRecoverLeftTime <= 0) {
                FriendModule.Ins.powerInfo.power++;
                this._updatePowerInfo();
                TimeMgr.Ins.callLater(2, () => {
                    FriendProxy.Ins.GetFriendPetCanInfoRequest([]);
                });
            }
        }
    }

    private _updateUpRewardInfo(info: GetPublicPlayerMasterR_PlayerInfo_S2C): void {
        this._upRewardNum.string = NumberFormatUtils.formatNumStyle1(info?.gives?.get(0)?.num ?? 0);
    }

    private _updateCurPetAllInfo(): void {
        this._updateCurPetWorkInfo();
        this._updateCurPetBtnVisible();
    }

    private _updateNewMailState(): void {
        let haveNew = FriendPetModule.Ins.isHaveNewMail();
        this._newMailImg.node.active = haveNew;

        let tweenNode = this._newMailImg.node;
        // cc.Tween.stopAllByTarget(tweenNode);
        // tweenNode.angle = 0;
        // if (haveNew) {
        //     cc.tween(tweenNode)
        //         .repeatForever(
        //             cc.tween(tweenNode)
        //                 .repeat(3, cc.tween(tweenNode).to(0.1, { angle: -5 }).to(0.1, { angle: 5 }))
        //                 .delay(0.4)
        //         ).start();
        // }
    }

    private _getCurPlayerId(): number | undefined {
        return FriendPetModule.Ins.petInfos.get(this._curIndex)?.baseInfo?.playerId;
    }

    private _updatePetList(): void {
        let petModule = FriendPetModule.Ins;
        let listData: IFriendPetMainViewPetItemData[] = [];
        let isPet = false;
        let curHangupId = HangUpModule.Ins.challengeInfo?.sectionId ?? 0;
        petModule.petUnlockList.forEach((hangupId, index) => {
            let petInfo = petModule.petInfos.get(index);
            listData.push({
                index: index,
                playerInfo: petInfo?.baseInfo,
                selected: !isPet && this._curIndex == index,
                unlock: curHangupId > hangupId,
                unlockId: hangupId,
                onClick: this._onClickPetItem.bind(this)
            })
        })
        this._petList.dataProvider = listData;
        if (this._firstUpdatePetList) {
            this._firstUpdatePetList = false;
        } else {
            this._petList.maxCountPerProcess = 0;
        }
    }

    private _updateCurPetWorkInfo(): void {
        let curPlayerId = this._getCurPlayerId();
        let havePlayer = !!curPlayerId;
        this._topWorkInfoGroup.active = havePlayer;
        // this._workEffect.node.active = havePlayer;
        this._workSprite.node.active = havePlayer;
        this._model.node.active = havePlayer;
        this._noPetImg.node.active = !havePlayer;
        if (havePlayer) {
            this._curPlayerInfo = undefined;
            PlayerModule.Ins.getPublicPlayerData(curPlayerId, 0, 0);
            PlayerInfoProxy.Ins.GetPublicPlayerMasterRequest({ playerId: curPlayerId }, [curPlayerId]);
            let petInfo = FriendPetModule.Ins.petInfos.get(this._curIndex);
            this._workEffect.source = FriendPetModule.Ins.getPetEffect(petInfo);
            this._workEffect.play('daiji', true, false);
            let [scaleX, scaleY] = FriendPetModule.Ins.getPetEffectScale(petInfo);
            this._workEffect.node.scaleX = scaleX;
            this._workEffect.node.scaleY = scaleY;
            this._model.setData(0);
            this._updateCurWorkReward();
        }
    }

    private _updateCurWorkReward(info?: GetPublicPlayerMasterR_PlayerInfo_S2C): void {
        if (info) {
            this._rewardNum.string = NumberFormatUtils.formatNumStyle1(info.gives?.get(0)?.num ?? 0);
        } else {
            this._rewardNum.string = '0';
        }
    }

    private _updateCurPlayerBaseInfo(): void {
        this._curPetName.string = this._curPlayerInfo.baseInfo.name;
        this._curPetFight.string = i18n`关卡:${this._curPlayerInfo.baseInfo.riskLayer}`;
    }

    private _updateCurPetBtnVisible(): void {
        if (this._getCurPlayerId()) {
            this._arrestBtn.node.active = false;
            this._arrestTips.node.active = false;
        } else {
            this._arrestBtn.node.active = true;
            this._arrestTips.node.active = true;
        }
    }

    private _onPetListUpdate(): void {
        this._updatePetList();
        this._updateCurPetAllInfo();
    }

    private _onMasterInfoUpdate(): void {
        this._updateMasterInfo();
    }

    private _onPublicPlayerDataCome(source: PlayerModule, args: any[]): void {
        let info = args[0] as PublicPlayerInfo_PlayerInfo_S2C;
        if (info.baseInfo.playerId == this._getCurPlayerId()) {
            this._curPlayerInfo = info;
            this._updateCurPlayerBaseInfo();
        }
    }

    private _onGetPublicPlayerMasterInfoR(source: PlayerModule, args: any[]): void {
        let info: GetPublicPlayerMasterR_PlayerInfo_S2C = args[0];
        let playerId = args[1];
        if (playerId == PlayerModule.Ins.playerInfo.playerId) {
            this._updateUpRewardInfo(info);
        } else if (playerId == this._getCurPlayerId()) {
            this._updateCurWorkReward(info);
        }
    }

    private _onClickPetItem(data: IFriendPetMainViewPetItemData): void {
        if (!data.unlock) {
            PopMgr.Ins.show(i18n`通关${data.unlockId}关解锁`);
            return;
        }

        if (data.index != this._curIndex) {
            this._curIndex = data.index;
            this._updatePetList();
            this._updateCurPetAllInfo();
        }
    }

    private _onHelpBtnClick(): void {
        let vo: CommonRulerHelperViewVo = {
            moduleId: MODULE_Common_Enum.FriendPet,
            worldPos: this._helpBtn.node.convertToWorldSpaceAR(cc.v2(0, 0)),
        }
        UIMgr.Ins.open(CommonRulerHelperView, UILayerType.Tooltip, vo);
    }

    private _onRebelBtnClick(): void {
        if (FriendPetModule.Ins.identity == FriendPetIdentity_Friend_Enum.Pet || true) {
            UIMgr.Ins.open(FriendPetRebalPanel, UILayerType.View);
        }
    }

    private _onReleaseBtnClick(): void {
        if (FriendPetModule.Ins.identity == FriendPetIdentity_Friend_Enum.Master || true) {
            let curId = this._getCurPlayerId();
            if (curId) {
                let param: ICommonTipsDialogData = {
                    commonTips: i18n`确定释放${this._curPetName.string}？`,
                    clickCB: (ret: { type: number }) => {
                        if (ret && ret.type) {
                            FriendPetProxy.Ins.ReleasePetRequest({ playerId: curId }, []);
                        }
                    },
                }
                UIMgr.Ins.open(CommonTipsDialog, UILayerType.View, param);
            }
        }
    }

    private _onArrestBtnClick(): void {
        if (FriendPetModule.Ins.identity != FriendPetIdentity_Friend_Enum.Pet || true) {
            if (FriendPetModule.Ins.petInfos.length >= FriendPetModule.Ins.unlockPetSlotNum) {
                PopMgr.Ins.show(i18n('仆从位置已满'));
                return;
            }
            if (FriendPetModule.Ins.isCanArrest()) {
                UIMgr.Ins.open(FriendPetArrestPanel, UILayerType.View);
            } else {
                PopMgr.Ins.show(i18n('体力不足'));
            }
        }
    }

    private _onMailBtnClick(): void {
        UIMgr.Ins.open(FriendPetMailMainPanel, UILayerType.View);
    }

    private _onBtnAddTap(): void {
        let curPower = FriendModule.Ins.powerInfo?.power || 0;
        let viewData: CommonBuyTimesData = {
            moduleId: MODULE_Common_Enum.FriendPower,
            curNum: curPower,
            hasBuyNum: FriendModule.Ins.powerInfo?.buyPowerTimes || 0,
            tips: i18n("兑换一点体力"),
            itemCfg: FriendPetModule.Ins.powerItem,
            buyCB: (num: number) => {
                FriendProxy.Ins.BuyPowerRequest({
                    num: num,
                }, [])
            },
        };
        UIMgr.Ins.open(CommonBuyTimesPanel, UILayerType.View, viewData);
    }

    private _onMasterHeadClick(): void {
        let masterId = FriendPetModule.Ins.master?.baseInfo?.playerId ?? 0;
        if (masterId) {
            JumpMgr.Ins.jumpTo(OtherPlayerInfoPanel, { playerId: masterId });
        }
    }

    private _clearPowerTimer(): void {
        if (this._powerTimer) {
            TimeMgr.Ins.remove(this._powerTimer);
            this._powerTimer = undefined;
        }
    }

    private _clear(): void {
        this._clearPowerTimer();
    }

    protected onClose(): void {
        super.onClose();
        this._clear();
    }
}