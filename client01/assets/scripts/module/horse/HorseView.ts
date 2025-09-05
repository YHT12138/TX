import { ScrollerListComponent } from "../../component/ui/list/ScrollerListComponent";
import { ITabBarItemData, TabBarComponent } from "../../component/ui/tabbar/TabBarComponent";
import { TabBarItemComponent } from "../../component/ui/tabbar/TabBarItemComponent";
import { AvatarLO } from "../../config/AvatarLO";
import { HeroLO } from "../../config/HeroLO";
import { VehiclesLO } from "../../config/VehiclesLO";
import { UIMgr } from "../../core/manager/UIMgr";
import { ResPathUtils } from "../../core/utils/ResPathUtils";
import { BasePanel } from "../../core/view/compoment/BasePanel";
import { ViewStackComponent } from "../../core/view/compoment/ViewStackComponent";
import { RefClass } from "../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../extension/components/GameBtn/BtnEventType";
import { GameButton } from "../../extension/game/GameButton";
import { GameLabel } from "../../extension/game/GameLabel";
import { GameSpine } from "../../extension/game/GameSpine";
import { GameSprite } from "../../extension/game/GameSprite";
import { UILayerType } from "../../extension/view/types/UILayerType";
import { MODULE_Common_Enum } from "../../proxy/proto/CommonProto";
import { VehicleProxy } from "../../proxy/proxy/VehicleProxy";
import { CommonRulerHelperViewVo, CommonRulerHelperView } from "../common/CommonRulerHelperView";
import { CommonButtonComponent } from "../common/component/CommonButtonComponent";
import { IResourseBarData, ResourceBarComponent } from "../common/component/ResourceBarComponent";
import { HeroModule } from "../hero/HeroModule";
import { HeroStarComponent } from "../hero/HeroStarComponent";
import { HorseModule } from "./HorseModule";
import { HorseRefineSubView } from "./HorseRefineSubView";
import { HorseUpLevelSubView, HorseUpLevelSubViewData } from "./HorseUpLevelSubView";
import { HorseUpStarSuccessView, HorseUpStarSuccessViewData } from "./HorseUpStarSuccessView";
import { HorseEventType, HorseItemCompData, HorseStatus } from "./comp/HorseEventType";
import { HorseItemComp } from "./comp/HorseItemComp";
import { HorseSummonerItemComp } from "./comp/HorseSummonerItemComp";
import { HorseUpStarSubView, HorseUpStarSubViewData } from "./horseUpStarSubView";

export enum HorseSubViewType {
    upLevel,
    refine,
    upStar,
}

export interface HorseViewData {
    /**指定选中某个宠物 */
    horseCode?: number
    /**子界面类型，默认升级 */
    subViewType?: HorseSubViewType;
    /**是否是主角进入 */
    isSummoner?: boolean

    /**操作的英雄uuid,存在的时候才显示宠物按钮 */
    heroUUid?: string
}

@RefClass
export class HorseView extends BasePanel {

    private _content: ScrollerListComponent<HorseItemCompData>;
    private _subViewContent: ViewStackComponent;
    private _tabBar: TabBarComponent;
    private _lastOneBtn: GameButton;
    private _nextOneBtn: GameButton;
    private _heroStarBig: HeroStarComponent;
    private _wearBtn: CommonButtonComponent;
    private _img_back: GameButton;
    private _bgU: GameSprite;
    private _horseSummonerItem: HorseSummonerItemComp;

    private _damageNum: GameLabel;

    private _heroIcon: GameSprite;
    private _helpBtn: GameButton;
    private _resourceBar: ResourceBarComponent;
    private _title: GameLabel;
    private _spine: GameSpine;




    private _curHorseIndx: number = 0;
    private _curViewType: HorseSubViewType = HorseSubViewType.upLevel;
    private _viewData: HorseViewData = undefined;

    public constructor() {
        super();
        this.skinName = 'horse/prefabs/horseView'
    }

