/*
 * @Author: yg
 * @Date: 2023/08/04
 * @Description: 角斗场布阵界面
 */

import { ScrollerListComponent } from "../../../component/ui/list/ScrollerListComponent";
import { AbattoirHeroLO } from "../../../config/AbattoirHeroLO";
import { HeroLO } from "../../../config/HeroLO";
import { TimerManager } from "../../../core/manager/TimerManager";
import { UIMgr } from "../../../core/manager/UIMgr";
import { PopMgr } from "../../../core/popMessage/PopMgr";
import { NumberFormatUtils } from "../../../core/utils/NumberFormatUtils";
import { BaseView } from "../../../core/view/compoment/BaseView";
import { Dictionary } from "../../../extension/basecore/Dictionary";
import { List } from "../../../extension/basecore/List";
import { RefClass } from "../../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../../extension/components/GameBtn/BtnEventType";
import { GameButton } from "../../../extension/game/GameButton";
import { GameLabel } from "../../../extension/game/GameLabel";
import { GameSprite } from "../../../extension/game/GameSprite";
import { TimeMgr } from "../../../extension/time/TimeMgr";
import { UILayerType } from "../../../extension/view/types/UILayerType";
import { AbattoirHero_Abattoir_S2C, SHero_Abattoir_S2C } from "../../../proxy/proto/AbattoirProto";
import { EAttrType_Battle_Enum, EBattleType_Battle_Enum } from "../../../proxy/proto/BattleProto";
import { EEntityType_Common_Enum } from "../../../proxy/proto/CommonProto";
import { Hero_GameDef_S2C } from "../../../proxy/proto/GameDefProto";
import { HeroPutDownType_Hero_Enum } from "../../../proxy/proto/HeroProto";
import { AbattoirProxy } from "../../../proxy/proxy/AbattoirProxy";
import { BattleMgr } from "../../battle/BattleMgr";
import { CommonButtonComponent } from "../../common/component/CommonButtonComponent";
import { EntityDataLoader } from "../../common/entites/EntityDataLoader";
import { HeroDataLoader } from "../../common/entites/loader/HeroDataLoader";
import { HeroFormationChangePosItemComp, IFormationHeroInfo, IHeroFormationChangePosItemCompData } from "../../hero/items/HeroFormationChangePosItemComp";
import { HeroFormationViewHeroItemComponent, IHeroFormationViewHeroItemComponentData } from "../../hero/items/HeroFormationViewHeroItemComponent";
import { PlayerModule } from "../../player/PlayerModule";
import { AbattoirModule } from "../AbattoirModule";
import { AbattoirModuleEventType } from "../types/AbattoirModuleEventType";
import { AbattoirHeroDetailView, IAbattoirHeroDetailViewData } from "./AbattoirHeroDetailView";
import { AbattoirSetBattleSkillView } from "./AbattoirSetBattleSkillView";

export interface IAbattoirFormationViewData {
    enemy?: boolean;
}

@RefClass
export class AbattoirFormationView extends BaseView {
    private _lb_leftFightCap: cc.Label;
    private _lb_rightFightCap: cc.Label;
    private _gp_enermyFormation: HeroFormationChangePosItemComp;
    private _gp_noEnemy: cc.Node;

    private _formation: HeroFormationChangePosItemComp;
    private _list_heros: ScrollerListComponent<IHeroFormationViewHeroItemComponentData>;
    private _closeBtn: GameButton;

    private _teamLeaderIconLeft: GameSprite;
    private _teamNameLeft: cc.Label;
    private _lb_leftHp: cc.Label;
    private _teamLeaderIconRight: GameSprite;
    private _teamNameRight: cc.Label;
    private _lb_rightHp: cc.Label;

    private _autoFightGp: cc.Node;
    private _autoFightTime: GameLabel;
    private _setSkillBtn: CommonButtonComponent;
    private _confirmBtn: CommonButtonComponent;
    private _setSkillBtnRed: GameSprite;

    private _damageTips: GameLabel;

    private _data: IAbattoirFormationViewData;

    private _timer: number = 0;

