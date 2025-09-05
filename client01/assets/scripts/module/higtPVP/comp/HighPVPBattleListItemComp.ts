import { IListItem } from "../../../component/ui/list/ListView";
import { TimerManager } from "../../../core/manager/TimerManager";
import { UIMgr } from "../../../core/manager/UIMgr";
import { NumberFormatUtils } from "../../../core/utils/NumberFormatUtils";
import { UIUtils } from "../../../core/utils/UIUtils";
import { Dictionary } from "../../../extension/basecore/Dictionary";
import { List } from "../../../extension/basecore/List";
import { BtnEventType } from "../../../extension/components/GameBtn/BtnEventType";
import { GameLabel } from "../../../extension/game/GameLabel";
import { GameRichText } from "../../../extension/game/GameRichText";
import { GameSprite } from "../../../extension/game/GameSprite";
import { UILayerType } from "../../../extension/view/types/UILayerType";
import { EBattleResult_Battle_Enum } from "../../../proxy/proto/BattleProto";
import { EEliminationArenaStage_Common_Enum } from "../../../proxy/proto/CommonProto";
import { TeamBattleRecord_EliminationArena_S2C, TeamHeroList_EliminationArena_S2C } from "../../../proxy/proto/EliminationArenaProto";
import { BaseInfo_GameDef_S2C, SBasePet_GameDef_S2C } from "../../../proxy/proto/GameDefProto";
import { CommonButtonComponent } from "../../common/component/CommonButtonComponent";
import { PlayerHeadDataComponent } from "../../player/PlayerHeadDataComponent";
import { PlayerModule } from "../../player/PlayerModule";
import { EliminationArenaModule } from "../EliminationArenaModule";
import { HighPVPBattleRePlayView, HighPVPBattleRePlayViewData } from "../HighPVPBattleReplayView";
import { HighPVPHeroItemComp, HighPVPHeroItemCompData } from "./HighPVPHeroItemComp";

const { ccclass, property } = cc._decorator;

export interface HighPVPBattleListItemCompData {
    /**左边玩家(挑战者) */
    leftPlayer: BaseInfo_GameDef_S2C;
    /**右边玩家 */
    rightPlayer: BaseInfo_GameDef_S2C;
    /**战斗时间 */
    battleDt: number;
    /**战斗记录 */
    teamBattleRecords: List<TeamBattleRecord_EliminationArena_S2C>;
    /**战斗轮次(只用于小组赛的轮次显示) */
    round?: number;
    /**小组赛还是淘汰赛 */
    stage: EEliminationArenaStage_Common_Enum;
    /**是否是竞猜界面--默认不是*/
    isGuessView?: boolean;
    /**阵容数据 */
    teamHeroList: List<TeamHeroList_EliminationArena_S2C>;
    /**左边排名 */
    leftRank: number,
    /**右边排名 */
    rightRank: number;
    /**是否需要展示排名 */
    isNeedShowRank?: boolean,
    /**战斗结果 */
    battleResult: EBattleResult_Battle_Enum;
}

/**
 *  通用（显示阵容和玩家头像名字战力等）
 *  小组赛
 *  淘汰赛
 *  竞猜界面（部分用到）
 *  历史战绩界面
 */
@ccclass
export class HighPVPBattleListItemComp extends cc.Component implements IListItem {
    @property(GameLabel)
    leftName: GameLabel = null;

    @property(GameLabel)
    leftFight: GameLabel = null;

    @property(cc.Node)
    leftPlayer: cc.Node = null;

    @property(GameLabel)
    leftSever: GameLabel = null;

    @property(cc.Node)
    leftNameBg: cc.Node = null;

    @property(GameLabel)
    rightName: GameLabel = null;

    @property(GameLabel)
    rightFight: GameLabel = null;

    @property(cc.Node)
    rightPlayer: cc.Node = null;

    @property(GameLabel)
    rightSever: GameLabel = null;

