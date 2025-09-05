/*
 * @Author: yg
 * @Date: 2022/09/21
 * @Description:
 */

import { TabBarComponent } from "../../../component/ui/tabbar/TabBarComponent";
import { HeroLO } from "../../../config/HeroLO";
import { UIMgr } from "../../../core/manager/UIMgr";
import { PopMgr } from "../../../core/popMessage/PopMgr";
import { NumberFormatUtils } from "../../../core/utils/NumberFormatUtils";
import { List } from "../../../extension/basecore/List";
import { RefClass } from "../../../extension/basecore/RefDecorator";
import { UILayerType } from "../../../extension/view/types/UILayerType";
import { UuidInfos_BattleFormation_S2C } from "../../../proxy/proto/BattleFormationProto";
import { EEntityType_Common_Enum } from "../../../proxy/proto/CommonProto";
import { Hero_GameDef_S2C } from "../../../proxy/proto/GameDefProto";
import { BattleFormationProxy } from "../../../proxy/proxy/BattleFormationProxy";
import { BattleFormationModule } from "../../battleFormation/BattleFormationModule";
import { BattleFormationProxyCallEnum, HeroPutDownType, HeroPutOnType } from "../../battleFormation/types/BattleFormationEnum";
import { BattleFormationMapChangePanel, IBattleFormationMapChangePanelData } from "../../battleFormation/views/BattleFormationMapChangePanel";
import { BattleFormationTeamHeroTrainView, IBattleFormationTeamHeroTrainViewData } from "../../battleFormation/views/BattleFormationTeamHeroTrainView";
import { IEntityData } from "../../common/entites/base/IEntityData";
import { HeroModule } from "../HeroModule";
import { IFormationHeroInfo, IFormationState } from "../items/HeroFormationChangePosItemComp";
import { IFormationSelecter } from "./IFormationSelecter";

@RefClass
export class MultiFormationSelecter implements IFormationSelecter {
    private _teamId: number;
    private _heroList: Hero_GameDef_S2C[];

    public constructor(teamId: number) {
        this._teamId = teamId;
    }

    private get heroList(): Hero_GameDef_S2C[] {
        if (!this._heroList) {
            this._heroList = [];
            let allHeroList = HeroModule.Ins.heroList;
            allHeroList.forEach((hero) => {
                this._heroList.push(hero);
            })
            this._heroList.sort((infoA, infoB) => {
                infoA = BattleFormationModule.Ins.getTrueTeamHeroInfo(this._teamId, infoA.uuid);
                infoB = BattleFormationModule.Ins.getTrueTeamHeroInfo(this._teamId, infoB.uuid);
                let heroLOA = HeroLO.get(infoA.code);
                let heroLOB = HeroLO.get(infoB.code);
                let posA = infoA?.originalUuid ? infoA.pos : 0;
                let posB = infoB?.originalUuid ? infoB.pos : 0;
                if (posA != posB) return posA && posB ? (posA - posB) : (posB - posA);
                if (heroLOA.color != heroLOB.color) return heroLOB.color - heroLOA.color;
                if (infoA.level != infoB.level) return infoB.level - infoA.level;
                if (infoA.starLevel != infoB.starLevel) return infoB.starLevel - infoA.starLevel;
                return infoA.code - infoB.code;
            })
        }
        return this._heroList;
    }

    public getHeroListTopWidget(): number {
        return 60;
    }

    public isLongClickTipsShow(): boolean {
        return true;
    }

    public getHeroShowLists(profession: number): IEntityData[] {
        let datas: IEntityData[] = [];
        let uuidMap = {}
        this.heroList.forEach(e => {
            uuidMap[e.uuid] = e
        })
        this.heroList.forEach((hero) => {
            let trueHero = BattleFormationModule.Ins.getTrueTeamHeroInfo(this._teamId, hero.uuid);
            let trueHeroCfg = HeroLO.get(trueHero.code);
            if (trueHeroCfg?.profession) {
                let heroProfession = trueHeroCfg.profession
                if (trueHeroCfg.isVoidHero && hero.boundHeroUuid) {
                    let bindHero = uuidMap[hero.boundHeroUuid]
                    if (bindHero) {
                        heroProfession = HeroLO.get(bindHero.code).profession
                    }
                }
                if (profession == TabBarComponent.NONE || profession == heroProfession) {
                    datas.push({
                        type: EEntityType_Common_Enum.EEntityTypeHero,
                        code: hero.code,
                        uuid: hero.uuid,
                    })
                }
            }
        });
        return datas;
    }

