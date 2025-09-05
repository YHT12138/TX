/*
 * @Author: yg
 * @Date: 2023/05/24
 * @Description: 堡垒战战斗管理器
 */

import { GuildFortressGridInfoLO } from "../../../config/GuildFortressGridInfoLO";
import { GuildFortressGridMonthInfoLO } from "../../../config/GuildFortressGridMonthInfoLO";
import { GuildFortressGridTypeLO } from "../../../config/GuildFortressGridTypeLO";
import { TimerManager } from "../../../core/manager/TimerManager";
import { UIMgr } from "../../../core/manager/UIMgr";
import { PopMgr } from "../../../core/popMessage/PopMgr";
import { UserCacheMgr } from "../../../core/userCache/UserCacheMgr";
import { Dictionary } from "../../../extension/basecore/Dictionary";
import { List } from "../../../extension/basecore/List";
import { RefClass } from "../../../extension/basecore/RefDecorator";
import { SortType } from "../../../extension/basecore/SortType";
import { Listener } from "../../../extension/eventListener/Listener";
import { LogMgr } from "../../../extension/log/LogMgr";
import { resource } from "../../../extension/resources/ResourceManager";
import { StreamMgr } from "../../../extension/stream/StreamMgr";
import { TimeMgr } from "../../../extension/time/TimeMgr";
import { UILayerType } from "../../../extension/view/types/UILayerType";
import { QuickLZ } from "../../../extension/zlib/QuickLZ";
import { AOIMemberInfo_GuildFortress_S2C, ContinueKillBroadcastP_GuildFortress_S2C, EMapGridType_GuildFortress_Enum, EPlayerState_GuildFortress_Enum, GetGuildFortressHeroInfoR_GuildFortress_S2C, GetWarFieldsInfoR_GuildFortress_S2C, GridInfo_GuildFortress_S2C, GuildDefeatedP_GuildFortress_S2C, ShutdownBroadcastP_GuildFortress_S2C } from "../../../proxy/proto/GuildFortressProto";
import { GuildFortressProxy } from "../../../proxy/proxy/GuildFortressProxy";
import { CommonModule } from "../../common/CommonModule";
import { EntityDataLoader } from "../../common/entites/EntityDataLoader";
import { CommonModuleEventType } from "../../common/types/CommonModuleEventType";
import { CommonMainTeamFormationView, ICommonMainTeamFormationViewData } from "../../common/view/CommonMainTeamFormationView";
import { CommonSimpleFormationView, ICommonSimpleFormationViewData } from "../../common/view/CommonSimpleFormationView";
import { HeroModule } from "../../hero/HeroModule";
import { GuildFortressModule } from "../GuildFortressModule";
import { GuildFortressMapUtil } from "../map/base/GuildFortressMapUtil";
import { GuildFortressMapBaseDataVo } from "../map/base/vos/GuildFortressMapBaseDataVo";
import { GVGAStarPathFind } from "../map/pathFind/AStarPathFind";
import { GVGAStarPathCost } from "../map/pathFind/AStarPathFindEnum";
import { GuildFortressFightType, GuildFortressState } from "../types/GuildFortressModuleEnum";
import { GuildFortressUtil } from "../utils/GuildFortressUtil";
import { GuildFortressSpeedUpView } from "../views/GuildFortressSpeedUpView";
import { AttackBuildResultType, GuildFortressBattleBuildShowState, GuildFortressBattleGuildState, GuildFortressBattleOperateType, GuildFortressBattlePlayerState } from "./types/GuildFortressBattleEnum";
import { GuildFortressBattleEvent } from "./types/GuildFortressBattleEvent";
import { GuildFortressBattleBaseShowInfoVo } from "./vos/GuildFortressBattleBaseShowInfoVo";
import { GuildFortressBattleBroadcastShowInfoVo } from "./vos/GuildFortressBattleBroadcastShowInfoVo";
import { GuildFortressBattleBuildInfoVo } from "./vos/GuildFortressBattleBuildInfoVo";
import { GuildFortressBattleChallengeShowInfoVo } from "./vos/GuildFortressBattleChallengeShowInfoVo";
import { GuildFortressBattleContinueKillShowInfoVo } from "./vos/GuildFortressBattleContinueKillShowInfoVo";
import { GuildFortressBattleDefeatShowInfoVo } from "./vos/GuildFortressBattleDefeatShowInfoVo";
import { GuildFortressBattleGuildInfoVo } from "./vos/GuildFortressBattleGuildInfoVo";
import { GuildFortressBattlePlayeDeadInfoVo } from "./vos/GuildFortressBattlePlayeDeadInfoVo";
import { GuildFortressBattlePlayeFightInfoVo } from "./vos/GuildFortressBattlePlayeFightInfoVo";
import { GuildFortressBattlePlayerInfoVo } from "./vos/GuildFortressBattlePlayerInfoVo";
import { GuildFortressBattlePlayerMoveInfoVo } from "./vos/GuildFortressBattlePlayerMoveInfoVo";
import { GuildFortressBattleShutDownShowInfoVo } from "./vos/GuildFortressBattleShutDownShowInfoVo";

const GuildNameColor = 'ff8874';
const BuildNameColor = '7df0f1';
const GoodMessagesColor = '74ffb9';
const BadMessagesColor = 'ff8874';
const SystemMessagesColor = 'edb0ff';

@RefClass
export class GuildFortressBattleMgr  extends Listener<GuildFortressBattleEvent, GuildFortressBattleMgr> {
    // 结束条件：场上只剩下一个蝶屋或者时间结束
    private static _instance: GuildFortressBattleMgr;
    public static get Ins(): GuildFortressBattleMgr {
        if (!GuildFortressBattleMgr._instance) {
            GuildFortressBattleMgr._instance = new GuildFortressBattleMgr();
            if (CC_DEBUG) {
                globalThis.guildForMgr = GuildFortressBattleMgr._instance;
            }
        }
        return GuildFortressBattleMgr._instance;
    }

    /**蝶屋势力颜色 */
    private _colors = [
        new cc.Color().fromHEX('#ff99ee'),
        new cc.Color().fromHEX('#95e1f3'),
        new cc.Color().fromHEX('#f5839e'),
        new cc.Color().fromHEX('#8bedd6'),
        new cc.Color().fromHEX('#fbf17d'),
        new cc.Color().fromHEX('#d1f395'),
        new cc.Color().fromHEX('#b6bbff'),
        new cc.Color().fromHEX('#ffb6df'),
        new cc.Color().fromHEX('#ffccb6'),
        new cc.Color().fromHEX('#edb0ff'),
        new cc.Color().fromHEX('#b0fffa'),
        new cc.Color().fromHEX('#f9ffb0'),
    ]

    /**当前玩家ID */
    private _playerId: number;
    /**当前战斗类型 */
    private _fightType: GuildFortressFightType = GuildFortressFightType.None;
    /**当前寻路数据 */
    private _pathFind: GVGAStarPathFind;
    /**地图数据 */
    private _mapVo: GuildFortressMapBaseDataVo;
    /**地块位置缓存 */
    private _index2CubeMap: { [index: number]: cc.Vec3 };
    /**地块位置缓存 */
    private _cube2IndexMap: { [key: string]: number };

    /**所有蝶屋信息，key为蝶屋ID */
    private _guildInfoStore = new Dictionary<number, GuildFortressBattleGuildInfoVo>();
    /**所有玩家信息，key为玩家ID */
    private _playerInfoStore = new Dictionary<number, GuildFortressBattlePlayerInfoVo>();
    /**所有可交互建筑信息，key为建筑所在地块ID */
    private _buildInfoStore = new Dictionary<number, GuildFortressBattleBuildInfoVo>();
    /**所有移动信息，key为玩家ID */
    private _moveInfoStore = new Dictionary<number, GuildFortressBattlePlayerMoveInfoVo>();
    /**所有战斗信息，key为玩家ID */
    private _fightInfoStore = new Dictionary<number, GuildFortressBattlePlayeFightInfoVo>();
    /**所有死亡信息，key为玩家ID */
    private _deadInfoStore = new Dictionary<number, GuildFortressBattlePlayeDeadInfoVo>();

    /**蝶屋地块信息 */
    private _guildTileMap: { [guildId: number]: { [buildId: number]: number } } = {};
    /**地块颜色信息 */
    private _tileColorMap = new Dictionary<number, cc.Color>();

    /**建筑玩家列表信息 */
    private _buildShowPlayerListDic = new Dictionary<number, Dictionary<number, boolean>>();

    /**当前阵容 */
    private _curFormation: Dictionary<number,string>;
    private set curFormation(value: Dictionary<number,string>) {
        this._curFormation = value;
        this.dispatchEvent(GuildFortressBattleEvent.FormationUpdate);
        // 刷新阵容预览界面
        CommonModule.Ins.dispatchEvent(CommonModuleEventType.RefreshCommonSimpleFormationView, this.OpenFormationSource);
    }
    public get curFormation(): Dictionary<number,string> {
        let myInfo = this.myPlayerInfo;
        if (myInfo?.curState == GuildFortressBattlePlayerState.Init) {
            return new Dictionary<number,string>();
        }
        if (!this._curFormation) {
            // 没有阵容时获取一下
            if (this._playerId) {
                GuildFortressProxy.Ins.GetGuildFortressHeroInfoRequest({ playerId: this._playerId }, [(s2c: GetGuildFortressHeroInfoR_GuildFortress_S2C) => {
                    let formation = new Dictionary<number,string>();
                    s2c?.heroList?.forEach((heroInfo) => {
                        if (heroInfo.hero?.pos) {
                            formation.add(heroInfo.hero.pos, heroInfo.hero.uuid);
                        }
                    });
                    this.curFormation = formation;
                }])
            }
            return new Dictionary<number,string>();
        } else {
            return this._curFormation;
        }
    }

    /**自动攻打建筑状态 */
    private _autoFightBuild: boolean = false;
    public set autoFightBuild(value: boolean) {
        if (this._autoFightBuild != value) {
            this._autoFightBuild = value;
            this.dispatchEvent(GuildFortressBattleEvent.AutoFightBuildUpdate);
        }
    }
    public get autoFightBuild(): boolean {
        return this._autoFightBuild;
    }