    @property(cc.Node)
    rightNameBg: cc.Node = null;

    @property(cc.Node)
    heroContent: cc.Node = null;

    @property(CommonButtonComponent)
    rePlayBtn: CommonButtonComponent = null;

    @property(GameLabel)
    timeLb: GameLabel = null;

    @property(GameLabel)
    timeDescLb: GameLabel = null;

    @property(GameRichText)
    stageDescLb: GameRichText = null;

    @property(cc.Prefab)
    heroNodeUse: cc.Prefab = null;

    @property(GameSprite)
    bg1Node: GameSprite = null;

    @property(GameSprite)
    bg2Node: GameSprite = null;

    @property(cc.Node)
    winNode: cc.Node = null;

    @property([cc.Node])
    hideNodes: cc.Node[] = [];

    private _battleTime1: number = 3 * 60;
    private _battleTime3: number = 3 * 60 * 3;

    index: number;

    private _timer: NodeJS.Timer = undefined;

    //可以使用的隐藏节点
    private _canUseHidNodeList: List<cc.Node> = new List<cc.Node>();

    private _data: HighPVPBattleListItemCompData = undefined;
    get data() {
        return this._data;
    }

    set data(value: HighPVPBattleListItemCompData) {
        this._stopTimer();

        this._data = value;
        this._recoverAllHeroNode();
        this._updateHeroNode();
        this._updateBaseInfo();
        this._updateBg();
        this._updateWinNode();
        this._updateTimeAndReplayBtn();
    }

    //名字头像更新
    private _updateBaseInfo() {
        let rankStr = '';

        let leftPlayerInfo = this._data.leftPlayer;
        this.leftSever.string = `【${leftPlayerInfo.serverId}服】`;
        this.leftName.string = `${leftPlayerInfo.name}   Lv.${leftPlayerInfo.level}`;
        if (this._data.isNeedShowRank) {
            let leftRank = this._data.leftRank ?? 0;
            rankStr = ` 排名:${leftRank}`;
        }

        let fightCapL = 0;
        let fightCapR = 0;

        if (this._data.teamHeroList) {
            this._data.teamHeroList.forEach((cData) => {
                cData.challengerTeam?.attackTeam?.forEach((hero) => {
                    fightCapL += (hero.fightCap ?? 0);
                });
                cData.beChallengerTeam?.attackTeam?.forEach((hero) => {
                    fightCapR += (hero.fightCap ?? 0);
                });
            });
        }

        this.leftFight.string = `战力：${NumberFormatUtils.formatNumStyle1(fightCapL)}${rankStr}`;

        let leftPlayerComp = this.leftPlayer.getComponent(PlayerHeadDataComponent);
        leftPlayerComp.data = { baseInfo: leftPlayerInfo };
        leftPlayerComp.blockArrest = true;

        let rightPlayerInfo = this._data.rightPlayer;
        this.rightSever.string = `【${rightPlayerInfo.serverId}服】`;

        if (this._data.isNeedShowRank) {
            let leftRank = this._data.rightRank ?? 0;
            rankStr = ` 排名:${leftRank}`;
        }

        this.rightName.string = `Lv.${rightPlayerInfo.level}   ${rightPlayerInfo.name}`;
        this.rightFight.string = `战力：${NumberFormatUtils.formatNumStyle1(fightCapR)}${rankStr}`;

        let rightPlayerComp = this.rightPlayer.getComponent(PlayerHeadDataComponent);
        rightPlayerComp.data = { baseInfo: rightPlayerInfo };
        rightPlayerComp.blockArrest = true;
    }

