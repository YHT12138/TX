import { ScrollerListComponent } from "../../component/ui/list/ScrollerListComponent";
import { ITabBarItemData, TabBarComponent } from "../../component/ui/tabbar/TabBarComponent";
import { AvatarLO } from "../../config/AvatarLO";
import { HaloLO } from "../../config/HaloLO";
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
import { HaloProxy } from "../../proxy/proxy/HaloProxy";
import { CommonRulerHelperViewVo, CommonRulerHelperView } from "../common/CommonRulerHelperView";
import { CommonButtonComponent } from "../common/component/CommonButtonComponent";
import { IResourseBarData, ResourceBarComponent } from "../common/component/ResourceBarComponent";
import { HeroModule } from "../hero/HeroModule";
import { HeroStarComponent } from "../hero/HeroStarComponent";
import { HaloExchangeView } from "./HaloExchangeView";
import { HaloModule } from "./HaloModule";
import { HaloPassSubView, HaloPassSubViewData } from "./HaloPassSubView";
import { HaloProSubView, HaloProSubViewData } from "./HaloProSubView";
import { HaloUpLevelSubView, HaloUpLevelSubViewData } from "./HaloUpLevelSubView";
import { HaloUpStarSubView, HaloUpStarSubViewData } from "./HaloUpStarSubView";
import { HaloEventType, HaloItemCompData, HaloStatus } from "./comp/HaloEventType";
import { HaloHeroItemComp } from "./comp/HaloHeroItemComp";
import { HaloItemComp } from "./comp/HaloItemComp";
export enum HaloSubViewType {
    upLevel,
    inherit,//继承
    protect,//护佑
    pass,//传承
}

export interface HaloViewData {
    /**指定选中某个光环 */
    haloUUid?: string
    /**子界面类型，默认升级 */
    subViewType?: HaloSubViewType;

    /**操作的英雄uuid,存在的时候才显示光环按钮 */
    heroUUid?: string
}

@RefClass
export class HaloView extends BasePanel {

    private _heroUUid: string = '';
    private _content: ScrollerListComponent<HaloItemCompData>;
    private _subViewContent: ViewStackComponent;
    private _tabBar: TabBarComponent;
    private _lastOneBtn: GameButton;
    private _nextOneBtn: GameButton;
    private _heroStarBig: HeroStarComponent;
    private _img_back: GameButton;
    private _bgU: GameSprite;
    private _haloHeroItem: HaloHeroItemComp;

    private _damageNum: GameLabel;

    // private _heroIcon: GameSprite;
    private _helpBtn: GameButton;
    private _resourceBar: ResourceBarComponent;
    private _title: GameLabel;
    private _spine: GameSpine;

    private _curHaloIndx: number = 0;
    private _curViewType: HaloSubViewType = HaloSubViewType.upLevel;
    private _viewData: HaloViewData = undefined;
    public constructor() {
        super();
        this.skinName = 'halo/prefabs/haloView'
    }

    public init(root: cc.Node): void {
        super.init(root);
        this._content = this.ResBase.getComponent("content", ScrollerListComponent);
        this._content.setItemComponent(HaloItemComp);
        this._subViewContent = this.ResBase.getComponent("subViewContent", ViewStackComponent);
        this._tabBar = this.ResBase.getComponent("tabbar", TabBarComponent);
        this._tabBar.onItemSelectCallback = this._tabBarClick.bind(this);
        this._lastOneBtn = this.ResBase.getComponent("lastOneBtn", GameButton);
        this._nextOneBtn = this.ResBase.getComponent("nextOneBtn", GameButton);
        this._heroStarBig = this.ResBase.getComponent("heroStarBig", HeroStarComponent);
        this._img_back = this.ResBase.getComponent("img_back", GameButton);
        this._bgU = this.ResBase.getComponent("bgU", GameSprite);
        this._haloHeroItem = this.ResBase.getComponent("haloHeroItem", HaloHeroItemComp);
        this._damageNum = this.ResBase.getComponent("damageNum", GameLabel);
        // this._heroIcon = this.ResBase.getComponent("heroIcon", GameSprite);
        this._helpBtn = this.ResBase.getComponent("helpBtn", GameButton);
        this._resourceBar = this.ResBase.getComponent("resourceBar", ResourceBarComponent);
        this._title = this.ResBase.getComponent("title", GameLabel);
        this._spine = this.ResBase.getComponent("spine", GameSpine);
       }

