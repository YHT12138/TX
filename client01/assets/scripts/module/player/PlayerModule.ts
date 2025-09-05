/**
 * @description:
 * @author: Zeros
 */

import { AgentConfig, HostType } from "../../AgentConfig";
import { ConstLO } from "../../config/ConstLO";
import { HeroHandbookLO } from "../../config/HeroHandbookLO";
import { HeroLO } from "../../config/HeroLO";
import { NameLO } from "../../config/NameLO";
import { PlayerLevelUpgradeLO } from "../../config/PlayerLevelUpgradeLO";
import { AgentMgr } from "../../core/agent/AgentMgr";
import { PerformType } from "../../core/constant/ClientEnum";
import { GameHttp } from "../../core/http/GameHttp";
import { GameMgr } from "../../core/manager/GameMgr";
import { TimerManager } from "../../core/manager/TimerManager";
import { UIMgr } from "../../core/manager/UIMgr";
import { NumberUtils } from "../../core/map/egretGeom/NumberUtils";
import { PopMgr } from "../../core/popMessage/PopMgr";
import { ReportType } from "../../core/utils/enum/ReportTypeEnum";
import { MsgUtils } from "../../core/utils/MsgUtils";
import { SDKMgr } from "../../core/utils/SDKMgr";
import { CmdType } from "../../core/utils/sdks/SdkInterface";
import { UnlockMgr, UnlockMgrLockType } from "../../core/utils/UnlockMgr";
import { Dictionary } from "../../extension/basecore/Dictionary";
import { List } from "../../extension/basecore/List";
import { MVCRegister } from "../../extension/basecore/MVCRegister";
import { RefClass } from "../../extension/basecore/RefDecorator";
import { HttpMgr } from "../../extension/http/HttpMgr";
import { BaseModule } from "../../extension/module/BaseModule";
import { TimeMgr } from "../../extension/time/TimeMgr";
import { UILayerType } from "../../extension/view/types/UILayerType";
import { EActivityType_Activity_Enum } from "../../proxy/proto/ActivityProto";
import { MODULE_Common_Enum, UnlockType_Common_Enum } from "../../proxy/proto/CommonProto";
import { BaseInfo_GameDef_S2C } from "../../proxy/proto/GameDefProto";
import { GetBindPhoneCheckInfoR_PlayerInfo_S2C, GetBindPhoneCheckInfo_PlayerInfo_C2S, GetPublicPlayerDetailInfoR_PlayerInfo_S2C, LevelUpRewardP_PlayerInfo_S2C, PlayerInfo_PlayerInfo_S2C, PlayerVip_PlayerInfo_S2C, PublicPlayerInfo_PlayerInfo_S2C, SureBindPhoneSuccess_PlayerInfo_C2S } from "../../proxy/proto/PlayerInfoProto";
import { PlayerInfoProxy } from "../../proxy/proxy/PlayerInfoProxy";
import { CommonModule } from "../common/CommonModule";
import { OnRewardGetOrderType } from "../common/types/OnRewardGetOrderType";
import { OrderCommendType } from "../common/types/OrderCommendType";
import { CommonEffectUtils } from "../common/utils/CommonEffectUtils";
import { PlayerLevelUpPanel } from "../common/view/PlayerLevelUpPanel";
import { HeroModule } from "../hero/HeroModule";
import { NoticeMgr } from "../notice/NoticeMgr";
import { NoticeType } from "../notice/NoticeType";
import { PlayerVipVO } from "../recharge/vos/PlayerVipVO";
import { PlayerModuleEventType } from "./types/PlayerModuleEventType";

@RefClass
@MVCRegister
export class PlayerModule extends BaseModule<PlayerModuleEventType> {

    private static m_Ins: PlayerModule;
    public static get Ins(): PlayerModule {
        if (this.m_Ins == null) {
            this.m_Ins = new PlayerModule();
        }

        return this.m_Ins;
    }

    private _publicPlayerData: Map<string, {
        info: PublicPlayerInfo_PlayerInfo_S2C,
        lastGetDataDt: number,
        dt: number
    }> = new Map()
    private _publicPlayerDtailData: Map<string, {
        info: GetPublicPlayerDetailInfoR_PlayerInfo_S2C,
        lastGetDataDt: number,
        dt: number
    }> = new Map()