    //背景更新
    private _updateBg() {
        let curStage = this._data.stage;
        if (curStage < EEliminationArenaStage_Common_Enum.Elimination16) {
            this.bg1Node.source = 'highPVP/ui/auto/wsdh_img_qianhoupai';
            this.bg1Node.node.setPosition(-210.582, -26.594);
            this.bg2Node.source = 'highPVP/ui/auto/wsdh_img_qianhoupai';
            this.bg2Node.node.setPosition(210.582, -26.594);
        }
        else {
            this.bg1Node.source = 'highPVP/ui/auto/wsdh_img_qianhoupai2';
            this.bg1Node.node.setPosition(-200, -24.054);
            this.bg2Node.source = 'highPVP/ui/auto/wsdh_img_qianhoupai2';
            this.bg2Node.node.setPosition(200, -24.054);
        }
    }

    //胜利失败的标签（3场战斗结束才显示标签）
    private _updateWinNode() {
        let win = 0;
        if (this._data.battleResult == EBattleResult_Battle_Enum.EBattleResultWin) {
            win++;
        }
        else if (this._data.battleResult == EBattleResult_Battle_Enum.EBattleResultLose) {
            win--;
        }

        let curTime = TimerManager.Ins.getServerTime(false);
        let battleAllTime = this._battleTime1;

        if (this._data.stage >= EEliminationArenaStage_Common_Enum.Elimination16) {
            battleAllTime = this._battleTime3;
        }

        if (this._data.battleDt && curTime - this._data.battleDt <= battleAllTime) {
            win = 0;
        }

        let winPosX = 78;
        this.winNode.active = win != 0;
        this.winNode.x = win > 0 ? -winPosX : winPosX;
        if (this.winNode.active) {
            //设置压灰;
            if (win < 0) {
                this._setLeftGrey(true);
                this._setRightGrey(false);
            }
            else {
                this._setLeftGrey(false);
                this._setRightGrey(true);
            }
        }
        else {
            //取消所有的压灰    
            this._setLeftGrey(false);
            this._setRightGrey(false);
        }
    }

    private _setLeftGrey(isGrey: boolean) {
        UIUtils.setGrey(this.bg1Node.node, isGrey);
        UIUtils.setGrey(this.leftPlayer, isGrey);
        UIUtils.setGrey(this.leftFight.node, isGrey);
        UIUtils.setGrey(this.leftName.node, isGrey);
        UIUtils.setGrey(this.leftSever.node, isGrey);
        UIUtils.setGrey(this.leftNameBg, isGrey);

        this.heroContent.children.forEach((value) => {
            if (value.x < 0) {
                UIUtils.setGrey(value, isGrey);
            }
        });
    }

    private _setRightGrey(isGrey: boolean) {
        UIUtils.setGrey(this.bg2Node.node, isGrey);
        UIUtils.setGrey(this.rightPlayer, isGrey);
        UIUtils.setGrey(this.rightFight.node, isGrey);
        UIUtils.setGrey(this.rightName.node, isGrey);
        UIUtils.setGrey(this.rightSever.node, isGrey);
        UIUtils.setGrey(this.rightNameBg, isGrey);
        this.heroContent.children.forEach((value) => {
            if (value.x > 0) {
                UIUtils.setGrey(value, isGrey);
            }
        });
    }

    private _updateTimeAndReplayBtn() {
        let dsc = this._getStageDesc();
        if (this._data.isGuessView) {
            this._updateMidGuess();
            this.stageDescLb.string = `<color=#FFFFFF><outline color=#030200 size=1>世界淘汰赛\n</c><color=#59D7C7><outline color=#030200 size=1>${dsc}</color></c></color></outline>`;
        }
        else {
            if (this._data.stage == EEliminationArenaStage_Common_Enum.GroupStage) {
                this.stageDescLb.string = `<color=#FFFFFF><outline color=#030200 size=1>小组积分赛\n第</c><color=#59D7C7><outline color=#030200 size=1>${this._data.round}</color></c><color=#FFFFFF><outline color=#030200 size=1>轮</color></outline>`;
            }
            else {
                this.stageDescLb.string = `<color=#FFFFFF><outline color=#030200 size=1>世界淘汰赛\n</c><color=#59D7C7><outline color=#030200 size=1>${dsc}</color></c></color></outline>`;
            }
            this._updateMidBattle();
            this.timeLb.node.parent.y = -79;
        }
    }