    public updateView(args: HaloViewData): void {
        this._viewData = args;
        this._curViewType = args?.subViewType;
        this._curHaloIndx = 0;
        this._updateHaloList();
        this._initTabBar();

        //更换光环才需要更新
        this._changeHaloUpdate();
    }

    private _updateCost() {
        let ccc: IResourseBarData = {
            data: []
        }

        let curHaloInfo = this._content.dataProvider[this._curHaloIndx];
        let haloCode = curHaloInfo.haloConfig.code;
        if (this._curViewType == HaloSubViewType.upLevel) {
            let levConfig = HaloModule.Ins.getHaloUpLevelDataByCodeAndLevel(1);
            let levlCost: number[][] = JSON.parse(levConfig.costs);
            ccc.data.push([levlCost[0][0], levlCost[0][1], false]);
        }
        // else if (this._curViewType == HaloSubViewType.inherit) {
        //     let levConfig = HaloModule.Ins.getHaloRefineConfig(1);
        //     let levlCost: number[][] = JSON.parse(levConfig.costs);
        //     ccc.data.push([levlCost[0][0], levlCost[0][1], false]);
        // }
        // else if (this._curViewType == HaloSubViewType.pass) {
        //     let levConfig = HaloModule.Ins.getHaloUpStarDataByCodeAndStar(haloCode, 1);
        //     let levlCost: number[][] = JSON.parse(levConfig.costs);
        //     ccc.data.push([levlCost[0][0], levlCost[0][1], false]);
        // }
        this._resourceBar.setData(ccc)
    }


    private _initTabBar() {
        let icon = ResPathUtils.getCommonTexturePath('tab/common_yq_0');
        let listDatas: ITabBarItemData[] = [
            { index: HaloSubViewType.upLevel, text: '培养', icon: icon },
            { index: HaloSubViewType.pass, text: '技能', icon: icon },
            { index: HaloSubViewType.protect, text: '护佑', icon: icon },
            { index: HaloSubViewType.inherit, text: '置换', icon: icon },
        ];
        let useIndex = this._curViewType ?? HaloSubViewType.upLevel;
        this._curViewType = undefined;
        this._tabBar.currentIndex = useIndex;
        this._tabBar.setData(listDatas);
        this._tabBarClick(useIndex);
    }

    private _tabBarClick(type: number, data?: ITabBarItemData) {
        if (type == this._curViewType) return;
        this._curViewType = type;
        this._updateViewOnHaloChange();
    }

    private _updateHaloList() {
        let store = HaloModule.Ins.getHaloList();
        let dataList: HaloItemCompData[] = [];
        for (let i = 0; i < store.length; i++) {
            let one = store.getValueByIndex(i);
            let haloStatus = HaloStatus.unActive;
            let haloData = HaloModule.Ins.getHaloByUuid(one.uuid);
            if (haloData) {
                haloStatus = HaloStatus.actived;
                if (haloData.heroUuid) {
                    haloStatus = HaloStatus.weared;
                }
            }
            // else if (HaloModule.Ins.checkHaloCanAct(one.code)) {
            //     haloStatus = HaloStatus.canActive;
            // }
            let oneData: HaloItemCompData = {
                status: haloStatus,
                index: i,
                isChoose: false,
                clickFun: this._clickSelect.bind(this),
                haloConfig: HaloLO.get(one.code),
                haloProxyData: haloData,
                showSummonerWear: false
            }
            dataList.push(oneData);
        }
        dataList.sort((a, b) => {
            let aI = a.status;
            let bI = b.status;
            if (aI != HaloStatus.unActive) {
                aI = HaloStatus.actived;
            }
            if (bI != HaloStatus.unActive) {
                bI = HaloStatus.actived;
            }
            if (aI != bI) {
                return aI - bI;
            }
            if (aI == HaloStatus.unActive) {
                return -(b.haloConfig.color - a.haloConfig.color);
            }
            else {
                return b.haloConfig.color - a.haloConfig.color;
            }
        })


        dataList.forEach((value, indexN) => {
            value.index = indexN;
            if (this._viewData?.haloUUid) {
                if (value.haloProxyData.uuid == this._viewData.haloUUid) {
                    value.isChoose = true;
                    this._curHaloIndx = indexN;
                }
                else {
                    value.isChoose = false;
                }
            }
            else {
                value.isChoose = value.index == this._curHaloIndx;
            }

        })

        this._content.dataProvider = dataList;
    }

