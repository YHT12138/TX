/*
 * @Author: lmx 
 * @Date: 2023-10-23 10:57:46 
 * @Last Modified by: lmx
 * @Last Modified time: 2023-10-27 19:29:04
 */
import { ListView } from "../../../component/ui/list/ListView";
import { ScrollerListComponent } from "../../../component/ui/list/ScrollerListComponent";
import { HeroLO } from "../../../config/HeroLO";
import { ITEM_COLOR_2_FRAME_PLUS } from "../../../core/constant/ClientEnum";
import { UIMgr } from "../../../core/manager/UIMgr";
import { PopMgr } from "../../../core/popMessage/PopMgr";
import { NumberFormatUtils } from "../../../core/utils/NumberFormatUtils";
import { ResPathUtils } from "../../../core/utils/ResPathUtils";
import { BaseView } from "../../../core/view/compoment/BaseView";
import { RefClass } from "../../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../../extension/components/GameBtn/BtnEventType";
import { GameButton } from "../../../extension/game/GameButton";
import { GameLabel } from "../../../extension/game/GameLabel";
import { GameSprite } from "../../../extension/game/GameSprite";
import { TimeMgr } from "../../../extension/time/TimeMgr";
import { UILayerType } from "../../../extension/view/types/UILayerType";
import { Hero_GameDef_S2C } from "../../../proxy/proto/GameDefProto";
import { HeroFosterR_Hero_S2C, HeroFoster_Hero_C2S } from "../../../proxy/proto/HeroProto";
import { HeroProxy } from "../../../proxy/proxy/HeroProxy";
import { BagModule } from "../../bag/BagModule";
import { BagModuleEventType } from "../../bag/types/BagModuleEventType";
import { CommonModule } from "../../common/CommonModule";
import { CommonRulerHelperView, CommonRulerHelperViewVo } from "../../common/CommonRulerHelperView";
import { ColorCostBtnComponent } from "../../common/component/ColorCostBtnComponent";
import { CommonButtonComponent } from "../../common/component/CommonButtonComponent";
import { EntityDataLoader } from "../../common/entites/EntityDataLoader";
import { IEntityData } from "../../common/entites/base/IEntityData";
import { IEntityDataLoader } from "../../common/entites/loader/IEntityDataLoader";
import { ItemDataLoader } from "../../common/entites/loader/ItemDataLoader";
import { CommonModuleEventType } from "../../common/types/CommonModuleEventType";
import { GashaponModule } from "../../gasha/GashaponModule";
import { EGashaEventType } from "../../gasha/type/EGashaEventType";
import { PopAttrMgr } from "../../popAttr/PopAttrMgr";
import { HeroModule } from "../HeroModule";
import { HeroPotentialityAttrView } from "../HeroPotentialityAttrView";
import { HeroPotentialityLevelView } from "../HeroPotentialityLevelView";
import { HeroUpPotentialitySuccessView } from "../HeroUpPotentialitySuccessView";
import { HeroUpPotentialityAttrItem } from "../items/HeroUpPotentialityAttrItem";
import { HeroUpPotentialityLvAttrItem } from "../items/HeroUpPotentialityLvAttrItem";
import { EHeroEventType } from "../types/EHeroEventType";
import { HeroUtils } from "../utils/HeroUtils";
import { HeroChipExchangePanel } from "../views/HeroChipExchangePanel";
import { HeroUpStarAutoExchangePanel, IHeroUpStarAutoExchangePanelData } from "../views/HeroUpStarAutoExchangePanel";
import { IHeroUpStarSubViewData } from "./HeroUpStarSubView";



@RefClass
export class HeroUpPotentialitySubView extends BaseView {

    private _curHero: Hero_GameDef_S2C;
    // private _myHeroUuid: string;
    private _heroAllAttrBtn: CommonButtonComponent;
    private _labLv: GameLabel;
    private _btnCultivate: ColorCostBtnComponent;
    private _btnCultivate10: ColorCostBtnComponent;
    private _btn_lv: ColorCostBtnComponent;
    private _attrList: ListView;
    private _labMaxLv: GameLabel;
    private _btnEx: GameButton;
    private _listAtt: ScrollerListComponent<any>;
    private _labNoAtt: GameLabel;
    private _itemBg: GameSprite;
    private _itemIcon: GameSprite;
    private _itemNum: cc.Label;


