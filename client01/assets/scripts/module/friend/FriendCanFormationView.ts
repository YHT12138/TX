/*
 * @Descripttion:
 * @version:
 * @Author: yf
 * @Date: 2022-05-27 11:46:54
 * @LastEditors: yf
 * @LastEditTime: 2023-08-21 14:57:31
 */

import { ScrollerListComponent } from "../../component/ui/list/ScrollerListComponent";
import { ITabBarItemData, TabBarComponent } from "../../component/ui/tabbar/TabBarComponent";
import { FriendCansLO } from "../../config/FriendCansLO";
import { HeroLO } from "../../config/HeroLO";
import { BTN_COLOR, CAN_LEVEL_TO_MODULEID, HERO_Race_SORT_ORDER, PROFESSION_CONFIG } from "../../core/constant/ClientEnum";
import { UIMgr } from "../../core/manager/UIMgr";
import { PopMgr } from "../../core/popMessage/PopMgr";
import { DeviceUtils } from "../../extension/utils/DeviceUtils";
import { ResPathUtils } from "../../core/utils/ResPathUtils";
import { BasePanel } from "../../core/view/compoment/BasePanel";
import { BaseView } from "../../core/view/compoment/BaseView";
import { List } from "../../extension/basecore/List";
import { RefClass } from "../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../extension/components/GameBtn/BtnEventType";
import { GameSprite } from "../../extension/game/GameSprite";
import { EAttrType_Battle_Enum } from "../../proxy/proto/BattleProto";
import { EEntityType_Common_Enum, MODULE_Common_Enum } from "../../proxy/proto/CommonProto";
import { CanInfo_Friend_S2C } from "../../proxy/proto/FriendProto";
import { Hero_GameDef_S2C } from "../../proxy/proto/GameDefProto";
import { HeroProfessionType_Hero_Enum, HeroPutDownType_Hero_Enum } from "../../proxy/proto/HeroProto";
import { ModuleTeam_ModuleTeam_S2C } from "../../proxy/proto/ModuleTeamProto";
import { PublicPlayerInfo_PlayerInfo_S2C } from "../../proxy/proto/PlayerInfoProto";
import { FriendProxy } from "../../proxy/proxy/FriendProxy";
import { ChampionFightTeamItem } from "../champion/battle/ChampionFightTeamItem";
import { CommonButtonComponent } from "../common/component/CommonButtonComponent";
import { EntityDataLoader } from "../common/entites/EntityDataLoader";
import { HeroDataLoader } from "../common/entites/loader/HeroDataLoader";
import { HeroModule } from "../hero/HeroModule";
import { HeroFormationChangePosItemComp, IHeroFormationChangePosItemCompData } from "../hero/items/HeroFormationChangePosItemComp";
import { HeroFormationViewHeroItemComponent, IHeroFormationViewHeroItemComponentData } from "../hero/items/HeroFormationViewHeroItemComponent";
import { PlayerModule } from "../player/PlayerModule";
import { PlayerModuleEventType } from "../player/types/PlayerModuleEventType";
import { TeamFormationModule } from "../teamFormation/TeamFormationModule";
import { TeamFormationModuleEventType } from "../teamFormation/TeamFormationModuleEventType";
import { FriendCanInfoPanel } from "./FriendCanInfoPanel";



@RefClass
export class FriendCanFormationView extends BaseView {
    private _lb_leftFightCap: cc.Label;
    private _lb_rightFightCap: cc.Label;
    private _gp_enermyFormation: HeroFormationChangePosItemComp;
    private _gp_noEnemy: cc.Node;
    private _gp_hpRight: cc.Node;
    private _gp_hpLeft: cc.Node;
    private _gp_middle: cc.Widget;
    private _btn_extend: CommonButtonComponent;

    private _btn_capture: CommonButtonComponent;
    private _img_btnTipBg: GameSprite;
    private _lb_btnTip: cc.Label;

    private _formation: HeroFormationChangePosItemComp;
    private _list_heros: ScrollerListComponent<IHeroFormationViewHeroItemComponentData>;
    private _filterTabBar: TabBarComponent;
    private _closeBtn: CommonButtonComponent;

