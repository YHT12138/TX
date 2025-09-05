import { ScrollerListComponent } from "../../../component/ui/list/ScrollerListComponent";
import { ITabBarItemData, TabBarComponent } from "../../../component/ui/tabbar/TabBarComponent";
import { CreepLO } from "../../../config/CreepLO";
import { HeroLO } from "../../../config/HeroLO";
import { PROFESSION_CONFIG } from "../../../core/constant/ClientEnum";
import { UIMgr } from "../../../core/manager/UIMgr";
import { PopMgr } from "../../../core/popMessage/PopMgr";
import { NumberFormatUtils } from "../../../core/utils/NumberFormatUtils";
import { BaseView } from "../../../core/view/compoment/BaseView";
import { Dictionary } from "../../../extension/basecore/Dictionary";
import { RefClass } from "../../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../../extension/components/GameBtn/BtnEventType";
import { GameLabel } from "../../../extension/game/GameLabel";
import { GameSprite } from "../../../extension/game/GameSprite";
import { UILayerType } from "../../../extension/view/types/UILayerType";
import { EEntityType_Common_Enum, MODULE_Common_Enum } from "../../../proxy/proto/CommonProto";
import { Hero_GameDef_S2C } from "../../../proxy/proto/GameDefProto";
import { HeroProfessionType_Hero_Enum, HeroPutDownType_Hero_Enum } from "../../../proxy/proto/HeroProto";
import { BattleTeamModule } from "../../battleTeam/BattleTeamModule";
import { BattleTeamModuleEventType } from "../../battleTeam/types/BattleTeamModuleEventType";
import { ColorCostBtnComponent } from "../../common/component/ColorCostBtnComponent";
import { CommonButtonComponent } from "../../common/component/CommonButtonComponent";
import { EntityDataLoader } from "../../common/entites/EntityDataLoader";
import { IEntityData } from "../../common/entites/base/IEntityData";
import { RewardList } from "../../common/entites/base/RewardList";
import { HeroDataLoader } from "../../common/entites/loader/HeroDataLoader";
import { CommonRewardPreviewView } from "../../common/entites/view/CommonRewardPreviewView";
import { ICommonRewardData } from "../../common/entites/view/ICommonRewardData";
import { HeroModule } from "../../hero/HeroModule";
import { HeroFormationChangePosItemComp, IFormationHeroInfo, IHeroFormationChangePosItemCompData } from "../../hero/items/HeroFormationChangePosItemComp";
import { HeroFormationViewHeroFormationItemComponent, IHeroFormationViewHeroFormationItemComponentData } from "../../hero/items/HeroFormationViewHeroFormationItemComponent";
import { IHeroFormationViewHeroItemComponentData, HeroFormationViewHeroItemComponent } from "../../hero/items/HeroFormationViewHeroItemComponent";
import { EHeroEventType } from "../../hero/types/EHeroEventType";
import { HeroUtils } from "../../hero/utils/HeroUtils";
import { IHeroRebornPutDownPanelData, HeroRebornPutDownPanel } from "../../hero/views/HeroRebornPutDownPanel";
import { HeroSelectView, IHeroSelectViewData } from "../../hero/views/HeroSelectView";

export interface ProFormationViewData {
    /**怪物 */
    creeps?: Dictionary<number, string>;
    /**奖励 */
    rewardList: IEntityData[];
    /**怪物战力 */
    fightCapacity?: number;
    /**挑战按钮显示信息 */
    challengeBtnInfo?: { costIcon?: string; costTxt?: string; btnTxt?: string };
    // 点击挑战列表按钮回调
    clickChalListBtnCb?: () => void;
    /**模块ID */
    moduleId: MODULE_Common_Enum;
    /**可选职业 */
    profession: number[];
    /**队伍ID */
    teamId: number;
    /**点击确定按钮的回调，返回是否立即关闭界面 */
    confirmCb?: (formation: Dictionary<number, string>) => boolean;
}

/**
 * 职业塔布阵界面
 */
@RefClass
export class ProFormationView extends BaseView {
    ///右边
    private _lb_rightFightCap: cc.Label;
    private _gp_enermyFormation: HeroFormationChangePosItemComp;
    private _creepComp: HeroFormationViewHeroFormationItemComponent[] = []
    private _lb_rightHp: cc.Label;
    private _teamNameRight: cc.Label;
    private _teamLeaderIconRight: GameSprite;

