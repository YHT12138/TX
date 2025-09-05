import { TabBarComponent } from "../../../component/ui/tabbar/TabBarComponent";
import { HeroLO } from "../../../config/HeroLO";
import { UIMgr } from "../../../core/manager/UIMgr";
import { PopMgr } from "../../../core/popMessage/PopMgr";
import { NumberFormatUtils } from "../../../core/utils/NumberFormatUtils";
import { Dictionary } from "../../../extension/basecore/Dictionary";
import { RefClass } from "../../../extension/basecore/RefDecorator";
import { UILayerType } from "../../../extension/view/types/UILayerType";
import { EEntityType_Common_Enum, MODULE_Common_Enum } from "../../../proxy/proto/CommonProto";
import { Hero_GameDef_S2C } from "../../../proxy/proto/GameDefProto";
import { HeroPutDownType } from "../../battleFormation/types/BattleFormationEnum";
import { IEntityData } from "../../common/entites/base/IEntityData";
import { HeroModule } from "../../hero/HeroModule";
import { IFormationState } from "../../hero/items/HeroFormationChangePosItemComp";
import { EHeroEventType } from "../../hero/types/EHeroEventType";
import { HeroUtils } from "../../hero/utils/HeroUtils";
import { IHeroRebornPutDownPanelData, HeroRebornPutDownPanel } from "../../hero/views/HeroRebornPutDownPanel";
import { HeroSelectView, IHeroSelectViewData } from "../../hero/views/HeroSelectView";
import { TeamFormationModule } from "../../teamFormation/TeamFormationModule";



@RefClass
export class TourNameFormationSelect {

    private _heroList: Hero_GameDef_S2C[];

    private get heroList(): Hero_GameDef_S2C[] {
        if (!this._heroList) {
            this._heroList = [];
            let allHeroList = HeroModule.Ins.heroList;
            allHeroList.forEach((hero) => {
                this._heroList.push(hero);
            })
            this._heroList.sort((infoA, infoB) => {
                let heroLOA = HeroLO.get(infoA.code);
                let heroLOB = HeroLO.get(infoB.code);
                if (infoA.pos != infoB.pos) return infoA.pos && infoB.pos ? (infoA.pos - infoB.pos) : (infoB.pos - infoA.pos);
                if (heroLOA.color != heroLOB.color) return heroLOB.color - heroLOA.color;
                if (infoA.level != infoB.level) return infoB.level - infoA.level;
                if (infoA.starLevel != infoB.starLevel) return infoB.starLevel - infoA.starLevel;
                return infoA.code - infoB.code;
            })
        }
        return this._heroList;
    }

    public getHeroShowLists(profession: number): IEntityData[] {
        let datas: IEntityData[] = [];
        this.heroList.forEach((hero) => {
            let heroLO = HeroLO.get(hero.code);
            if (heroLO?.profession) {
                let heroProfession = heroLO.profession
                if (heroLO.isVoidHero && hero.boundHeroUuid) {
                    let bindHero = HeroModule.Ins.getHero(hero.boundHeroUuid)
                    if (bindHero)
                        heroProfession = HeroLO.get(bindHero.code).profession
                }


                if (profession == TabBarComponent.NONE || profession == heroProfession) {
                    datas.push({ type: EEntityType_Common_Enum.EEntityTypeHero, code: hero.code, uuid: hero.uuid })
                }
            }
        });
        return datas;
    }

    public getUuid2PosMap(teamId: number): { [uuid: string]: number } {
        let moduleId = this._getModuleByTeamId(teamId)
        let team = TeamFormationModule.Ins.getTeamInfoByModuleId(moduleId);
        let obj: { [uuid: string]: number } = {}
        if (team && team.heroList) {
            team.heroList.forEach((hero) => {
                obj[hero.uuid] = hero.pos
            })
        }
        return obj
    }


    public getHeroPos(uuid: string): number {
        let moduleId = this._getModuleByTeamId(1)
        let team = TeamFormationModule.Ins.getTeamInfoByModuleId(moduleId);
        let obj: { [uuid: string]: number } = {}
        if (team && team.heroList) {
            team.heroList.forEach((hero) => {
                obj[hero.uuid] = hero.pos
            })
        }

        return obj[uuid] ?? 0;
    }