    private _teamLeaderIconLeft: GameSprite;
    private _teamNameLeft: cc.Label;
    private _lb_leftHp: cc.Label;
    private _teamLeaderIconRight: GameSprite;
    private _teamNameRight: cc.Label;
    private _lb_rightHp: cc.Label;

    private _currentIndex: number = 0;
    private _heroList: Hero_GameDef_S2C[] = [];

    private _canInfo: CanInfo_Friend_S2C
    private _ownerId: number

    private _moduleId = 0
    private _isExtend = false
    public constructor() {
        super()
        this.skinName = `friend/prefabs/friendCanFormationView`
        this.isOpaque = true
    }

    public init(root: cc.Node) {
        super.init(root);
        this._lb_leftFightCap = this.ResBase.getComponent("lb_leftFightCap", cc.Label);
        this._lb_rightFightCap = this.ResBase.getComponent("lb_rightFightCap", cc.Label);
        this._gp_enermyFormation = this.ResBase.getComponent("gp_enermyFormation", HeroFormationChangePosItemComp);
        this._gp_noEnemy = this.ResBase.getNode("gp_noEnemy");
        this._gp_hpRight = this.ResBase.getNode("gp_hpRight");
        this._gp_hpLeft = this.ResBase.getNode("gp_hpLeft");
        this._gp_middle = this.ResBase.getComponent("gp_middle", cc.Widget);
        this._btn_extend = this.ResBase.getComponent("btn_extend", CommonButtonComponent);

        this._btn_capture = this.ResBase.getComponent("btn_capture", CommonButtonComponent);
        this._img_btnTipBg = this.ResBase.getComponent("img_btnTipBg", GameSprite);
        this._lb_btnTip = this.ResBase.getComponent("lb_btnTip", cc.Label);

        this._formation = this.ResBase.getComponent("formation", HeroFormationChangePosItemComp);
        this._list_heros = this.ResBase.getComponent("list_heros", ScrollerListComponent);
        this._filterTabBar = this.ResBase.getComponent("filterTabBar", TabBarComponent);
        this._closeBtn = this.ResBase.getComponent("closeBtn", CommonButtonComponent);

        this._teamLeaderIconLeft = this.ResBase.getComponent("teamLeaderIconLeft", GameSprite);
        this._teamNameLeft = this.ResBase.getComponent("teamNameLeft", cc.Label);
        this._lb_leftHp = this.ResBase.getComponent("lb_leftHp", cc.Label);
        this._teamLeaderIconRight = this.ResBase.getComponent("teamLeaderIconRight", GameSprite);
        this._teamNameRight = this.ResBase.getComponent("teamNameRight", cc.Label);
        this._lb_rightHp = this.ResBase.getComponent("lb_rightHp", cc.Label);

        this._list_heros.setItemComponent(HeroFormationViewHeroItemComponent);
        this._gp_enermyFormation.setModelFlipX(true);

    }

    //在此处初始化界面数据
    public initRunData() {
        this._initTabBar();
        this._heroList.length = 0
        this._currentIndex = 0

        this._teamNameLeft.string = ""
        this._teamLeaderIconLeft.source = ``
        this._teamNameLeft.string = ""
        this._teamLeaderIconLeft.source = ``
    }

    public updateView(params?: any) {
        if (params && params.canInfo) {
            this._canInfo = params.canInfo
            this._ownerId = params.ownerId
            this._moduleId = CAN_LEVEL_TO_MODULEID[this._canInfo.level]
        }

        this._initFormation()
        this._updateHeroList()
        this._getFightCap()
    }


    addEvents() {
        this._closeBtn.addListener(BtnEventType.OnTouchTap, this.close, this)
        this._btn_capture.addListener(BtnEventType.OnTouchTap, this.onBtnCaptureTap, this)
        this._btn_extend.addListener(BtnEventType.OnTouchTap, this.onBtnExtendTap, this)

        this._filterTabBar.onItemSelectCallback = this._updateTab.bind(this);

        PlayerModule.Ins.addListener(PlayerModuleEventType.onPublicPlayerInfoR, this.onEnemyDataGet, this)
        TeamFormationModule.Ins.addListener(TeamFormationModuleEventType.ModuleTeamInfoUpdate, this.onChangeModuleHeroListDone, this)

        this._initEnermy()
    }