    /**自动攻打对手状态 */
    private _autoFightPlayer: boolean = false;
    public set autoFightPlayer(value: boolean) {
        if (this._autoFightPlayer != value) {
            this._autoFightPlayer = value;
            this.dispatchEvent(GuildFortressBattleEvent.AutoFightPlayerUpdate);
        }
    }
    public get autoFightPlayer(): boolean {
        return this._autoFightPlayer;
    }

    /**自己的玩家信息 */
    public get myPlayerInfo(): GuildFortressBattlePlayerInfoVo | undefined {
        if (this._playerId) {
            return this.getPlayerInfo(this._playerId);
        }
    }

    /**自己的公会信息 */
    public get myGuildInfo(): GuildFortressBattleGuildInfoVo | undefined {
        let myInfo = this.myPlayerInfo;
        if (myInfo?.guildId) {
            return this.getGuildInfo(myInfo.guildId);
        }
    }

    /**自己的移动信息 */
    public get myMoveInfo(): GuildFortressBattlePlayerMoveInfoVo | undefined {
        let myInfo = this.myPlayerInfo;
        return this.getMoveInfo(myInfo?.playerId);
    }

    private _messageId: number = 0;

    /**挑战展示队列 */
    private _challengeShowInfoList: List<GuildFortressBattleChallengeShowInfoVo> = new List<GuildFortressBattleChallengeShowInfoVo>();
    public get challengeShowInfoList(): List<GuildFortressBattleChallengeShowInfoVo> {
        return this._challengeShowInfoList;
    }

    private _addFightShowInfo(challengeId: number): void {
        let vo = new GuildFortressBattleChallengeShowInfoVo();
        vo.challengeId = challengeId;
        // @ts-ignore
        this._calculateEndDtAndMessageId(this._challengeShowInfoList, vo);
        this._challengeShowInfoList.push(vo);
        this.dispatchEvent(GuildFortressBattleEvent.ChallengeShowInfoUpdate);
    }

    /**连杀展示队列 */
    private _continueKillShowInfoList: List<GuildFortressBattleContinueKillShowInfoVo> = new List<GuildFortressBattleContinueKillShowInfoVo>();
    public get continueKillShowInfoList(): List<GuildFortressBattleContinueKillShowInfoVo> {
        return this._continueKillShowInfoList;
    }

    private _addContinueKillShowInfo(playerId: number, killNum: number): void {
        let vo = new GuildFortressBattleContinueKillShowInfoVo();
        vo.playerId = playerId;
        vo.killNum = killNum;
        // @ts-ignore
        this._calculateEndDtAndMessageId(this._continueKillShowInfoList, vo);
        this._continueKillShowInfoList.push(vo);
        this.dispatchEvent(GuildFortressBattleEvent.ContinueKillShowInfoUpdate);
    }

    /**终结连杀展示队列 */
    private _shutDownShowInfoList: List<GuildFortressBattleShutDownShowInfoVo> = new List<GuildFortressBattleShutDownShowInfoVo>();
    public get shutDownShowInfoList(): List<GuildFortressBattleShutDownShowInfoVo> {
        return this._shutDownShowInfoList;
    }

    private _addShutDownShowInfo(winId: number, loseId: number): void {
        let vo = new GuildFortressBattleShutDownShowInfoVo();
        vo.winId = winId;
        vo.loseId = loseId;
        // @ts-ignore
        this._calculateEndDtAndMessageId(this._shutDownShowInfoList, vo);
        this._shutDownShowInfoList.push(vo);
        this.dispatchEvent(GuildFortressBattleEvent.ShutDownShowInfoUpdate);
    }

    /**击败展示队列 */
    private _defeatShowInfoList: List<GuildFortressBattleDefeatShowInfoVo> = new List<GuildFortressBattleDefeatShowInfoVo>();
    public get defeatShowInfoList(): List<GuildFortressBattleDefeatShowInfoVo> {
        return this._defeatShowInfoList;
    }

    private _addDefeatShowInfo(winId: number, loseId: number): void {
        let vo = new GuildFortressBattleDefeatShowInfoVo();
        vo.winId = winId;
        vo.loseId = loseId;
        // @ts-ignore
        this._calculateEndDtAndMessageId(this._shutDownShowInfoList, vo);
        this._defeatShowInfoList.push(vo);
        this.dispatchEvent(GuildFortressBattleEvent.DefeatShowInfoUpdate);
    }

    /**广播展示队列，该队列信息不按照结束时间移除，由广播展示界面处理 */
    private _broadcastInfoList: List<GuildFortressBattleBroadcastShowInfoVo> = new List<GuildFortressBattleBroadcastShowInfoVo>();
    public get broadcastInfoList(): List<GuildFortressBattleBroadcastShowInfoVo> {
        return this._broadcastInfoList;
    }

    private _addBroadcastShowInfo(typeStr: string, broadcastStr: string): void {
        let vo = new GuildFortressBattleBroadcastShowInfoVo();
        let outlineColor = '000000';
        let outlineWidth = 2;
        vo.BroadcastTypeString = this._addOutline(typeStr, outlineColor, outlineWidth);
        vo.BroadcastString = this._addOutline(broadcastStr, outlineColor, outlineWidth);
        // @ts-ignore
        this._calculateEndDtAndMessageId(this._broadcastInfoList, vo);
        this._broadcastInfoList.push(vo);
        this.dispatchEvent(GuildFortressBattleEvent.BroadcastShowInfoUpdate);
    }

    /**添加我方建筑丢失广播 */
    private _addMyBuildLoseBroadcast(buildInfo: GuildFortressBattleBuildInfoVo, otherGuild: GuildFortressBattleGuildInfoVo): void {
        let buildName = this._addColor(`${buildInfo.name}`, BuildNameColor);
        let otherGuildName = this._addColor(`${otherGuild.serverId}服-${otherGuild.name}`, GuildNameColor);
        this._addBroadcastShowInfo(this._addColor('损报', BadMessagesColor), `我方${buildName}被${otherGuildName}抢占！`);
    }

    /**添加我方抢夺其他方建筑成功广播 */
    private _addOtherBuildLoseBroadcast(buildInfo: GuildFortressBattleBuildInfoVo, otherGuild: GuildFortressBattleGuildInfoVo): void {
        let buildName = this._addColor(`${buildInfo.name}`, BuildNameColor);
        let otherGuildName = this._addColor(`${otherGuild.serverId}服-${otherGuild.name}`, GuildNameColor);
        this._addBroadcastShowInfo(this._addColor('捷报', GoodMessagesColor), `我方蝶屋兄弟从${otherGuildName}手中抢占了${buildName}！`);
    }

    /**添加我方占领无主建筑成功广播 */
    private _addGetNoMasterBuildSuccBroadcast(buildInfo: GuildFortressBattleBuildInfoVo): void {
        let buildName = this._addColor(`${buildInfo.name}`, BuildNameColor);
        this._addBroadcastShowInfo(this._addColor('捷报', GoodMessagesColor), `我方占领了${buildName}！`);
    }

    /**添加蝶屋被淘汰广播 */
    private _addGuildFailBroadcast(killerGuild: GuildFortressBattleGuildInfoVo, guildInfo: GuildFortressBattleGuildInfoVo): void {
        let killerGuildName = this._addColor(`${killerGuild.serverId}服-${killerGuild.name}`, GuildNameColor);
        let failGuildName = this._addColor(`${guildInfo.serverId}服-${guildInfo.name}`, GuildNameColor);
        let myGuildInfo = this.myGuildInfo;
        if (myGuildInfo?.id == guildInfo.id) {
            this._addBroadcastShowInfo(this._addColor('损报', BadMessagesColor), `${killerGuildName}已将${failGuildName}击败，${failGuildName}成员被淘汰！`);
        } else {
            this._addBroadcastShowInfo(this._addColor('捷报', GoodMessagesColor), `${killerGuildName}已将${failGuildName}击败，${failGuildName}成员被淘汰！`);
        }
    }

    /**添加建筑被占领广播 */
    private _addOccupyBuildBroadcast(buildInfo: GuildFortressBattleBuildInfoVo, guildInfo: GuildFortressBattleGuildInfoVo): void {
        let buildName = this._addColor(`${buildInfo.name}`, BuildNameColor);
        let guildName = this._addColor(`${guildInfo.serverId}服-${guildInfo.name}`, GuildNameColor);
        this._addBroadcastShowInfo(this._addColor('战报', SystemMessagesColor), `${buildName}已被${guildName}占领！`);
    }

    /**添加颜色标签 */
    private _addColor(tips: string, color: string): string {
        if (color) {
            return `<color=#${color}>` + tips + '</c>';
        } else {
            return tips;
        }
    }

    /**添加描边标签 */
    private _addOutline(tips: string, color: string, width?: number): string {
        return `<outline color=#${color}${width ? ` width=${width}` : ''}>` + tips + '</outline>';
    }

    private _calculateEndDtAndMessageId(list: List<GuildFortressBattleBaseShowInfoVo>, vo: GuildFortressBattleBaseShowInfoVo): void {
        let len = list.length;
        if (len > 0) {
            vo.endDt = list.get(len - 1).endDt + GuildFortressModule.Ins.warShowInfoTime;
        } else {
            let curServerTime = TimerManager.Ins.getServerTime();
            vo.endDt = curServerTime + GuildFortressModule.Ins.warShowInfoTime;
        }
        vo.messageId = this._messageId++;
    }

    private _checkRemoveShowInfoList(list: List<GuildFortressBattleBaseShowInfoVo>, event: GuildFortressBattleEvent): void {
        if (list.length) {
            let curServerTime = TimerManager.Ins.getServerTime();
            let update = false;
            for (let i = list.length - 1; i >= 0; --i) {
                let info = list.get(i);
                if (curServerTime >= info.endDt) {
                    list.removeAt(i);
                    update = true;
                }
            }
            if (update) {
                this.dispatchEvent(event);
            }
        }
    }