    private _updateMidBattle() {
        let curTime = TimerManager.Ins.getServerTime(false);
        let battleStartDt = this._data.battleDt;
        let battleAllTime = this._battleTime1;
        if (this._data.stage >= EEliminationArenaStage_Common_Enum.Elimination16) {
            battleAllTime = this._battleTime3;
        }

        let isShowRePlayBtn = false;

        if (curTime < battleStartDt) {
            //未开始，显示倒计时，关闭回放按钮;
            this.timeDescLb.string = '倒计时';
            let leftTime = battleStartDt - curTime;
            this.timeLb.string = TimerManager.Ins.getFormatBySecond1(leftTime);
            this._timer = setInterval(() => {
                leftTime--;
                if (leftTime >= 0) {
                    this.timeLb.string = TimerManager.Ins.getFormatBySecond1(leftTime);
                }
                else if (leftTime <= -5) {
                    this._stopTimer();
                    this.timeLb.string = '战斗中';
                    EliminationArenaModule.Ins.getPlayerBattleList(PlayerModule.Ins.playerInfo.playerId, this._data.stage, true);
                }
            }, 1000);
        }
        else if ((curTime - battleStartDt) < battleAllTime) {
            //战斗中;倒计时设置结束后，显示回放按钮；
            this.timeLb.string = '战斗中';
            let leftTime = battleAllTime - curTime + battleStartDt;
            this._timer = setInterval(() => {
                leftTime--;
                if (leftTime <= 0) {
                    this._stopTimer();
                    this.rePlayBtn.node.active = true;
                    this.timeLb.node.parent.active = false;
                    this._updateWinNode();
                }
            }, 1000);
        }
        else {
            //打完了，没有倒计时
            isShowRePlayBtn = true;
        }
        this.rePlayBtn.node.active = isShowRePlayBtn;
        this.timeLb.node.parent.active = !isShowRePlayBtn;
    }

    private _updateMidGuess() {
        this.timeDescLb.string = '竞猜倒计时';
        let curTime = TimerManager.Ins.getServerTime(false);
        let date1 = (new Date(new Date(curTime * 1000).setHours(20, 0, 0)).getTime()) / 1000;

        let battleAllTime = this._battleTime1;
        if (this._data.stage >= EEliminationArenaStage_Common_Enum.Elimination16) {
            battleAllTime = this._battleTime3;
        }
        let date2 = date1 + battleAllTime;
        //晚上18--20竞猜阶段；
        //21点以后，显示回放按钮；
        //锁阵后，回放按钮就显示了；
        if (curTime < date1) {
            let leftTime = date1 - curTime;
            if (leftTime <= (2 * 60 * 60)) {
                this.timeDescLb.string = '竞猜倒计时';
                this.timeLb.string = TimerManager.Ins.getFormatBySecond1(leftTime);
                this.timeLb.node.parent.active = true;
                this.rePlayBtn.node.active = true;
                this.timeLb.node.parent.y = -110;
            }
            else {
                this.timeDescLb.string = '竞猜开启时间';
                this.timeLb.string = '18:00:00';
                this.timeLb.node.parent.active = true;
                this.rePlayBtn.node.active = false;
                this.timeLb.node.parent.y = -79;
            }

            this._timer = setInterval(() => {
                leftTime--;
                if (leftTime >= 0 && this.timeLb) {
                    //2种情况
                    //1.（18-20显示倒计时）
                    //2.(18之前显示固定)
                    if (leftTime <= (2 * 60 * 60)) {
                        this.timeDescLb.string = '竞猜倒计时';
                        this.timeLb.string = TimerManager.Ins.getFormatBySecond1(leftTime);
                        this.timeLb.node.parent.active = true;
                        this.rePlayBtn.node.active = true;
                        this.timeLb.node.parent.y = -110;
                    }
                    else {
                        this.timeDescLb.string = '竞猜开启时间';
                        this.timeLb.string = '18:00:00';
                        this.timeLb.node.parent.active = true;
                        this.rePlayBtn.node.active = false;
                        this.timeLb.node.parent.y = -79;
                    }
                }
                else {
                    this._stopTimer();
                    this.timeLb.node.parent.active = false;
                    this._updateMidGuess();
                }
            }, 1000);
        }
        else if (curTime < date2) {
            this.timeLb.node.parent.active = false;
            this.rePlayBtn.node.active = false;
            let leftTime = date2 - curTime;
            this._timer = setInterval(() => {
                leftTime--;
                if (leftTime <= 0) {
                    this._stopTimer();
                    this.rePlayBtn.node.active = true;
                    this._updateWinNode();
                }
            }, 2000);
        }
        else {
            this.timeLb.node.parent.active = false;
            this.rePlayBtn.node.active = true;
        }
    }

