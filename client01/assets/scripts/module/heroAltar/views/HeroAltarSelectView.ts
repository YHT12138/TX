/*
 * @Descripttion:
 * @version:
 * @Author: yf
 * @Date: 2023-06-25 14:29:36
 * @LastEditors: yf
 * @LastEditTime: 2023-08-21 15:08:45
 */

import { ScrollerListComponent } from "../../../component/ui/list/ScrollerListComponent";
import { ITabBarItemData, TabBarComponent } from "../../../component/ui/tabbar/TabBarComponent";
import { HeroLO } from "../../../config/HeroLO";
import { PROFESSION_CONFIG } from "../../../core/constant/ClientEnum";
import { PopMgr } from "../../../core/popMessage/PopMgr";
import { BaseView } from "../../../core/view/compoment/BaseView";
import { RefClass } from "../../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../../extension/components/GameBtn/BtnEventType";
import { Hero_GameDef_S2C } from "../../../proxy/proto/GameDefProto";
import { HeroProfessionType_Hero_Enum } from "../../../proxy/proto/HeroProto";
import { CommonButtonComponent } from "../../common/component/CommonButtonComponent";
import { HeroModule } from "../../hero/HeroModule";
import { HeroAltarSelectItem, HeroAltarSelectItemData } from "../components/HeroAltarSelectItem";


export interface CommonHeroSelectPanelInfo {
    uuid: string,
    locked: boolean,
    gray: boolean,
}

export interface CommonHeroSelectPanelParam {
    infos: CommonHeroSelectPanelInfo[],   //uuid是回调的唯一标识
    sortFunc: (a: any, b: any) => number,
    lockedTip?: string | ((info: any) => string),  //锁了提示 函数会吧info传回去
    doneCallBack: (uuid: string[]) => any,
}


@RefClass
export class HeroAltarSelectView extends BaseView {
    protected _heroList: ScrollerListComponent<HeroAltarSelectItemData>;
    protected _filterTabBar: TabBarComponent;
    protected _closeBtn: CommonButtonComponent;

    protected _curIndex: number;
    protected _allHero: Hero_GameDef_S2C[];

    private _params: CommonHeroSelectPanelParam
    public constructor() {
        super();
        this.skinName = "heroAltar/prefabs/heroAltarSelectView";
        this.isOpaque = true;
    }

    public init(root: cc.Node): void {
        super.init(root);
        this._heroList = this.ResBase.getComponent("content", ScrollerListComponent);
        this._heroList.setItemComponent(HeroAltarSelectItem);
        this._filterTabBar = this.ResBase.getComponent("filterTabBar", TabBarComponent);
        this._closeBtn = this.ResBase.getComponent("closeBtn", CommonButtonComponent);

        this._initTabBar();

    }

    public initRunData(args?: any): void {
        if (args)
            this._params = args
        this._filterTabBar.setIndex(TabBarComponent.NONE);
    }

    public updateView(): void {
        this._updateHeroList();
        this._filterTabBar.setIndex(TabBarComponent.NONE);
    }

    protected _updateHeroList(): void {
        let infos = this._params.infos
        let arr: HeroAltarSelectItemData[] = []
        for (let index in infos) {
            let item = infos[index]
            let uuid = item.uuid
            let heroInfo = HeroModule.Ins.getHero(uuid)
            let config = HeroLO.get(heroInfo.code)
            let profession = config.profession
            if (config.isVoidHero && heroInfo.boundHeroUuid) {
                let bindHero = HeroModule.Ins.getHero(heroInfo.boundHeroUuid)
                if (bindHero) {
                    profession = HeroLO.get(bindHero.code).profession
                }
            }
            if (this._curIndex == TabBarComponent.NONE || profession == this._curIndex) {
                arr.push({
                    uuid: uuid,
                    data: item,
                    code: config.code,
                    color: config.color,
                    selected: false,
                    locked: item.locked,
                    gray: item.gray
                })
            }
        }
        arr.sort((a, b) => {
            if (a.locked != b.locked) {
                return a.locked ? 1 : -1
            }
            if (a.gray != b.gray) {
                return a.gray ? 1 : -1
            }
            if (a.color != b.color) {
                return b.color - a.color
            }
            return b.code - a.code
        })
        this._heroList.dataProvider = arr
    }

    protected _updateTab(index: number): void {
        this._curIndex = index;
        this._updateHeroList();
    }

    private _onItemTap(args: any, index: number, data: HeroAltarSelectItemData) {
        if (data.locked) {
            if (this._params.lockedTip) {
                if (typeof this._params.lockedTip == "string") {
                    PopMgr.Ins.show(this._params.lockedTip)
                } else {
                    let tip = this._params.lockedTip(data.data)
                    PopMgr.Ins.show(tip)
                }
            }
        } else if (data.gray) {
            PopMgr.Ins.show(`只有1级的队士可以放入共鸣槽`)
        } else {
            this._params.doneCallBack([data.uuid])
            this.close()
        }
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
        this._heroList.addItemTouchEvent(this._onItemTap, this)
    }

    protected removeEvents(): void {
        super.removeEvents();
        this._closeBtn.removeListener(BtnEventType.OnTouchTap, this.close, this);
        this._heroList.removeItemTouchEvent(this._onItemTap, this)
    }

}