    private _heros: Hero_GameDef_S2C[];
    private _heroDic = new Dictionary<string, Hero_GameDef_S2C>();

    public constructor() {
        super();
        this.skinName = "abattoir/prefabs/abattoirFormationView";
        this.isOpaque = true;
    }

    public init(root: cc.Node): void {
        super.init(root);
        this._lb_leftFightCap = this.ResBase.getComponent("lb_leftFightCap", cc.Label);
        this._lb_rightFightCap = this.ResBase.getComponent("lb_rightFightCap", cc.Label);
        this._gp_enermyFormation = this.ResBase.getComponent("gp_enermyFormation", HeroFormationChangePosItemComp);
        this._gp_noEnemy = this.ResBase.getNode("gp_noEnemy");

        this._formation = this.ResBase.getComponent("formation", HeroFormationChangePosItemComp);
        this._list_heros = this.ResBase.getComponent("list_heros", ScrollerListComponent);
        this._closeBtn = this.ResBase.getComponent("closeBtn", GameButton);

        this._teamLeaderIconLeft = this.ResBase.getComponent("teamLeaderIconLeft", GameSprite);
        this._teamNameLeft = this.ResBase.getComponent("teamNameLeft", cc.Label);
        this._lb_leftHp = this.ResBase.getComponent("lb_leftHp", cc.Label);
        this._teamLeaderIconRight = this.ResBase.getComponent("teamLeaderIconRight", GameSprite);
        this._teamNameRight = this.ResBase.getComponent("teamNameRight", cc.Label);
        this._lb_rightHp = this.ResBase.getComponent("lb_rightHp", cc.Label);

        this._list_heros.setItemComponent(HeroFormationViewHeroItemComponent);
        this._gp_enermyFormation.setModelFlipX(true);

        this._autoFightGp = this.ResBase.getNode("autoFightGp");
        this._autoFightTime = this.ResBase.getComponent("autoFightTime", GameLabel);
        this._setSkillBtn = this.ResBase.getComponent("setSkillBtn", CommonButtonComponent);
        this._confirmBtn = this.ResBase.getComponent("confirmBtn", CommonButtonComponent);
        this._setSkillBtnRed = this.ResBase.getComponent("setSkillBtnRed", GameSprite);

        this._damageTips = this.ResBase.getComponent("damageTips", GameLabel);
    }

    protected addEvents(): void {
        super.addEvents();
        this._closeBtn.addListener(BtnEventType.OnTouchTap, this.close, this);
        this._confirmBtn.addListener(BtnEventType.OnTouchTap, this._onConfirmBtnClick, this);
        this._setSkillBtn.addListener(BtnEventType.OnTouchTap, this._onSetSkillBtnClick, this);

        AbattoirModule.Ins.addListener(AbattoirModuleEventType.SlefInfoUpdate, this._onSelfInfoUpdate, this);

        BattleMgr.Ins.addListener(EBattleType_Battle_Enum.EBattleTypeAbattoir, this._onReceiveBattle, this);
    }

    protected removeEvents(): void {
        super.removeEvents();
        this._closeBtn.removeListener(BtnEventType.OnTouchTap, this.close, this);
        this._confirmBtn.removeListener(BtnEventType.OnTouchTap, this._onConfirmBtnClick, this);
        this._setSkillBtn.removeListener(BtnEventType.OnTouchTap, this._onSetSkillBtnClick, this);

        AbattoirModule.Ins.removeListener(AbattoirModuleEventType.SlefInfoUpdate, this._onSelfInfoUpdate, this);

        BattleMgr.Ins.removeListener(EBattleType_Battle_Enum.EBattleTypeAbattoir, this._onReceiveBattle, this);
    }

    public updateView(arg?: IAbattoirFormationViewData): void {
        super.updateView(arg);
        this._data = arg;

        this._initSelfFormation();
        this._updateEnemyFormation();
        this._updateAutoFightGp();
        this._updateConfirmBtn();
        this._updateBattleSkillRed();

        this._damageTips.node.active = !!this._data?.enemy;
    }

