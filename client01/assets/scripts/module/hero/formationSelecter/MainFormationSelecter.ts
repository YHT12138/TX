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
import { EEntityType_Common_Enum } from "../../../proxy/proto/CommonProto";
import { Equip_GameDef_S2C, Fish_GameDef_S2C, HeroArtifact_GameDef_S2C, Hero_GameDef_S2C, Magical_GameDef_S2C, Rune_GameDef_S2C, VehicleInfo_GameDef_S2C } from "../../../proxy/proto/GameDefProto";
import { HeroPutDownType_Hero_Enum } from "../../../proxy/proto/HeroProto";
import { HeroProxy } from "../../../proxy/proxy/HeroProxy";
import { IEntityData } from "../../common/entites/base/IEntityData";
import { CommonHeroInfoDetailView, ICommonHeroInfoDetailViewData } from "../../common/view/CommonHeroInfoDetailView";
import { FishTankModule } from "../../fish_tank/FishTankModule";
import { FishingModule } from "../../fishing/FishingModule";
import { HeroEquipModule } from "../../heroEquip/HeroEquipModule";
import { HeroArtifactModule } from "../../hero_artifact/HeroArtifactModule";
import { HorseModule } from "../../horse/HorseModule";
import { MagicalModule } from "../../magical/MagicalModule";
import { PlayerModule } from "../../player/PlayerModule";
import { RuneModule } from "../../rune/RuneModule";
import { HeroModule } from "../HeroModule";
import { HeroQuickTrainView } from "../HeroQuickTrainView";
import { IFormationState } from "../items/HeroFormationChangePosItemComp";
import { EHeroEventType } from "../types/EHeroEventType";
import { HeroUtils } from "../utils/HeroUtils";
import { HeroRebornPutDownPanel, IHeroRebornPutDownPanelData } from "../views/HeroRebornPutDownPanel";
import { HeroSelectView, IHeroSelectViewData } from "../views/HeroSelectView";
import { IFormationSelecter } from "./IFormationSelecter";

@RefClass
export class MainFormationSelecter implements IFormationSelecter {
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

    public getTeamId(uuid: string): number | undefined {

        if (HeroModule.Ins.isHeroOnFormation(uuid)) {
            return 1
        }
        return undefined
    }


    public getHeroShowLists(profession: number): IEntityData[] {
        let datas: IEntityData[] = [];
        let uuidMap = {}
        this.heroList.forEach(e => {
            uuidMap[e.uuid] = e
        })
        this.heroList.forEach((hero) => {
            let heroLO = HeroLO.get(hero.code);
            if (heroLO?.profession) {
                let heroProfession = heroLO.profession
                if (heroLO.isVoidHero && hero.boundHeroUuid) {
                    let bindHero = uuidMap[hero.boundHeroUuid]
                    if (bindHero) {
                        heroProfession = HeroLO.get(bindHero.code).profession
                    }
                }
                if (profession == TabBarComponent.NONE || profession == heroProfession) {
                    datas.push({ type: EEntityType_Common_Enum.EEntityTypeHero, code: hero.code, uuid: hero.uuid })
                }
            }
        });
        return datas;
    }

    public getUuid2PosMap(): { [uuid: string]: number } {
        return HeroModule.Ins.getUuid2BattlePosMap();
    }

    public getFightCap(): string {
        return NumberFormatUtils.formatNumStyle1(PlayerModule.Ins.playerInfo.fightCap);
    }

    public tryPutOnHero(uuid: string, targetPos: number): void {
        HeroModule.Ins.dispatchEvent(EHeroEventType.NormalPutOn, uuid);
    }

    public tryPutDownHero(uuid: string): void {
        if (HeroUtils.isCanLosslessPutDownHero()) {
            let param: IHeroSelectViewData = {
                originUuid: uuid
            }
            UIMgr.Ins.open(HeroSelectView, UILayerType.View, param);
        } else if (HeroUtils.isCanRebornPutDownHero(uuid)) {
            if (HeroModule.Ins.onPosCount > 1) {
                let param: IHeroRebornPutDownPanelData = {
                    heroUuid: uuid
                }
                UIMgr.Ins.open(HeroRebornPutDownPanel, UILayerType.View, param);
            } else {
                PopMgr.Ins.show(i18n('不能下阵所有队士'));
            }
        } else {
            HeroModule.Ins.dispatchEvent(EHeroEventType.NormalPutDown, uuid);
        }
    }

