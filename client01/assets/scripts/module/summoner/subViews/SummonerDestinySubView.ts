/*
 * @Author: yg
 * @Date: 2022/09/06
 * @Description: 主公天命界面
 */

import { SummonerDestinyLO } from "../../../config/SummonerDestinyLO";
import { UIMgr } from "../../../core/manager/UIMgr";
import { PopMgr } from "../../../core/popMessage/PopMgr";
import { BaseView } from "../../../core/view/compoment/BaseView";
import { Dictionary } from "../../../extension/basecore/Dictionary";
import { RefClass } from "../../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../../extension/components/GameBtn/BtnEventType";
import { GameSpine } from "../../../extension/game/GameSpine";
import { UILayerType } from "../../../extension/view/types/UILayerType";
import { SummonerProxy } from "../../../proxy/proxy/SummonerProxy";
import { ColorCostBtnComponent } from "../../common/component/ColorCostBtnComponent";
import { CommonButtonComponent } from "../../common/component/CommonButtonComponent";
import { ResourceBarComponent } from "../../common/component/ResourceBarComponent";
import { EntityDataLoader } from "../../common/entites/EntityDataLoader";
import { EntityGetWayType } from "../../common/entites/types/EntityGetWayType";
import { SummonerDestinyList } from "../components/SummonerDestinyList";
import { ISummonerDestinyItemData, SummonerDestinyItem } from "../items/SummonerDestinyItem";
import { SummonerModule } from "../SummonerModule";
import { SummonerModuleEventType } from "../types/SummonerModuleEventType";
import { SummonerProxyCallEnum } from "../types/SummonerProxyCallEnum";
import { SummonerUtils } from "../utils/SummonerUtils";
import { SummonerBattleSkillSetPanel } from "../views/SummonerBattleSkillSetPanel";
import { ISummonerDestinyAttrPanelData, SummonerDestinyAttrPanel } from "../views/SummonerDestinyAttrPanel";

export interface ISummonerDestinySubViewData {

}

@RefClass
export class SummonerDestinySubView extends BaseView {
    private attrList: SummonerDestinyList<ISummonerDestinyItemData>;
    private _allAttrBtn: CommonButtonComponent;
    private _setSkillBtn: CommonButtonComponent;
    private _activeBtn: ColorCostBtnComponent;
    private _resourceBar: ResourceBarComponent;
    private _activeEffect: GameSpine;
    // private _itemNodes: cc.Node;
    private _items: SummonerDestinyItem[] = [];
    private _btn_l: CommonButtonComponent;
    private _btn_r: CommonButtonComponent;
    private _bottomLabel: cc.Label;

    private _curCost: number[][];

    private curIndex = 1;
    private _calledActive = false;

    public constructor() {
        super();
        this.skinName = "summoner/prefabs/subViews/summonerDestinySubView";
    }

    public init(root: cc.Node): void {
        super.init(root, false);
        this.attrList = this.ResBase.getComponent("content", SummonerDestinyList);
        this._allAttrBtn = this.ResBase.getComponent("allAttrBtn", CommonButtonComponent);
        this._setSkillBtn = this.ResBase.getComponent("setSkillBtn", CommonButtonComponent);
        this._activeBtn = this.ResBase.getComponent("activeBtn", ColorCostBtnComponent);
        this._resourceBar = this.ResBase.getComponent("resourceBar", ResourceBarComponent);
        this._activeEffect = this.ResBase.getComponent("activeEffect", GameSpine);
        this._btn_l = this.ResBase.getComponent("btn_l", CommonButtonComponent);
        this._btn_r = this.ResBase.getComponent("btn_r", CommonButtonComponent);
        this._bottomLabel = this.ResBase.getComponent("bottomLabel", cc.Label);
        // this._itemNodes = this.ResBase.getNode("itemNodes");
        for (let i = 0; i < 10; i++) {
            // this._itemNodes.getChildByName(`item${i}`).getComponent(SummonerDestinyItem);
            this._items[i] =this.ResBase.getComponent(`item${i}`,SummonerDestinyItem);
        }
    }

