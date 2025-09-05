/*
 * @Descripttion:
 * @version:
 * @Author: yf
 * @Date: 2022-05-27 11:46:54
 * @LastEditors: yf
 * @LastEditTime: 2023-08-22 15:37:31
 */

import { ScrollerListComponent } from "../../../component/ui/list/ScrollerListComponent";
import { TabBarComponent } from "../../../component/ui/tabbar/TabBarComponent";
import { HeroLO } from "../../../config/HeroLO";
import { VoidDungeonCreepLO } from "../../../config/VoidDungeonCreepLO";
import { VoidDungeonLO } from "../../../config/VoidDungeonLO";
import { VoidDungeonPoolLO } from "../../../config/VoidDungeonPoolLO";
import { HERO_Race_SORT_ORDER } from "../../../core/constant/ClientEnum";
import { UIMgr } from "../../../core/manager/UIMgr";
import { PopMgr } from "../../../core/popMessage/PopMgr";
import { ResPathUtils } from "../../../core/utils/ResPathUtils";
import { BaseView } from "../../../core/view/compoment/BaseView";
import { Dictionary } from "../../../extension/basecore/Dictionary";
import { RefClass } from "../../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../../extension/components/GameBtn/BtnEventType";
import { GameSprite } from "../../../extension/game/GameSprite";
import { UILayerType } from "../../../extension/view/types/UILayerType";
import { EAttrType_Battle_Enum } from "../../../proxy/proto/BattleProto";
import { EEntityType_Common_Enum } from "../../../proxy/proto/CommonProto";
import { Hero_GameDef_S2C } from "../../../proxy/proto/GameDefProto";
import { HeroPutDownType_Hero_Enum } from "../../../proxy/proto/HeroProto";
import { VoidDungeonProxy } from "../../../proxy/proxy/VoidDungeonProxy";
import { ActEntranceView } from "../../activity/ActEntranceView";
import { CommonButtonComponent } from "../../common/component/CommonButtonComponent";
import { EntityDataLoader } from "../../common/entites/EntityDataLoader";
import { HeroDataLoader } from "../../common/entites/loader/HeroDataLoader";
import { CommonHeroInfoDetailView } from "../../common/view/CommonHeroInfoDetailView";
import { TeamFormationModule } from "../../teamFormation/TeamFormationModule";
import { HeroModule } from "../HeroModule";
import { HeroQuickTrainView } from "../HeroQuickTrainView";
import { HeroFormationChangePosItemComp, IHeroFormationChangePosItemCompData } from "../items/HeroFormationChangePosItemComp";
import { HeroFormationViewHeroItemComponent, IHeroFormationViewHeroItemComponentData } from "../items/HeroFormationViewHeroItemComponent";
import { EHeroEventType } from "../types/EHeroEventType";
import { HeroVoidChallengeLevelPanel } from "./HeroVoidChallengeLevelPanel";

@RefClass
export class HeroVoidChallengeFormationView extends BaseView {
    private _lb_leftFightCap: cc.Label;
    private _lb_rightFightCap: cc.Label;
    private _gp_enermyFormation: HeroFormationChangePosItemComp;
    private _gp_noEnemy: cc.Node;
    private _gp_hpRight: cc.Node;
    private _gp_hpLeft: cc.Node;
    private _gp_middle: cc.Widget;

    private _formation: HeroFormationChangePosItemComp;
    private _list_heros: ScrollerListComponent<IHeroFormationViewHeroItemComponentData>;
    private _closeBtn: CommonButtonComponent;

    private _teamLeaderIconLeft: GameSprite;
    private _teamNameLeft: cc.Label;
    private _lb_leftHp: cc.Label;
    private _teamLeaderIconRight: GameSprite;
    private _teamNameRight: cc.Label;
    private _lb_rightHp: cc.Label;

    private _btn_challenge: CommonButtonComponent;


    private _currentIndex: number = 0;
    private _heroList: Hero_GameDef_S2C[] = [];


    private _type = 0
    private _id = -1
    public constructor() {
        super()
        this.skinName = `hero/prefabs/heroVoid/heroVoidChallengeFormationView.prefab`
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

        this._formation = this.ResBase.getComponent("formation", HeroFormationChangePosItemComp);
        this._list_heros = this.ResBase.getComponent("list_heros", ScrollerListComponent);
        this._closeBtn = this.ResBase.getComponent("closeBtn", CommonButtonComponent);

        this._teamLeaderIconLeft = this.ResBase.getComponent("teamLeaderIconLeft", GameSprite);
        this._teamNameLeft = this.ResBase.getComponent("teamNameLeft", cc.Label);
        this._lb_leftHp = this.ResBase.getComponent("lb_leftHp", cc.Label);
        this._teamLeaderIconRight = this.ResBase.getComponent("teamLeaderIconRight", GameSprite);
        this._teamNameRight = this.ResBase.getComponent("teamNameRight", cc.Label);
        this._lb_rightHp = this.ResBase.getComponent("lb_rightHp", cc.Label);

        this._list_heros.setItemComponent(HeroFormationViewHeroItemComponent);
        this._gp_enermyFormation.setModelFlipX(true);

        this._btn_challenge = this.ResBase.getComponent("btn_challenge", CommonButtonComponent);

    }

