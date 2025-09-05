/*
 * @Author: yg
 * @Date: 2023/06/25
 * @Description: 新多队伍模块
 */

import { Dictionary } from "../../extension/basecore/Dictionary";
import { MVCRegister } from "../../extension/basecore/MVCRegister";
import { RefClass } from "../../extension/basecore/RefDecorator";
import { BaseModule } from "../../extension/module/BaseModule";
import { ExchangeTeam_BattleTeam_C2S, ModuleInformation_BattleTeam_S2C } from "../../proxy/proto/BattleTeamProto";
import { MODULE_Common_Enum } from "../../proxy/proto/CommonProto";
import { Hero_GameDef_S2C, TeamInfo_GameDef_S2C } from "../../proxy/proto/GameDefProto";
import { HeroPutDownType_Hero_Enum } from "../../proxy/proto/HeroProto";
import { BattleTeamProxy } from "../../proxy/proxy/BattleTeamProxy";
import { HeroModule } from "../hero/HeroModule";
import { BattleTeamModuleEventType } from "./types/BattleTeamModuleEventType";

@RefClass
@MVCRegister
export class BattleTeamModule extends BaseModule<BattleTeamModuleEventType> {
    private static _instance: BattleTeamModule;
    public static get Ins(): BattleTeamModule {
        if (!BattleTeamModule._instance) {
            BattleTeamModule._instance = new BattleTeamModule();
        }
        return BattleTeamModule._instance;
    }

    /**主队teamId */
    public readonly MainTeamId = 0;

    /**最大队伍数量 */
    public get maxBattleFormationNum(): number {
        return 3;
    }

    /**模块id和队伍id映射表 */
    private _moduleId2TeamIdMap = new Dictionary<MODULE_Common_Enum, number>();
    /**队伍id和队伍完整信息映射表 */
    private _teamId2TeamInfoMap = new Dictionary<MODULE_Common_Enum, Dictionary<number, TeamInfo_GameDef_S2C>>();

    /**是否已请求过模块数据 */
    private _requiredModuleData: boolean;

    // 避免重复发送事件
    private _moduleId2TeamIdMapDirty = false;
    private _teamId2TeamInfoMapDirty = false;

    public constructor() {
        super();
    }

    private _clear(): void {
        this._requiredModuleData = false;
        this._moduleId2TeamIdMap.clear();
        this._teamId2TeamInfoMap.clear();
    }

    public onEnterGame(): void {
        this._getModuleData();
    }

    public onExitGame(): void {
        this._clear();
    }

    public onLoad(): void {

    }

    public onUpdateData(): void {

    }

    private _getModuleData(): void {
        // 后端不限制改接口的解锁请求，这里进游戏直接请求
        // 若等解锁后再请求，后端有解锁时初始队伍信息的推送，中间可能存在时序问题
        if (!this._requiredModuleData) {
            BattleTeamProxy.Ins.GetAllTeamsRequest([]);
            this._requiredModuleData = true;
        }
    }

    private _checkDispatch(): void {
        if (this._moduleId2TeamIdMapDirty) {
            this._moduleId2TeamIdMapDirty = false;
            this.dispatchEvent(BattleTeamModuleEventType.ModuleTeamInfoUpdate);
        }
        if (this._teamId2TeamInfoMapDirty) {
            this._teamId2TeamInfoMapDirty = false;
            this.dispatchEvent(BattleTeamModuleEventType.BattleTeamInfoUpdate);
        }
    }

    private _getTeamInfo(moduleId: MODULE_Common_Enum, teamId: number): TeamInfo_GameDef_S2C | undefined {
        let moduleTeamInfo = this._teamId2TeamInfoMap.getValue(moduleId);
        return moduleTeamInfo?.getValue(teamId);
    }