    private _initSelfFormation(): void {
        this.heroList;
		this._updateFormation();
		this._updateHeroList();
        this._updateSelfTopInfo();
    }

    private _updateSelfTopInfo(): void {
        let selfInfo = AbattoirModule.Ins.selfInfo;
        let heroList = selfInfo?.heroList ?? new List<AbattoirHero_Abattoir_S2C>();
        let sumHp = 0;
        let sumFight = 0;
        let maxLevel = 0;
        let code = 0;
        heroList.forEach(hero => {
            if (hero.pos) {
                let attr: { [type: number]: number } = JSON.parse(hero.attr);
                if (attr[EAttrType_Battle_Enum.Life]) {
                    sumHp += +attr[EAttrType_Battle_Enum.Life];
                }
                let level = AbattoirHeroLO.get(hero.code)?.level ?? 0;
                if (level > maxLevel) {
                    maxLevel = level;
                    code = hero.code;
                }
                sumFight += hero.fightCap;
            }
        })

        let heroConfig = HeroLO.get(code)
        let heroDataLoader = EntityDataLoader.Ins.getDataLoaderByTypeCode(EEntityType_Common_Enum.EEntityTypeHero, code) as HeroDataLoader;
        this._teamLeaderIconLeft.source = heroConfig && heroDataLoader.icon || "";
        this._teamNameLeft.string = PlayerModule.Ins.playerInfo?.name || "";
        this._lb_leftHp.string = i18n`${NumberFormatUtils.formatNumStyle1(sumHp)}血量`;
        this._lb_leftFightCap.string = `战力：${NumberFormatUtils.formatNumStyle1(sumFight)}`;
    }

    private _updateFormation(): void {
        let formationData: IHeroFormationChangePosItemCompData = {
            uuid2PosMap: this._getUuid2PosMap(),
        };
        formationData.onHeroPutOn = this._onPutOnHero.bind(this);
		formationData.onHeroPutDown = this._onPutDownHero.bind(this);
		formationData.onHeroSwap = this._onSwapHero.bind(this);
        formationData.getHeroInfoFunc = this._getHeroInfo.bind(this);
		this._formation.setData(formationData);
	}

    private _getUuid2PosMap(): { [uuid: string]: number } {
        let ret: { [uuid: string]: number } = {};
        let heroList = AbattoirModule.Ins.selfInfo?.heroList ?? new List<AbattoirHero_Abattoir_S2C>();
        heroList.forEach((hero) => {
            if (hero.pos && hero.uuid) {
                ret[hero.uuid] = hero.pos;
            }
        })
        return ret;
    }

    private get heroList(): Hero_GameDef_S2C[] {
		if (!this._heros) {
            let heroList: Hero_GameDef_S2C[] = [];
            let info = AbattoirModule.Ins.selfInfo?.heroList ?? new List<AbattoirHero_Abattoir_S2C>();
            info?.forEach((abattoirHero) => {
                let fakeHeroInfo = new Hero_GameDef_S2C();
                fakeHeroInfo.uuid = abattoirHero.uuid;
                fakeHeroInfo.code = abattoirHero.code;
                fakeHeroInfo.level = AbattoirHeroLO.get(abattoirHero.code)?.level ?? 0;
                fakeHeroInfo.pos = abattoirHero?.pos ?? 0;
                fakeHeroInfo.sectionLevel = 0;
                fakeHeroInfo.transformLevel = 0;
                heroList.push(fakeHeroInfo);
            })
			this._heros = [].concat(heroList);
            this._heroDic.clear();
            this._heros.forEach((hero) => {
                this._heroDic.add(hero.uuid, hero);
            })
            this._heros.sort((infoA, infoB) => {
                let heroLOA = HeroLO.get(infoA.code);
                let heroLOB = HeroLO.get(infoB.code);
                if (infoA.pos != infoB.pos) return infoA.pos && infoB.pos ? (infoA.pos - infoB.pos) : (infoB.pos - infoA.pos);
                if (heroLOA.color != heroLOB.color) return heroLOB.color - heroLOA.color;
                if (infoA.level != infoB.level) return infoB.level - infoA.level;
                if (heroLOA.initStar != heroLOB.initStar) return heroLOB.initStar - heroLOA.initStar;
                return infoA.code - infoB.code;
            });
		}
		return this._heros;
	}

