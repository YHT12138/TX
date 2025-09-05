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
import { EEntityType_Common_Enum, MODULE_Common_Enum } from "../../../proxy/proto/CommonProto";
import { Equip_GameDef_S2C, Fish_GameDef_S2C, HeroArtifact_GameDef_S2C, Hero_GameDef_S2C, Magical_GameDef_S2C, Rune_GameDef_S2C, VehicleInfo_GameDef_S2C } from "../../../proxy/proto/GameDefProto";
import { HeroPutDownType_Hero_Enum } from "../../../proxy/proto/HeroProto";
import { BattleTeamModule } from "../../battleTeam/BattleTeamModule";
import { BattleTeamUtil } from "../../battleTeam/utils/BattleTeamUtil";
import { EntityDataLoader } from "../../common/entites/EntityDataLoader";
import { IEntityData } from "../../common/entites/base/IEntityData";
import { CommonHeroInfoDetailView, ICommonHeroInfoDetailViewData } from "../../common/view/CommonHeroInfoDetailView";
import { CommonTipsDialog, ICommonTipsDialogData } from "../../common/view/CommonTipsDialog";
import { FishTankModule } from "../../fish_tank/FishTankModule";
import { FishingModule } from "../../fishing/FishingModule";
import { HeroEquipModule } from "../../heroEquip/HeroEquipModule";
import { HeroArtifactModule } from "../../hero_artifact/HeroArtifactModule";
import { HorseModule } from "../../horse/HorseModule";
import { MagicalModule } from "../../magical/MagicalModule";
import { RuneModule } from "../../rune/RuneModule";
import { HeroModule } from "../HeroModule";
import { IFormationState } from "../items/HeroFormationChangePosItemComp";
import { EHeroEventType } from "../types/EHeroEventType";
import { HeroUtils } from "../utils/HeroUtils";
import { HeroRebornPutDownPanel, IHeroRebornPutDownPanelData } from "../views/HeroRebornPutDownPanel";
import { HeroSelectView, IHeroSelectViewData } from "../views/HeroSelectView";
import { IFormationSelecter } from "./IFormationSelecter";

@RefClass
export class BattleTeamFormationSelecter implements IFormationSelecter {
    private _teamId: number;
    private _moduleId: MODULE_Common_Enum;
    private _heroList: Hero_GameDef_S2C[];

    /**多队伍英雄强制展示默认上阵图标 */
    private battleTeamForceShowDefaultPosImgArr = [
        MODULE_Common_Enum.HangUpCompetition
    ];


    public constructor(teamId: number, moduleId: MODULE_Common_Enum) {
        this._teamId = teamId;
        this._moduleId = moduleId;
    }

