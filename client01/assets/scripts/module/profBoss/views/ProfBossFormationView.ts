/*
 * @Author: yg
 * @Date: 2023/07/06
 * @Description: 试炼boss布阵界面
 */

import { HeroLO } from "../../../config/HeroLO";
import { PROFESSION_CONFIG } from "../../../core/constant/ClientEnum";
import { UIMgr } from "../../../core/manager/UIMgr";
import { PopMgr } from "../../../core/popMessage/PopMgr";
import { Dictionary } from "../../../extension/basecore/Dictionary";
import { RefClass } from "../../../extension/basecore/RefDecorator";
import { UILayerType } from "../../../extension/view/types/UILayerType";
import { MODULE_Common_Enum } from "../../../proxy/proto/CommonProto";
import { HeroPutDownType_Hero_Enum } from "../../../proxy/proto/HeroProto";
import { BattleTeamModule } from "../../battleTeam/BattleTeamModule";
import { BattleTeamModuleEventType } from "../../battleTeam/types/BattleTeamModuleEventType";
import { CommonSimpleFormationView, ICommonSimpleFormationViewData } from "../../common/view/CommonSimpleFormationView";
import { HeroModule } from "../../hero/HeroModule";
import { IFormationHeroInfo } from "../../hero/items/HeroFormationChangePosItemComp";
import { IHeroFormationViewHeroItemComponentData } from "../../hero/items/HeroFormationViewHeroItemComponent";
import { EHeroEventType } from "../../hero/types/EHeroEventType";
import { HeroUtils } from "../../hero/utils/HeroUtils";
import { HeroRebornPutDownPanel, IHeroRebornPutDownPanelData } from "../../hero/views/HeroRebornPutDownPanel";
import { HeroSelectView, IHeroSelectViewData } from "../../hero/views/HeroSelectView";

export interface IProfBossFormationViewData {
    /**模块ID */
    moduleId: MODULE_Common_Enum;
    /**可选职业 */
    profession: number[];
    /**队伍ID */
    teamId: number;
    /**点击确定按钮的回调，返回是否立即关闭界面 */
    confirmCb?: (formation: Dictionary<number, string>) => boolean;
}

@RefClass
export class ProfBossFormationView extends CommonSimpleFormationView {
    private _openParam: IProfBossFormationViewData;

    private _moduleId: MODULE_Common_Enum;
    private _teamId: number;

    public init(root: cc.Node): void {
        this._useFormationLocalData = false;
        super.init(root);
    }

    protected addEvents(): void {
        super.addEvents();
        BattleTeamModule.Ins.addListener(BattleTeamModuleEventType.BattleTeamInfoUpdate, this._onBattleTeamInfoUpdate, this);

        HeroModule.Ins.addListener(EHeroEventType.NormalPutDown, this._onNormalPutDown, this);
        HeroModule.Ins.addListener(EHeroEventType.RebornPutDown, this._onRebornPutDown, this);
        HeroModule.Ins.addListener(EHeroEventType.ChangePutDown, this._onChangePutDown, this);
    }

    protected removeEvents(): void {
        super.removeEvents();
        BattleTeamModule.Ins.removeListener(BattleTeamModuleEventType.BattleTeamInfoUpdate, this._onBattleTeamInfoUpdate, this);

        HeroModule.Ins.removeListener(EHeroEventType.NormalPutDown, this._onNormalPutDown, this);
        HeroModule.Ins.removeListener(EHeroEventType.RebornPutDown, this._onRebornPutDown, this);
        HeroModule.Ins.removeListener(EHeroEventType.ChangePutDown, this._onChangePutDown, this);
    }