    ///左边
    private _lb_leftFightCap: cc.Label;
    private _formation: HeroFormationChangePosItemComp;
    private _lb_leftHp: cc.Label;
    private _teamNameLeft: cc.Label;
    private _teamLeaderIconLeft: GameSprite;

    //////
    private _challengeBtn: ColorCostBtnComponent;
    private _closeBtn: CommonButtonComponent;
    private _openChalListViewBtn: CommonButtonComponent;
    private _rewBtn: CommonButtonComponent;

    private _filterTabBar: TabBarComponent;
    private _heroList: ScrollerListComponent<IHeroFormationViewHeroItemComponentData>;
    protected _formatTipsTxt: GameLabel;
    private _gp_middle: cc.Widget;
    private _btn_extend: CommonButtonComponent;

    //////
    private _data: ProFormationViewData = undefined;
    private _moduleId: number = 0;
    private _currentIndex: number = 0;
    private _teamId: number = 0;
    private _heros: Hero_GameDef_S2C[];
    private _heroDic = new Dictionary<string, Hero_GameDef_S2C>();

    public constructor() {
        super()
        this.skinName = 'champion/prefabs/profFormationView'
        this.isOpaque = true
    }

    public init(root: cc.Node) {
        super.init(root);
        this._lb_leftFightCap = this.ResBase.getComponent("lb_leftFightCap", cc.Label);
        this._lb_rightFightCap = this.ResBase.getComponent("lb_rightFightCap", cc.Label);
        this._gp_enermyFormation = this.ResBase.getComponent("gp_enermyFormation", HeroFormationChangePosItemComp);
        this._creepComp = [];
        this._gp_enermyFormation.posNodes.forEach((value) => {
            let comp = value.getComponent(HeroFormationViewHeroFormationItemComponent);
            this._creepComp.push(comp);
        })
        this._gp_middle = this.ResBase.getComponent("gp_middle", cc.Widget);
        this._btn_extend = this.ResBase.getComponent("btn_extend", CommonButtonComponent);
        this._challengeBtn = this.ResBase.getComponent("challengeBtn", ColorCostBtnComponent);
        this._formatTipsTxt = this.ResBase.getComponent("formatTipsTxt", GameLabel);
        this._formation = this.ResBase.getComponent("formation", HeroFormationChangePosItemComp);
        this._heroList = this.ResBase.getComponent("list_heros", ScrollerListComponent);
        this._filterTabBar = this.ResBase.getComponent("filterTabBar", TabBarComponent);
        this._closeBtn = this.ResBase.getComponent("closeBtn", CommonButtonComponent);
        this._teamLeaderIconLeft = this.ResBase.getComponent("teamLeaderIconLeft", GameSprite);
        this._teamNameLeft = this.ResBase.getComponent("teamNameLeft", cc.Label);
        this._lb_leftHp = this.ResBase.getComponent("lb_leftHp", cc.Label);
        this._teamLeaderIconRight = this.ResBase.getComponent("teamLeaderIconRight", GameSprite);
        this._teamNameRight = this.ResBase.getComponent("teamNameRight", cc.Label);
        this._lb_rightHp = this.ResBase.getComponent("lb_rightHp", cc.Label);
        this._heroList.setItemComponent(HeroFormationViewHeroItemComponent);
        this._gp_enermyFormation.setModelFlipX(true);
        this._openChalListViewBtn = this.ResBase.getComponent("openChalListViewBtn", CommonButtonComponent);
        this._rewBtn = this.ResBase.getComponent("rewBtn", CommonButtonComponent);
        this._initTabBar();
    }

    private _onNormalPutDown(target: HeroModule, args: any[]): void {
        let putDownUuid = args[0];
        this._formation.confirmPutDown({ uuid: putDownUuid, type: HeroPutDownType_Hero_Enum.Normal });
    }
    private _onRebornPutDown(target: HeroModule, args: any[]): void {
        let putDownUuid = args[0];
        this._formation.confirmPutDown({ uuid: putDownUuid, type: HeroPutDownType_Hero_Enum.Rollback });
    }

    private _onChangePutDown(target: HeroModule, args: any[]): void {
        let putDownUuid = args[0];
        let newUuid = args[1];

        let bindUuid = HeroModule.Ins.voidBindMap[newUuid]
        if (bindUuid) {
            let pos = this._formation.getCurPosByUuid(bindUuid)
            if (pos > 0) {
                PopMgr.Ins.show(i18n`羁绊绑定的队士不能一起上阵`)
                return
            }
        }

        this._formation.confirmPutDown({ uuid: putDownUuid, type: HeroPutDownType_Hero_Enum.Change, replaceHeroUuid: newUuid });
    }