    protected addEvents(): void {
        super.addEvents();
        this._allAttrBtn.addListener(BtnEventType.OnTouchTap, this._onAllAttrBtnClick, this);
        this._setSkillBtn.addListener(BtnEventType.OnTouchTap, this._onSetSkillBtnClick, this);
        this._activeBtn.addListener(BtnEventType.OnTouchTap, this._onActiveBtnClick, this);

        this._btn_l.addListener(BtnEventType.OnTouchTap, this._onLeftClick, this);
        this._btn_r.addListener(BtnEventType.OnTouchTap, this._onRightClick, this);

        SummonerModule.Ins.addListener(SummonerModuleEventType.ActivateDestinyRResponse, this._onActivateDestinyRResponse, this);
    }

    protected removeEvents(): void {
        super.removeEvents();
        this._allAttrBtn.removeListener(BtnEventType.OnTouchTap, this._onAllAttrBtnClick, this);
        this._setSkillBtn.removeListener(BtnEventType.OnTouchTap, this._onSetSkillBtnClick, this);
        this._activeBtn.removeListener(BtnEventType.OnTouchTap, this._onActiveBtnClick, this);

        SummonerModule.Ins.removeListener(SummonerModuleEventType.ActivateDestinyRResponse, this._onActivateDestinyRResponse, this);
    }

    public updateView(arg?: ISummonerDestinySubViewData): void {
        super.updateView(arg);

        this._activeEffect.node.active = false;
        this._setSkillBtn.node.active = SummonerUtils.isCanOperateBattleSkill();
        this.attrList.scrollView.enabled = true;
        this._calledActive = false;
        this._updateAttrList(true);
        this._updateBtnState();
        this._scrollToCurAttr(0, false);
        this._updateResourceBar();
    }

    private _onLeftClick(): void {
        if (this.curIndex <= 1) return;
        this.curIndex --;
        let showStr = '兵法第' + (this.curIndex) + '层';
        this._bottomLabel.string = i18n(showStr);
        this._updateAttrList();
    }
    private _onRightClick(): void {
        if (this.curIndex >= Math.ceil(SummonerDestinyLO.store.length / 10)) return;
        this.curIndex ++;
        let showStr = '兵法第' + (this.curIndex) + '层';
        this._bottomLabel.string = i18n(showStr);
        this._updateAttrList();
    }

    private _updateAttrList(isStart = false): void {
        let listData: ISummonerDestinyItemData[] = [];
        let curCode = SummonerModule.Ins.info.destinyLevel ?? 0;
        let index = 1;
        SummonerDestinyLO.store.foreach((code, cfg) => {
            listData.push({
                cfg: cfg,
                actived: code <= curCode,
                selected: code == (curCode + 1)
            });
            if (code == (curCode + 1)) {
                index = listData.length;
            }
        })
        if (isStart) {
            this.curIndex = Math.ceil(index / 10);
            let showStr = '兵法第' + (this.curIndex) + '层';
            this._bottomLabel.string = i18n(showStr);
        }
        console.log("listData  =  ",listData,"length ",SummonerDestinyLO.store.length);
        // 点击左右按钮时 用以下条件判断
        // if (this.curIndex < 1)
        // if (this.curIndex > Math.ceil(SummonerDestinyLO.store.length / 10)) 
        this.attrList.dataProvider = listData;
        // comp.data = data;
        // comp.index = index;
        console.log("this.curIndex = ",this.curIndex);
        let j = 0;
        for (let i = (this.curIndex-1)*10; i < this.curIndex*10; i++) {
            this._items[j].data = listData[i];
            this._items[j].index = i;
            j++;
        }
    }

    private _updateBtnState(): void {
        let isMax = SummonerUtils.isDestinyMax();
        this._activeBtn.node.active = !isMax;
        if (this._activeBtn.node.active) {
            let curCode = SummonerModule.Ins.info.destinyLevel ?? 0;
            let targetCfg = SummonerDestinyLO.get(curCode + 1);
            this._curCost = JSON.parse(targetCfg.costs);
            this._activeBtn.cost = { type: this._curCost[0][0], code: this._curCost[0][1], num: this._curCost[0][2] };
        }
    }