    /**特殊接口，尝试更新某个玩家的死亡状态 */
    private _tryUpdatePlayerDeadState(id: number): void {
        // 后端死亡状态对应前端 初始、死亡两个状态
        // 前端是通过结束时间判断是 初始 还是 死亡，但前后端时间有误差，所以可能导致状态未更新，这里手动调用下更新
        let playerInfo = this.getPlayerInfo(id);
        if (playerInfo?.curState != GuildFortressBattlePlayerState.Dead) return;

        let deadInfo = this.getDeadInfo(playerInfo.playerId);
        if (!deadInfo) {
            this.logError('玩家是死亡状态，但是找不到死亡信息', id);
            return;
        }

        let newState = this._getPlayerStateByServerData(EPlayerState_GuildFortress_Enum.Dead, deadInfo.endDt, playerInfo.gridId, playerInfo.guildId, playerInfo.life);
        if (newState == GuildFortressBattlePlayerState.Init) {
            let oldGridId = playerInfo.gridId;
            let oldState = playerInfo.curState;
            let oldContinueKillCount = playerInfo.continueKillCount;
            playerInfo.curState = GuildFortressBattlePlayerState.Init;
            playerInfo.serverState = GuildFortressBattlePlayerState.Init;
            this._onPlayerInfoUpdate(id, oldGridId, oldState, oldContinueKillCount);
        }
    }

    private _timer: number;
    private _lastHandelSpeedUpCdEndDt: number;

    /**调用战斗接口 */
    public callFight: boolean = false;
    private _callFightTime: number = 0;

    private _onTimeUpdate(): void {
        // 被挑战
        // @ts-ignore
        this._checkRemoveShowInfoList(this._challengeShowInfoList, GuildFortressBattleEvent.ChallengeShowInfoUpdate);
        // 连杀
        // @ts-ignore
        this._checkRemoveShowInfoList(this._continueKillShowInfoList, GuildFortressBattleEvent.ContinueKillShowInfoUpdate);
        // 终结连杀
        // @ts-ignore
        this._checkRemoveShowInfoList(this._shutDownShowInfoList, GuildFortressBattleEvent.ShutDownShowInfoUpdate);
        // 击败
        // @ts-ignore
        this._checkRemoveShowInfoList(this._defeatShowInfoList, GuildFortressBattleEvent.DefeatShowInfoUpdate);

        // 检查行军cd
        let mySpeedUpCdEndDt = this.myMoveInfo?.speedUpCdEndDt;
        if (mySpeedUpCdEndDt && mySpeedUpCdEndDt != this._lastHandelSpeedUpCdEndDt) {
            let curServerTime = TimerManager.Ins.getServerTime();
            if (curServerTime >= mySpeedUpCdEndDt) {
                this._lastHandelSpeedUpCdEndDt = mySpeedUpCdEndDt;
                this.dispatchEvent(GuildFortressBattleEvent.SpeedUpCdEnd);
                this.log('行军cd结束');
            }
        }

        // 检查玩家死亡状态
        let myInfo = this.myPlayerInfo;
        this._tryUpdatePlayerDeadState(myInfo?.playerId);

        // 检查异常状态
        this._checkErrorState();

        // 检查战斗接口调用状态，3s后自动重置
        if (this.callFight) {
            if (GuildFortressUtil.getSurplusTime(this._callFightTime + 3) <= 0) {
                this.callFight = false;
                this.log('战斗接口未返回，自动重置调用状态');
            }
        }
    }

    private _curErrorPlayerHandelMap: { [playerId: number]: { addTime: number, time: number, num: number } } = {};
    private _tempErrorPlayers = new List<number>();
    private _checkErrorState(): void {
        let curServerTime = TimerManager.Ins.getServerTime();
        let delayTime = 2;
        this._tempErrorPlayers.clear();

        // 死亡状态
        this._deadInfoStore.foreach((id, info) => {
            if ((curServerTime - info.endDt) > delayTime) {
                let playerInfo = this.getPlayerInfo(id);
                if (playerInfo?.life > 0) {
                    this.log('玩家死亡状态异常，等待后续处理', id);
                    this._tempErrorPlayers.push(id);
                }
            }
        })

        // 移动状态
        this._moveInfoStore.foreach((id, info) => {
            if ((curServerTime - info.endDt) > delayTime) {
                this.log('玩家移动状态异常，等待后续处理', id);
                this._tempErrorPlayers.push(id);
            }
        })

        // 战斗状态
        this._fightInfoStore.foreach((id, info) => {
            if ((curServerTime - info.endDt) > delayTime) {
                this.log('玩家战斗状态异常，等待后续处理', id);
                this._tempErrorPlayers.push(id);
            }
        })

        if (this._tempErrorPlayers.length > 0) {
            let handelInteral = 5;
            let maxHandelTimes = 3;
            for (let i = this._tempErrorPlayers.length - 1; i >= 0; --i) {
                let id = this._tempErrorPlayers[i];
                if (this._curErrorPlayerHandelMap[id]) {
                    if ((curServerTime - this._curErrorPlayerHandelMap[id].time) > handelInteral) {
                        // 超过处理间隔，再次拉取数据
                        this._curErrorPlayerHandelMap[id].num++;
                        let handelNum = this._curErrorPlayerHandelMap[id].num;
                        if (handelNum > maxHandelTimes) {
                            this._tempErrorPlayers.removeAt(i);
                            this.log(`超过周期最大处理次数，取消拉取玩家数据`, id);
                        } else {
                            this.log(`${handelNum}次处理拉取玩家数据`, id);
                            this._curErrorPlayerHandelMap[id].time = curServerTime;
                        }
                    } else {
                        // 在处理间隔内，取消拉取数据
                        this._tempErrorPlayers.removeAt(i);
                        this.log('间隔期内，取消拉取玩家数据', id);
                    }
                } else {
                    // 没有处理过，可拉取数据
                    this._curErrorPlayerHandelMap[id] = { addTime: curServerTime, time: curServerTime, num: 1 };
                    this.log('首次处理拉取玩家数据', id);
                }
            }

            if (this._tempErrorPlayers.length > 0) {
                this.logWarning('因数据错误导致重新拉取数据的玩家数量', this._tempErrorPlayers.length);
                GuildFortressProxy.Ins.GetWarfieldMembersRequest({ playerIds: this._tempErrorPlayers });
            }
        }

        let clearTime = 60;
        let keys = Object.keys(this._curErrorPlayerHandelMap);
        for (let key of keys) {
            if ((curServerTime - this._curErrorPlayerHandelMap[key].addTime) > clearTime) {
                // 当前周期结束，删除数据
                delete this._curErrorPlayerHandelMap[key];
                this.log('当前周期结束，删除对应玩家错误处理数据', key);
            }
        }
    }

    private _clearTimer(): void {
        if (this._timer) {
            TimeMgr.Ins.remove(this._timer);
            this._timer = null;
        }
    }

    public clear(): void {
        this._playerId = null;
        this._fightType = GuildFortressFightType.None;
        this._pathFind = null;
        this._mapVo = null;
        this._curFormation = null;
        this._messageId = 0;
        this._guildInfoStore.clear();
        this._playerInfoStore.clear();
        this._buildInfoStore.clear();
        this._moveInfoStore.clear();
        this._fightInfoStore.clear();
        this._deadInfoStore.clear();
        this._challengeShowInfoList.clear();
        this._continueKillShowInfoList.clear();
        this._shutDownShowInfoList.clear();
        this._defeatShowInfoList.clear();
        this._broadcastInfoList.clear();
        this._guildTileMap = {};
        this._tileColorMap.clear();
        this._buildShowPlayerListDic.clear();

        this._clearTimer();
    }

    public init(playerId: number, mapPath: string, s2c: GetWarFieldsInfoR_GuildFortress_S2C, fightType: GuildFortressFightType): void {
        this.clear();
        this._playerId = playerId;
        this._fightType = fightType;
        this._index2CubeMap = {};
        this._cube2IndexMap = {};

        this._loadMapData(mapPath);
        this._initByServerData(s2c);
        this._runTimer();
    }

    private _runTimer(): void {
        this._clearTimer();
        this._timer = TimeMgr.Ins.callInterval(1, this._onTimeUpdate.bind(this));
    }

    /**加载地图数据 */
    private _loadMapData(path: string): void {
        resource.ResourceManager.sInstance.loadBytes(path, (err:Error, u8a:Uint8Array)=>{
            if (err != null) {
                LogMgr.logError(`加载地图失败，数据不存在:${path}`);
                return;
            }

            u8a = QuickLZ.decompress(u8a);
            let data = StreamMgr.Ins.getVo(u8a) as GuildFortressMapBaseDataVo;
            this._mapVo = data;
            
            this._initPathData(data);
            // 更新蝶屋势力范围
            this._updateAllGuildTile();
            // 更新建筑寻路
            this._buildInfoStore.foreach((id, info) => {
                this._updateGridPath(id);
            })

            // 这里建筑信息等依赖了地图信息，要拆出来，否则可能加载期间有推送下来处理不到
            this._initBuildMapInfo();
        })
    }

    /**初始化寻路数据 */
    private _initPathData(mapVo: GuildFortressMapBaseDataVo): void {
        let weightMap: { [key: string]: number } = {};
        let totalRow = mapVo.height;
        let totalCol = mapVo.width;
        let grounds = mapVo.grounds;
        let blocks = mapVo.blocks;
        for (let row = 0; row < totalRow; ++row) {
            for (let col = 0; col < totalCol; ++col) {
                let [q, r, s] = GuildFortressMapUtil.offset2CubeCoordinateFlat(col, row);
                let key = GVGAStarPathFind.getTileKey(cc.v3(q, r, s));
                let index = GuildFortressMapUtil.offset2Index(col, row, totalCol, totalRow);
                if (blocks.contains(index)) {
                    weightMap[key] = GVGAStarPathCost.Obstacle;
                } else {
                    let ground = grounds.getValue(index);
                    if (ground) {
                        // 这里暂时认为移动消耗都一样，需要的话等后期再优化，把移动消耗也记录在地块信息里，但这样违背了画刷决定一切的准则
                        weightMap[key] = GVGAStarPathCost.Normal;
                    } else {
                        // 没有地块信息则默认为障碍，若默认为可通行，则没有地块的地方可通行，可以做一些暗道之类的效果
                        weightMap[key] = GVGAStarPathCost.Obstacle;
                    }
                }
            }
        }
        this._pathFind = new GVGAStarPathFind(weightMap);
    }

