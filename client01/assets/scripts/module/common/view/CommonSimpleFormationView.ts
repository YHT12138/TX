/*
 * @Author: yg
 * @Date: 2023/06/27
 * @Description: 通用简单布阵界面
 */

import { ScrollerListComponent } from "../../../component/ui/list/ScrollerListComponent";
import { ITabBarItemData, TabBarComponent } from "../../../component/ui/tabbar/TabBarComponent";
import { HeroLO } from "../../../config/HeroLO";
import { PROFESSION_CONFIG } from "../../../core/constant/ClientEnum";
import { PopMgr } from "../../../core/popMessage/PopMgr";
import { ResPathUtils } from "../../../core/utils/ResPathUtils";
import { BasePanel } from "../../../core/view/compoment/BasePanel";
import { Dictionary } from "../../../extension/basecore/Dictionary";
import { RefClass } from "../../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../../extension/components/GameBtn/BtnEventType";
import { GameLabel } from "../../../extension/game/GameLabel";
import { DeviceUtils } from "../../../extension/utils/DeviceUtils";
import { EEntityType_Common_Enum } from "../../../proxy/proto/CommonProto";
import { Hero_GameDef_S2C } from "../../../proxy/proto/GameDefProto";
import { HeroProfessionType_Hero_Enum, HeroPutDownType_Hero_Enum } from "../../../proxy/proto/HeroProto";
import { HeroFormationChangePosItemComp, IFormationHeroInfo, IHeroFormationChangePosItemCompData } from "../../hero/items/HeroFormationChangePosItemComp";
import { HeroFormationViewHeroItemComponent, IHeroFormationViewHeroItemComponentData } from "../../hero/items/HeroFormationViewHeroItemComponent";
import { CommonModule } from "../CommonModule";
import { CommonButtonComponent } from "../component/CommonButtonComponent";
import { CommonModuleEventType } from "../types/CommonModuleEventType";

export interface ICommonSimpleFormationViewData {
    /**点击确定按钮的回调，返回是否立即关闭界面 */
    confirmCb?: (formation: Dictionary<number, string>) => boolean;
    /**英雄列表 */
    heroList?: Hero_GameDef_S2C[];
    /**是否对heroList做默认排序，默认不排序 */
    sortHeroList?: boolean;
    /**获取阵上英雄数据，不传则认为没有英雄 */
    getUuid2PosMap?: () => { [uuid: string]: number };
    /**选中职业，默认空 */
    profession?: HeroProfessionType_Hero_Enum;
    /**布阵提示文本 */
    formationTipsTxt?: string;

    /**仅预览，不给操作，默认可操作 */
    justPreview?: boolean;
    /**打开源信息，用于判断是否可刷新界面 */
    openSource?: string;
}

@RefClass
export class CommonSimpleFormationView extends BasePanel {
    protected _closeBtn: CommonButtonComponent;
    protected _tabBar: TabBarComponent;
    protected _heroList: ScrollerListComponent<IHeroFormationViewHeroItemComponentData>;
    protected _formationComp: HeroFormationChangePosItemComp;
    protected _confirmBtn: CommonButtonComponent;
    protected _formatTipsTxt: GameLabel;

    protected _canOperate: boolean;

    protected _currentIndex: number;
    private _heros: Hero_GameDef_S2C[];
    private _heroDic = new Dictionary<string, Hero_GameDef_S2C>();

    private _param: ICommonSimpleFormationViewData;

    /**是否不等待后端数据更新，立即响应布阵操作 */
    protected _useFormationLocalData: boolean = true;

    public constructor() {
        super();
        this.skinName = ResPathUtils.getPrefabPath("view/formation/commonSimpleFormationView");
    }