    private get heroList(): Hero_GameDef_S2C[] {
        if (!this._heroList) {
            this._heroList = [].concat(HeroModule.Ins.heroList.getArray());
            this._heroList.sort((infoA, infoB) => {
                let heroLOA = HeroLO.get(infoA.code);
                let heroLOB = HeroLO.get(infoB.code);
                let teamA = BattleTeamModule.Ins.getHeroFormationTeamId(this._moduleId, infoA.uuid);
                let teamB = BattleTeamModule.Ins.getHeroFormationTeamId(this._moduleId, infoB.uuid);
                if (teamA != teamB) return teamA != -1 && teamB != -1 ? (teamA - teamB) : (teamB - teamA);
                let posA = BattleTeamModule.Ins.getTeamHeroPos(this._moduleId, teamA, infoA.uuid);
                let posB = BattleTeamModule.Ins.getTeamHeroPos(this._moduleId, teamB, infoB.uuid);
                if (posA != posB) return posA && posB ? (posA - posB) : (posB - posA);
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
        return BattleTeamModule.Ins.getUuid2BattlePosMap(this._moduleId, this._teamId);
    }

    public getFightCap(): string {
        let fightCap = BattleTeamModule.Ins.getTeamFightCap(this._moduleId, this._teamId);
        return NumberFormatUtils.formatNumStyle1(fightCap);
    }

    public getTeamId(uuid: string): number | undefined {
        if (this._moduleId && BattleTeamUtil.isBattleTeamModuleUnlock(this._moduleId, false)) {
            let teamId = BattleTeamModule.Ins.getHeroFormationTeamId(this._moduleId, uuid);
            if (teamId != -1) return teamId;
        }
    }

    public onLongClick(uuid: string): void {
        let hero = HeroModule.Ins.getHero(uuid);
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

    public tryPutOnHero(uuid: string, targetPos: number): void {
        let teamId = BattleTeamModule.Ins.getHeroFormationTeamId(this._moduleId, uuid);
        if (teamId == -1) {
            HeroModule.Ins.dispatchEvent(EHeroEventType.NormalPutOn, uuid);
        } else {
            let onPosCount = BattleTeamModule.Ins.getTeamFormationHeroNum(this._moduleId, this._teamId);
            if (onPosCount < HeroModule.Ins.MaxFormationHeroNum) {
                let heroInfo = HeroModule.Ins.getHero(uuid);
                let loader = EntityDataLoader.Ins.getDataLoaderByTypeCode(EEntityType_Common_Enum.EEntityTypeHero, heroInfo.code);
                let pos = BattleTeamModule.Ins.getTeamHeroPos(this._moduleId, teamId, uuid);
                let param: ICommonTipsDialogData = {
                    commonTips: i18n`${loader.name}已在${teamId}队上阵，是否将${loader.name}切换到${this._teamId}队？`,
                    clickCB: (ret: { type: number }) => {
                        if (ret && ret.type) {
                            BattleTeamModule.Ins.changePos(this._moduleId, teamId, pos, targetPos, this._teamId);
                        }
                    },
                }
                UIMgr.Ins.open(CommonTipsDialog, UILayerType.View, param);
            } else {
                PopMgr.Ins.show('已选满');
            }
        }
    }

    public tryPutDownHero(uuid: string): void {
        if (HeroUtils.isCanLosslessPutDownHero()) {
            let param: IHeroSelectViewData = {
                originUuid: uuid,
                battleTeamId: this._teamId,
                battleTeamModuleId: this._moduleId,
                battleTeamForceShowDefaultPosImg: this.battleTeamForceShowDefaultPosImgArr.includes(this._moduleId)
            }
            UIMgr.Ins.open(HeroSelectView, UILayerType.View, param);
        } else if (HeroUtils.isCanRebornPutDownHero(uuid)) {
            let onPosCount = BattleTeamModule.Ins.getTeamFormationHeroNum(this._moduleId, this._teamId);
            if (onPosCount > 1) {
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

    public onHeroPutOn(uuid: string, formationState: IFormationState, extParam?: object): void {
        // 这里依赖了布阵组件的本地数据已刷新
        let formation = formationState.formation;
        for (let i = 0; i < formation.length; ++i) {
            let onFormationUuid = formation.getValueByIndex(i);
            if (onFormationUuid == uuid) {
                let pos = formation.getKeyByIndex(i);
                if (pos) {
                    BattleTeamModule.Ins.putOnHero(this._moduleId, this._teamId, uuid, pos);
                    break;
                }
            }
        }
    }

    public onHeroPutDown(uuid: string, extParam?: { type: HeroPutDownType_Hero_Enum, originUuid?: string, replaceHeroUuid?: string }): void {
        let pos = BattleTeamModule.Ins.getTeamHeroPos(this._moduleId, this._teamId, uuid);
        let replaceHeroUuid = extParam.replaceHeroUuid;
        let type = extParam.type;
        let replaceHeroTeamId = BattleTeamModule.Ins.getHeroFormationTeamId(this._moduleId, replaceHeroUuid);
        if (type == HeroPutDownType_Hero_Enum.Change && replaceHeroTeamId != -1) {
            // 阵上两英雄无损换将后端要求用改位置接口
            let targetPos = BattleTeamModule.Ins.getTeamHeroPos(this._moduleId, replaceHeroTeamId, replaceHeroUuid);
            BattleTeamModule.Ins.changePos(this._moduleId, replaceHeroTeamId, targetPos, pos, this._teamId, type);
        } else {
            BattleTeamModule.Ins.putDownHero(this._moduleId, this._teamId, pos, type, replaceHeroUuid);
        }
    }

    public onHeroSwap(originPos: number, targetPos: number, formationState: IFormationState): void {
        BattleTeamModule.Ins.changePos(this._moduleId, this._teamId, originPos, targetPos, this._teamId);
    }
}