    private _initByServerData(s2c: GetWarFieldsInfoR_GuildFortress_S2C): void {
        // 注意这里有先后顺序
        this._initGuildInfo(s2c);
        this._initBuildInfo(s2c);
        this._initPlayerInfo(s2c);
        this._initBuildShowPlayerListDic();

        let playerIds = this._playerInfoStore.getKeys().getArray();
        this.dispatchEvent(GuildFortressBattleEvent.PlayerInfoUpdate, ...playerIds);
        this.dispatchEvent(GuildFortressBattleEvent.PlayerStateUpdate, ...playerIds);
        this.dispatchEvent(GuildFortressBattleEvent.MyPlayerInfoUpdate);
        this.dispatchEvent(GuildFortressBattleEvent.MyPlayerStateUpdate);
        let buildIds = this._buildInfoStore.getKeys().getArray();
        this.dispatchEvent(GuildFortressBattleEvent.BuildInfoUpdate, ...buildIds);
        this.dispatchEvent(GuildFortressBattleEvent.BuildStateUpdate, ...buildIds);
        let guildIds = this._guildInfoStore.getKeys().getArray();
        this.dispatchEvent(GuildFortressBattleEvent.GuildInfoUpdate, ...guildIds);
        let moveIds = this._moveInfoStore.getKeys().getArray();
        this.dispatchEvent(GuildFortressBattleEvent.MoveInfoUpdate, ...moveIds);
        let fightIds = this._fightInfoStore.getKeys().getArray();
        this.dispatchEvent(GuildFortressBattleEvent.FightInfoUpdate, ...fightIds);
        let deadIds = this._deadInfoStore.getKeys().getArray();
        this.dispatchEvent(GuildFortressBattleEvent.DeadInfoUpdate, ...deadIds);
    }

    private _initGuildInfo(s2c: GetWarFieldsInfoR_GuildFortress_S2C): void {
        if (!s2c) return;

        this._guildInfoStore.clear();
        let allGuilds = s2c.guildInfos;
        allGuilds?.SortBy(SortType.Upper, 'guildId');
        allGuilds?.forEach((info, index) => {
            let guildDetail = GuildFortressModule.Ins.curFightRegisterGuildList.filter((detail) => detail.id == info.guildId).get(0);
            if (!guildDetail) this.logError('获取不到蝶屋信息：', info.guildId);
            let guildInfo = new GuildFortressBattleGuildInfoVo();
            guildInfo.id = info.guildId;
            guildInfo.homeId = info.crystalGridId;
            guildInfo.colorId = index;
            guildInfo.name = guildDetail?.name ?? '';
            guildInfo.serverId = guildDetail?.serverId ?? 0;
            guildInfo.killerId = info.killerGuild ?? 0;
            this._guildInfoStore.add(guildInfo.id, guildInfo);
        })
    }

    private _initBuildInfo(s2c: GetWarFieldsInfoR_GuildFortress_S2C): void {
        if (!s2c) return;

        this._buildInfoStore.clear();
        let allGrids = s2c.info;
        allGrids?.forEach((info) => {
            let buildInfo = new GuildFortressBattleBuildInfoVo();
            buildInfo.buildId = info.id;
            let gridConfigInfo = this._getGridConfigInfo(info.id);
            buildInfo.name = gridConfigInfo.name;
            buildInfo.guardName = gridConfigInfo.guardname;
            buildInfo.guildId = info.ownerGuildId ?? 0;
            buildInfo.curLife = info.hp ?? 0;
            buildInfo.costPower = GuildFortressModule.Ins.attackBuildCostPower;
            buildInfo.costTime = GuildFortressModule.Ins.attackBuildCostTime;
            this._buildInfoStore.add(buildInfo.buildId, buildInfo);
        })

        // 更新蝶屋状态，以及大本营保护期状态
        let gameStateInfo = GuildFortressModule.Ins.gameStateInfo;
        this._guildInfoStore.foreach((id, info) => {
            let home = this._buildInfoStore.getValue(info.homeId);
            if (home) {
                if (home.guildId == info.id) {
                    info.curState = GuildFortressBattleGuildState.Normal;
                    info.serverState = GuildFortressBattleGuildState.Normal;
                } else {
                    info.curState = GuildFortressBattleGuildState.Dead;
                    info.serverState = GuildFortressBattleGuildState.Dead;
                }

                // 如果在保护期或者查看战场则更新下大本营建筑状态
                let passState = [
                    GuildFortressState.FightWatch,
                    GuildFortressState.FightProtect,
                ]
                if (passState.includes(gameStateInfo.state)) {
                    home.curState = GuildFortressBattleBuildShowState.Protect;
                    home.serverState = GuildFortressBattleBuildShowState.Protect;
                }

                home.originGuildId = info.id;
            } else {
                info.curState = GuildFortressBattleGuildState.Dead;
                info.serverState = GuildFortressBattleGuildState.Dead;
                this.logError('获取不到大本营信息:', info.homeId);
            }
        })
    }

    private _getGridConfigInfo(id: number): { name: string, guardname: string } {
        let cfg: { name: string, guardname: string };
        if (this._fightType == GuildFortressFightType.Month) {
            cfg = GuildFortressGridMonthInfoLO.get(id);
        } else {
            cfg = GuildFortressGridInfoLO.get(id);
        }
        if (!cfg) this.logWarning('找不到建筑名字信息', id, '战场类型', this._fightType);
        return {
            name: cfg?.name ?? '未定义',
            guardname: cfg?.guardname ?? '未定义',
        }
    }

    private _initBuildMapInfo(): void {
        // 以下建筑数据依赖地图信息
        this._buildInfoStore.foreach((id, info) => {
            let mapBuildInfo = this._mapVo.builds.getValue(id);
            let typeInfo = GuildFortressGridTypeLO.get(mapBuildInfo?.buildType);
            if (!typeInfo) {
                this.logWarning('找不到建筑类型信息', id, mapBuildInfo?.buildType);
                return;
            }
            info.maxLife = typeInfo.hp;
            info.score = typeInfo.score;
            info.buildType = mapBuildInfo.buildType;
        });
        let buildIds = this._buildInfoStore.getKeys().getArray();
        this.dispatchEvent(GuildFortressBattleEvent.BuildInfoUpdate, ...buildIds);
    }

    private _initPlayerInfo(s2c: GetWarFieldsInfoR_GuildFortress_S2C): void {
        if (!s2c) return;

        this._playerInfoStore.clear();
        this._moveInfoStore.clear();
        this._fightInfoStore.clear();
        this._deadInfoStore.clear();

        let allPlayers = s2c.allMemberInfo;
        allPlayers?.forEach((info) => {
            let playerInfo = new GuildFortressBattlePlayerInfoVo();
            playerInfo.playerId = info.playerId;
            playerInfo.playerName = info.name;
            playerInfo.playerAvatar = info.avatar;
            playerInfo.curPower = info.power;
            playerInfo.maxPower = GuildFortressModule.Ins.fightMaxPower;
            playerInfo.life = GuildFortressModule.Ins.fightMaxLife - (info?.lifes ?? 0);
            playerInfo.guildId = info.guildId;
            playerInfo.serverId = info.serverId;
            playerInfo.gridId = this._getValidGridId(info.gridId, playerInfo.guildId);
            playerInfo.fightCap = info.fightCap;
            playerInfo.continueKillCount = info.continueKillCount ?? 0;
            let state = this._getPlayerStateByServerData(info.state, info.stateEndDt, playerInfo.gridId, playerInfo.guildId, playerInfo.life);
            playerInfo.curState = state;
            playerInfo.serverState = state;
            this._playerInfoStore.add(playerInfo.playerId, playerInfo);

            if (info.state == EPlayerState_GuildFortress_Enum.Move) {
                let moveInfo = this._getMoveInfoVo(info.playerId, info.originalGridId, info.gridId, info.stateStartDt, info.stateEndDt, info.moveGridNum, info.speedUpEndDt);
                this._moveInfoStore.add(moveInfo.playerId, moveInfo);
            } else if (info.state == EPlayerState_GuildFortress_Enum.Fight) {
                let fightInfo = this._getFightVo(info.playerId, info.fightTargetId, info.gridId, info.stateEndDt, info.isAttacker, playerInfo.continueKillCount);
                this._fightInfoStore.add(fightInfo.playerId, fightInfo);
            }

            if (playerInfo.curState == GuildFortressBattlePlayerState.Dead) {
                let deadInfo = this._getDeadVo(info.playerId, info.stateEndDt);
                this._deadInfoStore.add(deadInfo.playerId, deadInfo);
            }
        })

        // 更新建筑战斗状态
        this._fightInfoStore.foreach((id, info) => {
            let buildInfo = this._buildInfoStore.getValue(info.buildId);
            if (buildInfo) {
                if (buildInfo.curState != GuildFortressBattleBuildShowState.Protect) {
                    buildInfo.curState = GuildFortressBattleBuildShowState.Fight;
                    buildInfo.serverState = GuildFortressBattleBuildShowState.Fight;
                } else {
                    this.logError('处于保护期的建筑发生了战斗:', info.buildId);
                }
            } else {
                this.logError('获取不到战斗建筑信息:', info.buildId);
            }
        })
    }

    private _checkPlayerInBuild(playerId: number): boolean {
        let info = this.getPlayerInfo(playerId);
        if (!info) return false;

        let passState = [
            GuildFortressBattlePlayerState.StandBy,
            GuildFortressBattlePlayerState.Fight,
            GuildFortressBattlePlayerState.Move,
        ]
        return info.gridId >= 0 && passState.includes(info.curState);
    }

    private _addBuildShowPlayer(playerId: number): void {
        let info = this.getPlayerInfo(playerId);
        if (!info) return;

        let playersDic = this._buildShowPlayerListDic.getValue(info.gridId);
        if (!playersDic) {
            playersDic = new Dictionary<number, boolean>;
            this._buildShowPlayerListDic.add(info.gridId, playersDic);
        }
        playersDic.add(info.playerId, true);
    }