    public updateTeamInfo(moduleId: MODULE_Common_Enum, teamId: number, info: TeamInfo_GameDef_S2C, dispatchEvent = true): void {
        if (moduleId == undefined || teamId == undefined) return;

        let moduleTeamInfo = this._teamId2TeamInfoMap.getValue(moduleId);
        if (!moduleTeamInfo) {
            moduleTeamInfo = new Dictionary<number, TeamInfo_GameDef_S2C>();
            this._teamId2TeamInfoMap.add(moduleId, moduleTeamInfo);
        }
        moduleTeamInfo.add(teamId, info);
        this._teamId2TeamInfoMapDirty = true;
        if (dispatchEvent) this._checkDispatch();
    }

    public updateTeamId2TeamInfoMap(moduleId: MODULE_Common_Enum, infos: Dictionary<number, TeamInfo_GameDef_S2C>, isFull = true, dispatchEvent = true): void {
        if (isFull) {
            this._teamId2TeamInfoMap.getValue(moduleId)?.clear();
            this._teamId2TeamInfoMapDirty = true;
        }
        infos?.foreach((teamId, info) => {
            this.updateTeamInfo(moduleId, teamId, info, false);
        });
        if (dispatchEvent) this._checkDispatch();
    }

    public updateModuleTeadId(moduleId: MODULE_Common_Enum, teamId: number, dispatchEvent = true): void {
        if (moduleId && teamId != undefined) {
            this._moduleId2TeamIdMap.add(moduleId, teamId);
            this._moduleId2TeamIdMapDirty = true;
            if (dispatchEvent) this._checkDispatch();
        }
    }

    public updateModuleId2TeamIdMap(infos: Dictionary<number, number>, isFull = true): void {
        if (isFull) {
            this._moduleId2TeamIdMap.clear();
            this._moduleId2TeamIdMapDirty = true;
        }
        infos?.foreach((moduleId, teamId) => {
            this.updateModuleTeadId(moduleId, teamId, false);
        });
        this._checkDispatch();
    }

    public updateModuleTeamInfo(moduleId: MODULE_Common_Enum, info: ModuleInformation_BattleTeam_S2C, dispatchEvent = true): void {
        if (moduleId && info) {
            BattleTeamModule.Ins.updateModuleTeadId(moduleId, info.usedTeamId, dispatchEvent);
            BattleTeamModule.Ins.updateTeamId2TeamInfoMap(moduleId, info.teamInfos, false, false);
            if (dispatchEvent) this._checkDispatch();
        }
    }

    public updateModuleTeamInfoByDic(infos: Dictionary<number, ModuleInformation_BattleTeam_S2C>): void {
        infos?.foreach((moduleId, info) => {
            this.updateModuleTeamInfo(moduleId, info, false);
        });
        this._checkDispatch();
    }

    /**获取对应队伍阵上英雄和位置映射表 */
    public getUuid2BattlePosMap(moduleId: MODULE_Common_Enum, teamId: number): { [uuid: string]: number } {
        let ret: { [uuid: string]: number } = {};
        let info = this._getTeamInfo(moduleId, teamId);
        info?.heros?.foreach?.((pos, uuid) => {
            if (pos) {
                ret[uuid] = pos;
            }
        });
        return ret;
    }

    /**拿阵容具体数据 */
    public getModuleTeamList(modeleId: MODULE_Common_Enum, teamId: number): Hero_GameDef_S2C[] {
        let c: Hero_GameDef_S2C[] = [];
        let info = this._getTeamInfo(modeleId, teamId);
        info?.heros?.foreach?.((pos, uuid) => {
            if (pos) {
                let hero = HeroModule.Ins.getHero(uuid);
                if (hero) c.push(hero);
            }
        });
        return c
    }



    /**获取对应队伍上阵英雄数量 */
    public getTeamFormationHeroNum(moduleId: MODULE_Common_Enum, teamId: number): number {
        let map = this.getUuid2BattlePosMap(moduleId, teamId);
        return Object.keys(map).length;
    }

    /**获取模块所使用的队伍id */
    public getTeamId(moduleId: MODULE_Common_Enum): number {
        return this._moduleId2TeamIdMap.getValue(moduleId) ?? this.MainTeamId;
    }

    /**获取队伍战力 */
    public getTeamFightCap(moduleId: MODULE_Common_Enum, teamId: number): number {
        return this._getTeamInfo(moduleId, teamId)?.fightCap ?? 0;
    }

