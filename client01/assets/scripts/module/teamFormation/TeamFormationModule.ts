/*
 * @Author: yg
 * @Date: 2021/09/27
 * @Description: 
 */

import { Dictionary } from "../../extension/basecore/Dictionary";
import { List } from "../../extension/basecore/List";
import { MVCRegister } from "../../extension/basecore/MVCRegister";
import { RefClass } from "../../extension/basecore/RefDecorator";
import { LogMgr } from "../../extension/log/LogMgr";
import { BaseModule } from "../../extension/module/BaseModule";
import { MODULE_Common_Enum } from "../../proxy/proto/CommonProto";
import { ChangeModuleHeroListR_ModuleTeam_S2C, ChangeModuleHeroList_ModuleTeam_C2S, ChangeModuleTeamPetR_ModuleTeam_S2C, ChangeModuleTeamPet_ModuleTeam_C2S, GetModuleTeamInfoR_ModuleTeam_S2C, GetModuleTeamInfo_ModuleTeam_C2S, HeroPutDown_ModuleTeam_C2S, Hero_ModuleTeam_S2C, ModuleHeroListP_ModuleTeam_S2C, ModuleTeam_ModuleTeam_S2C } from "../../proxy/proto/ModuleTeamProto";
import { ModuleTeamProxy } from "../../proxy/proxy/ModuleTeamProxy";
import { HeroPutDownType } from "../battleFormation/types/BattleFormationEnum";
import { HeroModule } from "../hero/HeroModule";
import { TeamFormationModuleEventType } from "./TeamFormationModuleEventType";

@RefClass
@MVCRegister
export class TeamFormationModule extends BaseModule<TeamFormationModuleEventType> {

    private static _instance: TeamFormationModule;
    public static get Ins(): TeamFormationModule {
        if (!TeamFormationModule._instance) {
            TeamFormationModule._instance = new TeamFormationModule();
        }
        return TeamFormationModule._instance;
    }

    public constructor() {
        super();
    }

    /**模块队伍信息，key：MODULE_Common_Enum */
    private _moduleTeamInfo: { [moduleId: number]: ModuleTeam_ModuleTeam_S2C } = {};
    /**是否拉取了所有模块阵容信息 */
    private _getAllFormationInfoSucc = false;
    /**默认阵容为空的模块ID */
    private _defaultEmptyModule: MODULE_Common_Enum[] = [
        MODULE_Common_Enum.ProfBossTeam1,
        MODULE_Common_Enum.ProfBossTeam2,
        MODULE_Common_Enum.ProfBossTeam3,
        MODULE_Common_Enum.ProfPagodaTeam1,
        MODULE_Common_Enum.ProfPagodaTeam2,
        MODULE_Common_Enum.ProfPagodaTeam3,
    ]

    onLoad(): void {
    }

    public onEnterGame(): void {
        this._reset();
        this.getModuleTeamInfo(0, () => {
            this._getAllFormationInfoSucc = true;
            this.dispatchEvent(TeamFormationModuleEventType.GetAllModuleTeamInfoSucc);
        });
    }

    public onExitGame(): void {
        this._reset();
    }

    onUpdateData(): void {
        // this._reset();
        // this.getModuleTeamInfo(0, () => {
        //     this._getAllFormationInfoSucc = true;
        //     this.dispatchEvent(TeamFormationModuleEventType.GetAllModuleTeamInfoSucc);
        // });
    }

    private _reset(): void {
        this._moduleTeamInfo = {};
        this._getAllFormationInfoSucc = false;
    }

    /**覆盖对应模块队伍信息 */
    private _overwriteSingleTeamInfo(info: ModuleTeam_ModuleTeam_S2C, args?: any[]): void {
        if (info) {
            let id = info.moduleId;
            this._moduleTeamInfo[id] = info;
            this.dispatchEvent(TeamFormationModuleEventType.ModuleTeamInfoUpdate, id, ...args);
        }
    }