    private _addAttrTime: number;
    // private _effTime: number;
    private _loader: IEntityDataLoader;
    private _isNoSelf: boolean;
    private _isNoHero: boolean;

    public constructor() {
        super();
        this.skinName = 'hero/prefabs/subviews/heroUpPotentialitySubView';
    }

    public init(root: cc.Node): void {
        super.init(root, false);
        this._heroAllAttrBtn = this.ResBase.getComponent("heroAllAttrBtn", CommonButtonComponent);
        this._labLv = this.ResBase.getComponent("lab_lv", GameLabel);
        this._btnCultivate = this.ResBase.getComponent("btn_cultivate", ColorCostBtnComponent);
        this._btnCultivate10 = this.ResBase.getComponent("btn_cultivate10", ColorCostBtnComponent);
        this._btn_lv = this.ResBase.getComponent("btn_lv", ColorCostBtnComponent);
        this._attrList = this.ResBase.getComponent("list_attr", ListView);
        this._attrList.setItemComponent(HeroUpPotentialityAttrItem);
        this._labMaxLv = this.ResBase.getComponent("labMaxLv", GameLabel);
        this._btnEx = this.ResBase.getComponent("btnEx", GameButton);
        this._labNoAtt = this.ResBase.getComponent("labNoAtt", GameLabel);

        this._listAtt = this.ResBase.getComponent("content", ScrollerListComponent);
        this._listAtt.setItemComponent(HeroUpPotentialityLvAttrItem);

        this._itemBg = this.ResBase.getComponent("itemBg", GameSprite);
        this._itemIcon = this.ResBase.getComponent("itemIcon", GameSprite);
        this._itemNum = this.ResBase.getComponent("itemNum", cc.Label);
    }

    protected addEvents(): void {
        super.addEvents();
        this._heroAllAttrBtn.addListener(BtnEventType.OnTouchTap, this.onAttrClick, this);
        this._btnCultivate.addListener(BtnEventType.OnTouchTap, this.onCultivate, this);
        this._btnCultivate10.addListener(BtnEventType.OnTouchTap, this.onCultivate10, this);
        this._btn_lv.addListener(BtnEventType.OnTouchTap, this.onUpLevel, this);
        HeroModule.Ins.addListener(EHeroEventType.HeroListUpdate, this.updateHero, this);
        HeroModule.Ins.addListener(EHeroEventType.HeroPotentialityUpdate, this.updateAtt, this);
        GashaponModule.Ins.addListener(EGashaEventType.HeroRecycle, this.updateInfo, this);
        BagModule.Ins.addListener(BagModuleEventType.UseBagItem, this.updateInfo, this);
        CommonModule.Ins.addListener(CommonModuleEventType.CloseCommonRewardView, this.updateInfo, this);
        this._btnEx.addListener(BtnEventType.OnTouchTap, this._onClickExBtn, this);
    }

    protected removeEvents(): void {
        super.removeEvents();
        this._heroAllAttrBtn.removeListener(BtnEventType.OnTouchTap, this.onAttrClick, this);
        this._btnCultivate.removeListener(BtnEventType.OnTouchTap, this.onCultivate, this);
        this._btnCultivate10.removeListener(BtnEventType.OnTouchTap, this.onCultivate10, this);
        this._btn_lv.removeListener(BtnEventType.OnTouchTap, this.onUpLevel, this);
        HeroModule.Ins.removeListener(EHeroEventType.HeroListUpdate, this.updateHero, this);
        HeroModule.Ins.removeListener(EHeroEventType.HeroPotentialityUpdate, this.updateAtt, this);
        GashaponModule.Ins.removeListener(EGashaEventType.HeroRecycle, this.updateInfo, this);
        BagModule.Ins.removeListener(BagModuleEventType.UseBagItem, this.updateInfo, this);
        CommonModule.Ins.removeListener(CommonModuleEventType.CloseCommonRewardView, this.updateInfo, this);
        this._btnEx.removeListener(BtnEventType.OnTouchTap, this._onClickExBtn, this);
        this.clearAttrTip();
        // this.clearEffTime();
    }

    private updateHero(): void {
        this._curHero = HeroModule.Ins.getHero(this._curHero.uuid);
        this.updateInfo();
    }