    private _updateStar() {

        let pre = this._content.dataProvider[this._curHaloIndx];
        let star = 0;
        if (pre.haloProxyData) {
            star = pre.haloProxyData.starLevel;
        }
        this._heroStarBig.setData(star);
    }

    private _updateModule() {
        let pre = this._content.dataProvider[this._curHaloIndx];
        this._haloHeroItem.setData(pre.haloConfig.code, true, this._viewData.heroUUid);
        this._title.string = pre.haloConfig.name;
    }

    //更换光环才改变的东西
    private _changeHaloUpdate() {
        this._updateModule();
        this._updateStar();
        this._updateBg();
        this._updateHeroIcon();
        this._updateNextAndPreBtn();

        let index = this._curHaloIndx - 1;
        index = Math.max(0, index);
        index = Math.min(this._content.dataProvider.length, index);
        this._content.scrollToIndex(index);
        this._updateBtn();
    }

    private _clickSelect(info: HaloItemCompData) {
        this._updateChooseByPreAndCurIndex(this._curHaloIndx, info.index);
    }

    //传入上一个和当前，更新选中
    private _updateChooseByPreAndCurIndex(preIndex: number, curInde: number) {
        if (preIndex != curInde) {
            let pre = this._content.dataProvider[preIndex];
            pre.isChoose = false;
            this._content.updateItem(this._curHaloIndx, pre);

            this._curHaloIndx = curInde
            let cur = this._content.dataProvider[this._curHaloIndx];
            cur.isChoose = true;
            this._content.updateItem(this._curHaloIndx, cur);
            this._updateViewOnHaloChange();
            //更换光环才需要更新
            this._changeHaloUpdate();
        }
    }


    private _updateViewOnHaloChange() {
        let type = this._curViewType;
        let curHalo = this._content.dataProvider[this._curHaloIndx];
        switch (type) {
            case HaloSubViewType.upLevel:
                let cData: HaloUpLevelSubViewData = {
                    haloData: curHalo
                }
                this._subViewContent.open(HaloUpLevelSubView, cData);
                this._damageNum.node.parent.active = false;
                break
            case HaloSubViewType.pass:
                let pData: HaloPassSubViewData = {
                    originUuid: curHalo.haloProxyData.uuid
                }
                this._damageNum.node.parent.active = true;
                this._subViewContent.open(HaloPassSubView, pData);
                this._damageNum.string = '技能传承';
                break
            case HaloSubViewType.protect:
                let tData: HaloProSubViewData = {
                    haloData: curHalo
                }
                this._subViewContent.open(HaloProSubView, tData);
                let lvc = HaloModule.Ins.haloBlessgetLv(curHalo.haloProxyData.uuid)
                this._damageNum.string = `护佑Lv.${lvc}`;
                this._damageNum.node.parent.active = true;
                break
            case HaloSubViewType.inherit:
                let iData: HaloPassSubViewData = {
                    originUuid: curHalo.haloProxyData.uuid
                }
                this._damageNum.node.parent.active = true;
                this._subViewContent.open(HaloExchangeView);
                this._damageNum.string = '光环置换';
                break
        }
        this._updateCost();

    }

    private _updateBg() {
        let curHalo = this._content.dataProvider[this._curHaloIndx];
        let bg = {
            7: 'horse/ui/zj_img_tanchuang1',
            6: 'horse/ui/zj_img_tanchuang1',
            5: 'horse/ui/zj_img_tanchuang1',
            4: 'horse/ui/zj_img_tanchuang2',
            3: 'horse/ui/zj_img_tanchuang3',
        }
        this._bgU.source = bg[curHalo.haloConfig.color] ?? 'horse/ui/zj_img_tanchuang3';


        let sp = {
            7: 'ui_zaiju_bj_hs',
            6: 'ui_zaiju_bj_hs',
            5: 'ui_zaiju_bj_hs',
            4: 'ui_zaiju_bj_ly',
            3: 'ui_zaiju_bj_sp',
        }

        let name = sp[curHalo.haloConfig.color] ?? 'ui_zaiju_bj_sp';


        this._spine.source = `horse/ui/spine/${name}`
        this._spine.play(name, true, true);
    }