    public init(root: cc.Node): void {
        super.init(root);
        this._content = this.ResBase.getComponent("content", ScrollerListComponent);
        this._content.setItemComponent(HorseItemComp);
        this._subViewContent = this.ResBase.getComponent("subViewContent", ViewStackComponent);
        this._tabBar = this.ResBase.getComponent("tabbar", TabBarComponent);
        this._tabBar.onItemSelectCallback = this._tabBarClick.bind(this);
        this._lastOneBtn = this.ResBase.getComponent("lastOneBtn", GameButton);
        this._nextOneBtn = this.ResBase.getComponent("nextOneBtn", GameButton);
        this._heroStarBig = this.ResBase.getComponent("heroStarBig", HeroStarComponent);
        this._wearBtn = this.ResBase.getComponent("wearBtn", CommonButtonComponent);
        this._img_back = this.ResBase.getComponent("img_back", GameButton);
        this._bgU = this.ResBase.getComponent("bgU", GameSprite);
        this._horseSummonerItem = this.ResBase.getComponent("horseSummonerItem", HorseSummonerItemComp);

        this._damageNum = this.ResBase.getComponent("damageNum", GameLabel);
        this._heroIcon = this.ResBase.getComponent("heroIcon", GameSprite);
        this._helpBtn = this.ResBase.getComponent("helpBtn", GameButton);
        this._resourceBar = this.ResBase.getComponent("resourceBar", ResourceBarComponent);
        this._title = this.ResBase.getComponent("title", GameLabel);
        this._spine = this.ResBase.getComponent("spine", GameSpine);

    }

    public updateView(args: HorseViewData): void {
        this._viewData = args;
        this._curViewType = args?.subViewType;
        this._curHorseIndx = 0;
        this._updateHorseList();
        this._initTabBar();

        //更换宠物才需要更新
        this._changeHorseUpdate();
    }

    private _updateCost() {
        let ccc: IResourseBarData = {
            data: []
        }

        let curHorseInfo = this._content.dataProvider[this._curHorseIndx];
        let horseCode = curHorseInfo.horseConfig.code;
        if (this._curViewType == HorseSubViewType.upLevel) {
            //激活和升级道具
            let levConfig = HorseModule.Ins.getHorseUpLevelDataByCodeAndLevel(1);
            let levlCost: number[][] = JSON.parse(levConfig.costs);
            ccc.data.push([levlCost[0][0], levlCost[0][1], false]);
            let actRew = JSON.parse(curHorseInfo.horseConfig.reward);
            ccc.data.push([actRew[0][0], actRew[0][1], false]);
        }
        else if (this._curViewType == HorseSubViewType.refine) {
            let levConfig = HorseModule.Ins.getHorseRefineConfig(1);
            let levlCost: number[][] = JSON.parse(levConfig.costs);
            ccc.data.push([levlCost[0][0], levlCost[0][1], false]);
        }
        else if (this._curViewType == HorseSubViewType.upStar) {
            let levConfig = HorseModule.Ins.getHorseUpStarDataByCodeAndStar(horseCode, 1);
            let levlCost: number[][] = JSON.parse(levConfig.costs);
            ccc.data.push([levlCost[0][0], levlCost[0][1], false]);
        }
        this._resourceBar.setData(ccc)
    }


    private _initTabBar() {
        let icon = ResPathUtils.getCommonTexturePath('tab/common_yq_0');
        let listDatas: ITabBarItemData[] = [
            { index: HorseSubViewType.upLevel, text: i18n('升级'), icon: icon },
            { index: HorseSubViewType.refine, text: i18n('精炼'), icon: icon },
            { index: HorseSubViewType.upStar, text: i18n('升星'), icon: icon },
        ];
        let useIndex = this._curViewType ?? HorseSubViewType.upLevel;
        this._curViewType = undefined;
        this._tabBar.currentIndex = useIndex;
        this._tabBar.setData(listDatas);
        this._tabBarClick(useIndex);
    }

    private _tabBarClick(type: number, data?: ITabBarItemData) {
        if (type == this._curViewType) return;
        this._curViewType = type;
        this._updateViewOnHorseChange();
    }
    private _updateHorseList() {
        let store = VehiclesLO.store;
        let dataList: HorseItemCompData[] = [];
        for (let i = 0; i < store.length; i++) {
            let one = store.getValueByIndex(i);
            let horseStatus = HorseStatus.unActive;
            let horseData = HorseModule.Ins.getHorseByCode(one.code);
            if (horseData) {
                horseStatus = HorseStatus.actived;
                if (horseData.heroUuid) {
                    horseStatus = HorseStatus.weared;
                }
            }
            else if (HorseModule.Ins.checkHorseCanAct(one.code)) {
                horseStatus = HorseStatus.canActive;
            }
            let oneData: HorseItemCompData = {
                status: horseStatus,
                index: i,
                isChoose: false,
                clickFun: this._clickSelect.bind(this),
                horseConfig: one,
                horseProxyData: horseData,
                showSummonerWear: false
            }
            dataList.push(oneData);
        }
        dataList.sort((a, b) => {
            let aI = a.status;
            let bI = b.status;
            if (aI != HorseStatus.unActive) {
                aI = HorseStatus.actived;
            }
            if (bI != HorseStatus.unActive) {
                bI = HorseStatus.actived;
            }
            if (aI != bI) {
                return aI - bI;
            }
            if (aI == HorseStatus.unActive) {
                return -(b.horseConfig.color - a.horseConfig.color);
            }
            else {
                return b.horseConfig.color - a.horseConfig.color;
            }
        })

        let wearCode = HorseModule.Ins.getSummonerHorseCode();

        dataList.forEach((value, indexN) => {
            value.index = indexN;
            if (this._viewData?.horseCode) {
                if (value.horseConfig.code == this._viewData.horseCode) {
                    value.isChoose = true;
                    this._curHorseIndx = indexN;
                }
                else {
                    value.isChoose = false;
                }
            }
            else {
                value.isChoose = value.index == this._curHorseIndx;
            }
            if (this._viewData?.isSummoner && wearCode && wearCode == value.horseConfig.code) {
                value.showSummonerWear = true;
            }
        })

        this._content.dataProvider = dataList;
    }

