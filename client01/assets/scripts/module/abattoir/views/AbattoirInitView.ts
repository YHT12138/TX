/*
 * @Author: yg
 * @Date: 2023/08/04
 * @Description: 角斗场初始化界面
 */

import { ScrollerListComponent } from "../../../component/ui/list/ScrollerListComponent";
import { ITabBarItemData, TabBarComponent } from "../../../component/ui/tabbar/TabBarComponent";
import { AbattoirHeroLO } from "../../../config/AbattoirHeroLO";
import { HeroLO } from "../../../config/HeroLO";
import { PROFESSION_CONFIG } from "../../../core/constant/ClientEnum";
import { UIMgr } from "../../../core/manager/UIMgr";
import { PopMgr } from "../../../core/popMessage/PopMgr";
import { BasePanel } from "../../../core/view/compoment/BasePanel";
import { Dictionary } from "../../../extension/basecore/Dictionary";
import { List } from "../../../extension/basecore/List";
import { RefClass } from "../../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../../extension/components/GameBtn/BtnEventType";
import { DeviceUtils } from "../../../extension/utils/DeviceUtils";
import { UILayerType } from "../../../extension/view/types/UILayerType";
import { EEntityType_Common_Enum } from "../../../proxy/proto/CommonProto";
import { Hero_GameDef_S2C } from "../../../proxy/proto/GameDefProto";
import { HeroProfessionType_Hero_Enum, HeroPutDownType_Hero_Enum } from "../../../proxy/proto/HeroProto";
import { AbattoirProxy } from "../../../proxy/proxy/AbattoirProxy";
import { CommonButtonComponent } from "../../common/component/CommonButtonComponent";
import { HeroFormationChangePosItemComp, IFormationHeroInfo, IHeroFormationChangePosItemCompData } from "../../hero/items/HeroFormationChangePosItemComp";
import { HeroFormationViewHeroItemComponent, IHeroFormationViewHeroItemComponentData } from "../../hero/items/HeroFormationViewHeroItemComponent";
import { AbattoirModule } from "../AbattoirModule";
import { AbattoirModuleEventType } from "../types/AbattoirModuleEventType";
import { AbattoirHeroDetailView, IAbattoirHeroDetailViewData } from "./AbattoirHeroDetailView";

export interface IAbattoirInitViewData {
    
}

@RefClass
export class AbattoirInitView extends BasePanel {
    private _closeBtn: CommonButtonComponent;
	private _tabBar: TabBarComponent;
	private _heroList: ScrollerListComponent<IHeroFormationViewHeroItemComponentData>;
	private _formationComp: HeroFormationChangePosItemComp;
	private _confirmBtn: CommonButtonComponent;

    private _currentIndex: number;
    private _heros: Hero_GameDef_S2C[];
    private _heroDic = new Dictionary<string, Hero_GameDef_S2C>();

    public constructor() {
        super();
        this.skinName = "abattoir/prefabs/abattoirInitView";
        this.isClickMaskerToClose = false;
    }

    public init(root: cc.Node): void {
        super.init(root);
        this._closeBtn = this.ResBase.getComponent("closeBtn", CommonButtonComponent);
		this._tabBar = this.ResBase.getComponent("filterTabBar", TabBarComponent);
		this._heroList = this.ResBase.getComponent("heroList", ScrollerListComponent);
		this._heroList.setItemComponent(HeroFormationViewHeroItemComponent);
		this._formationComp = this.ResBase.getComponent("formation", HeroFormationChangePosItemComp);
		this._confirmBtn = this.ResBase.getComponent("confirmBtn", CommonButtonComponent);

		this._closeBtn.node.y += DeviceUtils.Ins.statusBarHeight / 2;

		this._initTabBar();
    }

    private _initTabBar(): void {
		let filterTypeList = [HeroProfessionType_Hero_Enum.Warrior, HeroProfessionType_Hero_Enum.Enchanter, HeroProfessionType_Hero_Enum.Assassinator, HeroProfessionType_Hero_Enum.Pastor, HeroProfessionType_Hero_Enum.Assistor, HeroProfessionType_Hero_Enum.Shooter];
		let dataList: ITabBarItemData[] = [];
		for (let i = 0; i < filterTypeList.length; i++) {
			let profession = filterTypeList[i];
			dataList.push({ icon: PROFESSION_CONFIG[profession].tabIcon, text: PROFESSION_CONFIG[profession].name, index: profession });
		}
		this._tabBar.canDisselect = true;
		this._tabBar.onItemSelectCallback = this._updateFilterTab.bind(this);
		this._tabBar.setData(dataList);
	}