    public curAvatarHashHero = ""
    public curAvatarHashSummoner = ""
    public curAvatarHashHeroSkin = ""

    private constructor() {
        super();
    }

    private _playerInfo: PlayerInfo_PlayerInfo_S2C;

    // 不应该给外部设置玩家数据
    // public set playerInfo(info: PlayerInfo_PlayerInfo_S2C) {
    //     this._playerInfo = info;
    // }
    private _temLevelUpReward: LevelUpRewardP_PlayerInfo_S2C = undefined
    public allowShowLevelUpPanel = false

    public get playerInfo(): PlayerInfo_PlayerInfo_S2C {
        return this._playerInfo;
    }

    private _playerVip: PlayerVipVO = new PlayerVipVO();

    public set playerVip(playerVip: PlayerVipVO) {
        this._playerVip = playerVip;
    }

    public get playerVip(): PlayerVipVO {
        return this._playerVip;
    }


    public get publicPlayerData() {
        return this._publicPlayerData
    }

    //手机绑定
    private _hasBindPhone = false
    get hasBindPhone() {
        return this._hasBindPhone
    }
    set hasBindPhone(v) {
        this._hasBindPhone = v
        this.dispatchEvent(PlayerModuleEventType.BindPhoneStatusUpdate)
        if (SDKMgr.Ins.getPerformConfig(PerformType.BindPhoneKefu, "") != "") {
            this._checkBindPhoneQualification()
        }
    }

    private _checkBindPhoneQualificationSchel: number = 0;
    private _checkBindPhoneTime: number = 300;
    private _lasstCheckTime: number = 0;
    private _bindPhoneQConfig: any = undefined;
    private _cacheBindPhone: string = "";

    public set cacheBindPhone(v: string) {
        this._cacheBindPhone = v;
    }

    private _checkBindPhoneQualification() {

        if (this._checkBindPhoneQualificationSchel) {
            TimeMgr.Ins.remove(this._checkBindPhoneQualificationSchel);
        }
        this._checkBindPhoneQualificationSchel = 0;

        if (this._hasBindPhone && this._bindPhoneQConfig) {
            //已绑定

            if (this.hasBindPhoneQualification) {
                //有资格，未领取
                let createRoleTime = Number(this._bindPhoneQConfig['createRoleTime'] || "0");
                let payT = Number(this._bindPhoneQConfig['payT'] || "0");
                let payMoney = Number(this._bindPhoneQConfig['payMoney'] || "0");
                let payNum = Number(this._bindPhoneQConfig['payNum'] || "0");
                let onlineT = Number(this._bindPhoneQConfig['onlineT'] || "0");
                let star = Number(this._bindPhoneQConfig['star'] || "0");
                let main_line = Number(this._bindPhoneQConfig['main_line'] || "0");
                let main_arena = Number(this._bindPhoneQConfig['main_arena'] || "0");
                let canyon_lev = Number(this._bindPhoneQConfig['canyon_lev'] || "0");
                let maze_lev = Number(this._bindPhoneQConfig['maze_lev'] || "0");
                let loginDay = Number(this._bindPhoneQConfig['loginDay'] || "0");

                let c2s = new SureBindPhoneSuccess_PlayerInfo_C2S();
                c2s.createRoleDay = createRoleTime
                c2s.continueRechargeDay = payT
                c2s.tRechargeMoney = payMoney
                c2s.tRechargeN = payNum
                c2s.tOnlineTime = onlineT
                c2s.hHeroStar = star
                c2s.sectionId = main_line
                c2s.tArenaChallengeN = main_arena
                c2s.hCanyonStageId = canyon_lev
                c2s.hAbyssMazeLayer = maze_lev
                c2s.continueLoginDay = loginDay;
                c2s.bindPhoneNum = (this._cacheBindPhone == "" ? "00000000000" : this._cacheBindPhone);
                PlayerInfoProxy.Ins.SureBindPhoneSuccessRequest(c2s)
            }

            return;
        }

        let serverTime = GameMgr.Ins.serverTime();
        if (serverTime - this._lasstCheckTime > this._checkBindPhoneTime && PlayerModule.Ins.playerInfo.bindPhoneNum == "") {
            //触发检查

            let args = new Dictionary<string, string>()
            args.setValue("action", "get_rolePhoneBindApi")
            args.setValue("platform", AgentConfig.Ins.AGENT_CODE);
            args.setValue("actionType", "1"); //基本参数
            args.setValue("pt_id", AgentConfig.Ins.PtId);
            args.setValue("udid", AgentMgr.Ins.account);
            args.setValue("app_id", AgentMgr.Ins.app_id);
            args.setValue("cch_id", AgentMgr.Ins.cch_id);
            args.setValue("device_id", AgentMgr.Ins.package_id);
            args.setValue("platform", AgentMgr.Ins.platform);
            args.setValue("player_id", PlayerModule.Ins.playerInfo.playerId?.toString() || "");
            args.setValue("server_id", AgentMgr.Ins.selectServer.s_id.toString());
            args.setValue("server_name", AgentMgr.Ins.selectServer.s_name);

            GameHttp.get(HostType.GameCenter, args, (err: Error, context: string, args?: any[]) => {
                let data = JSON.parse(context)
                if (data.data) {
                    this._bindPhoneQConfig = data.data;
                    // console.log("查看数据", data.data);
                    let c2s = new GetBindPhoneCheckInfo_PlayerInfo_C2S();
                    let payT = Number(this._bindPhoneQConfig['payT'] || "0");
                    c2s.maxCheckRechargeDay = payT;
                    PlayerInfoProxy.Ins.GetBindPhoneCheckInfoRequest(c2s);
                } else {
                    this._bindPhoneQConfig = undefined;
                    console.log("获取绑定设备配置失败", data);
                }
            })
            this._lasstCheckTime = serverTime;
        }

        if (!this._checkBindPhoneQualificationSchel) {
            this._checkBindPhoneQualificationSchel = TimeMgr.Ins.callInterval(this._checkBindPhoneTime, this._checkBindPhoneQualification.bind(this));
        }
    }