    private _updateStar() {

        let pre = this._content.dataProvider[this._curHorseIndx];
        let star = 0;
        if (pre.horseProxyData) {
            star = pre.horseProxyData.starLv;
        }
        this._heroStarBig.setData(star);
    }

    private _updateModule() {
        let pre = this._content.dataProvider[this._curHorseIndx];
        this._horseSummonerItem.setData(pre.horseConfig.code);
        this._title.string = pre.horseConfig.name;
    }

    //更换宠物才改变的东西
    private _changeHorseUpdate() {
        this._updateModule();
        this._updateRed();
        this._updateStar();
        this._updateHeroIcon();
        this._updateBg();
        this._updateWearBtn();
        this._updateNextAndPreBtn();

        let index = this._curHorseIndx - 1;
        index = Math.max(0, index);
        index = Math.min(this._content.dataProvider.length, index);
        this._content.scrollToIndex(index);

    }

    private _clickSelect(info: HorseItemCompData) {
        this._updateChooseByPreAndCurIndex(this._curHorseIndx, info.index);
    }

    //传入上一个和当前，更新选中
    private _updateChooseByPreAndCurIndex(preIndex: number, curInde: number) {
        if (preIndex != curInde) {
            let pre = this._content.dataProvider[preIndex];
            pre.isChoose = false;
            this._content.updateItem(this._curHorseIndx, pre);

            this._curHorseIndx = curInde
            let cur = this._content.dataProvider[this._curHorseIndx];
            cur.isChoose = true;
            this._content.updateItem(this._curHorseIndx, cur);
            this._updateViewOnHorseChange();
            //更换宠物才需要更新
            this._changeHorseUpdate();
        }
    }


    private _updateViewOnHorseChange() {
        let type = this._curViewType;
        let curHorse = this._content.dataProvider[this._curHorseIndx];
        switch (type) {
            case HorseSubViewType.upLevel:
                let cData: HorseUpLevelSubViewData = {
                    horseData: curHorse
                }
                this._subViewContent.open(HorseUpLevelSubView, cData);
                // let lv = HorseModule.Ins.getReallyLevel();
                // this._damageNum.string = `宠物Lv.${lv}`;
                this._damageNum.node.parent.active = false;
                break
            case HorseSubViewType.refine:
                let nData: HorseUpLevelSubViewData = {
                    horseData: curHorse
                }
                this._subViewContent.open(HorseRefineSubView, nData);
                let lvc = HorseModule.Ins.horseMainRefineLevel
                this._damageNum.string = i18n`精炼Lv.${lvc}`;
                this._damageNum.node.parent.active = true;
                break
            case HorseSubViewType.upStar:
                let sData: HorseUpStarSubViewData = {
                    horseData: curHorse
                }
                this._damageNum.node.parent.active = true;
                this._subViewContent.open(HorseUpStarSubView, sData);
                this._damageNum.string = i18n('星级属性');
                break
        }
        this._updateCost();

    }