    private _updateNextAndPreBtn() {
        this._lastOneBtn.node.active = this._curHaloIndx != 0;
        let max = this._content.dataProvider.length;
        this._nextOneBtn.node.active = (this._curHaloIndx != (max - 1));
    }

    private _preFun() {
        this._updateChooseByPreAndCurIndex(this._curHaloIndx, this._curHaloIndx - 1);

    }

    private _nextFun() {
        this._updateChooseByPreAndCurIndex(this._curHaloIndx, this._curHaloIndx + 1);

    }

    protected addEvents(): void {
        this._lastOneBtn.addListener(BtnEventType.OnTouchEnd, this._preFun, this);
        this._nextOneBtn.addListener(BtnEventType.OnTouchEnd, this._nextFun, this);
        this._img_back.addListener(BtnEventType.OnTouchEnd, this.close, this);
        this._helpBtn.addListener(BtnEventType.OnTouchEnd, this._openHelpView, this);
        
        HaloModule.Ins.addListener(HaloEventType.haloUpdate,this._haloUpdate,this);
    }
    protected removeEvents(): void {
        this._lastOneBtn.removeListener(BtnEventType.OnTouchEnd, this._preFun, this);
        this._nextOneBtn.removeListener(BtnEventType.OnTouchEnd, this._nextFun, this);
        this._img_back.removeListener(BtnEventType.OnTouchEnd, this.close, this);
        this._helpBtn.removeListener(BtnEventType.OnTouchEnd, this._openHelpView, this);
       
        HaloModule.Ins.removeListener(HaloEventType.haloUpdate,this._haloUpdate,this);
    
    }
    private _openHelpView() {
        let vo: CommonRulerHelperViewVo = {
            moduleId: MODULE_Common_Enum.Vehicle,
            worldPos: undefined
        }
        UIMgr.Ins.open(CommonRulerHelperView, UILayerType.Tooltip, vo)
        // UIMgr.Ins.open(HaloSelectView, UILayerType.View, this._viewData?.heroUUid);
    }

    

    private _putonHalo() {
        let curHalo = this._content.dataProvider[this._curHaloIndx];
        let HeroHalo = HaloModule.Ins.getHeroPosHalo(curHalo.haloProxyData.uuid)
        if (HeroHalo) {
            //卸下
            HaloProxy.Ins.PutDownHaloRequest({ haloUuid: HeroHalo.uuid, heroUuid: HeroHalo.heroUuid });
        }else{
            HaloProxy.Ins.PutOnHaloRequest({ haloUuid: curHalo.haloProxyData.uuid, heroUuid: this._viewData.heroUUid });
        }
        this._updateBtn();
        
    }

    private _updateBtn() {
        let curHalo = this._content.dataProvider[this._curHaloIndx];
        let HeroHalo = HaloModule.Ins.getHeroPosHalo(curHalo.haloProxyData.uuid)
        


    }

    private _haloUpdate(){
        this._updateHeroIcon();

    }


    private _updateHeroIcon() {
        // let one = this._content.dataProvider[this._curHaloIndx];

        // if (one.haloProxyData.code) {
        //     let newHalo = HaloModule.Ins.getHaloByUuid(one.haloProxyData.uuid);
        //     if (newHalo.heroUuid) {
        //         let myHero = HeroModule.Ins.getHero(newHalo.heroUuid);
        //         if (myHero) {
        //             this._heroIcon.node.parent.active = true;
        //             let heroConfig = HeroLO.get(myHero.code)
        //             let icon = AvatarLO.get(heroConfig.avatarCode).avatar2
        //             this._heroIcon.source = ResPathUtils.getShuzhiPath(icon)
        //         }
        //         else {
        //             this._heroIcon.node.parent.active = false;
        //         }
        //     }
        //     else {
        //         this._heroIcon.node.parent.active = false;
        //     }
        // }
    }




}