    public checkBindPhoneQualificationByServerData(s2c: GetBindPhoneCheckInfoR_PlayerInfo_S2C) {

        if (!this._bindPhoneQConfig) return

        let ret = true;

        let createRoleTime = Number(this._bindPhoneQConfig['createRoleTime'] || "0");
        if (createRoleTime > 0 && s2c.createRoleDay < createRoleTime) {
            ret = false;
        }
        let payT = Number(this._bindPhoneQConfig['payT'] || "0");
        if (payT > 0 && s2c.continueRechargeDay < payT) {
            ret = false;
        }
        let payMoney = Number(this._bindPhoneQConfig['payMoney'] || "0");
        if (payMoney > 0 && s2c.tRechargeMoney < payMoney) {
            ret = false;
        }
        let payNum = Number(this._bindPhoneQConfig['payNum'] || "0");
        if (payNum > 0 && s2c.tRechargeN < payNum) {
            ret = false;
        }
        let onlineT = Number(this._bindPhoneQConfig['onlineT'] || "0");
        if (onlineT > 0 && s2c.tOnlineTime < onlineT) {
            ret = false;
        }
        let star = Number(this._bindPhoneQConfig['star'] || "0");
        if (star > 0 && s2c.hHeroStar < star) {
            ret = false;
        }
        let main_line = Number(this._bindPhoneQConfig['main_line'] || "0");
        if (main_line > 0 && s2c.sectionId < main_line) {
            ret = false;
        }
        let main_arena = Number(this._bindPhoneQConfig['main_arena'] || "0");
        if (main_arena > 0 && s2c.tArenaChallengeN < main_arena) {
            ret = false;
        }
        let canyon_lev = Number(this._bindPhoneQConfig['canyon_lev'] || "0");
        if (canyon_lev > 0 && s2c.hCanyonStageId < canyon_lev) {
            ret = false;
        }
        let maze_lev = Number(this._bindPhoneQConfig['maze_lev'] || "0");
        if (maze_lev > 0 && s2c.hAbyssMazeLayer < maze_lev) {
            ret = false;
        }

        let loginDay = Number(this._bindPhoneQConfig['loginDay'] || "0");
        if (loginDay > 0 && s2c.continueLoginDay < loginDay) {
            ret = false;
        }

        if (ret) {
            let args = new Dictionary<string, string>()
            args.setValue("action", "get_rolePhoneBindApi")
            args.setValue("platform", AgentConfig.Ins.AGENT_CODE);
            args.setValue("actionType", "2"); //基本参数
            args.setValue("pt_id", AgentConfig.Ins.PtId);
            args.setValue("udid", AgentMgr.Ins.account);
            args.setValue("app_id", AgentMgr.Ins.app_id);
            args.setValue("cch_id", AgentMgr.Ins.cch_id);
            args.setValue("device_id", AgentMgr.Ins.package_id);
            args.setValue("platform", AgentMgr.Ins.platform);
            args.setValue("player_id", PlayerModule.Ins.playerInfo.playerId?.toString() || "");
            args.setValue("server_id", AgentMgr.Ins.selectServer.s_id.toString());
            args.setValue("server_name", AgentMgr.Ins.selectServer.s_name);

            GameHttp.get(HostType.GameCenter, args, (err: Error, context: string, args?: any[]) => {
                let data = JSON.parse(context)
                if (data.ret && data.ret == "success") {
                    this.hasBindPhoneQualification = true;
                } else {
                    this.hasBindPhoneQualification = false;
                }
            })
        } else {
            this.hasBindPhoneQualification = false;
        }
    }