    protected addEvents(): void {
        this._closeBtn.addListener(BtnEventType.OnTouchTap, this.close, this);
        this._rewBtn.addListener(BtnEventType.OnTouchEnd, this._btnRewTap, this);
        this._openChalListViewBtn.addListener(BtnEventType.OnTouchTap, this._onOpenChalListViewBtnTouchEndHandler, this);
        this._challengeBtn.addListener(BtnEventType.OnTouchEnd, this._btnFun, this)
        BattleTeamModule.Ins.addListener(BattleTeamModuleEventType.BattleTeamInfoUpdate, this._onBattleTeamInfoUpdate, this);

        HeroModule.Ins.addListener(EHeroEventType.NormalPutDown, this._onNormalPutDown, this);
        HeroModule.Ins.addListener(EHeroEventType.RebornPutDown, this._onRebornPutDown, this);
        HeroModule.Ins.addListener(EHeroEventType.ChangePutDown, this._onChangePutDown, this);
        this._btn_extend.addListener(BtnEventType.OnTouchTap, this.onBtnExtendTap, this)

    }

    protected removeEvents(): void {
        this._closeBtn.removeListener(BtnEventType.OnTouchTap, this.close, this);
        this._rewBtn.removeListener(BtnEventType.OnTouchEnd, this._btnRewTap, this);
        this._openChalListViewBtn.removeListener(BtnEventType.OnTouchTap, this._onOpenChalListViewBtnTouchEndHandler, this);
        this._challengeBtn.removeListener(BtnEventType.OnTouchEnd, this._btnFun, this)
        BattleTeamModule.Ins.removeListener(BattleTeamModuleEventType.BattleTeamInfoUpdate, this._onBattleTeamInfoUpdate, this);
        HeroModule.Ins.removeListener(EHeroEventType.NormalPutDown, this._onNormalPutDown, this);
        HeroModule.Ins.removeListener(EHeroEventType.RebornPutDown, this._onRebornPutDown, this);
        HeroModule.Ins.removeListener(EHeroEventType.ChangePutDown, this._onChangePutDown, this);
        this._btn_extend.removeListener(BtnEventType.OnTouchTap, this.onBtnExtendTap, this)
    }


    private _onBattleTeamInfoUpdate(): void {
        if (!this._teamId || !this._moduleId) return;

        let uuid2PosMap = this._getUuid2PosMap();
        this._formation.updateUuid2BattlePosMap(uuid2PosMap);
        this._updateHeroList();
    }

    private _btnFun() {
        if (this._data.confirmCb) {
            let formation = this._formation.getCurFormationState().formation;
            if (this._data.confirmCb(formation)) {
                this.close();
            }
        }
    }

    private _initTabBar(): void {
        let filterTypeList = [HeroProfessionType_Hero_Enum.Warrior, HeroProfessionType_Hero_Enum.Enchanter, HeroProfessionType_Hero_Enum.Assassinator, HeroProfessionType_Hero_Enum.Pastor, HeroProfessionType_Hero_Enum.Assistor, HeroProfessionType_Hero_Enum.Shooter];
        let dataList: ITabBarItemData[] = [];
        for (let i = 0; i < filterTypeList.length; i++) {
            let profession = filterTypeList[i];
            dataList.push({ icon: PROFESSION_CONFIG[profession].tabIcon, text: PROFESSION_CONFIG[profession].name, index: profession });
        }
        this._currentIndex = 0;
        this._filterTabBar.canDisselect = true;
        this._filterTabBar.onItemSelectCallback = this._updateFilterTab.bind(this);
        this._filterTabBar.setData(dataList);
    }

    protected _updateFilterTab(index: number): void {
        this._currentIndex = index;
        this._updateHeroList();
    }


    private _updateFormation(): void {
        let formationData = this.getFormationCompData();
        this._formation.setData(formationData);
    }

    private getFormationCompData(): IHeroFormationChangePosItemCompData {
        let formationData: IHeroFormationChangePosItemCompData = {
            uuid2PosMap: this._getUuid2PosMap?.()
        };
        formationData.onHeroPutOn = this._onPutOnHero.bind(this);
        formationData.onHeroPutDown = this._onPutDownHero.bind(this);
        formationData.onHeroSwap = this._onSwapHero.bind(this);
        formationData.getHeroInfoFunc = this._getHeroInfo.bind(this);
        formationData.tryHeroPutDown = this._tryPutDownHero.bind(this);
        formationData.tryHeroPutOn = this._tryPutOnHero.bind(this);
        return formationData;
    }
    protected _tryPutOnHero(uuid: string): void {
        let bindUuid = HeroModule.Ins.voidBindMap[uuid]
        if (bindUuid) {
            let pos = this._formation.getCurPosByUuid(bindUuid)
            if (pos > 0) {
                PopMgr.Ins.show(i18n`羁绊绑定的队士不能一起上阵`)
                return
            }
        }


        this._formation.confirmPutOn({ uuid: uuid });
    }