    private _updateBg() {
        let curHorse = this._content.dataProvider[this._curHorseIndx];
        // let bg = {
        //     7: 'horse/ui/zj_img_tanchuang1',
        //     6: 'horse/ui/zj_img_tanchuang1',
        //     5: 'horse/ui/zj_img_tanchuang1',
        //     4: 'horse/ui/zj_img_tanchuang2',
        //     3: 'horse/ui/zj_img_tanchuang3',
        // }
        // this._bgU.source = bg[curHorse.horseConfig.color] ?? 'horse/ui/zj_img_tanchuang3';


        let sp = {
            7: 'ui_zaiju_bj_hs',
            6: 'ui_zaiju_bj_hs',
            5: 'ui_zaiju_bj_hs',
            4: 'ui_zaiju_bj_ly',
            3: 'ui_zaiju_bj_sp',
        }

        let name = sp[curHorse.horseConfig.color] ?? 'ui_zaiju_bj_sp';


        this._spine.source = `horse/ui/spine/${name}`
        this._spine.play(name, true, true);
    }
    private _updateNextAndPreBtn() {
        this._lastOneBtn.node.active = this._curHorseIndx != 0;
        let max = this._content.dataProvider.length;
        this._nextOneBtn.node.active = (this._curHorseIndx != (max - 1));
    }

    private _preFun() {
        this._updateChooseByPreAndCurIndex(this._curHorseIndx, this._curHorseIndx - 1);

    }

    private _nextFun() {
        this._updateChooseByPreAndCurIndex(this._curHorseIndx, this._curHorseIndx + 1);

    }

    protected addEvents(): void {
        this._lastOneBtn.addListener(BtnEventType.OnTouchEnd, this._preFun, this);
        this._nextOneBtn.addListener(BtnEventType.OnTouchEnd, this._nextFun, this);
        this._wearBtn.addListener(BtnEventType.OnTouchEnd, this._sumWearFun, this);
        this._img_back.addListener(BtnEventType.OnTouchEnd, this.close, this);
        this._helpBtn.addListener(BtnEventType.OnTouchEnd, this._openHelpView, this);


        HorseModule.Ins.addListener(HorseEventType.horseUpdate, this._horseUpdate, this);
        HorseModule.Ins.addListener(HorseEventType.summonerWear, this._updateWearBtn, this);


    }
    protected removeEvents(): void {
        this._lastOneBtn.removeListener(BtnEventType.OnTouchEnd, this._preFun, this);
        this._nextOneBtn.removeListener(BtnEventType.OnTouchEnd, this._nextFun, this);
        this._wearBtn.removeListener(BtnEventType.OnTouchEnd, this._sumWearFun, this);
        this._img_back.removeListener(BtnEventType.OnTouchEnd, this.close, this);
        this._helpBtn.removeListener(BtnEventType.OnTouchEnd, this._openHelpView, this);

        HorseModule.Ins.removeListener(HorseEventType.horseUpdate, this._horseUpdate, this);
        HorseModule.Ins.removeListener(HorseEventType.summonerWear, this._updateWearBtn, this);
    }
    private _openHelpView() {
        let vo: CommonRulerHelperViewVo = {
            moduleId: MODULE_Common_Enum.Vehicle,
            worldPos: undefined
        }
        UIMgr.Ins.open(CommonRulerHelperView, UILayerType.Tooltip, vo)
        // UIMgr.Ins.open(HorseSelectView, UILayerType.View, this._viewData?.heroUUid);
    }


    //星级最低0，等级最低1
    private _horseUpdate() {
        //升级，升星，激活都会来到这里
        let pre = this._content.dataProvider[this._curHorseIndx];
        let preStar = (pre?.horseProxyData?.starLv) ?? 0;
        let preHorse = pre?.horseProxyData;
        pre.horseProxyData = HorseModule.Ins.getHorseByCode(pre.horseConfig.code);
        let newStar = (pre?.horseProxyData?.starLv) ?? 0;
        if (newStar != 0 && (preStar != newStar)) {
            //升星成功
            let cccUse: HorseUpStarSuccessViewData = {
                preHorse: preHorse,
                newHorse: pre.horseProxyData
            }
            UIMgr.Ins.open(HorseUpStarSuccessView, UILayerType.View, cccUse);
            this._updateStar();
        }
        pre.status = HorseStatus.actived;
        if (pre.horseProxyData.heroUuid) {
            pre.status = HorseStatus.weared;
        }
        this._content.updateItem(this._curHorseIndx, pre);

        this._updateRed();
        this._updateWearBtn();
        this._updateListRed();
        this._updateHeroIcon();
        this._updateCost();


        let type = this._curViewType;
        if (type == HorseSubViewType.upLevel) {
            // let lv = HorseModule.Ins.getReallyLevel();
            // this._damageNum.string = i18n`宠物Lv.${lv}`;
        }
        else if (type == HorseSubViewType.refine) {
            let lvc = HorseModule.Ins.horseMainRefineLevel;
            this._damageNum.string = i18n`精炼Lv.${lvc}`;
        }

    }

