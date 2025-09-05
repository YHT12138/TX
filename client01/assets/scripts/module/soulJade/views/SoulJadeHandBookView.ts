/*
 * @Author: tutu
 * @Date: 2024年7月18日
 * @Description: 魂玉选择界面
 */

import { ScrollerListComponent } from "../../../component/ui/list/ScrollerListComponent";
import { ITabBarItemData, TabBarComponent } from "../../../component/ui/tabbar/TabBarComponent";
import { SoulJadeLO } from "../../../config/SoulJadeLO";
import { PopMgr } from "../../../core/popMessage/PopMgr";
import { BasePanel } from "../../../core/view/compoment/BasePanel";
import { RefClass } from "../../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../../extension/components/GameBtn/BtnEventType";
import { GameButton } from "../../../extension/game/GameButton";
import { SoulJade_GameDef_S2C } from "../../../proxy/proto/GameDefProto";
import { SoulJadeProxy } from "../../../proxy/proxy/SoulJadeProxy";
import { BattleFormationModule } from "../../battleFormation/BattleFormationModule";
import { ISoulJadeHandBookViewItemData, SoulJadeHandBookViewItem } from "../items/SoulJadeHandBookViewItem";
import { ISoulJadeSelectViewItemData, SoulJadeSelectViewItem } from "../items/SoulJadeSelectViewItem";
import { SoulJadeModule } from "../SoulJadeModule";

export interface ISoulJadeSelectViewData {
    thisUuid: string;
    heroUuid: string;
    pos: number;
}

@RefClass
export class soulJadeHandBookView extends BasePanel {
    private soulJadeList: ScrollerListComponent<ISoulJadeHandBookViewItemData>;
    private _closeBtn: GameButton;

    private _param: ISoulJadeSelectViewData;

    //筛选品质list
    protected _screeningQuality: TabBarComponent;
    //选中的筛选品质
    protected _curQualityIndex: number = 0

    public constructor() {
        super();
        this.skinName = "hero/prefabs/soulJade/soulJadeHandBookView";
    }

    public init(root: cc.Node): void {
        super.init(root);
        this._screeningQuality = this.ResBase.getComponent("screeningTabbarQuality", TabBarComponent);
        this.soulJadeList = this.ResBase.getComponent("ScrollView", ScrollerListComponent);
        this.soulJadeList.setItemComponent(SoulJadeHandBookViewItem);
        this._closeBtn = this.ResBase.getComponent("closeBtn", GameButton);
    }

    protected addEvents(): void {
        super.addEvents();
        this._closeBtn.addListener(BtnEventType.OnTouchTap, this.close, this);
    }

    protected removeEvents(): void {
        super.removeEvents();
        this._closeBtn.removeListener(BtnEventType.OnTouchTap, this.close, this);
    }

    public updateView(arg?: ISoulJadeSelectViewData): void {
        super.updateView(arg);
        this._param = arg;

        //初始化筛选
        this.initScreeningQuality()
        this._updateList();
    }

    //品质图标
    public Quality_Icon = [
        "rune/ui/fuwen_btn_all",
        "rune/ui/fuwen_btn_lv",
        "rune/ui/fuwen_btn_lan",
        "rune/ui/fuwen_btn_zi",
        "rune/ui/fuwen_btn_huang",
        "rune/ui/fuwen_btn_hong",
    ]

    //初始化筛选品质
    public initScreeningQuality() {
        let dataList = []

        for (let i = 0; i < 6; i++) {
            let data: ITabBarItemData = {
                icon: this.Quality_Icon[i],
                isSelected: i == this._curQualityIndex,
                index: i,
            }
            dataList.push(data)
        }
        this._screeningQuality.currentIndex = this._curQualityIndex;
        this._screeningQuality.setData(dataList);
        this._screeningQuality.onItemSelectCallback = this.updateTapQuality.bind(this)
    }

    //品质点击
    updateTapQuality(index) {
        if (index == this._curQualityIndex) return
        this._curQualityIndex = index;
        this._updateList()
    }

    private _updateList(): void {
        let listData: ISoulJadeHandBookViewItemData[] = [];
        SoulJadeLO.store.foreach((key, val) => {
             //筛选品质
             if( this.soulJadeBool(val.color) ) {
                listData.push({
                    soulJadeInfo: val,
                })
             }
        })
        this.soulJadeList.dataProvider = listData;
    }

    private soulJadeBool(color) {
        if ( this._curQualityIndex == 0 ) return true
        if ( this._curQualityIndex + 1 == color ) return true
        return false
    }
}