    private _removeBuildShowPlayer(gridId: number, playerId: number): void {
        let playersDic = this._buildShowPlayerListDic.getValue(gridId);
        playersDic?.remove(playerId);
    }

    private _initBuildShowPlayerListDic(): void {
        this._buildShowPlayerListDic.clear();
        this._playerInfoStore.foreach((id, info) => {
            if (this._checkPlayerInBuild(info.playerId)) {
                this._addBuildShowPlayer(info.playerId);
            }
        })
    }

    private _getValidGridId(id: number, guildId: number): number {
        if (id >= 0) {
            return id;
        } else {
            // 服务端在玩家死亡和公会大本营被攻占时会给负数ID
            let guildInfo = this.getGuildInfo(guildId);
            if (guildInfo.curState == GuildFortressBattleGuildState.Dead) {
                return -1;
            } else {
                return guildInfo.homeId;
            }
        }
    }

    private _getMoveInfoVo(id: number, originalGridId: number, targetGridId: number, startDt: number, endDt: number, crossGridNum: number, cdEndDt: number): GuildFortressBattlePlayerMoveInfoVo {
        let ret = new GuildFortressBattlePlayerMoveInfoVo();
        ret.playerId = id;
        ret.originGridId = originalGridId;
        ret.targetGridId = targetGridId;
        ret.startDt = startDt;
        ret.endDt = endDt;
        ret.costTime = crossGridNum * GuildFortressModule.Ins.oneGirdMoveCostTime;
        ret.speedUpCdEndDt = cdEndDt ?? 0;
        return ret;
    }

    private _getFightVo(id: number, targetId: number, buildId: number, endDt: number, isChallenge: boolean, oldContinumKillCount: number): GuildFortressBattlePlayeFightInfoVo {
        let ret = new GuildFortressBattlePlayeFightInfoVo();
        ret.playerId = id;
        ret.targetId = targetId;
        ret.buildId = buildId;
        let battleTime = targetId == 0 ? GuildFortressModule.Ins.attackBuildCostTime : GuildFortressModule.Ins.attackPlayerCostTime;
        ret.startDt = endDt - battleTime;
        ret.endDt = endDt;
        ret.isChallenge = isChallenge;
        ret.oldContinueKillCount = oldContinumKillCount;
        return ret;
    }

    private _getDeadVo(id: number, endDt: number): GuildFortressBattlePlayeDeadInfoVo {
        let ret = new GuildFortressBattlePlayeDeadInfoVo();
        ret.playerId = id;
        let rebornTime = GuildFortressModule.Ins.rebornTime;
        ret.startDt = endDt - rebornTime;
        ret.endDt = endDt;
        return ret;
    }

    private _getPlayerStateByServerData(serverState: EPlayerState_GuildFortress_Enum, endDt: number, gridId: number, guildId: number, lifes: number): GuildFortressBattlePlayerState {
        if (gridId < 0) {
            let guildInfo = this.getGuildInfo(guildId);
            if (guildInfo) {
                if (guildInfo.curState == GuildFortressBattleGuildState.Dead) {
                    return GuildFortressBattlePlayerState.Fail;
                }
            } else {
                this.logError('无法判断玩家是否已被淘汰，找不到公会信息', guildId);
                return GuildFortressBattlePlayerState.Init;
            }
        }
        if (serverState == EPlayerState_GuildFortress_Enum.Dead) {
            // 结束时间为0代表刚进战场
            let leftTime = GuildFortressUtil.getSurplusTime(endDt)
            if (leftTime > 0) {
                return GuildFortressBattlePlayerState.Dead;
            } else {
                // 复活次数用尽，还是死亡状态
                if (lifes <= 0) {
                    return GuildFortressBattlePlayerState.Dead;
                } else {
                    return GuildFortressBattlePlayerState.Init;
                }
            }
        } else if (serverState == EPlayerState_GuildFortress_Enum.Normal) {
            return GuildFortressBattlePlayerState.StandBy;
        } else if (serverState == EPlayerState_GuildFortress_Enum.Move) {
            return GuildFortressBattlePlayerState.Move;
        } else if (serverState == EPlayerState_GuildFortress_Enum.Fight) {
            return GuildFortressBattlePlayerState.Fight;
        } else {
            this.logError('错误的玩家状态', serverState);
            return GuildFortressBattlePlayerState.Init;
        }
    }

    private _onPlayerInfoUpdate(playerId: number, oldGridId: number, oldState: GuildFortressBattlePlayerState, oldContinumKillCount: number, playerServerData?: AOIMemberInfo_GuildFortress_S2C): void {
        // 检查移动和战斗状态是否变更
        let playerInfo = this.getPlayerInfo(playerId);
        let newState = playerInfo.curState;
        let stateChange = oldState != newState;
        let oldFightInfo: GuildFortressBattlePlayeFightInfoVo;
        if (stateChange) {
            this._tryUpdateBuildShowPlayerListDic(playerId, oldGridId);
        }

        // 检查移动、战斗、死亡状态是否变更
        if (newState == GuildFortressBattlePlayerState.Move) {
            // 检查添加
            if (playerServerData) {
                let oldMoveInfo = this._moveInfoStore.getValue(playerInfo.playerId);
                if (oldMoveInfo?.endDt != playerServerData.stateEndDt) {
                    let moveInfo = this._getMoveInfoVo(playerInfo.playerId, playerServerData.originalGridId, playerServerData.gridId, playerServerData.stateStartDt, playerServerData.stateEndDt, playerServerData.moveGridNum, playerServerData.speedUpEndDt);
                    this._moveInfoStore.add(playerInfo.playerId, moveInfo);
                    this.dispatchEvent(GuildFortressBattleEvent.MoveInfoUpdate, playerInfo.playerId);
                }
            }
        } else {
            // 检查删除
            if (this.getMoveInfo(playerInfo.playerId)) {
                // 移动结束，删除移动数据
                this._moveInfoStore.remove(playerInfo.playerId);
                this.dispatchEvent(GuildFortressBattleEvent.MoveInfoUpdate, playerInfo.playerId);
            }
        }

        if (newState == GuildFortressBattlePlayerState.Fight) {
            // 检查添加
            if (playerServerData) {
                let oldFightVo = this._fightInfoStore.getValue(playerInfo.playerId);
                if (oldFightVo?.endDt != playerServerData.stateEndDt) {
                    let fightInfo = this._getFightVo(playerInfo.playerId, playerServerData.fightTargetId, playerInfo.gridId, playerServerData.stateEndDt, playerServerData.isAttacker, oldContinumKillCount);
                    this._fightInfoStore.add(playerInfo.playerId, fightInfo);
                    this.dispatchEvent(GuildFortressBattleEvent.FightInfoUpdate, playerInfo.playerId);
                }
            }
        } else {
            // 检查删除
            oldFightInfo = this.getFightInfo(playerInfo.playerId);
            if (oldFightInfo) {
                // 战斗结束，删除战斗数据
                this._fightInfoStore.remove(playerInfo.playerId);
                this.dispatchEvent(GuildFortressBattleEvent.FightInfoUpdate, playerInfo.playerId);
            }
        }

        if (newState == GuildFortressBattlePlayerState.Dead) {
            // 检查添加
            if (playerServerData) {
                let oldDeadInfo = this._deadInfoStore.getValue(playerInfo.playerId);
                if (oldDeadInfo?.endDt != playerServerData.stateEndDt) {
                    let deadInfo = this._getDeadVo(playerInfo.playerId, playerServerData.stateEndDt);
                    this._deadInfoStore.add(playerInfo.playerId, deadInfo);
                    this.dispatchEvent(GuildFortressBattleEvent.DeadInfoUpdate, playerInfo.playerId);
                }   
            }
        } else {
            // 检查删除
            if (this.getDeadInfo(playerInfo.playerId)) {
                // 战斗结束，删除战斗数据
                this._deadInfoStore.remove(playerInfo.playerId);
                this.dispatchEvent(GuildFortressBattleEvent.DeadInfoUpdate, playerInfo.playerId);
            }
        }

        if (stateChange) {
            // 更新建筑的战斗状态
            if (this._updateBuildState(oldGridId)) {
                this.dispatchEvent(GuildFortressBattleEvent.BuildStateUpdate, oldGridId);
            }
            let curGrid = playerInfo.gridId;
            if (this._updateBuildState(curGrid)) {
                this.dispatchEvent(GuildFortressBattleEvent.BuildStateUpdate, curGrid);
            }

            this.dispatchEvent(GuildFortressBattleEvent.PlayerStateUpdate, playerId);

            // 自动攻打
            if (playerId == this._playerId) {
                this._checkAutoFight();
            } else {
                let myGirdId = this.myPlayerInfo?.gridId;
                if (curGrid == myGirdId) {
                    this._checkAutoFight();
                }
            }
        }

        this.dispatchEvent(GuildFortressBattleEvent.PlayerInfoUpdate, playerId);

        if (playerId == this._playerId) {
            if (stateChange) {
                this.dispatchEvent(GuildFortressBattleEvent.MyPlayerStateUpdate);
                if (newState == GuildFortressBattlePlayerState.Init) {
                    // 重生后需要再次布阵，这里清下旧数据
                    this._curFormation = null;
                }
            }
            this.dispatchEvent(GuildFortressBattleEvent.MyPlayerInfoUpdate);
        }

        // 派发玩家自己被挑战和公会成员击败其他人的广播
        let myGuildInfo = this.myGuildInfo;
        if (playerInfo.guildId == myGuildInfo?.id) {
            if (playerInfo.curState == GuildFortressBattlePlayerState.Fight) {
                if (playerInfo.playerId == this._playerId) {
                    let fightInfo = this.getFightInfo(playerInfo.playerId);
                    if (fightInfo) {
                        // 玩家自己被挑战
                        if (!fightInfo.isChallenge) this._addFightShowInfo(fightInfo.targetId);
                    } else {
                        this.logError('玩家处于战斗状态，但是找不到战斗信息，无法弹出被挑战提示', playerInfo.playerId);
                    }
                }
            } else if (oldState == GuildFortressBattlePlayerState.Fight) {
                // 公会成员击败其他人，包含自己
                if (oldFightInfo) {
                    if (oldFightInfo.oldContinueKillCount < playerInfo.continueKillCount) {
                        this._addDefeatShowInfo(playerInfo.playerId, oldFightInfo.targetId);
                    }
                } else {
                    this.logError('玩家处于战斗状态，但是找不到战斗信息，无法弹出击败他人提示', playerInfo.playerId);
                }
            }
        }
    }