    // @ts-ignore
    public updateView(arg?: IProfBossFormationViewData): void {
        this._openParam = arg;
        this._teamId = arg?.teamId;
        this._moduleId = arg?.moduleId;
        if (!this._teamId || !this._moduleId) return;

        let limitProf = this._openParam?.profession ?? [];
        let heroList = HeroModule.Ins.heroList.getArray();
        heroList.sort((infoA, infoB) => {
            let heroLOA = HeroLO.get(infoA.code);
            let heroLOB = HeroLO.get(infoB.code);
            let teamA = BattleTeamModule.Ins.getHeroFormationTeamId(this._moduleId, infoA.uuid);
            let teamB = BattleTeamModule.Ins.getHeroFormationTeamId(this._moduleId, infoB.uuid);
            if (teamA != teamB) return teamA != -1 && teamB != -1 ? (teamA - teamB) : (teamB - teamA);
            let posA = BattleTeamModule.Ins.getTeamHeroPos(this._moduleId, teamA, infoA.uuid);
            let posB = BattleTeamModule.Ins.getTeamHeroPos(this._moduleId, teamB, infoB.uuid);
            if (posA != posB) return posA && posB ? (posA - posB) : (posB - posA);
            if (heroLOA.color != heroLOB.color) return heroLOB.color - heroLOA.color;
            let isInLimitProfA = limitProf.includes(heroLOA.profession);
            let isInLimitProfB = limitProf.includes(heroLOB.profession);
            if (isInLimitProfA == isInLimitProfB) {
                if (heroLOA.profession != heroLOB.profession) {
                    return heroLOA.profession - heroLOB.profession;
                }
            } else {
                if (isInLimitProfA) {
                    return -1;
                } else {
                    return 1;
                }
            }
            if (infoA.level != infoB.level) return infoB.level - infoA.level;
            if (infoA.starLevel != infoB.starLevel) return infoB.starLevel - infoA.starLevel;
            return infoA.code - infoB.code;
        })
        let professionTxt: string = '';
        limitProf.forEach((pfor, index, arr) => {
            professionTxt += `${PROFESSION_CONFIG[pfor]?.name ?? 'error'}${index < (arr.length - 1) ? '、' : ''}`;
        })
        let formationTips: string = i18n`可选择${professionTxt}出战`;
        let parentParam: ICommonSimpleFormationViewData = {
            confirmCb: this._confirmBtnCb.bind(this),
            heroList: heroList,
            getUuid2PosMap: this._getUuid2PosMap.bind(this),
            formationTipsTxt: formationTips,
        }
        super.updateView(parentParam);
    }

    protected _getHeroInfo(uuid: string): IFormationHeroInfo {
        // 拿最新的英雄信息
        let hero = HeroModule.Ins.getHero(uuid);
        let config = HeroLO.get(hero.code);
        let profession = config.profession
        if (config.isVoidHero && hero.boundHeroUuid) {
            let bindHero = HeroModule.Ins.getHero(hero.boundHeroUuid)
            if (bindHero) {
                profession = HeroLO.get(bindHero.code).profession
            }
        }
        let data: IFormationHeroInfo = { code: hero.code, level: hero.level, sectionLevel: hero.sectionLevel, dermaCode: hero.dermaCode, transformLevel: hero.transformLevel, profession: profession };
        let limitProf = this._openParam?.profession ?? [];
        if (limitProf.length) {
            data.gray = !limitProf.includes(profession);
        }
        return data;
    }

    protected _getShowHeroList(): IHeroFormationViewHeroItemComponentData[] {
        let dataList = super._getShowHeroList();
        let limitProf = this._openParam?.profession ?? [];
        dataList.forEach((data) => {
            let config = HeroLO.get(data.hero.code);
            let hero = HeroModule.Ins.getHero(data.hero.uuid)
            let profession = config.profession
            if (config.isVoidHero && hero.boundHeroUuid) {
                let bindHero = HeroModule.Ins.getHero(hero.boundHeroUuid)
                if (bindHero) {
                    profession = HeroLO.get(bindHero.code).profession
                }
            }
            data.forceGray = !limitProf.includes(profession);


            let oldHeroData = data.hero;
            let newHeroData = { type: oldHeroData.type, code: oldHeroData.code, uuid: oldHeroData.uuid };
            data.hero = newHeroData;
        })
        return dataList;
    }