    removeEvents() {
        this._closeBtn.removeListener(BtnEventType.OnTouchTap, this.close, this)
        this._btn_capture.removeListener(BtnEventType.OnTouchTap, this.onBtnCaptureTap, this)
        this._btn_extend.removeListener(BtnEventType.OnTouchTap, this.onBtnExtendTap, this)

        this._filterTabBar.onItemSelectCallback = undefined

        PlayerModule.Ins.removeListener(PlayerModuleEventType.onPublicPlayerInfoR, this.onEnemyDataGet, this)
        TeamFormationModule.Ins.removeListener(TeamFormationModuleEventType.ModuleTeamInfoUpdate, this.onChangeModuleHeroListDone, this)

    }


    private _initTabBar(): void {
        let filterTypeList = [HeroProfessionType_Hero_Enum.Warrior, HeroProfessionType_Hero_Enum.Enchanter, HeroProfessionType_Hero_Enum.Assassinator, HeroProfessionType_Hero_Enum.Pastor, HeroProfessionType_Hero_Enum.Assistor, HeroProfessionType_Hero_Enum.Shooter];
        let dataList: ITabBarItemData[] = [];
        for (let i = 0; i < filterTypeList.length; i++) {
            let profession = filterTypeList[i];
            dataList.push({ icon: PROFESSION_CONFIG[profession].tabIcon, text: PROFESSION_CONFIG[profession].name, index: profession });
        }
        this._filterTabBar.canDisselect = true;
        this._filterTabBar.setData(dataList);
    }

    private _updateTab(index: number): void {
        this._currentIndex = index;
        this._updateHeroList();
    }

    private _initFormation(): void {
        let formationData: IHeroFormationChangePosItemCompData;

        let allTeams: ModuleTeam_ModuleTeam_S2C[] = []
        for (let i = 0; i < 5; i++) {
            if (i + 1 != this._canInfo.level) {
                let moduleId = CAN_LEVEL_TO_MODULEID[i + 1]
                let info = TeamFormationModule.Ins.getTeamInfoByModuleId(moduleId)
                if (info.moduleId == moduleId)
                    allTeams.push(info)
            }
        }
        let hasOnMap = {}
        allTeams.forEach(e => {
            e.heroList?.forEach(h => {
                hasOnMap[h.uuid] = true
            })
        })

        let allHeroList = HeroModule.Ins.heroList;
        this._heroList.length = 0
        allHeroList.forEach(e => {
            if (!hasOnMap[e.uuid]) {
                this._heroList.push(e)
            }
        })

        let uuid2PosMap = {}
        this._heroList.forEach(e => {
            if (e.pos) {
                uuid2PosMap[e.uuid] = e.pos
            }
        })

        this._heroList.sort((infoA, infoB) => {
            let heroLOA = HeroLO.get(infoA.code);
            let heroLOB = HeroLO.get(infoB.code);
            if (infoA.pos != infoB.pos) return infoA.pos && infoB.pos ? (infoA.pos - infoB.pos) : (infoB.pos - infoA.pos);
            if (infoA.starLevel != infoB.starLevel) return infoB.starLevel - infoA.starLevel;
            if (heroLOA.tier != heroLOB.tier) return heroLOA.tier - heroLOB.tier;
            if (infoA.level != infoB.level) return infoB.level - infoA.level;
            if (heroLOA.race != heroLOB.race) return HERO_Race_SORT_ORDER[heroLOB.race] - HERO_Race_SORT_ORDER[heroLOA.race];
            return infoA.code - infoB.code;
        })

        formationData = {
            uuid2PosMap: uuid2PosMap,
        }

        formationData.onHeroPutOn = this._onPutOnHero.bind(this);
        formationData.onHeroPutDown = this._onPutDownHero.bind(this);
        formationData.onHeroSwap = this._onHeroSwap.bind(this);
        this._formation.setData(formationData);
    }