    private _tryUpdateBuildShowPlayerListDic(playerId: number, oldGridId: number): void {
        if (this._checkPlayerInBuild(playerId)) {
            let info = this.getPlayerInfo(playerId);
            if (info.gridId != oldGridId) this._removeBuildShowPlayer(oldGridId, playerId);
            this._addBuildShowPlayer(playerId);
        } else {
            this._removeBuildShowPlayer(oldGridId, playerId);
        }
    }

    private _updateBuildState(id: number): boolean {
        let buildInfo = this.getBuildInfo(id);
        if (buildInfo) {
            let retState = GuildFortressBattleBuildShowState.Normal;
            let gameStateInfo = GuildFortressModule.Ins.gameStateInfo;
            let passState = [
                GuildFortressState.FightWatch,
                GuildFortressState.FightProtect,
            ]
            if (buildInfo.originGuildId && passState.includes(gameStateInfo.state)) {
                retState = GuildFortressBattleBuildShowState.Protect;
            } else {
                let inFight = this._isBuildInFight(id);
                retState = inFight ? GuildFortressBattleBuildShowState.Fight : GuildFortressBattleBuildShowState.Normal;
            }
            if (buildInfo.curState != retState) {
                buildInfo.curState = retState;
                buildInfo.serverState = retState;
                return true;
            }
        }
        return false;
    }

    private _isBuildInFight(id: number): boolean {
        for (let i = 0; i < this._fightInfoStore.length; ++i) {
            let fightInfo = this._fightInfoStore.getValueByIndex(i);
            if (fightInfo.buildId == id) {
                return true;
            }
        }
        return false;
    }

    /**更新所有蝶屋的归属地块 */
    private _updateAllGuildTile(): void {
        if (!this._pathFind) return;

        this._guildTileMap = {};
        this._guildInfoStore.foreach((id, guild) => {
            this._updateGuildTile(id);
        });
        this._calculateTileColorMap();
    }

    private _calculateTileColorMap(): void {
        this._tileColorMap.clear();
        let tempGuildId: number;
        for (let guildId in this._guildTileMap) {
            tempGuildId = +guildId;
            for (let id in this._guildTileMap[guildId]) {
                this._tileColorMap.add(+id, this.getGuildColor(tempGuildId));
            }
        }
    }

    /**更新单个蝶屋的归属地块，效率低，待优化 */
    private _updateGuildTile(guildId: number): void {
        if (!this._pathFind) return;

        let allBuilds: number[] = [];
        this._buildInfoStore.foreach((id, info) => {
            this._updateGridPath(id, guildId);
            if (info.guildId == guildId) {
                allBuilds.push(id);
            }
        })

        // 先暴力计算
        let handelMap: { [key: string]: boolean } = {};
        this._guildTileMap[guildId] = {};
        let guildTileMap = this._guildTileMap[guildId];
        for (let i = 0; i < allBuilds.length; ++i) {
            let curBuildID1 = allBuilds[i];
            let buildInfo = this.getBuildInfo(curBuildID1);
            if (buildInfo) {
                for (let j = 0; j < allBuilds.length; ++j) {
                    if (i != j) {
                        if (handelMap[`${i}_${j}`]) continue;

                        let curBuildID2 = allBuilds[j];
                        let paths = this._findPath(curBuildID1, curBuildID2);
                        paths.add(curBuildID1);
                        paths.forEach((id) => {
                            if (!guildTileMap[id]) guildTileMap[id] = 0;
                            guildTileMap[id]++;
                        })
                        handelMap[`${i}_${j}`] = true;
                        handelMap[`${j}_${i}`] = true;
                    }
                }
            }
        }
    }

    /**更新玩家数据 */
    public updatePlayerInfo(s2c: AOIMemberInfo_GuildFortress_S2C): void {
        if (!s2c) return;

        let playerServerData = s2c;
        let playerInfo = this._playerInfoStore.getValue(playerServerData.playerId);
        if (!playerInfo) {
            this.logError("找不到玩家，无法更新数据", playerServerData.playerId);
            return;
        }
        let oldGridId = playerInfo.gridId;
        let oldContinumKillCount = playerInfo.continueKillCount ?? 0;
        let oldState = playerInfo.curState;
        playerInfo.gridId = this._getValidGridId(playerServerData.gridId, playerServerData.guildId);
        playerInfo.curPower = playerServerData.power;
        playerInfo.life = GuildFortressModule.Ins.fightMaxLife - (playerServerData.lifes ?? 0);
        playerInfo.continueKillCount = playerServerData.continueKillCount ?? 0;
        playerInfo.fightCap = playerServerData.fightCap ?? 0;
        playerInfo.playerAvatar = playerServerData.avatar ?? '';
        let state = this._getPlayerStateByServerData(playerServerData.state, playerServerData.stateEndDt, playerInfo.gridId, playerInfo.guildId, playerInfo.life);
        playerInfo.curState = state;
        playerInfo.serverState = state;

        this._onPlayerInfoUpdate(playerInfo.playerId, oldGridId, oldState, oldContinumKillCount, playerServerData);
    }

    /**更新格子数据 */
    public updateGridInfo(s2c: GridInfo_GuildFortress_S2C): void {
        if (!s2c) return;

        let buildServerData = s2c;
        let buildInfo = this.getBuildInfo(s2c.id);
        if (buildInfo) {
            let oldGuildId: number = buildInfo.guildId;
            let newGuildId: number = buildServerData.ownerGuildId ?? 0;
            buildInfo.guildId = newGuildId;
            buildInfo.curLife = buildServerData.hp ?? 0;
            if (newGuildId != oldGuildId) {
                if (newGuildId) {
                    // 占领方更新
                    let myGuildInfo = this.myGuildInfo;
                    if (oldGuildId) {
                        // 建筑被抢
                        if (myGuildInfo.id == oldGuildId) {
                            // 我方建筑被抢
                            let otherGuild = this.getGuildInfo(newGuildId);
                            if (otherGuild) {
                                this._addMyBuildLoseBroadcast(buildInfo, otherGuild);
                            } else {
                                this.logWarning('找不到夺取我方夺建筑的公会信息', otherGuild.id);
                            }
                        } else if (myGuildInfo.id == newGuildId) {
                            // 我方强夺其他方建筑
                            let otherGuild = this.getGuildInfo(oldGuildId);
                            if (otherGuild) {
                                this._addOtherBuildLoseBroadcast(buildInfo, otherGuild);
                            } else {
                                this.logWarning('找不到被我方夺建筑的公会信息', otherGuild.id);
                            }
                        }
                    } else {
                        // 建筑由无主变为被占领
                        if (myGuildInfo.id == newGuildId) {
                            this._addGetNoMasterBuildSuccBroadcast(buildInfo);
                        }
                    }

                    // 核心被占领广播
                    if (buildInfo.buildType == EMapGridType_GuildFortress_Enum.Core) {
                        let newGuildInfo = this.getGuildInfo(newGuildId);
                        if (newGuildInfo) {
                            this._addOccupyBuildBroadcast(buildInfo, newGuildInfo);
                        } else {
                            this.logWarning('找不到占领核心的公会信息', newGuildId);
                        }
                    }
                } else {
                    // 建筑变为无主状态
                }

                // 更新蝶屋地块
                if (oldGuildId) {
                    this._updateGuildTile(oldGuildId);
                }
                if (newGuildId) {
                    this._updateGuildTile(newGuildId);
                }
                this._calculateTileColorMap();
                // 寻路权重更新回自己蝶屋
                this._buildInfoStore.foreach((id, info) => {
                    this._updateGridPath(id);
                })
            }

            if (buildInfo.originGuildId && buildInfo.curLife <= 0) {
                // 更新公会状态
                let guildInfo = this.getGuildInfo(buildInfo.originGuildId);
                if (guildInfo.curState != GuildFortressBattleGuildState.Dead) {
                    guildInfo.curState = GuildFortressBattleGuildState.Dead;
                    guildInfo.serverState = GuildFortressBattleGuildState.Dead;
                    this.dispatchEvent(GuildFortressBattleEvent.GuildInfoUpdate, guildInfo.id);
                }
            }

            this._updateGridPath(buildInfo.buildId);

            this.dispatchEvent(GuildFortressBattleEvent.BuildInfoUpdate, buildServerData.id);
            
            if (newGuildId != oldGuildId) {
                this.dispatchEvent(GuildFortressBattleEvent.BuildGuildUpdate, buildServerData.id);
            }
        }
    }

    /**公会被淘汰 */
    public onGuildDefeatedPPush(s2c: GuildDefeatedP_GuildFortress_S2C): void {
        let guildId = s2c?.guildId;
        if (guildId) {
            let guildInfo = this.getGuildInfo(guildId);
            if (guildInfo) {
                guildInfo.killerId = s2c.killerGuildId;
                guildInfo.curState = GuildFortressBattleGuildState.Dead;
                guildInfo.serverState = GuildFortressBattleGuildState.Dead;

                // members里的玩家立即更新状态
                s2c.members?.forEach?.((id) => {
                    let playerInfo = this.getPlayerInfo(id);
                    if (playerInfo) {
                        let oldGridId = playerInfo.gridId;
                        let oldState = playerInfo.curState;
                        let oldContinueKillCount = playerInfo.continueKillCount;
                        playerInfo.gridId = -1;
                        playerInfo.curState = GuildFortressBattlePlayerState.Fail;
                        playerInfo.serverState = GuildFortressBattlePlayerState.Fail;

                        this._onPlayerInfoUpdate(id, oldGridId, oldState, oldContinueKillCount);
                    }
                })

                // 更新建筑归属信息
                s2c.gridInfos?.forEach?.((gridInfo) => {
                    this.updateGridInfo(gridInfo);
                })

                // 派发淘汰广播
                let killerGuild = this.getGuildInfo(guildInfo.killerId);
                if (killerGuild) {
                    this._addGuildFailBroadcast(killerGuild, guildInfo);
                } else {
                    this.logWarning('找不到击败者公会信息', guildInfo.killerId);
                }

                this.dispatchEvent(GuildFortressBattleEvent.GuildInfoUpdate, guildId);
            } else {
                this.logWarning('数据异常，找不到被淘汰公会的信息', guildId);
            }
        } else {
            this.logWarning('服务端数据异常，没有被淘汰公会的ID');
        }
    }