    //绑定资格
    private _hasBindPhoneQualification: boolean = false;
    get hasBindPhoneQualification() {
        return this._hasBindPhoneQualification && this.playerInfo.bindPhoneNum == ""
    }
    set hasBindPhoneQualification(v) {
        if (this._hasBindPhoneQualification != v) {
            this._hasBindPhoneQualification = v
            NoticeMgr.Ins.updateNotice(NoticeType.BindPhone1)
            this.dispatchEvent(PlayerModuleEventType.BindPhoneQualificationUpdate)
            this._checkBindPhoneQualification()
        }
    }

    private _checkBindPhoneQulificationRedNode() {
        return !this._hasBindPhone && this.hasBindPhoneQualification;
    }

    //
    /**主动请求玩家信息，等级和经验都以这里为准 */
    public onRequestPlayerInfo(playerInfo: PlayerInfo_PlayerInfo_S2C): void {
        this._updatePlayerInfo(playerInfo);

        if (SDKMgr.Ins.getPerformConfig(PerformType.ForUseWxAvatar, false)) {
            SDKMgr.Ins.sdk.cmd({
                type: CmdType.GetUserInfo,
            }, (ret: any) => {
                if (ret) {
                    let avatar = JSON.parse(ConstLO.get("DefaultAvatar").constValue)[0]
                    if (ret.avatarUrl) {
                        if (this._playerInfo.avatar.indexOf("http") >= 0) {
                            //微信头像 不一样改
                            if (ret.avatarUrl != this._playerInfo.avatar)
                                PlayerInfoProxy.Ins.ChangeAvatarRequest({
                                    avatar: ret.avatarUrl || "",
                                }, [])
                        } else {
                            //自家头像 是默认头像改
                            if (this._playerInfo.avatar == avatar)
                                PlayerInfoProxy.Ins.ChangeAvatarRequest({
                                    avatar: ret.avatarUrl || "",
                                }, [])
                        }
                    }
                } else {
                    // PopMgr.Ins.show(`玩家未授权获取微信头像`)
                }
            })
        }
    }

    /**玩家信息下推，这里不更新等级和经验 */
    public onPlayerInfoPush(playerInfo: PlayerInfo_PlayerInfo_S2C): void {
        this._updatePlayerInfo(playerInfo);
    }

    private _updatePlayerInfo(playerInfo: PlayerInfo_PlayerInfo_S2C): void {
        let oldFight = this._playerInfo?.fightCap ?? 0;
        if (this._playerInfo) {
            //为保证经验入库和升级同步 这两个字段由客户端自己维护
            playerInfo.exp = this._playerInfo.exp
            playerInfo.level = this._playerInfo.level
        }
        let oldName = this.playerInfo?.name
        this._playerInfo = playerInfo;
        PlayerModule.Ins.dispatchEvent(PlayerModuleEventType.PlayerInfoUpdate);
        let needSaveOpenContextData = false
        if (oldFight > 0 && oldFight != playerInfo.fightCap) {
            CommonEffectUtils.playFightUpEffect(playerInfo.fightCap - oldFight, playerInfo.fightCap);
            PlayerModule.Ins.dispatchEvent(PlayerModuleEventType.PlayerFightUpdate);
            needSaveOpenContextData = true
        }
        if (oldName && oldName != this._playerInfo.name) {
            SDKMgr.Ins.nodeRecord(ReportType.RoleRename, oldName);
            needSaveOpenContextData = true
        }
        if (needSaveOpenContextData) {
            SDKMgr.Ins.SaveOpenContextData(oldName)
        }
    }