    private _getHeroInfo(uuid: string): IFormationHeroInfo {
        let hero = this._heroDic.getValue(uuid);
        return { code: hero.code, level: hero.level, sectionLevel: hero.sectionLevel, dermaCode: hero.dermaCode, transformLevel: hero.transformLevel };
    }

    private _updateHeroList(): void {
        let dataList = this._getShowHeroList();
        this._list_heros.replaceAll([].concat(dataList));
	}

    private _getShowHeroList(): IHeroFormationViewHeroItemComponentData[] {
        let dataList: IHeroFormationViewHeroItemComponentData[] = [];
        let heroList = this.heroList;
        for (let i = 0; i < heroList.length; i++) {
            let filteredHero = heroList[i];
            dataList.push({
                hero: { type: EEntityType_Common_Enum.EEntityTypeHero, code: filteredHero.code, uuid: filteredHero.uuid, originData: filteredHero },
                onSelect: this._onHeroSelect.bind(this),
                formationPos: this._formation.getCurPosByUuid(filteredHero.uuid),
                onLongClick: this._onHeroItemLongClick.bind(this),
            });
        }
        return dataList;
    }

    private _onHeroItemLongClick(uuid: string): void {
        let heroInfo: AbattoirHero_Abattoir_S2C;
        let heroList = AbattoirModule.Ins.selfInfo?.heroList ?? new List<AbattoirHero_Abattoir_S2C>();
        for (let i = 0; i < heroList.length; ++i) {
            let temp = heroList.get(i);
            if (temp.uuid == uuid) {
                heroInfo = temp;
                break;
            }
        }
        if (heroInfo) {
            let param: IAbattoirHeroDetailViewData = {
                heroInfo: heroInfo,
            }
            UIMgr.Ins.open(AbattoirHeroDetailView, UILayerType.View, param);
        } else {
            this.logWarning('找不到英雄数据', uuid);
        }
    }

    private _onHeroSelect(uuid: string, index: number): void {
        this._formation.operateHero(uuid);
	}

    private _onSwapHero(originPos: number, targetPos: number): void {
        this._changeFormation();
	}

	private _onPutOnHero(uuid: string): void {
		this._changeFormation();
	}

	private _onPutDownHero(uuid: string, extParam: { type: HeroPutDownType_Hero_Enum; replaceHeroUuid?: string }): void {
		this._changeFormation();
	}

    private _changeFormation(): void {
        let formation = this._formation.getCurFormationState().formation;
        let heros = new List<SHero_Abattoir_S2C>();
        formation.foreach((pos, uuid) => {
            heros.push({ pos: pos, uuid: uuid });
        })
        AbattoirProxy.Ins.ChangeHeroListRequest({ code: AbattoirModule.Ins.AbattoirActCode, heros: heros });
    }

