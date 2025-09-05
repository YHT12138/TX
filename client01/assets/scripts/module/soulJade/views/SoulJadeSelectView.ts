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
import { ISoulJadeSelectViewItemData, SoulJadeSelectViewItem } from "../items/SoulJadeSelectViewItem";
import { SoulJadeModule } from "../SoulJadeModule";

export interface ISoulJadeSelectViewData {
    thisUuid: string;
    heroUuid: string;
    pos: number;
}

@RefClass
export class SoulJadeSelectView extends BasePanel {
    private soulJadeList: ScrollerListComponent<ISoulJadeSelectViewItemData>;
    private _closeBtn: GameButton;

    private _param: ISoulJadeSelectViewData;

    //筛选等级list
    protected _screeningTabbar: TabBarComponent;
    //筛选品质list
    protected _screeningQuality: TabBarComponent;
    //选中的筛选等级
    protected _curLevelIndex: number = 0
    //选中的筛选品质
    protected _curQualityIndex: number = 0

    public constructor() {
        super();
        this.skinName = "hero/prefabs/soulJade/soulJadeSelectView";
    }

    public init(root: cc.Node): void {
        super.init(root);
        this._screeningTabbar = this.ResBase.getComponent("screeningTabbarLevel", TabBarComponent);
        this._screeningQuality = this.ResBase.getComponent("screeningTabbarQuality", TabBarComponent);
        this.soulJadeList = this.ResBase.getComponent("ScrollView", ScrollerListComponent);
        this.soulJadeList.setItemComponent(SoulJadeSelectViewItem);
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
        this.initScreeningLevel()
        this.initScreeningQuality()

        this._updateList();
    }

    //初始化等级筛选
    public initScreeningLevel() {
        let dataList = []

        for (let i = 0; i < 31; i++) {
            let value = null
            if (i == 0) {
                value  = "All";
            }else {
                value  = i;
            }

            let data: ITabBarItemData = {
                icon: 'rune/ui/fuwen_icon_lbxk2',
                isSelected: i == this._curLevelIndex,
                text: String(value),
                index: i,
                textSize: 21
            }
            dataList.push(data)
        }
        this._screeningTabbar.currentIndex = this._curLevelIndex;
        this._screeningTabbar.setData(dataList);

        this._screeningTabbar.onItemSelectCallback = this.updateTapLevel.bind(this)
    }

    //等级点击
    updateTapLevel(index) {
        if (index == this._curLevelIndex) return
        this._curLevelIndex = index;
        this._updateList()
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
        let listData: ISoulJadeSelectViewItemData[] = [];
        SoulJadeModule.Ins.soulJadeList.forEach((info) => {
            if ((info.heroUuid == this._param.heroUuid && info.uuid == this._param.thisUuid) || info.heroUuid == "") {
                //筛选等级
                if (this._curLevelIndex == 0 ? true : (this._curLevelIndex == info.level)) {
                    //筛选品质
                    let date = SoulJadeLO.get(info.code)
                    if( this._curQualityIndex == 0 ? true : (this._curQualityIndex == date.color - 1) ) {
                        listData.push({
                            isPut: info.uuid == this._param.thisUuid,
                            soulJadeInfo: info,
                            onClick: this._onItemClick.bind(this)
                        })
                    }
                }
            }
        });

        listData.sort((a, b) => {
            if (this._param.thisUuid) {
                if (a.soulJadeInfo.uuid == this._param.thisUuid) {
                    return -1;
                }
            }

            let cfgA = SoulJadeLO.get(a.soulJadeInfo.code);
            let cfgB = SoulJadeLO.get(b.soulJadeInfo.code);
            if (cfgA.color != cfgB.color) return cfgB.color - cfgA.color;
            if (a.soulJadeInfo.level != b.soulJadeInfo.level) return b.soulJadeInfo.level - a.soulJadeInfo.level;
            return cfgA.code - cfgB.code;
        })
        this.soulJadeList.dataProvider = listData;
    }

    private _onItemClick(soulJadeInfo: SoulJade_GameDef_S2C, isPut: boolean): void {
        this.close();
        if (isPut) {
            SoulJadeProxy.Ins.PutDownSoulJadeRequest({ uuid: soulJadeInfo.uuid, heroUuid: this._param.heroUuid, pos: this._param.pos }, [() => {
                PopMgr.Ins.show(i18n('拆卸成功'));
            }]);
        } else {
            SoulJadeProxy.Ins.PutOnSoulJadeRequest({ uuid: soulJadeInfo.uuid, heroUuid: this._param.heroUuid, pos: this._param.pos }, [() => {
                PopMgr.Ins.show(i18n('穿戴成功'));
            }]);
        }

    }
}