    public getUuid2PosMap(): { [uuid: string]: number } {
        return BattleFormationModule.Ins.getUuid2BattlePosMap(this._teamId);
    }

    public getHeroInfoFunc(uuid: string): IFormationHeroInfo {
        let trueHeroInfo = BattleFormationModule.Ins.getTrueTeamHeroInfo(this._teamId, uuid);
        let config = HeroLO.get(trueHeroInfo.code)
        let profession = config.profession
        if (config.isVoidHero && trueHeroInfo.boundHeroUuid) {
            let bindHero = BattleFormationModule.Ins.getTrueTeamHeroInfo(this._teamId, trueHeroInfo.boundHeroUuid)
            if (bindHero) {
                profession = HeroLO.get(bindHero.code).profession
            }
        }
        return { code: trueHeroInfo.code, level: trueHeroInfo.level, sectionLevel: trueHeroInfo.sectionLevel, dermaCode: trueHeroInfo.dermaCode, transformLevel: trueHeroInfo.transformLevel, profession: profession };
    }

    public getFightCap(): string {
        let fightCap = BattleFormationModule.Ins.getTeamFightCap(this._teamId);
        return NumberFormatUtils.formatNumStyle1(fightCap);
    }

    public onLongClick(uuid: string): void {
        let teamHero = BattleFormationModule.Ins.getTeamHero(this._teamId, uuid);
        if (teamHero?.originalUuid) {
            let param: IBattleFormationTeamHeroTrainViewData = {
                teamId: this._teamId,
                mainUuid: uuid
            }
            UIMgr.Ins.open(BattleFormationTeamHeroTrainView, UILayerType.View, param);
        }
    }

    public needLongClickTips(uuid: string): boolean {
        let teamHero = BattleFormationModule.Ins.getTeamHero(this._teamId, uuid);
        return !!(teamHero && teamHero.originalUuid && teamHero.pos);
    }

    public onTeamItemClick(): void {
        let teamFormationHeroNum = BattleFormationModule.Ins.getTeamFormationHeroNum(this._teamId);
        if (teamFormationHeroNum <= 0) {
            // 刷新列表，重新排序
            this._heroList = undefined;
            // 使用主队阵容去初始化队伍
            let battleFormationHeroList = BattleFormationModule.Ins.getTeamFormationHeroInfoList(this._teamId);
            BattleFormationProxy.Ins.ModifyBattleFormationTeamRequest({
                teamId: this._teamId,
                battleFormationTeamInfo: {
                    battleFormationHeroList: battleFormationHeroList
                }
            }, [{ source: BattleFormationProxyCallEnum.InitTeamFormationInfo }]);
        }
    }

    public tryPutOnHero(uuid: string, targetPos: number): void {
        if (BattleFormationModule.Ins.getTeamFormationHeroNum(this._teamId) < HeroModule.Ins.MaxFormationHeroNum) {
            let param: IBattleFormationMapChangePanelData = {
                teamId: this._teamId,
                rightUuid: uuid
            }
            UIMgr.Ins.open(BattleFormationMapChangePanel, UILayerType.View, param);
        } else {
            PopMgr.Ins.show(i18n('已选满'));
        }
    }

    public tryPutDownHero(uuid: string): void {
        let teamHero = BattleFormationModule.Ins.getTeamHero(this._teamId, uuid);
        if (teamHero?.originalUuid) {
            // 改变映射
            let mainHeroUuid = BattleFormationModule.Ins.getMainHero(this._teamId, teamHero.uuid);
            let param: IBattleFormationMapChangePanelData = {
                teamId: this._teamId,
                leftUuid: teamHero.originalUuid,
                chooseItemInitUuid: mainHeroUuid
            }
            UIMgr.Ins.open(BattleFormationMapChangePanel, UILayerType.View, param);
        }
    }