    public onHeroPutOn(uuid: string, formationState: IFormationState, extParam?: { curChooseTeamId: number }): void {
        let teamId = extParam.curChooseTeamId
        let moduleId = this._getModuleByTeamId(teamId)
        TeamFormationModule.Ins.changeModuleHeroList(moduleId, formationState.formation)
    }

    public onHeroPutDown(uuid: string, extParam?: { curChooseTeamId: number }): void {
        let teamId = extParam.curChooseTeamId
        let moduleId = this._getModuleByTeamId(teamId)
        let team = TeamFormationModule.Ins.getTeamInfoByModuleId(moduleId);
        let heroList = team.heroList;
        if (!heroList) return undefined
        let dic = new Dictionary<number, string>()
        for (let i = 0; i < heroList.length; i++) {
            let one = heroList.get(i);
            if (one.uuid != uuid) {
                dic.setValue(one.pos, one.uuid)
            }
        }

        if (dic.length <= 0) {
            PopMgr.Ins.show('不能下阵所有队士');
            return;
        }

        TeamFormationModule.Ins.changeModuleHeroList(moduleId, dic)

    }

    public onHeroSwap(originPos: number, targetPos: number, formationState: IFormationState, obj?: { curChooseTeamId: number }): void {
        let teamId = obj.curChooseTeamId
        let moduleId = this._getModuleByTeamId(teamId)
        TeamFormationModule.Ins.changeModuleHeroList(moduleId, formationState.formation)
    }


    public getTeamId(uuid: string): number | undefined {
        let moduleArr = [MODULE_Common_Enum.HangUpCompetition]
        for (let i = 0; i < moduleArr.length; i++) {
            let moduleId = moduleArr[i];
            let team = TeamFormationModule.Ins.getTeamInfoByModuleId(moduleId);
            let heroList = team.heroList;
            if (!heroList) return undefined
            for (let j = 0; j < heroList.length; j++) {
                let one = heroList.get(j);
                if (one.uuid == uuid) {
                    return i + 1
                }
            }
        }
        return undefined
    }

    private _getModuleByTeamId(id: number): MODULE_Common_Enum {
        return MODULE_Common_Enum.HangUpCompetition
    }


    public getFightCap(teamId: number): string {
        let moduleId = this._getModuleByTeamId(teamId)
        let team = TeamFormationModule.Ins.getTeamInfoByModuleId(moduleId);
        return NumberFormatUtils.formatNumStyle1(team.fightCap)
    }


    public tryPutDownHero(uuid: string): void {
        if (HeroUtils.isCanLosslessPutDownHero()) {

            let map = this.getUuid2PosMap(1)
            let len = Object.keys(map).length;
            // if (len <= 1) {
            //     PopMgr.Ins.show(i18n('不能下阵所有队士'));
            //     return
            // }

            let useData: IHeroSelectViewData = {
                battleTeamForceShowDefaultPosImg: false,
                originUuid: uuid,
                clickOkBtnFunc: ((targetUuid: string) => {
                    let putDownUuid = uuid;
                    let newUuid = targetUuid;
                    // let bindUuid = HeroModule.Ins.voidBindMap[newUuid]
                    // if (bindUuid) {
                    //     let pos = this.getHeroPos(bindUuid)
                    //     if (pos && pos > 0) {
                    //         PopMgr.Ins.show(`羁绊绑定的队士不能一起上阵`)
                    //         return
                    //     }
                    // }
                    TeamFormationModule.Ins.HeroPutDown(MODULE_Common_Enum.HangUpCompetition, this.getHeroPos(putDownUuid), HeroPutDownType.Change, newUuid);
                }),
                clickPutDownBtnFunc: (() => {
                    let onPosCount = len;
                    if (onPosCount > 1) {
                        if (HeroUtils.isCanRebornPutDownHero(uuid)) {
                            let param: IHeroRebornPutDownPanelData = {
                                heroUuid: uuid,
                            };
                            UIMgr.Ins.open(HeroRebornPutDownPanel, UILayerType.View, param);
                        } else {
                            HeroModule.Ins.dispatchEvent(EHeroEventType.NormalPutDown, uuid);
                        }
                    } else {
                        PopMgr.Ins.show(i18n("不能下阵所有队士"));
                    }

                }),
                posFun: ((uuid) => {
                    return this.getHeroPos(uuid);
                })
            }



            UIMgr.Ins.open(HeroSelectView, UILayerType.View, useData);
        }
    }

}