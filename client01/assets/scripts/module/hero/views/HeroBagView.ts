/*
 * @Author: yg
 * @Date: 2022/04/21
 * @Description: 英雄背包子界面
 */

import { ScrollerListComponent } from "../../../component/ui/list/ScrollerListComponent";
import { ITabBarItemData, TabBarComponent } from "../../../component/ui/tabbar/TabBarComponent";
import { HeroLO } from "../../../config/HeroLO";
import { PROFESSION_CONFIG } from "../../../core/constant/ClientEnum";
import { UIMgr } from "../../../core/manager/UIMgr";
import { PopMgr } from "../../../core/popMessage/PopMgr";
import { BaseView } from "../../../core/view/compoment/BaseView";
import { RefClass } from "../../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../../extension/components/GameBtn/BtnEventType";
import { TimeMgr } from "../../../extension/time/TimeMgr";
import { ClassUtils } from "../../../extension/utils/ClassUtils";
import { UIEventType } from "../../../extension/view/types/UIEventType";
import { UILayerType } from "../../../extension/view/types/UILayerType";
import { CompoundR_Bag_S2C } from "../../../proxy/proto/BagProto";
import { Hero_GameDef_S2C } from "../../../proxy/proto/GameDefProto";
import { HeroProfessionType_Hero_Enum } from "../../../proxy/proto/HeroProto";
import { BagProxy } from "../../../proxy/proxy/BagProxy";
import { BagModule } from "../../bag/BagModule";
import { BagModuleEventType } from "../../bag/types/BagModuleEventType";
import { CommonButtonComponent } from "../../common/component/CommonButtonComponent";
import { HeroModule } from "../HeroModule";
import { HeroQuickTrainView } from "../HeroQuickTrainView";
import { HeroBagViewItem, IHeroBagViewItemData } from "../items/HeroBagViewItem";
import { EHeroEventType } from "../types/EHeroEventType";
import { INewHeroGetViewData, NewHeroGetView } from "./NewHeroGetView";

export interface IHeroBagViewData {

}

@RefClass
export class HeroBagView extends BaseView {
    protected _heroList: ScrollerListComponent<IHeroBagViewItemData>;
    protected _filterTabBar: TabBarComponent;
    protected _closeBtn: CommonButtonComponent;

    protected _curIndex: number;
    protected _allHero: Hero_GameDef_S2C[];

    private _callCompound = false;
    private _callCompoundResetTimer: number;

    public constructor() {
        super();
        this.skinName = "hero/prefabs/heroBagView";
        this.isOpaque = true;
    }