    private _updateListRed() {
        let chi = this._content.content.children
        if (chi && chi.length > 0) {
            chi.forEach((value) => {
                let comp = value.getComponent(HorseItemComp);
                if (comp) {
                    comp.updateRed();
                }
            })
        }
    }


    //内部红点
    private _updateRed() {

        let red1 = false;
        let red2 = false;
        let red3 = false;


        let one = this._content.dataProvider[this._curHorseIndx].horseConfig;
        let info = HorseModule.Ins.getHorseByCode(one.code);
        if (info) {
            if (HorseModule.Ins.checkHorseCanUpLevel(info.code)) {
                red1 = true;
            }
            if (HorseModule.Ins.checkHorseCanUpStar(info.code)) {
                red3 = true;
            }
            if (HorseModule.Ins.chechHorseCanRefine(info.code)) {
                red2 = true;
            }
        }
        else {
            //激活
            if (!red1 && HorseModule.Ins.checkHorseCanAct(one.code)) {
                red1 = true;
            }
        }


        let chi = this._tabBar.node?.children;
        if (chi && chi.length > 0) {
            for (let i = 0; i < chi.length; i++) {
                let one = chi[i];
                let comp = one.getComponent(TabBarItemComponent);
                let redNode = one.children[2];
                if (redNode && comp) {
                    if (comp.data.index == HorseSubViewType.upLevel) {
                        redNode.active = red1;
                    }
                    else if (comp.data.index == HorseSubViewType.upStar) {
                        redNode.active = red3;
                    }
                    else if (comp.data.index == HorseSubViewType.refine) {
                        redNode.active = red2;
                    }
                }
            }
        }

    }

    private _updateHeroIcon() {
        let one = this._content.dataProvider[this._curHorseIndx];

        if (!this._viewData.isSummoner && one.horseProxyData) {
            let newHorse = HorseModule.Ins.getHorseByCode(one.horseProxyData.code);
            if (newHorse.heroUuid) {
                let myHero = HeroModule.Ins.getHero(newHorse.heroUuid);
                if (myHero) {
                    this._heroIcon.node.parent.active = true;
                    let heroConfig = HeroLO.get(myHero.code)
                    let icon = AvatarLO.get(heroConfig.avatarCode).avatar2
                    this._heroIcon.source = ResPathUtils.getShuzhiPath(icon)
                }
                else {
                    this._heroIcon.node.parent.active = false;
                }
            }
            else {
                this._heroIcon.node.parent.active = false;
            }
        }
        else {
            this._heroIcon.node.parent.active = false;
        }
    }


    private _updateWearBtn() {
        let choose = this._content.dataProvider[this._curHorseIndx];
        if (this._viewData?.isSummoner && choose?.horseProxyData) {
            this._wearBtn.node.active = true;
            let wearCode = HorseModule.Ins.getSummonerHorseCode();
            if (wearCode && wearCode == choose.horseConfig.code) {
                this._wearBtn.string = i18n('卸下外观');
                this._wearBtn.node.children[0].getComponent(GameSprite).source = 'resources/ui/common/entry_icon/common_btn_peidai';
            }
            else {
                this._wearBtn.string = i18n('展示外观');
                this._wearBtn.node.children[0].getComponent(GameSprite).source = 'resources/ui/common/entry_icon/common_btn_peidai';
            }

            //更新列表的穿戴标签；
            for (let i = 0; i < this._content.dataProvider.length; i++) {
                let one = this._content.dataProvider[i];
                if (one.horseProxyData) {
                    if (one.showSummonerWear && one.horseConfig.code != wearCode) {
                        one.showSummonerWear = false;
                        this._content.updateItem(i, one);
                    }
                    if (!one.showSummonerWear && one.horseConfig.code == wearCode) {
                        one.showSummonerWear = true;
                        this._content.updateItem(i, one);
                    }
                }
            }
        }
        else {
            this._wearBtn.node.active = false;
        }
    }

    private _sumWearFun() {
        let choose = this._content.dataProvider[this._curHorseIndx];
        if (choose?.horseProxyData) {
            let wearCode = HorseModule.Ins.getSummonerHorseCode();
            if (wearCode && wearCode == choose.horseConfig.code) {
                VehicleProxy.Ins.vehiclePutOnSummonerRequest({ code: 0 });
            }
            else {
                VehicleProxy.Ins.vehiclePutOnSummonerRequest({ code: choose.horseProxyData.code });
            }
        }
    }

}