    onGetExp(exp: number) {
        if (this._playerInfo) {
            let config = PlayerLevelUpgradeLO.store
            this._playerInfo.exp += exp
            //此处代码基于配置表是按等级排布的 否则需要多次循环
            let oldLevel = this._playerInfo.level
            config.foreach((key, value) => {
                if (value.level == this._playerInfo.level) {
                    if (this._playerInfo.exp >= value.exp) {
                        this._playerInfo.level = value.level + 1
                        this._playerInfo.exp -= value.exp
                    }
                }
            })
            if (oldLevel < this._playerInfo.level) {
                UnlockMgr.Ins.clearCacheByType([UnlockType_Common_Enum.Level, UnlockType_Common_Enum.VipLevel, UnlockType_Common_Enum.LevelAndVipLevel, UnlockType_Common_Enum.LevelOrVipLevel, UnlockType_Common_Enum.LevelAndServerOpenDay]);
                UnlockMgr.Ins.onRelateDataUpdate(UnlockMgrLockType.PlayerLevel)
                this.dispatchEvent(PlayerModuleEventType.LevelUp);
                this.checkBlockPay()
            }
            this.dispatchEvent(PlayerModuleEventType.ExpUpdate);
        }
    }

    /**屏蔽支付 */
    checkBlockPay() {
        let needData = {
            type: CmdType.CheckRecharge,
            data: {
                sid: AgentMgr.Ins.selectServer?.area || 0,
                s_name: AgentMgr.Ins.selectServer?.s_name || "",
                role_id: this.playerInfo?.playerId || 0,
                role_name: this.playerInfo?.name || "",
                role_fightCap: this.playerInfo?.fightCap || 0,
                role_level: this.playerInfo?.level || 0,
                vip_level: PlayerModule.Ins.playerVip?.vipLevel || 0,
            }
        }
        SDKMgr.Ins.sdk.cmd(needData)
    }

    public getPlayerDataKey(playerId: number, moduleId = 0): string {
        return `${playerId}_${moduleId}`;
    }

    public getPublicPlayerData(playerId: number, moduleId = 0, cacheTime = 60, ...args: any[]) {
        let key = this.getPlayerDataKey(playerId, moduleId);
        let info = this._publicPlayerData.get(key);
        let serverTime = TimerManager.Ins.getServerTime()
        if (info && info.dt) {
            if (info.dt + cacheTime >= serverTime) {
                PlayerModule.Ins.dispatchEvent(PlayerModuleEventType.onPublicPlayerInfoR, info.info, ...args)
                return info.info
            }
        }

        if (info && info.lastGetDataDt) {
            if (serverTime - info.lastGetDataDt <= 1) {
                //1s内的重复请求
                return
            }
        }
        args.unshift(moduleId);
        PlayerInfoProxy.Ins.GetPublicPlayerRequest({ playerId: playerId, moduleId: moduleId }, args)


        if (info) {
            info.lastGetDataDt = serverTime
        } else {
            this._publicPlayerData.set(key, {
                info: undefined,
                lastGetDataDt: serverTime,
                dt: 0
            })
        }
    }

    public onPublicPlayerInfoR(info: PublicPlayerInfo_PlayerInfo_S2C, args: any[]) {
        if (info.baseInfo?.playerId) {
            let moduleId = args.shift();
            let key = this.getPlayerDataKey(info.baseInfo?.playerId, moduleId);
            let value = this._publicPlayerData.get(key);
            if (value) {
                value.info = info
                value.dt = TimerManager.Ins.getServerTime()
            } else {
                this._publicPlayerData.set(key, {
                    info: info,
                    lastGetDataDt: 0,
                    dt: TimerManager.Ins.getServerTime()
                })
            }
        }
        PlayerModule.Ins.dispatchEvent(PlayerModuleEventType.onPublicPlayerInfoR, info, ...args)
    }