    public init(root: cc.Node): void {
        super.init(root);
        this._heroList = this.ResBase.getComponent("content", ScrollerListComponent);
        this._heroList.setItemComponent(HeroBagViewItem);
        this._filterTabBar = this.ResBase.getComponent("filterTabBar", TabBarComponent);
        this._closeBtn = this.ResBase.getComponent("closeBtn", CommonButtonComponent);

        this._initTabBar();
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

    protected addEvents(): void {
        super.addEvents();
        this._closeBtn.addListener(BtnEventType.OnTouchTap, this.close, this);

        HeroModule.Ins.addListener(EHeroEventType.HeroListUpdate, this._onHeroListUpdate, this);

        BagModule.Ins.addListener(BagModuleEventType.CompoundBagItem, this._bagItemUseCallBack, this);
    }

    protected removeEvents(): void {
        super.removeEvents();
        this._closeBtn.removeListener(BtnEventType.OnTouchTap, this.close, this);

        HeroModule.Ins.removeListener(EHeroEventType.HeroListUpdate, this._onHeroListUpdate, this);

        BagModule.Ins.removeListener(BagModuleEventType.CompoundBagItem, this._bagItemUseCallBack, this);

        UIMgr.Ins.removeListener(UIEventType.OpenAnimationDone, this._onViewOpen, this);
    }

    public updateView(arg?: IHeroBagViewData): void {
        super.updateView(arg);

        this._updateAllHero();
        this._filterTabBar.setIndex(TabBarComponent.NONE);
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

    protected _updateHeroList(): void {
        let dataList: IHeroBagViewItemData[] = [];
        let heroList = this._allHero;
        let filteredHeroList = heroList.filter((hero, index) => {
            let heroLO = HeroLO.get(hero.code);
            let profession = heroLO.profession
            if (heroLO.isVoidHero && hero.boundHeroUuid) {
                let bindHero = HeroModule.Ins.getHero(hero.boundHeroUuid)
                if (bindHero) {
                    profession = HeroLO.get(bindHero.code).profession
                }
            }
            if (profession) {
                return this._curIndex == TabBarComponent.NONE || this._curIndex == profession
            }
            return false;
        });

        for (let i = 0; i < filteredHeroList.length; i++) {
            dataList.push({
                heroInfo: HeroModule.Ins.getHero(filteredHeroList[i].uuid),
                heroList: [].concat(this._allHero),
                onClick: (data: IHeroBagViewItemData) => {
                    UIMgr.Ins.open(HeroQuickTrainView, UILayerType.View, { hero: data.heroInfo, heroList: data.heroList });
                },
                showRed: true
            });
        }

        // 英雄碎片
        BagModule.Ins.allItems.forEach((loader) => {
            let subType = HeroModule.Ins.heroChip2subTypeMap[loader.code];
            if (subType && !HeroModule.Ins.subtype2UuidMap[subType]) {
                if (this._curIndex != TabBarComponent.NONE) {
                    let heroLO = HeroLO.get(loader.effectData?.pool[0][1]);
                    if (!heroLO || this._curIndex != heroLO.profession) return;
                }
                dataList.push({
                    itemDataLoader: loader,
                    onClick: (data: IHeroBagViewItemData) => {
                        if (this._callCompound) return;

                        let loader = data.itemDataLoader;
                        let requestNum: number = loader.effectData.compoundNum;
                        let hasNum: number = loader.hasNum;
                        if (hasNum >= requestNum) {
                            this._callCompound = true;
                            this._callCompoundResetTimer = TimeMgr.Ins.callLater(3, () => {
                                this._callCompound = false;
                                this._callCompoundResetTimer = 0;
                            });
                            BagProxy.Ins.CompoundRequest({ code: loader.code, num: 1 }, [{ blockShowReward: true }]);
                        } else {
                            PopMgr.Ins.show(i18n('碎片不足，可进行招募或者参加活动获取相关碎片'));
                        }
                    },
                })
            }
        });
        dataList.sort((a, b) => {
            let loaderA = a.itemDataLoader;
            let loaderB = b.itemDataLoader;
            if (loaderA && loaderB) {
                let canCompoundA = loaderA.hasNum >= loaderA.effectData.compoundNum;
                let canCompoundB = loaderB.hasNum >= loaderB.effectData.compoundNum;
                if (canCompoundA != canCompoundB) return canCompoundA ? -1 : 1;
                if (loaderA.color != loaderB.color) return loaderB.color - loaderA.color;
                return loaderA.code - loaderB.code;
            } else if (loaderA || loaderB) {
                let loader = loaderA || loaderB;
                let sortNum = loader.hasNum >= loader.effectData.compoundNum ? -1 : 1;
                return sortNum * (loaderA ? 1 : -1);
            }
            return 0;
        })

        this._heroList.replaceAll([].concat(dataList));
    }

    protected _updateTab(index: number): void {
        this._curIndex = index;
        this._updateHeroList();
    }

    protected _onHeroListUpdate(): void {
        this._updateAllHero();
        this._updateHeroList();
    }

    protected _bagItemUseCallBack(target: BagModule, args: any[]): void {
        this._updateHeroList();
        let s2c: CompoundR_Bag_S2C = args[0];
        let heroInfo = s2c?.clientReward?.heros?.get(0);
        if (heroInfo) {
            UIMgr.Ins.addListener(UIEventType.OpenAnimationDone, this._onViewOpen, this);
            let param: INewHeroGetViewData = {
                code: heroInfo.code
            }
            UIMgr.Ins.open(NewHeroGetView, UILayerType.View, param);
        }
    }

    private _onViewOpen(target: UIMgr, args: any[]): void {
        // 领取获得奖励后关闭界面
        let name: string = args[0];
        if (name === ClassUtils.getClassName(NewHeroGetView)) {
            this._callCompound = false;
            this._clearTimer();
            UIMgr.Ins.removeListener(UIEventType.OpenAnimationDone, this._onViewOpen, this);
        }
    }

    private _clearTimer(): void {
        if (this._callCompoundResetTimer) {
            TimeMgr.Ins.remove(this._callCompoundResetTimer);
            this._callCompoundResetTimer = 0;
        }
    }

    protected onClose() {
        super.onClose();
        this._callCompound = false;
        this._clearTimer();
    }
}