    /**通过模块id获取本地队伍信息 */
    public getTeamInfoByModuleId(moduleId: MODULE_Common_Enum): ModuleTeam_ModuleTeam_S2C | undefined {
        if (!this._getAllFormationInfoSucc) {
            LogMgr.logError("TeamFormationModule：未成功拉取所有信息，访问失败");
            return;
        }
        if (!this._moduleTeamInfo[moduleId]) {
            // 没有数据时默认返回冒险阵容，这里成立的前提是服务端也默认使用冒险阵容
            let defaultFormation = new ModuleTeam_ModuleTeam_S2C();
            defaultFormation.heroList = new List<Hero_ModuleTeam_S2C>();
            if (!this._defaultEmptyModule.includes(moduleId)) {
                let uuid2PosMap = HeroModule.Ins.getUuid2BattlePosMap();
                for (let uuid in uuid2PosMap) {
                    defaultFormation.heroList.push({ pos: uuid2PosMap[uuid], uuid: uuid });
                }
            }
            this._moduleTeamInfo[moduleId] = defaultFormation;
            // 再拉取一次，这样即使默认冒险阵容是错的，下次再拿数据也能拿到正确的
            this.getModuleTeamInfo(moduleId);
        }
        return this._moduleTeamInfo[moduleId];
    }

    /**通过模块id获取服务端队伍信息接口，moduleId传0表示拉取全部 */
    public getModuleTeamInfo(moduleId: MODULE_Common_Enum, cb?: Function): void {
        let arg = new GetModuleTeamInfo_ModuleTeam_C2S();
        arg.moduleId = moduleId;
        ModuleTeamProxy.Ins.GetModuleTeamInfoRequest(arg, [cb]);
    }
    public onGetModuleTeamInfoRResponse(s2c: GetModuleTeamInfoR_ModuleTeam_S2C, args: any[]): void {
        s2c?.moduleTeams?.forEach((info) => {
            this._overwriteSingleTeamInfo(info, args);
        })
    }

    /**修改模块队伍英雄信息接口 */
    public changeModuleHeroList(moduleId: MODULE_Common_Enum, heroList: Dictionary<number, string>, cb?: (s2c: ChangeModuleHeroListR_ModuleTeam_S2C) => any, ...args: any): void {
        let arg = new ChangeModuleHeroList_ModuleTeam_C2S();
        arg.moduleId = moduleId;
        arg.heroList = new List<Hero_ModuleTeam_S2C>();
        heroList.foreach((pos, uuid) => {
            arg.heroList.push({ pos: pos, uuid: uuid });
        })
        ModuleTeamProxy.Ins.ChangeModuleHeroListRequest(arg, [cb, ...args]);
    }
    public onChangeModuleHeroListRResponse(s2c: ChangeModuleHeroListR_ModuleTeam_S2C, args:any[]): void {
        this._overwriteSingleTeamInfo(s2c.moduleTeam, args);
    }

    /**修改模块队伍宠物信息接口 */
    public changeModuleTeamPet(moduleId: MODULE_Common_Enum, petUuid: string, cb?: Function): void {
        let arg = new ChangeModuleTeamPet_ModuleTeam_C2S();
        arg.moduleId = moduleId;
        arg.petUuid = petUuid;
        ModuleTeamProxy.Ins.ChangeModuleTeamPetRequest(arg, [cb]);
    }
    public onChangeModuleTeamPetRResponse(s2c: ChangeModuleTeamPetR_ModuleTeam_S2C): void {
        this._overwriteSingleTeamInfo(s2c.moduleTeam);
    }

    // /**修改模块队伍传承卡信息接口 */
    // public changeModuleTeamMagical(moduleId: MODULE_Common_Enum, magicalUuid: string, cb?: Function): void {
    //     let arg = new ChangeModuleTeamMagical_ModuleTeam_C2S();
    //     arg.moduleId = moduleId;
    //     arg.magicalUuid = magicalUuid;
    //     ModuleTeamProxy.Ins.ChangeModuleTeamMagicalRequest(arg, [cb]);
    // }
    // public onChangeModuleTeamMagicalRResponse(s2c: ChangeModuleTeamMagicalR_ModuleTeam_S2C): void {
    //     this._overwriteSingleTeamInfo(s2c.moduleTeam);
    // }
    public HeroPutDown(moduleId: number, pos: number, type?: HeroPutDownType, newUuid?: string, args?:any[]){
        let cs:HeroPutDown_ModuleTeam_C2S = {
            moduleId: moduleId,
            pos: pos,
            type: type,
            newUuid: newUuid,
        }
        ModuleTeamProxy.Ins.HeroPutDownRequest(cs, args);
    }
    /**只有英雄被消耗了的时候才会下推 */
    public onModuleHeroListPPush(s2c: ModuleHeroListP_ModuleTeam_S2C): void {
        s2c?.moduleTeams?.forEach((teamInfo) => {
            let id = teamInfo.moduleId;
            this._moduleTeamInfo[id] = teamInfo;
        })
    }
}