    public getPublicPlayerDetailData(playerId: number, moduleId = 0, cacheTime = 60, ...args: any[]) {
        let key = this.getPlayerDataKey(playerId, moduleId);
        let info = this._publicPlayerDtailData.get(key);
        let serverTime = TimerManager.Ins.getServerTime()
        if (info && info.dt) {
            if (info.dt + cacheTime >= serverTime) {
                PlayerModule.Ins.dispatchEvent(PlayerModuleEventType.onGetPublicPlayerDetailInfoR, info.info, ...args)
                return info.info
            }
        }

        if (info && info.lastGetDataDt) {
            if (serverTime - info.lastGetDataDt <= 1) {
                //1s内的重复请求
                return
            }
        }

        args.unshift(moduleId);
        args.unshift(playerId);
        PlayerInfoProxy.Ins.GetPublicPlayerDetailInfoRequest({ playerId: playerId, moduleId: moduleId }, args)


        if (info) {
            info.lastGetDataDt = serverTime
        } else {
            this._publicPlayerDtailData.set(key, {
                info: undefined,
                lastGetDataDt: serverTime,
                dt: 0
            })
        }
    }

    public onPublicPlayerDetailInfoR(info: GetPublicPlayerDetailInfoR_PlayerInfo_S2C, args: any[]) {
        let playerId = args.shift();
        let moduleId = args.shift();
        let key = this.getPlayerDataKey(playerId, moduleId);
        let value = this._publicPlayerDtailData.get(key);
        if (value) {
            value.info = info
            value.dt = TimerManager.Ins.getServerTime()
        } else {
            this._publicPlayerDtailData.set(key, {
                info: info,
                lastGetDataDt: 0,
                dt: TimerManager.Ins.getServerTime()
            })
        }

        PlayerModule.Ins.dispatchEvent(PlayerModuleEventType.onGetPublicPlayerDetailInfoR, info, ...args)
    }

    /**
     * @description: 根据玩家Id和模块id获取对应模块的数据
     * @param {number} playerId 玩家Id
     * @param {MODULE_Common_Enum} moduleId 要获取的子模块的id
     * @param {MODULE_Common_Enum} teamId 要获取的队伍类型 默认0
     */
    public getPlayerDetailByModule(playerId: number, moduleId: MODULE_Common_Enum, teamId: MODULE_Common_Enum = 0): any {
        let key = this.getPlayerDataKey(playerId, teamId)
        let info = this._publicPlayerDtailData.get(key)
        if (info) {
            switch (moduleId) {
                case MODULE_Common_Enum.HeroArtifact:
                    return info.info.detailInfo.heroArtifactList

            }
        } else {
            return null
        }
    }



    public updateVipInfo(vipInfo: PlayerVip_PlayerInfo_S2C) {
        let oldLevel = this.playerVip.vipLevel;
        this.playerVip.update(vipInfo);
        this.dispatchEvent(PlayerModuleEventType.VipExpUpdate)
        if (oldLevel != this.playerVip.vipLevel) {
            this.dispatchEvent(PlayerModuleEventType.VipLevelUpdate)
        }

    }

    public onMultiBasePlayerInfosRResponse(s2c: List<BaseInfo_GameDef_S2C>, args: any[]) {
        if (s2c) {
            s2c.forEach(e => {
                if (e.playerId) {
                    let key = this.getPlayerDataKey(e.playerId);
                    let value = this._publicPlayerData.get(key)
                    if (value) {
                        value.info.baseInfo = e
                        value.dt = TimerManager.Ins.getServerTime()
                    } else {
                        this._publicPlayerData.set(key, {
                            info: { baseInfo: e, heroList: new List() },
                            lastGetDataDt: 0,
                            dt: TimerManager.Ins.getServerTime()
                        })
                    }
                }
            })
        }
        PlayerModule.Ins.dispatchEvent(PlayerModuleEventType.onMutilPublicPlayerInfoR, s2c, ...args)
    }
    public getRandomName(): string {
        let config = NameLO.store.getValues()
        let pre = []
        let next = []
        config.forEach(e => {
            e.adjective && pre.push(e.adjective)
            e.noun && next.push(e.noun)
        })
        let index1 = Math.floor(Math.random() * pre.length)
        let index2 = Math.floor(Math.random() * next.length)
        return pre[index1] + next[index2]
    }