    private _scrollToCurAttr(time = 0.3, checkY = true): void {
        let curCode = SummonerModule.Ins.info.destinyLevel ?? 0;
        let targetCode = SummonerUtils.isDestinyMax() ? (curCode - 1) : curCode;
        if (targetCode > 0 && checkY) {
            // 策划要求一直向下滚动
            let preItemLocalPos = this.attrList.getItemPos(targetCode - 1);
            let targetItemLocalPos = this.attrList.getItemPos(targetCode);
            if (Math.abs(targetItemLocalPos.y) > Math.abs(preItemLocalPos.y)) {
                this.attrList.scrollToIndex(targetCode, time);
            }
        } else {
            this.attrList.scrollToIndex(targetCode, time);
        }
    }

    private _updateResourceBar(): void {
        let datas: any[][] = [];
        let costs: number[][] = JSON.parse(SummonerDestinyLO.get(1).costs);
        costs.forEach((cost) => {
            datas.push([cost[0], cost[1], false]);
        })
        this._resourceBar.setData({ data: datas });
    }

    private _playActiveEffect(level: number): void {
        let activeIndex = level - 1;
        if (!this.attrList.isItemShow(activeIndex)) {
            this.attrList.scrollToIndex(activeIndex, 0);
        }
        // let itemLocalPos = this.attrList.getItemPos(activeIndex);
        let itemLocalPos = this._items[activeIndex%10].node.position;
        let itemWorldPos = this._items[activeIndex%10].node.parent.convertToWorldSpaceAR(itemLocalPos);
        let effectLocalPos = this.root.convertToNodeSpaceAR(itemWorldPos);
        this._activeEffect.source = 'summoner/ui/spine/ui_tianming_jihuo/ui_tianming_jihuo';
        this._activeEffect.node.setPosition(effectLocalPos);
        this._activeEffect.node.scale = SummonerDestinyLO.get(level)?.desSkill ? 1 : 0.5;
        this._activeEffect.node.active = true;
        this.attrList.scrollView.enabled = false;
        this._activeEffect.setCompleteListener(() => {
            this._activeEffect.node.active = false;
            this.attrList.scrollView.enabled = true;
            this._calledActive = false;
            this._updateAttrList();
            this._updateBtnState();
            this._scrollToCurAttr();
            console.log("this._calledActive = ",level);
            if (level %10 == 0){
                this._onRightClick();
            }
        });
        this._activeEffect.play('ui_tianming_jihuo', false, true);
    }

    private _onActivateDestinyRResponse(target: SummonerModule, args: any[]): void {
        let callInfo: { source: string } = args[1];
        if (callInfo?.source == SummonerProxyCallEnum.ActivateDestinyAnim) {
            let targetLevel = args[2];
            this._playActiveEffect(targetLevel);
        }
    }
    
    private _onAllAttrBtnClick(): void {
        let attrDic = new Dictionary<number, number>();
        let curId = SummonerModule.Ins.info?.destinyLevel ?? 0;
        let allCfgs = SummonerDestinyLO.store;
        for (let i = 0; i < allCfgs.length; ++i) {
            let id = allCfgs.getKeyByIndex(i);
            if (id <= curId) {
                let cfg = allCfgs.getValueByIndex(i);
                if (cfg.baseAttr) {
                    let attrs: number[][] = JSON.parse(cfg.baseAttr);
                    attrs.forEach((attr) => {
                        let type = attr[0];
                        let value = attr[1];
                        let sum = (attrDic.getValue(type) ?? 0) + value;
                        attrDic.add(type, sum);
                    })
                }
            } else {
                break;
            }
        }
        if (attrDic.length) {
            let param: ISummonerDestinyAttrPanelData = {
                attrDic: attrDic
            };
            UIMgr.Ins.open(SummonerDestinyAttrPanel, UILayerType.View, param);
        } else {
            PopMgr.Ins.show(i18n('暂无已激活属性'));
        }
    }

    private _onSetSkillBtnClick(): void {
        UIMgr.Ins.open(SummonerBattleSkillSetPanel, UILayerType.View);
    }

    private _onActiveBtnClick(): void {
        if (this._calledActive) return;
        if (EntityDataLoader.Ins.checkEnough(this._curCost, true, EntityGetWayType.Panel)) {
            let curLevel = SummonerModule.Ins.info?.destinyLevel ?? 0;
            SummonerProxy.Ins.ActivateDestinyRequest([{ source: SummonerProxyCallEnum.ActivateDestinyAnim }, curLevel + 1]);
            this._calledActive = true;
        }
    }
}