    private _initEnermy() {
        if (this._canInfo.playerId) {
            this._gp_enermyFormation.node.active = true
            this._gp_noEnemy.active = false
            PlayerModule.Ins.getPublicPlayerData(this._canInfo.playerId, this._moduleId, 60, {
                playerId: this._canInfo.playerId,
                moduleId: this._moduleId
            })
            this._btn_capture.color = BTN_COLOR.YELLOW
            this._btn_capture.label.string = i18n`开 战`
            this._lb_btnTip.string = i18n`攻击占领者`
            this._img_btnTipBg.source = ResPathUtils.getCommonTexturePath('btn/common_img_huangk');
        } else {
            this._gp_enermyFormation.node.active = false
            this._gp_noEnemy.active = true
            let config = FriendCansLO.get(this._canInfo.level)
            this._teamNameRight.string = config.name
            this._teamLeaderIconRight.source = ``
            this._lb_rightHp.string = ''

            this._lb_rightFightCap.string = i18n`战力：???`
            this._btn_capture.color = BTN_COLOR.PURPLE
            this._btn_capture.label.string = i18n`布 阵`
            this._lb_btnTip.string = i18n`占领并布阵防守`
            this._img_btnTipBg.source = ResPathUtils.getCommonTexturePath('btn/common_img_zik');
            this._gp_hpRight.active = false
        }


    }

