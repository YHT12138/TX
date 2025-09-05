/*
 * @Author: yg
 * @Date: 2022/10/18
 * @Description: 跨服竞技场子界面
 */

import { ScrollerListComponent } from "../../../component/ui/list/ScrollerListComponent";
import { ConstLO } from "../../../config/ConstLO";
import { UIMgr } from "../../../core/manager/UIMgr";
import { PopMgr } from "../../../core/popMessage/PopMgr";
import { NumberFormatUtils } from "../../../core/utils/NumberFormatUtils";
import { UnlockMgr } from "../../../core/utils/UnlockMgr";
import { BaseView } from "../../../core/view/compoment/BaseView";
import { Dictionary } from "../../../extension/basecore/Dictionary";
import { RefClass } from "../../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../../extension/components/GameBtn/BtnEventType";
import { GameButton } from "../../../extension/game/GameButton";
import { GameSprite } from "../../../extension/game/GameSprite";
import { UILayerType } from "../../../extension/view/types/UILayerType";
import { EBattleType_Battle_Enum } from "../../../proxy/proto/BattleProto";
import { EEntityType_Common_Enum, MODULE_Common_Enum, ServerArenaType_Common_Enum } from "../../../proxy/proto/CommonProto";
import { Hero_GameDef_S2C } from "../../../proxy/proto/GameDefProto";
import { PublicPlayerInfo_PlayerInfo_S2C } from "../../../proxy/proto/PlayerInfoProto";
import { ServerArenaProxy } from "../../../proxy/proxy/ServerArenaProxy";
import { BattleMgr } from "../../battle/BattleMgr";
import { CommonRulerHelperView, CommonRulerHelperViewVo } from "../../common/CommonRulerHelperView";
import { CommonButtonComponent } from "../../common/component/CommonButtonComponent";
import { EntityDataLoader } from "../../common/entites/EntityDataLoader";
import { CommonBuyTimesData, CommonBuyTimesPanel } from "../../common/view/CommonBuyTimesPanel";
import { CommonStageInfoView, ICommonStageInfoViewData } from "../../common/view/CommonStageInfoView";
import { PlayerModule } from "../../player/PlayerModule";
import { PlayerModuleEventType } from "../../player/types/PlayerModuleEventType";
import { CommonRankAndRewardPanel } from "../../rank/view/CommonRankAndRewardPanel";
import { IServerArenaSubViewChallengeItemData, ServerArenaSubViewChallengeItem } from "../items/ServerArenaSubViewChallengeItem";
import { ServerArenaModule } from "../ServerArenaModule";
import { ServerArenaModuleEventType } from "../types/ServerArenaModuleEventType";
import { ServerArenaKingAreaView } from "../views/ServerArenaKingAreaView";
import { ServerArenaRecordPanel } from "../views/ServerArenaRecordPanel";

const CostItemCode = 30000159;

export interface IServerArenaSubViewData {

}

const AreaConfig: { [key: number]: { name: string, rankKey: string, rewardKey: string } } = {
    [ServerArenaType_Common_Enum.Normal]: {
        name: '璀璨钻石赛区',
        rankKey: 'ServerArenaRank',
        rewardKey: 'ServerArenaRewardNormal',
    },
    [ServerArenaType_Common_Enum.Master]: {
        name: '传奇星耀赛区',
        rankKey: 'ServerArenaRank',
        rewardKey: 'ServerArenaRewardNormal',
    },
    [ServerArenaType_Common_Enum.Peak]: {
        name: '传说王者赛区',
        rankKey: 'ServerArenaRank',
        rewardKey: 'ServerArenaRewardPeak',
    }
}

@RefClass
export class ServerArenaSubView extends BaseView {
    private _challengeList: ScrollerListComponent<IServerArenaSubViewChallengeItemData>;
    private _myRank: cc.Label;
    private _myFight: cc.Label;
    private _myScore: cc.Label;
    private _recordBtn: CommonButtonComponent;
    private _helpBtn: CommonButtonComponent;
    private _skipImg: GameSprite;
    private _rankBtn: CommonButtonComponent;
    private _rewardBtn: CommonButtonComponent;
    private _refreshBtn: CommonButtonComponent;
    private _skipGroup: cc.Node;
    private _title: cc.Label;
    private _kingArenaBtn: CommonButtonComponent;
    private _addChallengeTimesBtn: GameButton;
    private _challengeIcon: GameSprite;
    private _curChallengeNum: cc.Label;

