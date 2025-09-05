/*
 * @Author: yg
 * @Date: 2023/06/19
 * @Description: 护身符合成消耗item
 */

import { RuneLO } from "../../config/RuneLO";
import { HERO_RUNE_LEVEL } from "../../core/constant/ClientEnum";
import { UIMgr } from "../../core/manager/UIMgr";
import { ResPathUtils } from "../../core/utils/ResPathUtils";
import { UIUtils } from "../../core/utils/UIUtils";
import { BaseComponent } from "../../extension/components/BaseComponent";
import { BtnEventType } from "../../extension/components/GameBtn/BtnEventType";
import { GameButton } from "../../extension/game/GameButton";
import { GameSprite } from "../../extension/game/GameSprite";
import { UILayerType } from "../../extension/view/types/UILayerType";
import { RuneCombineCostType_Rune_Enum } from "../../proxy/proto/RuneProto";
import { IHeroRuneDetailViewData, RuneDetailView } from "./RuneDetailView";
import { RuneModule } from "./RuneModule";

const { ccclass, property } = cc._decorator;

export interface IRuneCombineCostItemCompData {
    index: number;
    selectedRuneCode?: number;
    fixNum?: number;
    cost?: [type: RuneCombineCostType_Rune_Enum, condition: number[]];
    selectRuneCb?: (index: number, costCondition: [type: RuneCombineCostType_Rune_Enum, condition: number[]]) => any;
}

const TypeConfig: { [type: number]: { costImg: string } } = {
    [1]: {
        costImg: 'rune/ui/fwhc_img_wenhaok2',
    },
    [2]: {
        costImg: 'rune/ui/fwhc_img_wenhaok3',
    },
    [3]: {
        costImg: 'rune/ui/fwhc_img_wenhaok1',
    },
}

@ccclass
export class RuneCombineCostItemComp extends BaseComponent {
    //@property(GameSprite)
    //public enoughtImg: GameSprite = undefined;
    @property(GameSprite)
    public runeIcon: GameSprite = undefined;
    @property(cc.Label)
    public runeCurNum: cc.Label = undefined;
    @property(cc.Label)
    public runeNeedNum: cc.Label = undefined;
    @property(cc.Label)
    public runeLevel: cc.Label = undefined;
    @property(cc.Label)
    public runeName: cc.Label = undefined;
    @property(GameSprite)
    public addImg: GameSprite = undefined;
    @property(GameButton)
    public changeRuneBtn: GameButton = undefined;


    private _data: IRuneCombineCostItemCompData;

    public get data(): IRuneCombineCostItemCompData {
        return this._data;
    }

    public set data(data: IRuneCombineCostItemCompData) {
        this.setData(data);
    }

    public setData(data: IRuneCombineCostItemCompData): void {
        if (!data) return;
        this._data = data;

        let addImgNode = this.addImg.node;
        cc.Tween.stopAllByTarget(addImgNode);
        addImgNode.active = false;
        this.changeRuneBtn.node.active = false;
        if (data.cost) {
            let costType  = data.cost[0];
            let costCondition = data.cost[1];
            if (costType == RuneCombineCostType_Rune_Enum.Code) {
                let code = costCondition[1];
                this._setShowCode(code, costCondition[2], data.fixNum ?? 0);
            } else if (costType == RuneCombineCostType_Rune_Enum.TypeLevel) {
                if (data.selectedRuneCode) {
                    this._setShowCode(data.selectedRuneCode, costCondition[2], data.fixNum ?? 0);
                    this.changeRuneBtn.node.active = true;
                } else {
                    this._setEmpty();
                    addImgNode.active = true;
                    UIUtils.blink(addImgNode, 1).start();
                    let typeConfig = TypeConfig[costCondition[0]];
                    this.runeIcon.source = typeConfig?.costImg ?? '';
                }
            }
        } else {
            this._setEmpty();
        }
    }

    private _setShowCode(code: number, needNum: number, fixNum: number): void {
        let cfg = RuneLO.get(code);
        if (cfg) {
            this.runeIcon.source = ResPathUtils.getShuzhiPath(cfg.icon);
            this.runeLevel.string = HERO_RUNE_LEVEL[cfg.level];
            this.runeName.string = cfg.name;
            let haveNum = RuneModule.Ins.getBagRuneNumByCode(code) + fixNum;
            haveNum = Math.max(haveNum, 0);
            let enought = haveNum >= needNum;
            this.runeCurNum.string = haveNum.toString();
            this.runeCurNum.node.color = new cc.Color().fromHEX(`${enought ? '#FFF77F' : '#e60000'}`);
            this.runeNeedNum.string = `/${needNum}`;
            //this.enoughtImg.source = `rune/ui/${enought ? 'fwhc_img_jindu2' : 'fwhc_img_jindu1'}`;
        } else {
            this._setEmpty();
        }
    }

    private _setEmpty(): void {
        this.runeIcon.source = '';
        this.runeCurNum.string = '';
        this.runeNeedNum.string = '';
        //this.enoughtImg.source = `rune/ui/fwhc_img_jindu1`;
        this.runeLevel.string = '';
        this.runeName.string = '';
        this.addImg.node.active = false;
        this.changeRuneBtn.node.active = false;
    }

    public onEnable(): void {
        this.node.on(cc.Node.EventType.TOUCH_END, this._onClick, this);
        this.changeRuneBtn.addListener(BtnEventType.OnTouchTap, this._onClick, this);
    }

    public onDisable(): void {
        this.node.off(cc.Node.EventType.TOUCH_END, this._onClick, this);
        this.changeRuneBtn.removeListener(BtnEventType.OnTouchTap, this._onClick, this);
    }

    private _onClick(): void {
        let data = this.data;
        if (data.cost) {
            let costType = data.cost[0];
            let costCondition = data.cost[1];
            if (costType == RuneCombineCostType_Rune_Enum.Code) {
                let code = costCondition[1];
                let param: IHeroRuneDetailViewData = {
                    code: code,
                }
                UIMgr.Ins.open(RuneDetailView, UILayerType.View, param);
            } else if (costType == RuneCombineCostType_Rune_Enum.TypeLevel) {
                data.selectRuneCb?.(data.index, data.cost);
            }
        }
    }
}