    protected _updateFilterTab(index: number): void {
		this._currentIndex = index;
		this._updateHeroList();
	}

    protected addEvents(): void {
        super.addEvents();
        this._closeBtn.addListener(BtnEventType.OnTouchTap, this.close, this);
        this._confirmBtn.addListener(BtnEventType.OnTouchTap, this._onConfirmBtnClick, this);

        AbattoirModule.Ins.addListener(AbattoirModuleEventType.ChoseHeroRResponse, this.close, this);
    }

    protected removeEvents(): void {
        super.removeEvents();
        this._closeBtn.removeListener(BtnEventType.OnTouchTap, this.close, this);
        this._confirmBtn.removeListener(BtnEventType.OnTouchTap, this._onConfirmBtnClick, this);

        AbattoirModule.Ins.removeListener(AbattoirModuleEventType.ChoseHeroRResponse, this.close, this);
    }

    public updateView(arg?: IAbattoirInitViewData): void {
        super.updateView(arg);

        // 先更新下英雄数据
        this.heroList;
        // 更新上方阵容信息
		this._updateFormation();
        // 更新下方英雄列表信息
		this._tabBar.setIndex(TabBarComponent.NONE);
    }

    private _updateFormation(): void {
        let formationData: IHeroFormationChangePosItemCompData = {
            uuid2PosMap: {},
        };
        formationData.onHeroPutOn = this._onPutOnHero.bind(this);
		formationData.onHeroPutDown = this._onPutDownHero.bind(this);
		formationData.onHeroSwap = this._onSwapHero.bind(this);
        formationData.getHeroInfoFunc = this._getHeroInfo.bind(this);
		this._formationComp.setData(formationData);
	}

    private get heroList(): Hero_GameDef_S2C[] {
		if (!this._heros) {
            let heroList: Hero_GameDef_S2C[] = [];
            let info = AbattoirModule.Ins.challengeInfo?.choseHeroList;
            info?.heroCodes?.forEach((code) => {
                let fakeHeroInfo = new Hero_GameDef_S2C();
                fakeHeroInfo.uuid = code.toString();
                fakeHeroInfo.code = code;
                fakeHeroInfo.level = AbattoirHeroLO.get(code)?.level ?? 0;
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
        this._heroList.replaceAll([].concat(dataList));
	}

    private _getShowHeroList(): IHeroFormationViewHeroItemComponentData[] {
        let dataList: IHeroFormationViewHeroItemComponentData[] = [];
        let heroList = this.heroList;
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
                hero: { type: EEntityType_Common_Enum.EEntityTypeHero, code: filteredHero.code, uuid: filteredHero.uuid, originData: filteredHero },
                onSelect: this._onHeroSelect.bind(this),
                formationPos: this._formationComp.getCurPosByUuid(filteredHero.uuid),
                onLongClick: this._onHeroItemLongClick.bind(this),
            });
        }
        return dataList;
    }

    private _onHeroItemLongClick(uuid: string): void {
        let code = +uuid;
        if (code) {
            let param: IAbattoirHeroDetailViewData = {
                code: code,
            }
            UIMgr.Ins.open(AbattoirHeroDetailView, UILayerType.View, param);
        } else {
            this.logWarning('找不到队士数据', code);
        }
    }

    private _onHeroSelect(uuid: string, index: number): void {
        this._formationComp.operateHero(uuid);
        this._updateHeroList();
	}

    private _onSwapHero(originPos: number, targetPos: number): void {
		this._updateHeroList();
	}

	private _onPutOnHero(uuid: string): void {
		this._updateHeroList();
	}

	private _onPutDownHero(uuid: string, extParam: { type: HeroPutDownType_Hero_Enum; replaceHeroUuid?: string }): void {
		this._updateHeroList();
	}

    private _onConfirmBtnClick(): void {
        let formation = this._formationComp.getCurFormationState().formation;
        let info = AbattoirModule.Ins.challengeInfo?.choseHeroList;
        let needHeroNum = info.num;
        if (formation.length != needHeroNum) {
            PopMgr.Ins.show(`请选满${needHeroNum}名队士`);
            return;
        }

        let temp: number[] = [];
        formation.foreach((pos, uuid) => {
            let code = +uuid;
            let index = info.heroCodes.indexOf(code) + 1;
            temp[pos - 1] = index;
        })
        let indexes = new List<number>().addArray(temp);
        AbattoirProxy.Ins.ChoseHeroRequest({ code: AbattoirModule.Ins.AbattoirActCode, indexes: indexes });
	}

    protected onClose(): void {
		if (this._heros) {
			this._heros = undefined;
		}
		super.onClose();
	}
}