    //阶段描述
    private _getStageDesc(): string {
        switch (this._data.stage) {
            case EEliminationArenaStage_Common_Enum.GroupStage:
                return '小组赛';
            case EEliminationArenaStage_Common_Enum.Elimination64:
                return '三十二强';
            case EEliminationArenaStage_Common_Enum.Elimination32:
                return '十六强';
            case EEliminationArenaStage_Common_Enum.Elimination16:
                return '八强';
            case EEliminationArenaStage_Common_Enum.Elimination8:
                return '四强';
            case EEliminationArenaStage_Common_Enum.SemifinalStage:
                return '半决赛';
            case EEliminationArenaStage_Common_Enum.FinalStage:
                return '总决赛';
        }
    }

    private _stopTimer() {
        if (this._timer) {
            clearInterval(this._timer);
            this._timer = undefined;
        }
    }

    private _updateHeroNode() {
        this._canUseHidNodeList.clear();
        this.hideNodes.forEach((value) => {
            value.active = false;
            this._canUseHidNodeList.push(value);
        });
        if (this._data.stage < EEliminationArenaStage_Common_Enum.Elimination16) {

            //就一场，直接拿0
            let leftTeam = this._data.teamHeroList.get(0).challengerTeam;
            let rightTeam = this._data.teamHeroList.get(0).beChallengerTeam;

            //左边阵容的5个(可能不到5个)
            let useDic = new Dictionary<number, SBasePet_GameDef_S2C>();
            leftTeam.attackTeam?.forEach((value) => {
                useDic.setValue(value.pos, value);
            });
            for (let i = 0; i < 5; i++) {
                let posIndex = i + 1;
                let heroInfo = useDic.getValue(posIndex);
                let usePos = this._getLeftPosByIndex(posIndex);
                let heroNode = this._getHeroNode();
                heroNode.parent = this.heroContent;
                let heroData: HighPVPHeroItemCompData = {
                    nodeScale: 0.45,
                    nodePos: usePos,
                    nodeInfo: heroInfo,
                };
                let comp = heroNode.getComponent(HighPVPHeroItemComp);
                if (comp) comp.data = heroData;
            }
            useDic.clear();
            //右边边阵容的5个(可能不到5个)
            rightTeam.attackTeam?.forEach((value) => {
                useDic.setValue(value.pos, value);
            });

            for (let i = 0; i < 5; i++) {
                let posIndex = i + 1;
                let heroInfo = useDic.getValue(posIndex);
                let usePos = this._getrightPosByIndex(posIndex);
                let heroNode = this._getHeroNode();
                heroNode.parent = this.heroContent;
                let heroData: HighPVPHeroItemCompData = {
                    nodeScale: 0.45,
                    nodePos: usePos,
                    nodeInfo: heroInfo,
                };
                let comp = heroNode.getComponent(HighPVPHeroItemComp);
                if (comp) comp.data = heroData;
            }
        }
        else {
            //30个
            let isTimeNeedHide = this._isNeedHide();
            this._data.teamHeroList.forEach((value) => {
                let group = value.teamId;
                let battleLeft = value.challengerTeam;
                let battleRight = value.beChallengerTeam;

                let isHideLeft = value?.challengerHidden;
                let isHideRight = value?.beChallengerHidden;
                if (!isTimeNeedHide) {
                    isHideLeft = false;
                    isHideRight = false;
                }
                else {
                    this._updateHideNode(value);
                }

                let useDic = new Dictionary<number, SBasePet_GameDef_S2C>();
                battleLeft.attackTeam?.forEach((battle) => {
                    useDic.setValue(battle.pos, battle);
                });
                for (let i = 0; i < 5; i++) {
                    let posIndex = i + 1;
                    let heroInfo = useDic.getValue(posIndex);
                    let usePos = this._getLeftPosByGroupAndIndex(group, posIndex);
                    let heroNode = this._getHeroNode();
                    heroNode.parent = this.heroContent;
                    let heroData: HighPVPHeroItemCompData = {
                        nodeScale: 0.3,
                        nodePos: usePos,
                        nodeInfo: heroInfo,
                        isHide: isHideLeft,
                    };
                    let comp = heroNode.getComponent(HighPVPHeroItemComp);
                    if (comp) comp.data = heroData;
                }
                useDic.clear();
                battleRight.attackTeam?.forEach((battle) => {
                    useDic.setValue(battle.pos, battle);
                });
                //右边边阵容的5个(可能不到5个)
                for (let i = 0; i < 5; i++) {
                    let posIndex = i + 1;
                    let heroInfo = useDic.getValue(posIndex);
                    let usePos = this._getRightPosByGroupAndIndex(group, posIndex);
                    let heroNode = this._getHeroNode();
                    heroNode.parent = this.heroContent;
                    let heroData: HighPVPHeroItemCompData = {
                        nodeScale: 0.3,
                        nodePos: usePos,
                        nodeInfo: heroInfo,
                        isHide: isHideRight
                    };
                    let comp = heroNode.getComponent(HighPVPHeroItemComp);
                    if (comp) comp.data = heroData;
                }
            });
        }
    }