    /**保护期结束 */
    public onFightProtectEnd(): void {
        this._buildInfoStore.foreach((id, build) => {
            if (build.originGuildId) {
                if (this._updateBuildState(id)) {
                    this.dispatchEvent(GuildFortressBattleEvent.BuildStateUpdate, id);
                }
            }
        })
    }

    /**战斗结束 */
    public onFightEnd(): void {
        this._clearTimer();
    }

    /**连杀数据下推 */
    public onContinueKillBroadcastPPush(s2c: ContinueKillBroadcastP_GuildFortress_S2C): void {
        if (!s2c?.playerId) return;

        let playerInfo = this.getPlayerInfo(s2c.playerId);
        if (!playerInfo) {
            this.logError('找不到连杀玩家数据', s2c.playerId);
            return;
        }

        let myGuildInfo = this.myGuildInfo;
        if (!myGuildInfo) {
            this.logError('连杀数据下推找不到自己的公会数据', this._playerId);
            return;
        }

        if (playerInfo.guildId == myGuildInfo.id) {
            this._addContinueKillShowInfo(s2c.playerId, s2c.continueKillCount);
        }
    }

    /**终结连杀数据下推 */
    public onShutdownBroadcastPPush(s2c: ShutdownBroadcastP_GuildFortress_S2C): void {
        if (!s2c?.winnerId || !s2c.loserId) return;

        let playerInfo = this.getPlayerInfo(s2c.winnerId);
        if (!playerInfo) {
            this.logError('找不到终结连杀玩家数据', s2c.winnerId);
            return;
        }

        let myGuildInfo = this.myGuildInfo;
        if (!myGuildInfo) {
            this.logError('终结连杀数据下推找不到自己的公会数据', this._playerId);
            return;
        }

        if (playerInfo.guildId == myGuildInfo.id) {
            this._addShutDownShowInfo(s2c.winnerId, s2c.loserId);
        }
    }

    private _updateGridPath(id: number, guildId?: number): void {
        let buildInfo = this.getBuildInfo(id);
        if (buildInfo) {
            // 本公会可通行，其他公会或无主建筑不可通行
            let guildInfo: GuildFortressBattleGuildInfoVo;
            if (guildId) {
                guildInfo = this.getGuildInfo(guildId);
            } else {
                guildInfo = this.myGuildInfo;
            }
            if (buildInfo.guildId == guildInfo?.id) {
                this._updatePathWeight(buildInfo.buildId, GVGAStarPathCost.Normal);
            } else {
                this._updatePathWeight(buildInfo.buildId, GVGAStarPathCost.Obstacle);
            }
        }
    }

    private _checkAutoFight(): void {
        if (this.callFight) return;

        if (this.autoFightBuild) {
            // 自动攻击建筑
            if (this.checkCanAttackBuild(false) == AttackBuildResultType.CanAttack) {
                this.doOperate(GuildFortressBattleOperateType.AttackBuild);
            }
        }
        
        if (this.autoFightPlayer) {
            // 自动攻击玩家
            let myPlayerInfo = this.myPlayerInfo;
            if (myPlayerInfo?.curState == GuildFortressBattlePlayerState.StandBy) {
                let gridId = myPlayerInfo.gridId;
                if (gridId >= 0) {
                    let myGuildId = this.myGuildInfo?.id;
                    let buildPlayers = this.getBuildShowPlayers(gridId).filter((info) => {
                        return info.curState == GuildFortressBattlePlayerState.StandBy && info.guildId != myGuildId;
                    });
                    buildPlayers.SortBy(SortType.Upper, 'fightCap');
                    let targetPlayerId = buildPlayers.get(0)?.playerId ?? 0;
                    if (targetPlayerId) {
                        this.doOperate(GuildFortressBattleOperateType.AttackPlayer, targetPlayerId);
                    }
                }   
            }
        }
    }

    /**检查是否可以直接攻打建筑 */
    public checkCanAttackBuild(needTips = false): AttackBuildResultType {
        let myPlayerInfo = this.myPlayerInfo;
        if (myPlayerInfo?.curState != GuildFortressBattlePlayerState.StandBy) {
            needTips && PopMgr.Ins.show('当前无法攻打该建筑');
            return AttackBuildResultType.NotStandBy;
        }
        let id = myPlayerInfo.gridId;
        let buildInfo = this.getBuildInfo(id);
        let myGuildInfo = this.myGuildInfo;
        if (buildInfo && myGuildInfo) {
            // 自己公会的建筑不能打
            if (buildInfo.guildId == myGuildInfo.id) {
                needTips && PopMgr.Ins.show("无法攻打自己蝶屋的建筑");
                return AttackBuildResultType.CanAttackSelfBuild;
            }
            // 有其他玩家在的建筑不能打
            let players = this.getBuildShowPlayers(buildInfo.buildId);
            for (let i = 0; i < players.length; ++i) {
                let player = players.get(i);
                if (player.curState != GuildFortressBattlePlayerState.Move && player.guildId != myGuildInfo.id) {
                    needTips && PopMgr.Ins.show("请先击败建筑内其他蝶屋玩家");
                    return AttackBuildResultType.HaveOtherGuildPlayer;
                }
            }
            // 血量为0的建筑不能打
            if (buildInfo.curLife <= 0) return AttackBuildResultType.BuildHpZero;
            
            return AttackBuildResultType.CanAttack;
        }
        needTips && PopMgr.Ins.show("数据错误，找不到对应信息");
        return AttackBuildResultType.Abnormal;
    }

    /**更新地块权重 */
    private _updatePathWeight(index: number, weight: GVGAStarPathCost): void {
        if (!this._pathFind) return;

        let cubPos = this.getCubePos(index);
        let key = GVGAStarPathFind.getTileKey(cc.v3(cubPos.x, cubPos.y, cubPos.z));
        if (this._pathFind.tileMpa[key] != undefined) {
            this._pathFind.tileMpa[key] = weight;
        }
    }

    /**寻路 */
    private _findPath(startIndex: number, endIndex: number): List<number> {
        if (!this._pathFind) return new List<number>();

        let startPos = this.getCubePos(startIndex);
        let endPos = this.getCubePos(endIndex);
        let paths = this._pathFind.FindPath(startPos, endPos);
        let ret = new List<number>();
        paths.forEach((pos) => {
            let index = this.getIndexPos(pos.x, pos.y, pos.z);
            ret.push(index);
        })
        return ret;
    }

    /**获取建筑信息 */
    public getBuildInfo(buildId: number): GuildFortressBattleBuildInfoVo | undefined {
        return this._buildInfoStore.getValue(buildId);
    }

    /**获取蝶屋信息 */
    public getGuildInfo(guildId: number): GuildFortressBattleGuildInfoVo | undefined {
        return this._guildInfoStore.getValue(guildId);
    }

    /**获取玩家信息 */
    public getPlayerInfo(playerId: number): GuildFortressBattlePlayerInfoVo | undefined {
        return this._playerInfoStore.getValue(playerId);
    }

    /**获取玩家移动信息 */
    public getMoveInfo(playerId: number): GuildFortressBattlePlayerMoveInfoVo | undefined {
        return this._moveInfoStore.getValue(playerId);
    }

    /**获取玩家战斗信息 */
    public getFightInfo(playerId: number): GuildFortressBattlePlayeFightInfoVo | undefined {
        return this._fightInfoStore.getValue(playerId);
    }

    /**获取玩家死亡信息 */
    public getDeadInfo(playerId: number): GuildFortressBattlePlayeDeadInfoVo | undefined {
        return this._deadInfoStore.getValue(playerId);
    }

    /**获取对应格子的所有移动信息 */
    public getMoveInfoByGrid(girdId: number): List<GuildFortressBattlePlayerMoveInfoVo> {
        let ret = new List<GuildFortressBattlePlayerMoveInfoVo>();
        this._moveInfoStore.foreach((id, info) => {
            if (info.targetGridId == girdId) ret.push(info);
        })
        return ret;
    }

    /**获取建筑内所有要展示的玩家信息 */
    public getBuildShowPlayers(buildId: number): List<GuildFortressBattlePlayerInfoVo> {
        let ret = new List<GuildFortressBattlePlayerInfoVo>();
        let playersDic = this._buildShowPlayerListDic.getValue(buildId);
        playersDic?.foreach((id) => {
            ret.push(this.getPlayerInfo(id));
        })
        return ret;
    }

    /**获取所有其他盟玩家向本盟建筑行军的移动信息 */
    public getAttactMoveInfos(): List<GuildFortressBattlePlayerMoveInfoVo> {
        let ret = new List<GuildFortressBattlePlayerMoveInfoVo>();
        let myGuild = this.myGuildInfo;
        this._moveInfoStore.foreach((playerId, info) => {
            let player = this.getPlayerInfo(info.playerId);
            if (player?.guildId && player.guildId != myGuild?.id) {
                let buildInfo = this.getBuildInfo(info.targetGridId);
                if (buildInfo?.guildId && buildInfo.guildId == myGuild?.id) {
                    ret.push(info);
                }
            }
        })
        return ret;
    }

    /**获取两点之间移动消耗的总时长 */
    public getMoveCostTime(startGird: number, endGird: number): number {
        if (startGird < 0 || endGird < 0) return 0;

        let psths = this._findPath(startGird, endGird);
        let pathLen = psths.length;
        return GuildFortressModule.Ins.oneGirdMoveCostTime * pathLen;
    }