    //在此处初始化界面数据
    public initRunData(args?) {
        if (args) {
            this._type = args.type
            this._id = args.id
        }
        this._heroList.length = 0
        this._currentIndex = 0

        this._teamNameLeft.string = ""
        this._teamLeaderIconLeft.source = ``
        this._teamNameLeft.string = ""
        this._teamLeaderIconLeft.source = ``

        this._list_heros.scrollerView.scrollToTop()
    }

    public updateView(params?: any) {
        let info = HeroModule.Ins.voidDungeonInfo
        if (!info.heroes || !info.info) {
            PopMgr.Ins.show(`获取数据失败`)
            return
        }
        this._initFormation()
        this._initEnermy()
        this._updateHeroList()
    }


    addEvents() {
        this._btn_challenge.addListener(BtnEventType.OnTouchTap, this._onBtnChallengeTap, this)
        this._closeBtn.addListener(BtnEventType.OnTouchTap, this.close, this)

        HeroModule.Ins.addListener(EHeroEventType.VoidDugeonPutOnHeroRResponse, this.onPutOnHeroResponse, this)

    }

    removeEvents() {
        this._btn_challenge.removeListener(BtnEventType.OnTouchTap, this._onBtnChallengeTap, this)
        this._closeBtn.removeListener(BtnEventType.OnTouchTap, this.close, this)

        HeroModule.Ins.removeListener(EHeroEventType.VoidDugeonPutOnHeroRResponse, this.onPutOnHeroResponse, this)

    }