    public updateView(arg?: any): void {
        super.updateView(arg);
        if (!arg) return;
        // 父界面会拉取英雄最新信息，接口返回时可能 HeroListUpdate 事件还没开始监听导致界面显示异常，所以这里手动拿一下最新的信息
        // this._myHeroUuid = arg.myHeroUuid;
        this._curHero = arg.hero//HeroModule.Ins.getHero(this._myHeroUuid);
        this._isNoSelf = arg.noSelf;
        this._isNoHero = arg.isNoHero;
        HeroModule.Ins.addFosterAttr = {};
        this.updateInfo();
    }

    private updateAtt(): void {
        this.clearAttrTip();
        this.updateHero();
        this._addAttrTime = TimeMgr.Ins.callLater(3, () => {
            HeroModule.Ins.addFosterAttr = {};
            this.clearAttrTip();
            this.updateInfo();
        });

        // this.clearEffTime();
        // this._effTime = TimeMgr.Ins.callLater(1, () => {
        //     this.clearEffTime();
        //     this.updateInfo();
        // });
    }

    private clearAttrTip() {
        if (this._addAttrTime) {
            TimeMgr.Ins.remove(this._addAttrTime);
            this._addAttrTime = 0;
        }
    }

    // private clearEffTime() {
    //     if (this._effTime) {
    //         TimeMgr.Ins.remove(this._effTime);
    //         this._effTime = 0;
    //     }
    // }

    private updateInfo(): void {
        let lv: number = this._curHero.fosterLevel || 1;
        this._labLv.string = `潜能Lv.${lv}`;
        let heroFosterCfg = HeroModule.Ins.getHeroFosterCfg(this._curHero.code, lv);
        let forsterCosts: number[] = JSON.parse(heroFosterCfg.fosterCosts)[0];

        /** 以下是消耗显示 */
        let data: IEntityData = {
            type: forsterCosts[0],
            code: forsterCosts[1],
            num: forsterCosts[2],
        }
        this._btnCultivate.cost = data;


        let data10: IEntityData = {
            type: forsterCosts[0],
            code: forsterCosts[1],
            num: forsterCosts[2] * 10,
        }
        this._btnCultivate10.cost = data10;

        let upgradeCosts: number[] = JSON.parse(heroFosterCfg.upgradeCosts)[0];
        if (upgradeCosts) {
            let dataLevel: IEntityData = {
                type: upgradeCosts[0],
                code: upgradeCosts[1],
                num: upgradeCosts[2],
            }
            this._btn_lv.cost = dataLevel;
        }

        let info = EntityDataLoader.Ins.getDataLoader({ type: forsterCosts[0], code: forsterCosts[1], num: forsterCosts[2] }) as ItemDataLoader;
        this._itemBg.source = ITEM_COLOR_2_FRAME_PLUS[info.color];
        this._itemIcon.source = ResPathUtils.getShuzhiPath(info.config.icon);
        this._itemNum.string = `x${NumberFormatUtils.formatNumStyle1(BagModule.Ins.getItemNumByID(forsterCosts[1]))}`;

        /** 以下是列表数据 */
        let fosterAttr = this._curHero.fosterAttr;
        let forsterAttrCfg: number[][] = JSON.parse(heroFosterCfg.fosterAttr);
        let len: number = forsterAttrCfg.length;
        let dataList = [];
        let isLv: boolean = true;//是否是升级
        for (let i = 0; i < len; i++) {
            let num: number = fosterAttr && fosterAttr[i + 1] ? fosterAttr[i + 1] : 0;
            dataList.push({
                type: forsterAttrCfg[i][0],
                value: num,
                curBarMaxValue: forsterAttrCfg[i][1],
                count: HeroModule.Ins.addFosterAttr[i + 1],
            });
            if (num < (forsterAttrCfg[i][1])) {
                isLv = false;
            }
        };
        this._attrList.dataProvider = dataList;

        /** 以下是培养升级按钮状态 */
        let isMaxLv: boolean = !HeroModule.Ins.getHeroFosterCfg(this._curHero.code, lv + 1);
        this._labMaxLv.node.active = isLv && isMaxLv && !this._isNoSelf && !this._isNoHero;
        this._btn_lv.node.active = isLv && !isMaxLv && !this._isNoSelf && !this._isNoHero;
        this._btnCultivate.node.active = !isLv && !this._isNoSelf && !this._isNoHero;
        // let isNotDo: boolean = HeroModule.Ins.getIsNotDo(this._curHero);
        this._btnCultivate10.node.active = !isLv && !this._isNoSelf && !this._isNoHero;
        // this._btnCultivate.node.x = isNotDo ? 0 : -108;
        this._itemBg.node.active = !this._isNoHero && !this._isNoSelf;



        /** 以下是转换按钮 */
        this._btnEx.node.active = false;
        let heroCode = this._curHero.code;
        let notMaxStar = !HeroUtils.isHeroMaxStar(heroCode);
        if (!notMaxStar) {
            let heroCfg = HeroLO.get(this._curHero.code);
            if (heroCfg.color >= 6) { // 是红色宠物
                this._btnEx.node.active = !this._isNoSelf;
                let chips = JSON.parse(heroCfg.chipRewards);
                if (this._btnEx.node.active && chips && chips[0]) {
                    let chipType = chips[0][0], chipCode = chips[0][1];
                    this._loader = EntityDataLoader.Ins.getDataLoaderByTypeCode(chipType, chipCode);
                }
            }
        }


        /** 以下是升价属性 */
        let listAttData = JSON.parse(heroFosterCfg.upgradeAttr);
        this._listAtt.dataProvider = listAttData;
        this._labNoAtt.node.active = listAttData?.length <= 0;
    }