    public onHeroPutOn(uuid: string, formationState: IFormationState, extParam?: { type: HeroPutOnType, mapUuid: string }): void {
        if (extParam?.type == HeroPutOnType.MapPutOn && extParam?.mapUuid) {
            let targetPos = formationState.localUuid2PosMapCopy[uuid];
            if (targetPos) {
                let battleFormationHeroList = BattleFormationModule.Ins.getTeamFormationHeroInfoList(this._teamId);
                battleFormationHeroList.push({
                    heroUuid: uuid,
                    pos: targetPos,
                    originalHeroUuid: extParam.mapUuid,
                    magicalUuids: new List<string>(),
                    heroArtifactUuids: new List<string>(),
                    runeUuidInfos: new List<UuidInfos_BattleFormation_S2C>(),
                    fishUuidInfos: new List<UuidInfos_BattleFormation_S2C>(),
                })
                BattleFormationProxy.Ins.ModifyBattleFormationTeamRequest({
                    teamId: this._teamId,
                    battleFormationTeamInfo: {
                        battleFormationHeroList: battleFormationHeroList
                    }
                }, [{ source: BattleFormationProxyCallEnum.MapPutOn }]);
            }
        }
    }

    public onHeroPutDown(uuid: string, extParam?: { type: HeroPutDownType, originUuid?: string, replaceHeroUuid?: string }): void {
        if (extParam?.type == HeroPutDownType.Normal) {
            let battleFormationHeroList = BattleFormationModule.Ins.getTeamFormationHeroInfoList(this._teamId);
            let index = battleFormationHeroList.getIndexByFunc((hero) => hero.heroUuid == uuid);
            if (index >= 0) battleFormationHeroList.removeAt(index);
            BattleFormationProxy.Ins.ModifyBattleFormationTeamRequest({
                teamId: this._teamId,
                battleFormationTeamInfo: {
                    battleFormationHeroList: battleFormationHeroList
                }
            }, [{ source: BattleFormationProxyCallEnum.NormalPutDown }]);
        } else if (extParam?.type == HeroPutDownType.MapPutDown && extParam?.replaceHeroUuid && extParam?.originUuid) {
            if (extParam.replaceHeroUuid != uuid) {
                let battleFormationHeroList = BattleFormationModule.Ins.getTeamFormationHeroInfoList(this._teamId);
                // 改映射到阵下英雄时，直接替换heroUuid即可，改映射到阵上英雄时，执行交换映射操作
                if (BattleFormationModule.Ins.getTeamHero(this._teamId, extParam.replaceHeroUuid)) {
                    for (let i = 0; i < battleFormationHeroList.length; ++i) {
                        let hero = battleFormationHeroList.get(i);
                        if (hero.heroUuid == uuid && hero.originalHeroUuid == extParam.originUuid) {
                            hero.heroUuid = extParam.replaceHeroUuid;
                        } else if (hero.heroUuid == extParam.replaceHeroUuid) {
                            hero.heroUuid = uuid;
                        }
                    }
                } else {
                    for (let i = 0; i < battleFormationHeroList.length; ++i) {
                        let hero = battleFormationHeroList.get(i);
                        if (hero.heroUuid == uuid && hero.originalHeroUuid == extParam.originUuid) {
                            hero.heroUuid = extParam.replaceHeroUuid;
                            break;
                        }
                    }
                }
                BattleFormationProxy.Ins.ModifyBattleFormationTeamRequest({
                    teamId: this._teamId,
                    battleFormationTeamInfo: {
                        battleFormationHeroList: battleFormationHeroList
                    }
                }, [{ source: BattleFormationProxyCallEnum.MapPutDown }]);
            }
        }
    }

    public onHeroSwap(originPos: number, targetPos: number, formationState: IFormationState): void {
        let battleFormationHeroList = BattleFormationModule.Ins.getTeamFormationHeroInfoList(this._teamId);
        battleFormationHeroList.forEach((hero) => {
            if (hero.pos == originPos) {
                hero.pos = targetPos;
            } else if (hero.pos == targetPos) {
                hero.pos = originPos;
            }
        })
        BattleFormationProxy.Ins.ModifyBattleFormationTeamRequest({
            teamId: this._teamId,
            battleFormationTeamInfo: {
                battleFormationHeroList: battleFormationHeroList
            }
        }, [{ source: BattleFormationProxyCallEnum.SwapFormtionPos }]);
    }
}