    private _curChallengePlayerId: number;

    public constructor() {
        super();
        this.skinName = "serverArena/prefabs/subViews/serverArenaSubView";
    }

    public init(root: cc.Node): void {
        super.init(root, false);
        this._challengeList = this.ResBase.getComponent("challengeList", ScrollerListComponent);
        this._challengeList.setItemComponent(ServerArenaSubViewChallengeItem);
        this._myRank = this.ResBase.getComponent("myRank", cc.Label);
        this._myFight = this.ResBase.getComponent("myFight", cc.Label);
        this._myScore = this.ResBase.getComponent("myScore", cc.Label);
        this._recordBtn = this.ResBase.getComponent("recordBtn", CommonButtonComponent);
        this._helpBtn = this.ResBase.getComponent("helpBtn", CommonButtonComponent);
        this._skipImg = this.ResBase.getComponent("skipImg", GameSprite);
        this._rankBtn = this.ResBase.getComponent("rankBtn", CommonButtonComponent);
        this._rewardBtn = this.ResBase.getComponent("rewardBtn", CommonButtonComponent);
        this._refreshBtn = this.ResBase.getComponent("refreshBtn", CommonButtonComponent);
        this._skipGroup = this.ResBase.getNode("skipGroup");
        this._title = this.ResBase.getComponent("title", cc.Label);
        this._kingArenaBtn = this.ResBase.getComponent("kingArenaBtn", CommonButtonComponent);
        this._addChallengeTimesBtn = this.ResBase.getComponent("addChallengeTimesBtn", GameButton);
        this._challengeIcon = this.ResBase.getComponent("challengeIcon", GameSprite);
        this._curChallengeNum = this.ResBase.getComponent("curChallengeNum", cc.Label);

        let loader = EntityDataLoader.Ins.getDataLoaderByTypeCode(EEntityType_Common_Enum.EEntityTypeItem, CostItemCode);
        this._challengeIcon.source = loader.icon;
    }

    protected addEvents(): void {
        super.addEvents();
        this._recordBtn.addListener(BtnEventType.OnTouchTap, this._onRecordBtnClick, this);
        this._helpBtn.addListener(BtnEventType.OnTouchTap, this._onHelpBtnClick, this);
        this._rankBtn.addListener(BtnEventType.OnTouchTap, this._onRankBtnClick, this);
        this._rewardBtn.addListener(BtnEventType.OnTouchTap, this._onRewardBtnClick, this);
        this._refreshBtn.addListener(BtnEventType.OnTouchTap, this._onRefreshBtnClick, this);
        this._kingArenaBtn.addListener(BtnEventType.OnTouchTap, this._onKingArenaBtnClick, this);
        this._addChallengeTimesBtn.addListener(BtnEventType.OnTouchTap, this._openBuyChallengeTimesPanel, this);
        this._skipGroup.on(cc.Node.EventType.TOUCH_END, this._onSkipGroupClick, this);

        PlayerModule.Ins.addListener(PlayerModuleEventType.onPublicPlayerInfoR, this._onPublicPlayerInfoR, this);

        BattleMgr.Ins.onViewShow(EBattleType_Battle_Enum.EBattleTypeServerArena);

        ServerArenaModule.Ins.addListener(ServerArenaModuleEventType.serverInfoUpdate, this._updateMyInfo, this);
        ServerArenaModule.Ins.addListener(ServerArenaModuleEventType.chalListUpdate, this._updateChallengeList, this);
        ServerArenaModule.Ins.addListener(ServerArenaModuleEventType.RefreshRResponse, this._onRefreshRResponse, this);
        ServerArenaModule.Ins.addListener(ServerArenaModuleEventType.skipBattleUpdate, this._updateSkipBtnState, this);
        ServerArenaModule.Ins.addListener(ServerArenaModuleEventType.warTypeUpdate, this._updateTitle, this);
    }