    /**当前是否需要隐藏(为真代表需要隐藏) */
    private _isNeedHide(): boolean {
        let battleDt = this._data.battleDt;
        let curTime = TimerManager.Ins.getServerTime(false);
        if (curTime > battleDt) {
            //打完了都，不需要隐藏；
            return false;
        }
        else {
            //还没打，获取当前的锁阵时间（晚上18点）;
            let lockTime = (new Date(new Date(curTime * 1000).setHours(18, 0, 0)).getTime()) / 1000;

            let newTime = (new Date(new Date(curTime * 1000).setHours(21, 0, 0)).getTime()) / 1000;
            if (curTime > newTime) {
                lockTime += (24 * 60 * 60);
            }
            // if (lockTime < curTime) {
            //     lockTime += (24 * 60 * 60);
            // }
            return lockTime > curTime;
        }
    }

    private _updateHideNode(info: TeamHeroList_EliminationArena_S2C) {
        let teamId = info.teamId;
        let isHideLeft = info?.challengerHidden;
        let isHideRight = info?.beChallengerHidden;
        //最多有四个隐藏出现；
        let x = undefined;
        let y = 30 - (teamId - 1) * 55;
        let nodeUse: cc.Node = undefined;

        if (isHideLeft) {
            nodeUse = this._canUseHidNodeList.pop();
            x = -185;
            if (nodeUse) {
                nodeUse.active = true;
                nodeUse.setPosition(x, y);
            }
        }

        if (isHideRight) {
            nodeUse = this._canUseHidNodeList.pop();
            x = 213;
            if (nodeUse) {
                nodeUse.active = true;
                nodeUse.setPosition(x, y);
            }
        };
    }
    //HighPvp 阵容UI  位置修改下面两个方法中的pos
    //小组赛左边0.45缩放
    private _getLeftPosByIndex(index: number): { x: number, y: number; } {

        let pos = {
            2: { x: 175, y: 16 },
            1: { x: 268, y: 16 },
            5: { x: 145, y: -74 },
            4: { x: 221.5, y: -74 },
            3: { x: 298, y: -74 },
        };
        let c = pos[index];
        c.x *= -1;
        c.x += 20;
        return pos[index];
    }