    protected _tryPutDownHero(uuid: string): void {
        if (!this._teamId || !this._moduleId) return;

        if (HeroUtils.isCanLosslessPutDownHero()) {
            let param: IHeroSelectViewData = {
                originUuid: uuid,
                battleTeamId: this._teamId,
                battleTeamModuleId: this._moduleId,
                battleTeamForceShowDefaultPosImg: true,
                clickOkBtnFunc: (targetUuid) => {
                    let putDownUuid = uuid;
                    let newUuid = targetUuid;

                    let bindUuid = HeroModule.Ins.voidBindMap[newUuid]
                    if (bindUuid) {
                        let pos = this._formation.getCurPosByUuid(bindUuid)
                        if (pos > 0) {
                            PopMgr.Ins.show(i18n`羁绊绑定的队士不能一起上阵`)
                            return
                        }
                    }

                    this._formation.confirmPutDown({ uuid: putDownUuid, type: HeroPutDownType_Hero_Enum.Change, replaceHeroUuid: newUuid });

                },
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
        let limitProf = this._data.profession ?? [];
        if (limitProf.length) {
            data.gray = !limitProf.includes(profession);
        }
        return data;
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
    protected _onPutOnHero(uuid: string): void {
        if (!this._teamId || !this._moduleId) return;

        // 这里依赖了布阵组件的本地数据已刷新
        let formationState = this._formation.getCurFormationState();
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





    private _getUuid2PosMap(): { [uuid: string]: number } {
        if (this._teamId && this._moduleId) {
            return BattleTeamModule.Ins.getUuid2BattlePosMap(this._moduleId, this._teamId);
        } else {
            return {};
        }
    }



    public initRunData(args: ProFormationViewData): void {
        this._data = args;
        this._moduleId = args.moduleId;
        this._teamId = args.teamId;
        this._rewBtn.node.active = false;

        this._currentIndex = 0;
        this._filterTabBar.setIndex(TabBarComponent.NONE, false);
        this._heros = [];
        this._heroDic.clear();

        this.heroList();

        this._updateFormation();
        this._updateConst();
        this._updateHeroList();
    }

    private _updateConst() {

        let loader: HeroDataLoader = undefined;

        for (let i = 0; i < 5; i++) {
            let pos = i;
            let comp = this._creepComp[pos];
            let value = this._data.creeps.getValue(pos + 1);
            if (value) {
                let creepCode: number = (JSON.parse(value))[0];
                let creepInfo = CreepLO.get(creepCode);
                let hero: IFormationHeroInfo = {
                    code: creepInfo.heroId,
                    level: creepInfo.level,
                    sectionLevel: HeroUtils.getHeroSectionByLevel(creepInfo.level)
                }
                let useData: IHeroFormationViewHeroFormationItemComponentData = {
                    hero: hero
                }
                if (comp) comp.setData(useData);
                if (!loader) {
                    loader = EntityDataLoader.Ins.getDataLoaderByTypeCode(EEntityType_Common_Enum.EEntityTypeHero, creepInfo.heroId) as HeroDataLoader;
                }
            }
            else {
                if (comp) comp.setData({});
            }
        }
        this._lb_rightFightCap.string = `战力:${NumberFormatUtils.formatNumStyle1(this._data.fightCapacity)}`;
        this._lb_rightHp.string = '';
        this._teamNameRight.string = loader.name;
        this._teamLeaderIconRight.source = loader.icon;


        let showCost = this._data.challengeBtnInfo?.costIcon && this._data.challengeBtnInfo?.costIcon;
        if (showCost) {
            this._challengeBtn.costIcon.source = this._data.challengeBtnInfo.costIcon;
            this._challengeBtn.costNum.string = this._data.challengeBtnInfo.costTxt;
        } else {
            this._challengeBtn.cost = undefined;
        }
        this._challengeBtn.string = this._data.challengeBtnInfo?.btnTxt ?? i18n("挑 战");




        let professionTxt: string = '';
        this._data.profession.forEach((pfor, index, arr) => {
            professionTxt += `${PROFESSION_CONFIG[pfor]?.name ?? 'error'}${index < (arr.length - 1) ? '、' : ''}`;
        })
        this._formatTipsTxt.string = `可选择${professionTxt}出战`;

    }


    private _onOpenChalListViewBtnTouchEndHandler() {
        if (!this._data.clickChalListBtnCb) {
            this.logWarning("未设置clickChalListBtnCb");
            return;
        }
        this._data.clickChalListBtnCb();
    }

    private _btnRewTap() {
        let rewardList = new RewardList()
        let data: ICommonRewardData = {
            entityList: rewardList
        }
        this._data.rewardList.forEach((value) => {
            let loaderInfo = EntityDataLoader.Ins.getDataLoader(value);
            if (loaderInfo) rewardList.addEntity(loaderInfo);
        })
        UIMgr.Ins.open(CommonRewardPreviewView, UILayerType.View, data)
    }


    private _updateHeroList(): void {
        let dataList = this._getShowHeroList();
        this._heroList.replaceAll([].concat(dataList));

        //
        // let allHp = 0;
        let allFight = 0;
        let loader: HeroDataLoader = undefined

        let map = this._formation.getCurFormationState().formation
        for (let i = 0; i < 5; i++) {
            let pos = i + 1;
            let uuid = map.getValue(pos);
            if (uuid) {
                let hero = this._heroDic.getValue(uuid);
                allFight += hero.fightCap
                // allHp += (hero.attr.getValue(EAttrType_Battle_Enum.Life));
                if (!loader) {
                    loader = EntityDataLoader.Ins.getDataLoaderByTypeCode(EEntityType_Common_Enum.EEntityTypeHero, hero.code) as HeroDataLoader;

                }
            }
        }

        this._lb_leftHp.string = ''
        this._lb_leftFightCap.string = `战力:${NumberFormatUtils.formatNumStyle1(allFight)}`;
        this._teamNameLeft.string = loader?.name ?? ''
        this._teamLeaderIconLeft.source = loader?.icon ?? ''

    }

    private heroList(): Hero_GameDef_S2C[] {
        if (this._heros.length > 0) {
            return this._heros;
        }
        this._heros = [];
        this._heroDic.clear();
        let heroList = HeroModule.Ins.heroList.getArray();
        let limitProf = this._data?.profession ?? [];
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


        this._heros = heroList;
        heroList.forEach((value) => {
            this._heroDic.setValue(value.uuid, value);
        })
        return heroList;

    }


    private _getShowHeroList(): IHeroFormationViewHeroItemComponentData[] {
        let dataList: IHeroFormationViewHeroItemComponentData[] = [];
        let heroList = this.heroList();
        let uuidMap = {}
        heroList.forEach(e => {
            uuidMap[e.uuid] = e
        })
        let filteredHeroList = heroList.filter((hero: Hero_GameDef_S2C, index: number) => {
            let heroLO = HeroLO.get(hero.code);
            let profession = heroLO.profession
            if (heroLO.isVoidHero && hero.boundHeroUuid) {
                let bindHero = uuidMap[hero.boundHeroUuid]
                if (bindHero) {
                    profession = HeroLO.get(bindHero.code).profession;
                }
            }
            if (profession) {
                return this._currentIndex == TabBarComponent.NONE || this._currentIndex == 0 || this._currentIndex == profession;
            }
            return false;
        });
        for (let i = 0; i < filteredHeroList.length; i++) {
            let filteredHero = filteredHeroList[i];
            dataList.push({
                hero: { type: EEntityType_Common_Enum.EEntityTypeHero, code: filteredHero.code, uuid: filteredHero.uuid, originData: filteredHero },
                onSelect: this._onHeroSelect.bind(this),
                formationPos: this._formation.getCurPosByUuid(filteredHero.uuid),
            });
        }






        let limitProf = this._data.profession ?? [];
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

    private _onHeroSelect(uuid: string, index: number): void {
        this._formation.operateHero(uuid);
        this._updateHeroList();
    }

    private _isExtend = false

    private onBtnExtendTap() {
        if (this._isExtend) {
            this._gp_middle.top = 150
            this._isExtend = false
            this._btn_extend.label.string = i18n`展 开`
        } else {
            this._gp_middle.top = -100
            this._isExtend = true
            this._btn_extend.label.string = i18n`收 起`
        }
        this._gp_middle.updateAlignment()
        this._heroList.scrollerView.node.getComponent(cc.Widget).updateAlignment()
        this._heroList.scrollToIndex(0)
    }


}