    protected removeEvents(): void {
        super.removeEvents();
        this._recordBtn.removeListener(BtnEventType.OnTouchTap, this._onRecordBtnClick, this);
        this._helpBtn.removeListener(BtnEventType.OnTouchTap, this._onHelpBtnClick, this);
        this._rankBtn.removeListener(BtnEventType.OnTouchTap, this._onRankBtnClick, this);
        this._rewardBtn.removeListener(BtnEventType.OnTouchTap, this._onRewardBtnClick, this);
        this._refreshBtn.removeListener(BtnEventType.OnTouchTap, this._onRefreshBtnClick, this);
        this._kingArenaBtn.removeListener(BtnEventType.OnTouchTap, this._onKingArenaBtnClick, this);
        this._addChallengeTimesBtn.removeListener(BtnEventType.OnTouchTap, this._openBuyChallengeTimesPanel, this);
        this._skipGroup.off(cc.Node.EventType.TOUCH_END, this._onSkipGroupClick, this);

        PlayerModule.Ins.removeListener(PlayerModuleEventType.onPublicPlayerInfoR, this._onPublicPlayerInfoR, this);

        BattleMgr.Ins.onViewHide(EBattleType_Battle_Enum.EBattleTypeServerArena);

        ServerArenaModule.Ins.removeListener(ServerArenaModuleEventType.serverInfoUpdate, this._updateMyInfo, this);
        ServerArenaModule.Ins.removeListener(ServerArenaModuleEventType.chalListUpdate, this._updateChallengeList, this);
        ServerArenaModule.Ins.removeListener(ServerArenaModuleEventType.RefreshRResponse, this._onRefreshRResponse, this);
        ServerArenaModule.Ins.removeListener(ServerArenaModuleEventType.skipBattleUpdate, this._updateSkipBtnState, this);
        ServerArenaModule.Ins.removeListener(ServerArenaModuleEventType.warTypeUpdate, this._updateTitle, this);
    }

    public updateView(arg?: IServerArenaSubViewData): void {
        super.updateView(arg);

        ServerArenaProxy.Ins.GetServerArenaInfoRequest([]);
        this._curChallengePlayerId = undefined;
        this._updateTitle();
        this._updateChallengeList();
        this._updateMyInfo();
        this._updateSkipBtnState();
    }

    private _updateTitle(): void {
        let warType = ServerArenaModule.Ins.warType ?? ServerArenaType_Common_Enum.Normal;
        this._title.string = i18n(AreaConfig[warType].name);
    }
    private _updateChallengeList(): void {
        let dataList: IServerArenaSubViewChallengeItemData[] = [];
        ServerArenaModule.Ins.chalList.forEach((info, index) => {
            dataList.push({
                info: info,
                showBg: index % 2 == 0,
                onClickChallengeBtn: this._onClickChallengeBtn.bind(this)
            })
        })
        this._challengeList.dataProvider = dataList;
    }

    private _updateMyInfo(): void {
        let info = ServerArenaModule.Ins.serverArenaInfo;
        this._myRank.string = i18n`我的排名：${info?.rank ?? 0}`;
        this._myFight.string = i18n`${NumberFormatUtils.formatNumStyle1(PlayerModule.Ins.playerInfo.fightCap)}`;
        this._myScore.string = (info?.grade ?? 0).toString();
        this._curChallengeNum.string = (info?.dailyCount ?? 0).toString();
    }

    private _updateSkipBtnState(): void {
        this._skipImg.node.active = ServerArenaModule.Ins.isSkipBattle;
    }

    private _openBuyChallengeTimesPanel(): void {
        let viewData: CommonBuyTimesData = {
            moduleId: MODULE_Common_Enum.ServerArena,
            hasBuyNum: ServerArenaModule.Ins.serverArenaInfo?.buyChalCount ?? 0,
            maxBuyNum: ServerArenaModule.Ins.dailyMaxBuyChallengeCount,
            itemCfg: { type: EEntityType_Common_Enum.EEntityTypeItem, code: CostItemCode, num: 1 },
            buyCB: (num: number) => {
                ServerArenaProxy.Ins.BuyChallengeCountRequest({ num: num }, [num]);
            },
        };
        UIMgr.Ins.open(CommonBuyTimesPanel, UILayerType.View, viewData);
    }

    private _onClickChallengeBtn(playerId: number): void {
        if (!this._checkOpen()) return;

        if ((ServerArenaModule.Ins.serverArenaInfo?.dailyCount ?? 0) <= 0) {
            this._openBuyChallengeTimesPanel();
        } else {
            this._curChallengePlayerId = playerId;
            if (ServerArenaModule.Ins.isSkipBattle) {
                ServerArenaProxy.Ins.ChallengeRequest({ targetId: this._curChallengePlayerId }, []);
            } else {
                PlayerModule.Ins.getPublicPlayerData(
                    playerId,
                    MODULE_Common_Enum.ServerArena,
                    60,
                    { playerId: playerId, moduleId: MODULE_Common_Enum.ServerArena }
                );
            }
        }
    }