    public checkTextVaild(text: string, cb: Function, type = PerformType.CheckTextValid, tips = "输入内容不合法") {
        if (!HttpMgr.Ins.checkStrHasEmoji(text, true)) {
            MsgUtils.Ins.addMidMsg(i18n("不能包含特殊字符"));
            return
        }
        if (SDKMgr.Ins.getPerformConfig(type, 0) && text) {
            SDKMgr.Ins.sdk.cmd({
                "type": "CheckTextVaild",
                "text": text,
            }, function (res: any) {
                if (res.vaild) {
                    cb && cb();
                } else {
                    PopMgr.Ins.addMidMsg(i18n(tips));
                }
            })
        } else {
            cb && cb();
        }
    };


    public getSelfFashionModel() {
        return "hero_113_01";
    }


    onLevelUpRewardPush(source: any, args: [LevelUpRewardP_PlayerInfo_S2C]) {
        let s2c: LevelUpRewardP_PlayerInfo_S2C = args[0];
        // 这里只保存奖励数据，等真正升级时再展示界面
        this._temLevelUpReward = s2c;
        this.allowShowLevelUpPanel = false
        return
    }

    // private _onLevelUp(): void {
    //     CommonModule.Ins.callOrderCommend(OrderCommendType.OnRewardGet, 0, undefined, true)
    // }

    private needShowLevelUpPanel() {
        return this._temLevelUpReward && this.allowShowLevelUpPanel
    }
    private showLevelUpPanel() {
        // 有奖励的情况下才弹出升级界面，逻辑成立的前提是服务端先推送等级奖励，后推送要进背包的经验数据
        if (this._temLevelUpReward) {
            CommonModule.Ins.updateWaitShowModuleByType([UnlockType_Common_Enum.Level, UnlockType_Common_Enum.LevelOrVipLevel,
            UnlockType_Common_Enum.LevelAndVipLevel, UnlockType_Common_Enum.LevelAndServerOpenDay, UnlockType_Common_Enum.LevelAndGuildLevelAndServerOpenDay,
            UnlockType_Common_Enum.LevelAndGuildLevel]);
            UIMgr.Ins.open(PlayerLevelUpPanel, UILayerType.View, { s2c: this._temLevelUpReward });
            this._temLevelUpReward = undefined;
            this.allowShowLevelUpPanel = false
        }
    }

    public isRobot(playerId: number) {
        return playerId < 100000
    }

    onLoad(): void {
        UnlockMgr.Ins.registerGetKeyFunc(UnlockMgrLockType.PlayerLevel, this.getPlayerLevel, this)
        UnlockMgr.Ins.registerGetKeyFunc(UnlockMgrLockType.VipLevel, this.getPlayerVipLevel, this)
    }

    getPlayerLevel() {
        return this._playerInfo?.level || 0;
    }
    getPlayerVipLevel() {
        return this.playerVip?.vipLevel || 0
    }

    onEnterGame() {
        PlayerModule.Ins.addListener(PlayerModuleEventType.LevelUpRewardPush, this.onLevelUpRewardPush, this)
        // PlayerModule.Ins.addListener(PlayerModuleEventType.LevelUp, this._onLevelUp, this)
        CommonModule.Ins.addOrderCommend(OrderCommendType.OnRewardGet, {
            order: OnRewardGetOrderType.LevelUp,
            judgeFunc: this.needShowLevelUpPanel,
            judgeFuncThisObj: this,
            commendFunc: this.showLevelUpPanel,
            commendFuncThisObj: this
        })

        if (SDKMgr.Ins.getPerformConfig(PerformType.BindPhone, 0)) {
            let args = new Dictionary<string, string>()
            let loginExt = AgentMgr.Ins.loginExtData
            let app_id = loginExt.app_id
            let cch_id = loginExt.cch_id
            let openid = AgentMgr.Ins.account
            args.setValue("action", "mobile_api")
            args.setValue("app_id", app_id)
            args.setValue("cch_id", cch_id)
            args.setValue("openid", openid)
            GameHttp.get(HostType.Center, args, (err: Error, context: string, args?: any[]) => {
                let data = JSON.parse(context)
                if (data.code == 200) {
                    PlayerModule.Ins.hasBindPhone = !!data.data.bind
                } else {
                    console.log("获取绑定状态失败:" + data.code + " " + data.msg)
                    this.hasBindPhone = false
                }
            })
        }

        if (SDKMgr.Ins.getPerformConfig(PerformType.BindPhoneBySdk, false)) {
            PlayerModule.Ins.hasBindPhone = false
            SDKMgr.Ins.sdk.cmd({
                type: CmdType.BindPhoneBySdk,
                subType: "check"
            }, (ret: any) => {
                if (ret) {
                    PlayerModule.Ins.hasBindPhone = !!ret.bindPhone
                } else {
                    console.log("获取绑定状态失败:" + ret.code + " " + ret.msg)
                    PlayerModule.Ins.hasBindPhone = false
                }
            })
        }

        NoticeMgr.Ins.setChildType(NoticeType.HANGUP_PLAYER, [NoticeType.PLAYER_AVATAR, NoticeType.LIVE_STEAM_ENTRANCE, NoticeType.TouTiaoCollect, NoticeType.BindPhone1])
        NoticeMgr.Ins.registerCB(NoticeType.TouTiaoCollect, this._checkToutiaoCollectNotice, this)
        NoticeMgr.Ins.registerCB(NoticeType.BindPhone1, this._checkBindPhoneQulificationRedNode, this)
        NoticeMgr.Ins.updateNotice(NoticeType.TouTiaoCollect)
    };

