import { ScrollerListComponent } from "../../../../component/ui/list/ScrollerListComponent";
import { ITabBarItemData, TabBarComponent } from "../../../../component/ui/tabbar/TabBarComponent";
import { HeroLO } from "../../../../config/HeroLO";
import { PROFESSION_CONFIG } from "../../../../core/constant/ClientEnum";
import { BasePanel } from "../../../../core/view/compoment/BasePanel";
import { RefClass } from "../../../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../../../extension/components/GameBtn/BtnEventType";
import { EEntityType_Common_Enum } from "../../../../proxy/proto/CommonProto";
import { Hero_GameDef_S2C } from "../../../../proxy/proto/GameDefProto";
import { HeroProfessionType_Hero_Enum } from "../../../../proxy/proto/HeroProto";

import { CommonButtonComponent } from "../../../common/component/CommonButtonComponent";
import { EntityDataLoader } from "../../../common/entites/EntityDataLoader";
import { HeroDataLoader } from "../../../common/entites/loader/HeroDataLoader";
import { HeroModule } from "../../../hero/HeroModule";
import { ActView419HeroListItem, ActView419HeroListItemData } from "./ActView419HeroListItem";

export type ActView419HeroListData = {
    index: number,
    uuidList: string[],
    confirmHeroFun(index: number, hero: Hero_GameDef_S2C): Function
}


@RefClass
export class ActView419HeroList extends BasePanel {
    private _list_heroes: ScrollerListComponent<ActView419HeroListItemData>;
    private _btn_close: CommonButtonComponent;
    private listData: ActView419HeroListData;
    protected _filterTabBar: TabBarComponent;
    protected _curIndex: number;
    protected _allHero: Hero_GameDef_S2C[];
    private _emptyView: cc.Node;

    public constructor() {
        super()
        this.skinName = `activity/prefabs/views/419/ActView419HeroList`
    }

    protected init(root: cc.Node): void {
        super.init(root)
        this._list_heroes = this.ResBase.getComponent("list_heroes", ScrollerListComponent);
        this._btn_close = this.ResBase.getComponent("btn_close", CommonButtonComponent);
        this._list_heroes.setItemComponent(ActView419HeroListItem)
        this._filterTabBar = this.ResBase.getComponent("filterTabBar", TabBarComponent);
        this._emptyView = this.ResBase.getNode("emptyView");

        this._initTabBar()
    }

    protected _updateAllHero(): void {
        this._allHero = HeroModule.Ins.heroList.getArray();
        this._allHero.sort((a, b) => {
            let cfgA = HeroLO.get(a.code);
            let cfgB = HeroLO.get(b.code);
            let upStarA = HeroModule.Ins.isHeroCanUpStar(a);
            let upStarB = HeroModule.Ins.isHeroCanUpStar(b);
            if (upStarA != upStarB) {
                if (upStarA) return -1;
                if (upStarB) return 1;
            }
            if (a.pos != b.pos) return a.pos && b.pos ? (a.pos - b.pos) : (b.pos - a.pos);
            if (cfgA.color != cfgB.color) return cfgB.color - cfgA.color;
            if (a.starLevel != b.starLevel) return b.starLevel - a.starLevel;
            if (a.level != b.level) return b.level - a.level;
            return a.code - b.code;
        });
    }

    protected _initTabBar(): void {
        let filterTypeList = [HeroProfessionType_Hero_Enum.Warrior, HeroProfessionType_Hero_Enum.Enchanter, HeroProfessionType_Hero_Enum.Assassinator, HeroProfessionType_Hero_Enum.Pastor, HeroProfessionType_Hero_Enum.Assistor, HeroProfessionType_Hero_Enum.Shooter];
        let dataList: ITabBarItemData[] = [];
        for (let i = 0; i < filterTypeList.length; i++) {
            let profession = filterTypeList[i];
            dataList.push({ icon: PROFESSION_CONFIG[profession].tabIcon, text: PROFESSION_CONFIG[profession].name, index: profession });
        }
        this._filterTabBar.canDisselect = true;
        this._filterTabBar.onItemSelectCallback = this._updateTab.bind(this);
        this._filterTabBar.setData(dataList);
    }

    protected _updateTab(index: number): void {
        this._curIndex = index;
        this.updateHeroList();
    }

    protected updateHeroList(): void {
        let dataList: ActView419HeroListItemData[] = [];
        let heroList = this._allHero
        let filteredHeroList = heroList.filter((hero, index) => {
            let heroLO = HeroLO.get(hero.code);
            if (heroLO.profession) {
                return this._curIndex == TabBarComponent.NONE || this._curIndex == heroLO.profession;
            }
            return false;
        });

        for (let i = 0; i < filteredHeroList.length; i++) {
            let uuid = filteredHeroList[i].uuid
            let heroInfo = HeroModule.Ins.getHero(filteredHeroList[i].uuid)
            let loader = EntityDataLoader.Ins.getDataLoader({ type: EEntityType_Common_Enum.EEntityTypeHero, code: heroInfo.code, uuid: heroInfo.uuid, originData: heroInfo }) as HeroDataLoader
            if (this.listData.uuidList.length > 0) {
                this.listData.uuidList.forEach(curUuid => {
                    if (curUuid && curUuid == uuid) {
                        uuid = ""
                    }
                });
            }
            if (uuid && loader.color >= 6 && !loader.config.isVoidHero) {
                dataList.push({
                    uuid: uuid,
                    code: heroInfo.code,
                })
            }
        }

        this._emptyView.active = true
        if (dataList.length >= 0) {
            this._emptyView.active = false
        }

        this._list_heroes.dataProvider = dataList;
    }

    public initRunData(args: ActView419HeroListData): void {
        super.initRunData()
        this.listData = args
    }

    public updateView(args?: ActView419HeroListData): void {
        super.updateView(args)
        this._updateAllHero();
        this._filterTabBar.setIndex(TabBarComponent.NONE);
    }

    public addEvents() {
        this._list_heroes.addItemTouchEvent(this._onItemTap, this)
        this._btn_close.addListener(BtnEventType.OnTouchTap, this.close, this)
    }
    public removeEvents(): void {
        this._list_heroes.removeItemTouchEvent(this._onItemTap, this)
        this._btn_close.removeListener(BtnEventType.OnTouchTap, this.close, this)
    }

    private _onItemTap(args: any, index: number, data: ActView419HeroListItemData) {
        let hero = HeroModule.Ins.getHero(data.uuid)

        if (this.listData.confirmHeroFun) {
            this.listData.confirmHeroFun(this.listData.index, hero);
        }
        this.close()
    }


}