    private _onPublicPlayerInfoR(target: PlayerModule, args: [PublicPlayerInfo_PlayerInfo_S2C, { playerId: number; moduleId: number }]) {
        let playerInfo: PublicPlayerInfo_PlayerInfo_S2C = args[0];
        let params: { playerId: number; moduleId: number } = args[1];

        if (!params || !this._curChallengePlayerId || params.playerId != this._curChallengePlayerId || params.moduleId != MODULE_Common_Enum.ServerArena) {
            return;
        }

        let heroList = new Dictionary<number, Hero_GameDef_S2C>();
        playerInfo.heroList?.forEach((heroInfo) => {
            heroList.add(heroInfo.pos, heroInfo);
        });

        let data: ICommonStageInfoViewData = {
            heroList: heroList,
            fightCapacity: playerInfo.baseInfo.fightCap,
            rewardList: [],
            titleStr: i18n("挑战信息"),
            isNoShowReward: true,
            isShowFormationBtn: true,
            // formationModuleId: MODULE_Common_Enum.ServerArena,
            challengeCB: () => {
                ServerArenaProxy.Ins.ChallengeRequest({ targetId: this._curChallengePlayerId }, []);
                return true;
            },
        };
        UIMgr.Ins.open(CommonStageInfoView, UILayerType.View, data);
    }

    private _onRecordBtnClick(): void {
        if (!this._checkOpen()) return;

        UIMgr.Ins.open(ServerArenaRecordPanel, UILayerType.View);
    }

    private _onHelpBtnClick(): void {
        let vo: CommonRulerHelperViewVo = {
            moduleId: MODULE_Common_Enum.ServerArena,
            worldPos: this._helpBtn.node.convertToWorldSpaceAR(cc.v2(0, 0)),
        };
        UIMgr.Ins.open(CommonRulerHelperView, UILayerType.Tooltip, vo);
    }

    private _onRankBtnClick(): void {
        if (!this._checkOpen()) return;

        let warType = ServerArenaModule.Ins.warType ?? ServerArenaType_Common_Enum.Normal;
        UIMgr.Ins.open(CommonRankAndRewardPanel, UILayerType.View, { configName: AreaConfig[warType].rankKey });
    }

    private _onRewardBtnClick(): void {
        if (!this._checkOpen()) return;

        let warType = ServerArenaModule.Ins.warType ?? ServerArenaType_Common_Enum.Normal;
        UIMgr.Ins.open(CommonRankAndRewardPanel, UILayerType.View, { configName: AreaConfig[warType].rewardKey });
    }

    private _onRefreshBtnClick(): void {
        if (!this._checkOpen()) return;

        this._challengeList.hasPlayAnimation = false;
        ServerArenaProxy.Ins.RefreshRequest([]);
    }

    private _onKingArenaBtnClick(): void {
        if (!this._checkOpen()) return;

        UIMgr.Ins.open(ServerArenaKingAreaView, UILayerType.View);
    }

    private _onSkipGroupClick(): void {
        ServerArenaModule.Ins.isSkipBattle = !ServerArenaModule.Ins.isSkipBattle;
    }

    private _onRefreshRResponse(target: ServerArenaModule, args: any[]): void {
        PopMgr.Ins.show(i18n('刷新成功'));
    }

    private _checkOpen(needTips = true): boolean {
        let openInfo = UnlockMgr.Ins.getOpenInfo(MODULE_Common_Enum.ServerArena);
        let isOpen = openInfo.allow && openInfo.isOpen;
        if (needTips) {
            if (!isOpen) {
                PopMgr.Ins.show(i18n('跨服竞技场尚未开启，请等待'));
            } else if (!ServerArenaModule.Ins.inWar) {
                PopMgr.Ins.show(i18n`您没有参与该期跨服竞技场，请等待下一周期并且保持竞技场前${ConstLO.get('ServerArenaServerPlayerNum').constValue}名`);
            }
        }
        return isOpen;
    }

    protected onClose(): void {
        super.onClose();
    }
}