    public onLongClick(uuid: string): void {
        let hero = HeroModule.Ins.getHero(uuid);

        if (UIMgr.Ins.isOpen(`HeroMainView`)) {
            UIMgr.Ins.open(HeroQuickTrainView, UILayerType.View, { hero: hero });

            return;
        }


        if (hero) {
            //风物志
            let toy = HeroArtifactModule.Ins.getHeroArtifact(uuid);
            let toyList = new List<HeroArtifact_GameDef_S2C>();
            if (toy) toyList.push(toy);

            //护身符
            let runeList = new List<Rune_GameDef_S2C>()
            let runes = RuneModule.Ins.getHeroRunes(uuid)
            if (runes && runes.runeInfo.size > 0) {
                runes.runeInfo.forEach((value) => {
                    if (value) runeList.push(value);
                })
            }

            //装备
            let equipList = new List<Equip_GameDef_S2C>()
            let myEqu = HeroEquipModule.Ins.getHeroEquips(uuid);
            if (myEqu && myEqu.length > 0) {
                myEqu.forEach((value) => {
                    equipList.push(value);
                })
            }
            //武器
            let magicList = new List<Magical_GameDef_S2C>()
            let oneMagic = MagicalModule.Ins.getHeroMagical(uuid);
            if (oneMagic) magicList.push(oneMagic);

            //鱼
            let fishList = new List<Fish_GameDef_S2C>()
            let fishTankClientInfoS2C = FishTankModule.Ins.getFishTankClientInfoByUuid(uuid);
            if (fishTankClientInfoS2C && fishTankClientInfoS2C.fishInfos && fishTankClientInfoS2C.fishInfos.length > 0) {
                fishTankClientInfoS2C.fishInfos.foreach((key, value) => {
                    value?.fishInfo?.forEach((info) => {
                        let fishUUid = info.uuid;
                        let fishS2C = FishingModule.Ins.getFish(fishUUid);
                        if (fishS2C) fishList.push(fishS2C)
                    })
                })
            }


            //宠物
            let horseInfo: VehicleInfo_GameDef_S2C = HorseModule.Ins.getOneHeroHorseMainInfo(uuid);


            let data: ICommonHeroInfoDetailViewData = {
                heroArtifactList: toyList,
                runeList: runeList,
                equipList: equipList,
                magicalList: magicList,
                fishList: fishList,
                hero: hero,
                forceHideMagicBtn: true,
                fishTankLevel: fishTankClientInfoS2C?.level,
                horseInfo: horseInfo
            }
            UIMgr.Ins.open(CommonHeroInfoDetailView, UILayerType.View, data)
        }
    }

    public onHeroPutOn(uuid: string, formationState: IFormationState, extParam?: object): void {
        HeroProxy.Ins.HeroPutOnRequest({ uuid: uuid }, []);
    }

    public onHeroPutDown(uuid: string, extParam?: { type: HeroPutDownType_Hero_Enum, replaceHeroUuid?: string }): void {
        HeroProxy.Ins.HeroPutDownRequest({ uuid: uuid, type: extParam.type, newUuid: extParam.replaceHeroUuid }, [() => {
            // 无损换将会更新英雄信息，这里要刷新下模型
            HeroModule.Ins.dispatchEvent(EHeroEventType.RefreshFormationViewModel);
        }]);
    }

    public onHeroSwap(originPos: number, targetPos: number, formationState: IFormationState): void {
        // if (this._data?.moduleId) {
        //     TeamFormationModule.Ins.changeModuleHeroList(this._data.moduleId, curFormationState.formation);
        // } else {
        //     HeroProxy.Ins.HeroChangeFormationRequest({
        //         formation: formationState.formation
        //     }, []);
        // }
        HeroProxy.Ins.HeroChangeFormationRequest({ formation: formationState.formation }, []);
    }
}