    //小组赛右边0.45缩放
    private _getrightPosByIndex(index: number): { x: number, y: number; } {
        let pos = {
            1: { x: 175, y: 16 },
            2: { x: 268, y: 16 },
            3: { x: 145, y: -74 },
            4: { x: 221.5, y: -74 },
            5: { x: 298, y: -74 },
        };
        return pos[index];
    }

    //0.3缩放
    private _getLeftPosByGroupAndIndex(group: number, index: number): { x: number, y: number; } {
        let orix = -287;
        let oriy = 30;
        let spanx = 50;
        let spany = 55;
        let endx = orix + (index - 1) * spanx;
        let endy = oriy - ((group - 1) * spany);
        return { x: endx, y: endy };
    }

    private _getRightPosByGroupAndIndex(group: number, index: number): { x: number, y: number; } {
        let pos = this._getLeftPosByGroupAndIndex(group, 6 - index);
        pos.x = -pos.x;
        pos.x += 25;
        return pos;
    }

    private rePlayBtnClick() {
        if (this._data.stage < EEliminationArenaStage_Common_Enum.Elimination16) {
            if (!this._data.teamBattleRecords) {
                return;
            }
            EliminationArenaModule.Ins.requestBattleReplay(this._data.teamBattleRecords.get(0));
        }
        else {
            //可以预览
            let use: HighPVPBattleRePlayViewData = {
                leftPlayer: this._data.leftPlayer,
                rightPlayer: this._data.rightPlayer,
                teamBattleRecords: this._data?.teamBattleRecords,
                battleDt: this._data.battleDt,
                teamHeroList: this._data.teamHeroList
            };
            UIMgr.Ins.open(HighPVPBattleRePlayView, UILayerType.View, use);
        }
    }

    ////////////////////////////////////////对象池////////////////////////////////////////
    private _heroNodePool: List<cc.Node> = new List<cc.Node>();

    private _getHeroNode(): cc.Node {
        let node = this._heroNodePool.pop() ?? cc.instantiate(this.heroNodeUse);
        node.active = true;
        return node;
    }

    private _recoverHeroNode(node: cc.Node) {
        node.removeFromParent();
        node.active = false;
        this._heroNodePool.push(node);
    }

    private _recoverAllHeroNode() {
        let children = this.heroContent.children;

        if (children && children.length > 0) {
            for (let i = children.length - 1; i >= 0; i--) {
                let one = children[i];
                this._recoverHeroNode(one);
            }
        }
    }

    ////////////////////////////////////////生命周期////////////////////////////////////////

    protected onEnable(): void {
        this.rePlayBtn.addListener(BtnEventType.OnTouchEnd, this.rePlayBtnClick, this);
    }

    protected onDisable(): void {
        this.rePlayBtn.removeListener(BtnEventType.OnTouchEnd, this.rePlayBtnClick, this);
        this._stopTimer();
        this._recoverAllHeroNode();
    }

    protected onDestroy(): void {
        this._recoverAllHeroNode();
        if (this._heroNodePool.length > 0) {
            for (let i = this._heroNodePool.length - 1; i >= 0; i--) {
                let one = this._heroNodePool.get(i);
                one.destroy();
            }
        }
    }
}