    private _updateHeroList(): void {
        let dataList: IHeroFormationViewHeroItemComponentData[] = [];
        let heroList = this._heroList;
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
                return this._currentIndex == TabBarComponent.NONE || this._currentIndex == 0 || this._currentIndex == profession
            }
            return false;
        });

        for (let i = 0; i < filteredHeroList.length; i++) {
            let filteredHero = filteredHeroList[i];
            dataList.push({
                hero: { type: EEntityType_Common_Enum.EEntityTypeHero, code: filteredHero.code, uuid: filteredHero.uuid },
                onSelect: this._onHeroSelect.bind(this),
                formationPos: this._formation.getCurPosByUuid(filteredHero.uuid),
            });
        }
        this._list_heros.replaceAll([].concat(dataList));
    }


    private _onPutOnHero(uuid: string): void {
        this._updateHeroList();
        this._getFightCap()
    }

    private _onPutDownHero(uuid: string, extParam: { type: HeroPutDownType_Hero_Enum, replaceHeroUuid?: string }): void {
        this._updateHeroList();
        this._getFightCap()
    }

    private _onHeroSelect(uuid: string, index: number): void {
        this._formation.operateHero(uuid);
        this._updateHeroList();
    }

    private _onHeroSwap(): void {
        this._updateHeroList();
    }

    private _getFightCap(): void {
        let curFormationState = this._formation.getCurFormationState();
        if (curFormationState.formation.length > 0) {
            TeamFormationModule.Ins.changeModuleHeroList(MODULE_Common_Enum.ModuleTeam, curFormationState.formation);
        } else {
            this.onChangeModuleHeroListDone(TeamFormationModule.Ins, [MODULE_Common_Enum.ModuleTeam])
        }
    }

    private onChangeModuleHeroListDone(source: TeamFormationModule, args: any[]) {
        let moduleId = args[0]
        if (moduleId == MODULE_Common_Enum.ModuleTeam) {
            let info = TeamFormationModule.Ins.getTeamInfoByModuleId(MODULE_Common_Enum.ModuleTeam)
            if (info) {
                this._lb_leftFightCap.string = i18n`战力：${info.fightCap || 0}`;
                let sum = 0
                let heroListData = []
                let maxLevel = 0
                let code = 0
                let dermaCode = 0;
                info.heroList?.forEach(e => {
                    let uuid = e.uuid
                    let hero = HeroModule.Ins.getHero(uuid)
                    if (hero) {
                        let attr = hero.attr
                        if (attr && attr[EAttrType_Battle_Enum.Life]) {
                            sum += attr[EAttrType_Battle_Enum.Life]
                        }
                        heroListData.push({
                            code: hero.code,
                            level: hero.level
                        })
                        if (hero.level > maxLevel) {
                            maxLevel = hero.level
                            code = hero.code
                            dermaCode = hero.dermaCode
                        }
                    }
                })
                let heroConfig = HeroLO.get(code)
                let heroDataLoader = EntityDataLoader.Ins.getDataLoaderByTypeCode(EEntityType_Common_Enum.EEntityTypeHero, code) as HeroDataLoader;
                heroDataLoader.showAvatar = dermaCode;
                this._teamLeaderIconLeft.source = heroConfig && heroDataLoader.icon || ""
                this._teamNameLeft.string = heroConfig && heroDataLoader.name || ""
                this._lb_leftHp.string = i18n`${sum}血量`

                this._gp_hpLeft.active = sum > 0
            } else {
                this._teamLeaderIconLeft.source = ""
                this._teamNameLeft.string = ""
                this._lb_leftHp.string = ``

                this._lb_leftFightCap.string = "0"
                this._gp_hpLeft.active = false
            }
        } else if (moduleId == this._moduleId) {
            let cb = args[1]
            let uuid = args[2]
            if (uuid == this.root.uuid) {
                FriendProxy.Ins.CaptureCanRequest({
                    playerId: this._ownerId,
                }, [{
                    playerId: this._ownerId,
                }])
                UIMgr.Ins.close(FriendCanInfoPanel)
                this.close()
            }
        }
    }


    private onEnemyDataGet(source: PlayerModule, args: any[]) {
        let c2s = args[1]
        if (c2s.playerId == this._canInfo.playerId && c2s.moduleId == this._moduleId) {
            let info = args[0] as PublicPlayerInfo_PlayerInfo_S2C
            let heroList = info.heroList || new List()

            let uuid2PosMap = {}
            heroList.forEach(e => {
                if (e.pos) {
                    uuid2PosMap[e.uuid] = e.pos
                }
            })
            let formationData: IHeroFormationChangePosItemCompData = {
                uuid2PosMap: uuid2PosMap,
                getHeroInfoFunc: (uuid) => {
                    let hero = {
                        code: 0,
                        level: 0,
                        sectionLevel: 0,
                        dermaCode: 0,
                    }
                    heroList.forEach(e => {
                        if (e.uuid == uuid) {
                            hero.code = e.code
                            hero.level = e.level
                            hero.sectionLevel = e.sectionLevel
                            hero.dermaCode = e.dermaCode
                        }
                    })
                    return hero
                }
            }

            this._gp_enermyFormation.setData(formationData);

            let sum = 0
            let heroListData = []

            let maxLevel = 0
            let code = 0
            let dermaCode = 0;
            info.heroList.forEach(hero => {
                let attr = hero.attr
                if (attr[EAttrType_Battle_Enum.Life]) {
                    sum += attr[EAttrType_Battle_Enum.Life]
                }
                heroListData.push({
                    code: hero.code,
                    level: hero.level
                })
                if (hero.level > maxLevel) {
                    maxLevel = hero.level
                    code = hero.code
                    dermaCode = hero.dermaCode
                }
            })
            let heroConfig = HeroLO.get(code)
            let heroDataLoader = EntityDataLoader.Ins.getDataLoaderByTypeCode(EEntityType_Common_Enum.EEntityTypeHero, code) as HeroDataLoader;
            heroDataLoader.showAvatar = dermaCode;
            this._teamLeaderIconRight.source = heroConfig && heroDataLoader.icon || ""
            this._teamNameRight.string = heroConfig && heroDataLoader.name || ""
            this._lb_rightHp.string = i18n`${sum}血量`

            this._gp_hpRight.active = sum > 0
            this._lb_rightFightCap.string = i18n`战力：${info.baseInfo.fightCap}`
        }


    }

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
        this._list_heros.scrollerView.node.getComponent(cc.Widget).updateAlignment()

        this._list_heros.scrollToIndex(0)
    }

    private onBtnCaptureTap() {
        let curFormationState = this._formation.getCurFormationState();
        if (curFormationState.formation.length <= 0) {
            PopMgr.Ins.show(i18n`至少上阵一名队士`)
            return
        }
        TeamFormationModule.Ins.changeModuleHeroList(this._moduleId, curFormationState.formation, undefined, this.root.uuid);
    }
}