    private _getUuid2PosMap(): { [uuid: string]: number } {
        if (this._teamId && this._moduleId) {
            return BattleTeamModule.Ins.getUuid2BattlePosMap(this._moduleId, this._teamId);
        } else {
            return {};
        }
    }

    private _confirmBtnCb(formation: Dictionary<number, string>): boolean {
        if (this._openParam.confirmCb) {
            return this._openParam.confirmCb(formation);
        } else {
            let close = true;
            if (formation.length > 0) {
                let limitProf = this._openParam?.profession ?? [];
                for (let i = 0; i < formation.length; ++i) {
                    let uuid = formation.getValueByIndex(i);
                    let heroInfo = this._getHeroInfo(uuid);
                    let cfg = HeroLO.get(heroInfo.code);
                    let hero = HeroModule.Ins.getHero(uuid);
                    let profession = cfg.profession
                    if (cfg.isVoidHero && hero.boundHeroUuid) {
                        let bindHero = HeroModule.Ins.getHero(hero.boundHeroUuid)
                        if (bindHero) {
                            profession = HeroLO.get(bindHero.code).profession
                        }
                    }


                    if (!limitProf.includes(profession)) {
                        PopMgr.Ins.show('阵容不符合要求');
                        close = false;
                        break;
                    }
                }
            } else {
                PopMgr.Ins.show('请选择要出战的队士');
                close = false;
            }
            return close;
        }
    }

    protected _tryPutOnHero(uuid: string): void {
        let bindUuid = HeroModule.Ins.voidBindMap[uuid]
        if (bindUuid) {
            let pos = this._formationComp.getCurPosByUuid(bindUuid)
            if (pos > 0) {
                PopMgr.Ins.show(`羁绊绑定的队士不能一起上阵`)
                return
            }
        }


        this._formationComp.confirmPutOn({ uuid: uuid });
    }

    protected _tryPutDownHero(uuid: string): void {
        if (!this._teamId || !this._moduleId) return;

        if (HeroUtils.isCanLosslessPutDownHero()) {
            let param: IHeroSelectViewData = {
                originUuid: uuid,
                battleTeamId: this._teamId,
                battleTeamModuleId: this._moduleId,
                battleTeamForceShowDefaultPosImg: true,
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

    protected _onSwapHero(originPos: number, targetPos: number): void {
        BattleTeamModule.Ins.changePos(this._moduleId, this._teamId, originPos, targetPos, this._teamId);
    }

    protected _onPutOnHero(uuid: string): void {
        if (!this._teamId || !this._moduleId) return;

        // 这里依赖了布阵组件的本地数据已刷新
        let formationState = this._formationComp.getCurFormationState();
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

    protected _onPutDownHero(uuid: string, extParam: { type: HeroPutDownType_Hero_Enum; replaceHeroUuid?: string }): void {
        if (!this._teamId || !this._moduleId) return;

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

    private _onNormalPutDown(target: HeroModule, args: any[]): void {
        let putDownUuid = args[0];
        this._formationComp.confirmPutDown({ uuid: putDownUuid, type: HeroPutDownType_Hero_Enum.Normal });
    }

    private _onRebornPutDown(target: HeroModule, args: any[]): void {
        let putDownUuid = args[0];
        this._formationComp.confirmPutDown({ uuid: putDownUuid, type: HeroPutDownType_Hero_Enum.Rollback });
    }

    private _onChangePutDown(target: HeroModule, args: any[]): void {
        let putDownUuid = args[0];
        let newUuid = args[1];
        this._formationComp.confirmPutDown({ uuid: putDownUuid, type: HeroPutDownType_Hero_Enum.Change, replaceHeroUuid: newUuid });
    }

    private _onBattleTeamInfoUpdate(): void {
        if (!this._teamId || !this._moduleId) return;

        let uuid2PosMap = this._getUuid2PosMap();
        this._formationComp.updateUuid2BattlePosMap(uuid2PosMap);
        this._updateHeroList();
    }

    protected onClose(): void {
        super.onClose();
        this._moduleId = undefined;
        this._teamId = undefined;
    }
}