    /**index转cube坐标 */
    public getCubePos(index: number): cc.Vec3 {
        if (!this._mapVo) return new cc.Vec3(-1, -1, -1);

        let cubePos = this._index2CubeMap[index];
        if (!cubePos) {
            let [col, row] = GuildFortressMapUtil.index2Offset(index, this._mapVo.width, this._mapVo.height);
            let [q, r, s] = GuildFortressMapUtil.offset2CubeCoordinateFlat(col, row);
            cubePos = new cc.Vec3(q, r, s);
            this._index2CubeMap[index] = cubePos;
        }
        return cubePos.clone();
    }

    /**cube转index坐标 */
    public getIndexPos(q: number, r: number, s: number): number {
        if (!this._mapVo) return -1;

        let key = this._getTileKey(q, r, s);
        let indexPos = this._cube2IndexMap[key];
        if (indexPos == undefined) {
            let [col, row] = GuildFortressMapUtil.cube2OffsetCoordinateFlat(q, r, s);
            indexPos = GuildFortressMapUtil.offset2Index(col, row, this._mapVo.width, this._mapVo.height);
            this._cube2IndexMap[key] = indexPos;
        }
        return indexPos;
    }

    private _getTileKey(q: number, r: number, s: number): string {
        return `${q}_${r}_${s}`;
    }

    /**获取玩家向目的地移动的剩余时间 */
    public getSurplusMoveTime(playerId: number): number {
        let moveInfo = this.getMoveInfo(playerId);
        if (moveInfo?.endDt) {
            return GuildFortressUtil.getSurplusTime(moveInfo.endDt);
        }
        return 0;
    }

    /**检查是否可加速行军 */
    public checkCanSpeedUp(needTips = false): boolean {
        let myInfo = this.myPlayerInfo;
        if (!myInfo) return false;

        let protectTime = GuildFortressModule.Ins.speedUpProtectTime;
        let leftTime = this.getSurplusMoveTime(myInfo.playerId);
        if (leftTime > protectTime) {
            let myMoveInfo = this.myMoveInfo;
            let cdLeftTime = GuildFortressUtil.getSurplusTime(myMoveInfo.speedUpCdEndDt);
            if (cdLeftTime > 0) {
                needTips && PopMgr.Ins.show('操作太频繁，请稍等片刻');
            } else {
                return true;
            }
        } else {
            needTips && PopMgr.Ins.show(`当前行军时间小于${protectTime}秒，无法加速`);
        }

        return false;
    }

    /**获取地块颜色 */
    public getTileColor(index: number): cc.Color | undefined {
        return this._tileColorMap.getValue(index);
    }

    /**获取蝶屋代表色 */
    public getGuildColor(guildId: number): cc.Color | undefined {
        let guild = this.getGuildInfo(guildId);
        if (guild?.colorId != undefined) {
            return this._colors[guild.colorId];
        }
        return undefined;
    }

    /**获取地图中所有可展示的移动信息 */
    public getAllShowMoveInfo(): List<GuildFortressBattlePlayerMoveInfoVo> {
        return this._moveInfoStore.getValues();
    }

    /**强制更新建筑血量 */
    public forceUpdateBuildHp(id: number): void {
        if (!id) return;

        let buildInfo = this.getBuildInfo(id);
        if (!buildInfo) return;

        let myGuildInfo = this.myGuildInfo;
        if (!myGuildInfo) return;

        // 建筑血量实时更新，归属在战斗结束后更新
        // 这里多个自己蝶屋的玩家同时打，最后一滴血时也可发起战斗，但实际已被占领，后端返回错误码
        // 这里特殊处理下，立即更新血量，保证自动攻击建筑可以停止，否则会不停调接口攻击建筑
        if (buildInfo.guildId != myGuildInfo.id) {
            buildInfo.curLife = 0;
        }
    }

    private readonly OpenFormationSource = 'guildFortressPreviewFormation';
    /**打开布阵界面 */
    public openFormationView(): void {
        let myInfo = this.myPlayerInfo;
        if (myInfo?.curState == GuildFortressBattlePlayerState.Init) {
            // 布阵
            let param: ICommonMainTeamFormationViewData = {
                confirmCb: (formation) => {
                    this.doOperate(GuildFortressBattleOperateType.Formation, formation);
                    return true;
                }
            }
            UIMgr.Ins.open(CommonMainTeamFormationView, UILayerType.View, param);
        } else {
            // 查看阵容信息
            let param: ICommonSimpleFormationViewData = {
                heroList: HeroModule.Ins.heroList.getArray(),
                sortHeroList: true,
                getUuid2PosMap: () => {
                    let uuid2PosMap: { [uuid: string]: number } = {};
                    let formation = this.curFormation;
                    formation.foreach((pos, uuid) => {
                        uuid2PosMap[uuid] = pos;
                    });
                    return uuid2PosMap;
                },
                justPreview: true,
                openSource: this.OpenFormationSource,
            }
            UIMgr.Ins.open(CommonSimpleFormationView, UILayerType.View, param);
        }
    }


    public readonly SpeedUpCheckSource = 'guildFortressSpeedUp';
    /**战场操作 */
    public doOperate(type: GuildFortressBattleOperateType, param?: any): void {
        let gameStateInfo = GuildFortressModule.Ins.gameStateInfo;
        if (gameStateInfo.state == GuildFortressState.FightWatch) {
            PopMgr.Ins.show('比赛未开始');
            return;
        }

        let myPlayerInfo = this.myPlayerInfo;
        if (!myPlayerInfo) {
            if (!GuildFortressModule.Ins.isPlayerRegister) {
                PopMgr.Ins.show('您未参与本次比赛');
            }
            return;
        }

        let myGuildInfo = this.myGuildInfo;
        if (myGuildInfo?.curState == GuildFortressBattleGuildState.Dead) {
            PopMgr.Ins.show('您的蝶屋已被淘汰');
            return;
        }

        if (myPlayerInfo.curState == GuildFortressBattlePlayerState.Init && type != GuildFortressBattleOperateType.Formation) {
            PopMgr.Ins.show('请先设置出战阵容');
            this.openFormationView();
            return;
        }

        switch (type) {
            case GuildFortressBattleOperateType.SpeedUp:
                if (this.checkCanSpeedUp(true)) {
                    let info = UserCacheMgr.Ins.getTodayData(this.SpeedUpCheckSource) as { isSkip: boolean };
                    if (info && info.isSkip) {
                        if (EntityDataLoader.Ins.checkEnough(GuildFortressModule.Ins.speedUpCost, true)) {
                            GuildFortressProxy.Ins.MoveSpeedUpRequest();
                        }
                        return;
                    }
                    UIMgr.Ins.open(GuildFortressSpeedUpView, UILayerType.View);
                }
                break;
            case GuildFortressBattleOperateType.AttackBuild:
                if (this.checkCanAttackBuild(true) == AttackBuildResultType.CanAttack) {
                    GuildFortressProxy.Ins.FightRequest({ targetId: 0 }, [myPlayerInfo.gridId]);
                    this.callFight = true;
                    this._callFightTime = TimerManager.Ins.getServerTime();
                }
                break;
            case GuildFortressBattleOperateType.AttackPlayer:
                if (myPlayerInfo.curState == GuildFortressBattlePlayerState.StandBy) {
                    let targetPlayerId: number = param;
                    let targetPlayerInfo = this.getPlayerInfo(targetPlayerId);
                    if (targetPlayerInfo?.gridId == myPlayerInfo.gridId) {
                        if (targetPlayerInfo.curState == GuildFortressBattlePlayerState.StandBy) {
                            GuildFortressProxy.Ins.FightRequest({ targetId: targetPlayerId });
                            this.callFight = true;
                            this._callFightTime = TimerManager.Ins.getServerTime();
                        }
                    } else {
                        PopMgr.Ins.show("不在同一建筑，无法攻打");
                    }
                } else {
                    PopMgr.Ins.show("当前无法进攻该玩家");
                }
                break;
            case GuildFortressBattleOperateType.Suicide:
                let suicidePassState = [
                    GuildFortressBattlePlayerState.StandBy,
                ];
                if (suicidePassState.includes(myPlayerInfo.curState)) {
                    GuildFortressProxy.Ins.SuicideRequest();
                } else {
                    PopMgr.Ins.show("当前无法修整");
                }
                break;
            case GuildFortressBattleOperateType.Move:
                let movePassState = [
                    GuildFortressBattlePlayerState.StandBy,
                ];
                if (movePassState.includes(myPlayerInfo.curState)) {
                    let buildId: number = param;
                    if (myPlayerInfo.gridId == buildId) {
                        PopMgr.Ins.show('当前已经在该建筑内');
                    } else {
                        let myBuildInfo = this.getBuildInfo(myPlayerInfo.gridId);
                        let targetBuildInfo = this.getBuildInfo(buildId);
                        if (myBuildInfo.guildId == myPlayerInfo.guildId || targetBuildInfo.guildId == myPlayerInfo.guildId) {
                            let paths = GuildFortressBattleMgr.Ins._findPath(myPlayerInfo.gridId, buildId);
                            if (paths.length) {
                                GuildFortressProxy.Ins.MoveRequest({ gridIds: paths });
                            } else {
                                PopMgr.Ins.show('当前无法到达该建筑');
                            }
                        } else {
                            PopMgr.Ins.show('起始点和目标点至少需要有一个是本方势力才可行军');
                        }
                    }
                } else {
                    PopMgr.Ins.show('当前无法行军');
                }
                break;
            case GuildFortressBattleOperateType.Formation:
                if (myPlayerInfo.curState == GuildFortressBattlePlayerState.Init) {
                    let formation: Dictionary<number,string> = param;
                    GuildFortressProxy.Ins.RecoverNLockTeamRequest({ formation: formation });
                } else {
                    PopMgr.Ins.show('当前无法布阵');
                }
                break;
            case GuildFortressBattleOperateType.RebornRightNow:
                if (myPlayerInfo.curState == GuildFortressBattlePlayerState.Dead) {
                    let costs = GuildFortressModule.Ins.rebornCost;
                    if (EntityDataLoader.Ins.checkEnough(costs, true)) {
                        GuildFortressProxy.Ins.RecoverNowRequest();
                    }
                } else {
                    PopMgr.Ins.show('当前不在死亡状态');
                }
                break;

            default:
                PopMgr.Ins.show('未定义操作');
        }
    }
}