    /** 属性按钮 */
    private onAttrClick(): void {
        // UIMgr.Ins.open(HeroPotentialityAttrView, UILayerType.Tooltip, this._curHero);
        let vo: CommonRulerHelperViewVo = {
            moduleId: 1709,
            worldPos: this._btnEx.node.convertToWorldSpaceAR(cc.v2(0, 0)),
        }
        UIMgr.Ins.open(CommonRulerHelperView, UILayerType.Tooltip, vo)
    }


    /** 培养请求 */
    public sendCultivate(cost: IEntityData, num: number, target: ColorCostBtnComponent): void {

        if (HeroModule.Ins.isHeroInResetState(this._curHero.uuid)) {
			return;
		}

        HeroProxy.Ins.HeroFosterRequest({ uuid: this._curHero.uuid, count: num }, [
            (s2c: HeroFosterR_Hero_S2C) => {
                // if (!s2c.err) {
                //     let pos = target.node.convertToWorldSpaceAR(cc.Vec3.ZERO);
                //     PopAttrMgr.Ins.showCostTips([cost.type, cost.code, cost.num], "", pos);

                //     let temp = HeroModule.Ins.addFosterAttr;
                //     for (let key in temp) {
                //         PopAttrMgr.Ins.showAttrTips(Number(key), temp[key] * 100, pos);
                //     }
                // }
            },
        ]);
    }

    /** 一次培养按钮 */
    private onCultivate(): void {
        let cost = this._btnCultivate.cost;
        let item = [cost?.type, cost?.code, cost?.num];
        if (EntityDataLoader.Ins.checkEnough([item], false)) {
            this.sendCultivate(cost, 1, this._btnCultivate);
        } else {
            let data: IHeroUpStarAutoExchangePanelData = {
                heroCode: this._curHero.code,
                targetItem: item,
                tips: '培养',
            }
            UIMgr.Ins.open(HeroUpStarAutoExchangePanel, UILayerType.View, data);
        }

    }

    /** 十次培养按钮 */
    private onCultivate10(): void {
        let cost = this._btnCultivate10.cost;
        let item = [cost?.type, cost?.code, cost?.num];
        if (EntityDataLoader.Ins.checkEnough([item], false)) {
            this.sendCultivate(cost, 10, this._btnCultivate10);
        } else {
            let data: IHeroUpStarAutoExchangePanelData = {
                heroCode: this._curHero.code,
                targetItem: item,
                tips: '培养',
            }
            UIMgr.Ins.open(HeroUpStarAutoExchangePanel, UILayerType.View, data);
        }
    }

    /** 升级按钮 */
    private onUpLevel(): void {
        // let cost = this._btn_lv.cost;
        // if (EntityDataLoader.Ins.checkEnough([[cost?.type, cost?.code, cost?.num]], true)) {
        //     HeroProxy.Ins.HeroFosterUpGradeRequest({ uuid: this._curHero.uuid });
        // }
        UIMgr.Ins.open(HeroPotentialityLevelView, UILayerType.View, this._curHero);
    }

    /** 转换按钮 */
    private _onClickExBtn(): void {
        if (this._loader.hasNum <= 0) return PopMgr.Ins.show(`当前无碎片可进行转换`);
        UIMgr.Ins.open(HeroChipExchangePanel, UILayerType.View, {
            heroCode: this._curHero.code
        });
        return;
    }

}