    private _updateEnemyFormation(): void {
        if (this._data?.enemy) {
            this._gp_enermyFormation.node.active = true;
            this._gp_noEnemy.active = false;

            let targetInfo = AbattoirModule.Ins.targetInfo;
            let heroList = targetInfo?.heroList ?? new List<AbattoirHero_Abattoir_S2C>();
            let uuid2PosMap:{ [uuid: string]: number } = {};
            let sumHp = 0;
            let sumFight = 0;
            let maxLevel = 0;
            let code = 0;
            heroList.forEach(hero => {
                if (hero.pos) {
                    uuid2PosMap[hero.uuid] = hero.pos;

                    let attr: { [type: number]: number } = JSON.parse(hero.attr);
                    if (attr[EAttrType_Battle_Enum.Life]) {
                        sumHp += +attr[EAttrType_Battle_Enum.Life];
                    }
                    let level = AbattoirHeroLO.get(hero.code)?.level ?? 0;
                    if (level > maxLevel) {
                        maxLevel = level;
                        code = hero.code;
                    }
                    sumFight += hero.fightCap;
                }
            })
            let formationData: IHeroFormationChangePosItemCompData = {
                uuid2PosMap: uuid2PosMap,
                getHeroInfoFunc: (uuid) => {
                    let hero: IFormationHeroInfo = {
                        code: 0,
                        level: 0,
                        sectionLevel: 0,
                        dermaCode: 0,
                    }
                    heroList.forEach(e => {
                        if (e.uuid == uuid) {
                            hero.code = e.code
                            hero.level = AbattoirHeroLO.get(e.code)?.level ?? 0
                        }
                    })
                    return hero;
                }
            }

            this._gp_enermyFormation.setData(formationData);

            let heroConfig = HeroLO.get(code)
            let heroDataLoader = EntityDataLoader.Ins.getDataLoaderByTypeCode(EEntityType_Common_Enum.EEntityTypeHero, code) as HeroDataLoader;
            this._teamLeaderIconRight.source = heroConfig && heroDataLoader.icon || "";
            this._teamNameRight.string = targetInfo?.baseInfo?.name || "";
            this._lb_rightHp.string = i18n`${NumberFormatUtils.formatNumStyle1(sumHp)}血量`;
            this._lb_rightFightCap.string = `战力：${NumberFormatUtils.formatNumStyle1(sumFight)}`;
        } else {
            this._gp_enermyFormation.node.active = false;
            this._gp_noEnemy.active = true;

            this._teamNameRight.string = '???';
            this._teamLeaderIconRight.source = ``;
            this._lb_rightHp.string = '';
            this._lb_rightFightCap.string = `战力：???`;
        }
    }

    private _updateAutoFightGp(): void {
        let challengeInfo = AbattoirModule.Ins.challengeInfo;
        let serverTime = TimerManager.Ins.getServerTime();
        let endDt = (challengeInfo?.matchDt ?? 0) + AbattoirModule.Ins.AbattoirBattlePrepareTime;
        this._clearTimer();

        let leftTime = endDt - serverTime;
        if (leftTime > 0 && this._data?.enemy) {
            this._autoFightGp.active = true;
            this._autoFightTime.string = `${leftTime}秒`;
            this._timer = TimeMgr.Ins.callInterval(1, () => {
                leftTime--;
                this._autoFightTime.string = `${leftTime}秒`;

                if (leftTime <= 0) {
                    this._clearTimer();
                    this._autoFightGp.active = false;
                }
            });
        } else {
            this._autoFightGp.active = false;
        }
    }

    private _updateConfirmBtn(): void {
        this._confirmBtn.string = this._data?.enemy ? '挑 战' : '保 存';
    }

    private _updateBattleSkillRed(): void {
        let skillNum = AbattoirModule.Ins.selfInfo?.destinySlot?.length ?? 0;
        this._setSkillBtnRed.node.active = skillNum < AbattoirModule.Ins.BattleSkillMaxNum;
    }

    private _onSelfInfoUpdate(): void {
        this._formation.updateUuid2BattlePosMap(this._getUuid2PosMap());
        this._updateHeroList();
        this._updateSelfTopInfo();
        this._updateBattleSkillRed();
    }

    private _onConfirmBtnClick(): void {
        if (!this._formation.getCurFormationState().formation?.length) {
            PopMgr.Ins.show('至少上阵一名队士');
            return;
        }

        if (this._data?.enemy) {
            AbattoirProxy.Ins.ChallengeRequest({ code: AbattoirModule.Ins.AbattoirActCode });
        }
        this.close();
    }

    private _onSetSkillBtnClick(): void {
        UIMgr.Ins.open(AbattoirSetBattleSkillView, UILayerType.View);
    }

    private _onReceiveBattle(): void {
        this.close();
    }

    private _clearTimer(): void {
        if (this._timer) {
            TimeMgr.Ins.remove(this._timer);
            this._timer = 0;
        }
    }

    protected onClose(): void {
        super.onClose();

        this._heros = undefined;
        this._clearTimer();
    }
}