    private _initFormation(): void {
        let config = VoidDungeonLO.get(this._id)
        if (!config) {
            PopMgr.Ins.show(`获取配置失败`)
            return
        }
        let voidId = config.voidHeroid
        let voidHeroCode = VoidDungeonPoolLO.get(voidId).code

        let allHeroes = HeroModule.Ins.voidDungeonInfo.heroes
        let canUseHeros = HeroModule.Ins.voidDungeonInfo.info.heroesPool.getValue(this._type).heroUuids

        let heroes = []
        allHeroes.forEach(e => {
            if (canUseHeros.indexOf(e.uuid) >= 0 || e.code == voidHeroCode) {
                heroes.push(e)
            }
        })


        this._heroList.length = 0
        heroes.forEach(e => {
            this._heroList.push(e)
            if (HeroLO.get(e.code).isVoidHero)
                e.pos = 1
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

        let formationData: IHeroFormationChangePosItemCompData;
        formationData = {
            uuid2PosMap: uuid2PosMap,
        }

        formationData.onHeroPutOn = this._onPutOnHero.bind(this);
        formationData.onHeroPutDown = this._onPutDownHero.bind(this);
        formationData.onHeroSwap = this._onHeroSwap.bind(this);
        formationData.getHeroInfoFunc = this._getHero.bind(this);
        formationData.tryHeroPutDown = this._tryHeroPutDown.bind(this);
        this._formation.setData(formationData);
    }

    private _getHero(uuid: string) {
        let heroes = HeroModule.Ins.voidDungeonInfo.heroes
        let ret = heroes.filter(e => {
            if (e.uuid == uuid) return true
        })[0]
        return ret
    }
    private _tryHeroPutDown(uuid: string) {
        let heroes = HeroModule.Ins.voidDungeonInfo.heroes
        let ret = heroes.filter(e => {
            if (e.uuid == uuid) return true
        })[0]
        if (ret) {
            let config = HeroLO.get(ret.code)
            if (config.isVoidHero) {
                PopMgr.Ins.show(`必须上阵传说队士`)
            } else {
                this._formation.confirmPutDown({
                    uuid: uuid
                })
            }
        }
    }

    private _initEnermy() {
        this._gp_enermyFormation.node.active = true
        this._gp_noEnemy.active = false

        let config = VoidDungeonLO.get(this._id)
        if (!config) {
            PopMgr.Ins.show(`获取配置失败`)
            return
        }

        let creeps = JSON.parse(config.creepsPool) as number[]

        let uuid2PosMap = {}
        creeps.forEach((id, index) => {
            if (id > 0) {
                uuid2PosMap[id] = index + 1
            }
        })
        let formationData: IHeroFormationChangePosItemCompData = {
            uuid2PosMap: uuid2PosMap,
            getHeroInfoFunc: (id) => {
                let creepsPoolConfig = VoidDungeonCreepLO.get(parseInt(id))
                let hero = {
                    code: creepsPoolConfig.code,
                    level: creepsPoolConfig.level,
                    sectionLevel: 0,
                    dermaCode: 0,
                }
                return hero
            }
        }

        this._gp_enermyFormation.setData(formationData);

        let sum = 0

        let maxLevel = 0
        let code = 0
        creeps.forEach(id => {
            if (id > 0) {
                let creepsPoolConfig = VoidDungeonCreepLO.get(id)

                if (creepsPoolConfig.level > maxLevel) {
                    maxLevel = creepsPoolConfig.level
                    code = creepsPoolConfig.code
                }

            }
        })
        let heroConfig = HeroLO.get(code)
        let heroDataLoader = EntityDataLoader.Ins.getDataLoaderByTypeCode(EEntityType_Common_Enum.EEntityTypeHero, code) as HeroDataLoader;
        this._teamLeaderIconRight.source = heroConfig && heroDataLoader.icon || ""
        this._teamNameRight.string = heroConfig && heroDataLoader.name || ""
        this._lb_rightHp.string = ``

        this._gp_hpRight.active = sum > 0
        this._lb_rightFightCap.string = `战力：？？？？？`
    }

    private _updateHeroList(): void {
        let dataList: IHeroFormationViewHeroItemComponentData[] = [];
        let heroList = this._heroList;
        let filteredHeroList = heroList.filter((hero: Hero_GameDef_S2C, index: number) => {
            let heroLO = HeroLO.get(hero.code);
            if (heroLO.profession) {
                return this._currentIndex == TabBarComponent.NONE || this._currentIndex == 0 || this._currentIndex == heroLO.profession;
            }
            return false;
        });

        for (let i = 0; i < filteredHeroList.length; i++) {
            let filteredHero = filteredHeroList[i];
            dataList.push({
                hero: {
                    type: EEntityType_Common_Enum.EEntityTypeHero, code: filteredHero.code, uuid: filteredHero.uuid,
                    originData: filteredHero
                },
                onSelect: this._onHeroSelect.bind(this),
                formationPos: this._formation.getCurPosByUuid(filteredHero.uuid),
                onLongClick: (uuid) => {
                    let hero = heroList.filter(e => { return e.uuid == uuid })[0]
                    if (hero) {
                        UIMgr.Ins.open(CommonHeroInfoDetailView, UILayerType.View, { hero: hero });
                    }
                }
            });
        }
        this._list_heros.replaceAll([].concat(dataList));

        let uuidListOnPos = this._formation.uuidListOnPos
        let sum = 0
        uuidListOnPos.forEach(uuid => {
            let hero = this._getHero(uuid)
            let attr = hero.attr
            let life = attr && attr.getValue(EAttrType_Battle_Enum.Life) || 0
            sum += life
        })
        this._lb_leftHp.string = `${sum}血量`
    }


    private _onPutOnHero(uuid: string): void {
        this._updateHeroList();
    }

    private _onPutDownHero(uuid: string, extParam: { type: HeroPutDownType_Hero_Enum, replaceHeroUuid?: string }): void {
        this._updateHeroList();
    }

    private _onHeroSelect(uuid: string, index: number): void {
        this._formation.operateHero(uuid);
        this._updateHeroList();
    }

    private _onHeroSwap(): void {
        this._updateHeroList();
    }


    private onPutOnHeroResponse(source: TeamFormationModule, args: any[]) {
        VoidDungeonProxy.Ins.ChallengeDungeonRequest({ id: this._id }, [this._id])
        UIMgr.Ins.close(HeroVoidChallengeLevelPanel)
        UIMgr.Ins.close(ActEntranceView)
        this.close()
    }


    private _onBtnChallengeTap() {
        let hasVoid = false
        this._heroList.forEach(e => {
            if (HeroLO.get(e.code).isVoidHero)
                hasVoid = true
        })
        if (!hasVoid) {
            PopMgr.Ins.show(`必须上阵传说队士`)
            return
        }

        let putOnHeroes = new Dictionary<number, string>()
        let uuidListOnPos = this._formation.uuidListOnPos
        for (let i = 0; i < uuidListOnPos.length; i++) {
            if (uuidListOnPos[i])
                putOnHeroes.setValue(i + 1, uuidListOnPos[i])
        }

        VoidDungeonProxy.Ins.PutOnHeroRequest({
            type: this._type,
            putOnHeroes: putOnHeroes
        })
    }
}