    public init(root: cc.Node): void {
        super.init(root);
        this._closeBtn = this.ResBase.getComponent("closeBtn", CommonButtonComponent);
        this._tabBar = this.ResBase.getComponent("filterTabBar", TabBarComponent);
        this._heroList = this.ResBase.getComponent("heroList", ScrollerListComponent);
        this._heroList.setItemComponent(HeroFormationViewHeroItemComponent);
        this._formationComp = this.ResBase.getComponent("formation", HeroFormationChangePosItemComp);
        this._confirmBtn = this.ResBase.getComponent("confirmBtn", CommonButtonComponent);
        this._formatTipsTxt = this.ResBase.getComponent("formatTipsTxt", GameLabel);

        this._closeBtn.node.y += DeviceUtils.Ins.statusBarHeight / 2;

        this._initTabBar();

        this._formationComp.useLocalData = this._useFormationLocalData;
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

    protected addEvents(): void {
        super.addEvents();
        this._closeBtn.addListener(BtnEventType.OnTouchTap, this.close, this);
        this._confirmBtn.addListener(BtnEventType.OnTouchTap, this._onConfirmBtnClick, this);

        CommonModule.Ins.addListener(CommonModuleEventType.RefreshCommonSimpleFormationView, this._onRefreshCommonSimpleFormationView, this);
    }

    protected removeEvents(): void {
        super.removeEvents();
        this._closeBtn.removeListener(BtnEventType.OnTouchTap, this.close, this);
        this._confirmBtn.removeListener(BtnEventType.OnTouchTap, this._onConfirmBtnClick, this);

        CommonModule.Ins.removeListener(CommonModuleEventType.RefreshCommonSimpleFormationView, this._onRefreshCommonSimpleFormationView, this);
    }

    public updateView(arg?: ICommonSimpleFormationViewData): void {
        super.updateView(arg);
        this._param = arg;

        this._canOperate = !arg?.justPreview;
        this._updateOperateShowState();

        // 先更新下英雄数据
        this.heroList;
        // 更新上方阵容信息
        this._updateFormation();
        // 更新下方英雄列表信息
        let index = arg?.profession ?? TabBarComponent.NONE;
        this._tabBar.setIndex(index);

        this._formatTipsTxt.string = arg?.formationTipsTxt ?? i18n('请选择出战的队士');
    }

    protected _updateOperateShowState(): void {
        this._confirmBtn.node.active = this._canOperate;
        this._formationComp.blockTouch = !this._canOperate;
    }

    private _updateFormation(): void {
        let formationData = this.getFormationCompData();
        this._formationComp.setData(formationData);
    }

    protected getFormationCompData(): IHeroFormationChangePosItemCompData {
        let formationData: IHeroFormationChangePosItemCompData = {
            uuid2PosMap: this._param?.getUuid2PosMap?.() ?? {},
        };
        formationData.onHeroPutOn = this._onPutOnHero.bind(this);
        formationData.onHeroPutDown = this._onPutDownHero.bind(this);
        formationData.onHeroSwap = this._onSwapHero.bind(this);
        formationData.getHeroInfoFunc = this._getHeroInfo.bind(this);
        formationData.tryHeroPutDown = this._tryPutDownHero.bind(this);
        formationData.tryHeroPutOn = this._tryPutOnHero.bind(this);
        return formationData;
    }

    protected _getHeroInfo(uuid: string): IFormationHeroInfo {
        let hero = this._heroDic.getValue(uuid);
        let config = HeroLO.get(hero.code)
        let profession = config.profession
        if (config.isVoidHero && hero.boundHeroUuid) {
            let bindHero = this._heroDic.getValue(hero.boundHeroUuid)
            if (bindHero) {
                profession = HeroLO.get(bindHero.code).profession
            }
        }
        return { code: hero.code, level: hero.level, sectionLevel: hero.sectionLevel, dermaCode: hero.dermaCode, transformLevel: hero.transformLevel, profession: profession };
    }

    protected _updateFilterTab(index: number): void {
        this._currentIndex = index;
        this._updateHeroList();
    }

    private get heroList(): Hero_GameDef_S2C[] {
        if (!this._heros) {
            this._heros = [].concat(this._param?.heroList ?? []);
            this._heroDic.clear();
            this._heros.forEach((hero) => {
                this._heroDic.add(hero.uuid, hero);
            })
            if (this._param?.sortHeroList) {
                this._heros.sort((infoA, infoB) => {
                    let heroLOA = HeroLO.get(infoA.code);
                    let heroLOB = HeroLO.get(infoB.code);
                    if (infoA.pos != infoB.pos) return infoA.pos && infoB.pos ? infoA.pos - infoB.pos : infoB.pos - infoA.pos;
                    if (heroLOA.color != heroLOB.color) return heroLOB.color - heroLOA.color;
                    if (infoA.level != infoB.level) return infoB.level - infoA.level;
                    if (infoA.starLevel != infoB.starLevel) return infoB.starLevel - infoA.starLevel;
                    return infoA.code - infoB.code;
                });
            }
        }
        return this._heros;
    }

    protected _updateHeroList(): void {
        let dataList = this._getShowHeroList();
        this._heroList.replaceAll([].concat(dataList));
    }

    protected _getShowHeroList(): IHeroFormationViewHeroItemComponentData[] {
        let dataList: IHeroFormationViewHeroItemComponentData[] = [];
        let heroList = this.heroList;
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
                formationPos: this._formationComp.getCurPosByUuid(filteredHero.uuid),
            });
        }
        return dataList;
    }

    private _onHeroSelect(uuid: string, index: number): void {
        if (this._canOperate) {
            this._formationComp.operateHero(uuid);
            this._updateHeroList();
        }
    }

    protected _tryPutOnHero(uuid: string, targetPos: number): void {
        let heroList = this.heroList
        let voidBindMap = {}
        heroList.forEach(e => {
            if (e.boundHeroUuid) {
                voidBindMap[e.uuid] = e.boundHeroUuid
                voidBindMap[e.boundHeroUuid] = e.uuid
            }
        })
        let bindUuid = voidBindMap[uuid]
        if (bindUuid) {
            let pos = this._formationComp.getCurPosByUuid(bindUuid)
            if (pos > 0) {
                PopMgr.Ins.show(i18n`羁绊绑定的队士不能一起上阵`)
                return
            }
        }

        this._formationComp.confirmPutOn({ uuid: uuid });
    }

    protected _tryPutDownHero(uuid: string): void {
        this._formationComp.confirmPutDown({ uuid: uuid });
    }

    protected _onSwapHero(originPos: number, targetPos: number): void {
        this._updateHeroList();
    }

    protected _onPutOnHero(uuid: string): void {
        this._updateHeroList();
    }

    protected _onPutDownHero(uuid: string, extParam: { type: HeroPutDownType_Hero_Enum; replaceHeroUuid?: string }): void {
        this._updateHeroList();
    }

    protected _onConfirmBtnClick(): void {
        let formation = this._formationComp.getCurFormationState().formation;
        if (this._param?.confirmCb?.(formation)) {
            this.close();
        }
    }

    private _onRefreshCommonSimpleFormationView(target: CommonModule, args: any[]): void {
        let source: string = args[0];
        if (source && this._param.openSource == source) {
            let uuid2PosMap = this._param?.getUuid2PosMap?.() ?? {};
            this._formationComp.updateUuid2BattlePosMap(uuid2PosMap);
            this._updateHeroList();
        }
    }

    protected onClose(): void {
        if (this._heros) {
            this._heros = undefined;
        }
        super.onClose();
    }
}