    /**获取队伍英雄上阵位置，未上阵返回0 */
    public getTeamHeroPos(moduleId: MODULE_Common_Enum, teamId: number, uuid: string): number {
        let heros = this._getTeamInfo(moduleId, teamId)?.heros;
        for (let i = 0; i < heros?.length; ++i) {
            let onFormationUuid = heros.getValueByIndex(i);
            if (uuid == onFormationUuid) {
                return heros.getKeyByIndex(i);
            }
        }
        return 0;
    }

    /**获取对应英雄的上阵队伍ID，未上阵则返回-1 */
    public getHeroFormationTeamId(moduleId: MODULE_Common_Enum, uuid: string): number {
        for (let i = this.MainTeamId + 1; i <= this.maxBattleFormationNum; ++i) {
            let pos = this.getTeamHeroPos(moduleId, i, uuid);
            if (pos) return i;
        }
        return -1;
    }

    /**获取在阵上的英雄信息 */
    public getOnPosHerosInfo(moduleId: MODULE_Common_Enum): Hero_GameDef_S2C[] {
        let teamId = this.getTeamId(moduleId);
        if (teamId != this.MainTeamId) {
            let result: Hero_GameDef_S2C[] = [];
            let uuid2PosMap = this.getUuid2BattlePosMap(moduleId, teamId);
            for (let mainHeroUuid in uuid2PosMap) {
                let hero = HeroModule.Ins.getHero(mainHeroUuid);
                hero && result.push(hero);
            }
            result.sort((a, b) => a.pos - b.pos);
            return result;
        } else {
            return HeroModule.Ins.getOnPosHerosInfo();
        }
    }

    /**多队伍上阵接口，这里有特殊逻辑，所有调用应该从这里发起，不要直接调用proxy的接口 */
    public putOnHero(moduleId: MODULE_Common_Enum, teamId: number, uuid: string, pos: number): void {
        BattleTeamProxy.Ins.HeroPutOnRequest({ moduleId: moduleId, teamId: teamId, heroUuid: uuid, pos: pos }, [teamId, moduleId]);
    }

    /**多队伍下阵接口，这里有特殊逻辑，所有调用应该从这里发起，不要直接调用proxy的接口 */
    public putDownHero(moduleId: MODULE_Common_Enum, teamId: number, pos: number, type: HeroPutDownType_Hero_Enum, newUuid?: string): void {
        BattleTeamProxy.Ins.HeroPutDownRequest({ moduleId: moduleId, teamId: teamId, pos: pos, type: type, newUuid: newUuid }, [teamId, moduleId]);
    }

    /**多队伍直接设置阵容接口，这里有特殊逻辑，所有调用应该从这里发起，不要直接调用proxy的接口 */
    public changePos(moduleId: MODULE_Common_Enum, teamId: number, fromPos: number, toPos: number, toTeamId: number, type?: HeroPutDownType_Hero_Enum): void {
        BattleTeamProxy.Ins.ChangePosRequest({ moduleId: moduleId, teamId: teamId, fromPos: fromPos, toPos: toPos, toTeamId: toTeamId, type: type }, [teamId, moduleId]);
    }

    /**多队伍设置模块所使用队伍接口，这里有特殊逻辑，所有调用应该从这里发起，不要直接调用proxy的接口 */
    public setBattleTeam(teamId: number, moduleId: MODULE_Common_Enum): void {
        // 后端不返回数据，这里自己处理下
        BattleTeamProxy.Ins.ModuleUseTeamRequest({ teamId: teamId, moduleId: moduleId }, [moduleId, teamId]);
    }

    /**多队伍获取队伍信息接口，这里有特殊逻辑，所有调用应该从这里发起，不要直接调用proxy的接口 */
    public getServerTeamInfo(moduleId: MODULE_Common_Enum): void {
        BattleTeamProxy.Ins.GetTeamInfoRequest({ moduleId: moduleId });
    }

    public changeTeam(s2c: ExchangeTeam_BattleTeam_C2S) {
        BattleTeamProxy.Ins.ExchangeTeamRequest(s2c, [s2c.moduleId])
    }

}