    onExitGame() {
        this._publicPlayerData.clear()
        this._playerInfo = undefined
        this._playerVip.clear();
        PlayerModule.Ins.removeListener(PlayerModuleEventType.LevelUpRewardPush, this.onLevelUpRewardPush, this)
        // PlayerModule.Ins.removeListener(PlayerModuleEventType.LevelUp, this._onLevelUp, this)
        CommonModule.Ins.removeOrderCommend(OrderCommendType.OnRewardGet, {
            order: OnRewardGetOrderType.LevelUp,
            judgeFunc: this.needShowLevelUpPanel,
            judgeFuncThisObj: this,
            commendFunc: this.showLevelUpPanel,
            commendFuncThisObj: this
        })
        NoticeMgr.Ins.removeCB(NoticeType.TouTiaoCollect)
        NoticeMgr.Ins.removeCB(NoticeType.BindPhone1)
        this._bindPhoneQConfig = undefined;
        this._hasBindPhoneQualification = false;
    }


    private _checkToutiaoCollectNotice() {
        if (SDKMgr.Ins.getPerformConfig(PerformType.TouTiaoCollect, 0) == 1) {
            let notice = true
            SDKMgr.Ins.sdk.cmd({
                type: CmdType.Collect,
                subType: "check",
            }, (ret: any) => {
                //这个是同步的
                if (ret && ret.attention) {
                    notice = false
                }
            })
            return notice
        }
        return false
    }


    onUpdateData(): void {
        // PlayerInfoProxy.Ins.GetPlayerMoneyRequest([]);
    }

    private _updateAvatarHeroNotice() {
        let arr = []
        let config = HeroLO.store
        let heroList = HeroModule.Ins.historyHeroInfo;
        let handbookConfig = HeroHandbookLO.store
        // [[解锁品级，解锁星级]]
        let unlockConfig: number[][] = JSON.parse(ConstLO.get("HeroAvatarUnlock").constValue)
        let unlockMap = {}
        unlockConfig.forEach(e => {
            unlockMap[e[0]] = e[1]
        })
        handbookConfig.foreach((key, value) => {
            let subType = value.subType
            let c = config.find((e) => {
                return e.subType == subType && unlockMap[e.color] && e.initStar == unlockMap[e.color]
            })
            if (c) {
                let isGet = !!heroList.getValue(c.code)
                if (isGet) {
                    arr.push({
                        code: key,
                        type: 1
                    })
                }
            }
        })

        let str = ""
        arr.forEach(e => {
            str += `_${e.code}_${e.type}`
        })


        return NumberUtils.convertStringToHashCode(str)

    }

    //更新玩家当前穿戴的头像框
    public updateFrame(frameId: number | string) {
        if (frameId && frameId != '0') {
            this._playerInfo.frame = String(frameId)
        }
        else {
            this._playerInfo.frame = '';
        }
        this.dispatchEvent(PlayerModuleEventType.frameChange);

    }

}