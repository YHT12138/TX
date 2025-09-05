/*
 * @Author: yg
 * @Date: 2023/06/20
 * @Description: 护身符合成选择界面item
 */

import { IListItem, ListView } from "../../component/ui/list/ListView";
import { RuneCombineLO } from "../../config/RuneCombineLO";
import { RuneLO } from "../../config/RuneLO";
import { BTN_COLOR, HERO_RUNE_LEVEL } from "../../core/constant/ClientEnum";
import { UIMgr } from "../../core/manager/UIMgr";
import { BaseComponent } from "../../extension/components/BaseComponent";
import { BtnEventType } from "../../extension/components/GameBtn/BtnEventType";
import { GameButton } from "../../extension/game/GameButton";
import { GameSpine } from "../../extension/game/GameSpine";
import { GameSprite } from "../../extension/game/GameSprite";
import { UILayerType } from "../../extension/view/types/UILayerType";
import { EEntityType_Common_Enum } from "../../proxy/proto/CommonProto";
import { CommonButtonComponent } from "../common/component/CommonButtonComponent";
import { IHeroAttrItemComponentData } from "../common/component/HeroAttrItemComponent";
import { EntityDataLoader } from "../common/entites/EntityDataLoader";
import { HeroRuneDataLoader } from "../common/entites/loader/HeroRuneDataLoader";
import { IRuneCombineCustomAttrPreviewViewData, RuneCombineCustomAttrPreviewView } from "./RuneCombineCustomAttrPreviewView";

const { ccclass, property } = cc._decorator;

export interface IRuneCombineSelectViewItemData {
    code: number;
    combineNum: number;
    combineNumTipsString: string;
    confirmCb: (code: number) => any;
}

@ccclass
export class RuneCombineSelectViewItem extends BaseComponent implements IListItem {
    @property(cc.Label)
    runeName: cc.Label = undefined;
    @property(ListView)
    attrList: ListView = undefined;
    @property(cc.Label)
    compoundNumTxt: cc.Label = undefined;
    @property(CommonButtonComponent)
    compoundBtn: CommonButtonComponent = undefined;
    @property(GameButton)
    customAttrDetailBtn: GameButton = undefined;
    @property(GameSprite)
    runeIcon: GameSprite = undefined;
    @property(cc.Label)
    runeLevel: cc.Label = undefined;
    @property(GameSpine)
    runeEffect: GameSpine = undefined;


    public index: number;
    private _data: IRuneCombineSelectViewItemData;

    public get data(): IRuneCombineSelectViewItemData {
        return this._data;
    }

    public set data(data: IRuneCombineSelectViewItemData) {
        this.setData(data);
    }

    public setData(data: IRuneCombineSelectViewItemData): void {
        if (!data) return;
        this._data = data;

        let cfg = RuneLO.get(data.code);
        if (!cfg) return;
       
        let attr: number[][] = JSON.parse(cfg.attr);
        let attrList: IHeroAttrItemComponentData[] = [];
        attr.forEach((value, index) => {
            let type = value[0];
            let num = value[1];
            attrList.push({ type: type, value: num, valuePrefix: '+', showAttrIcon: false, toFixed:2 });
        })
        this.attrList.dataProvider = attrList;
        
        let loader = EntityDataLoader.Ins.getDataLoaderByTypeCode(EEntityType_Common_Enum.EEntityTypeRune, data.code) as HeroRuneDataLoader;
        this.runeIcon.source = loader.icon;
        this.runeName.string = loader.name;
        this.runeLevel.string = HERO_RUNE_LEVEL[loader.level];
        if (this.runeEffect) {
            if (loader.effectSource) {
                this.runeEffect.node.active = true;
                this.runeEffect.source = loader.effectSource;
                this.runeEffect.play(loader.effectAnim, true, false);
                // 特效里包含了等级文本
                this.runeLevel.string = '';
            } else {
                this.runeEffect.node.active = false;
            }
        }
        
        this.compoundNumTxt.string = `${data.combineNumTipsString}${data.combineNum}`;

        this.compoundBtn.color = data.combineNum > 0 ? BTN_COLOR.YELLOW : BTN_COLOR.GRAY;

        this.customAttrDetailBtn.node.active = !!RuneCombineLO.get(data.code);
    }

    public onEnable(): void {
        this.compoundBtn.addListener(BtnEventType.OnTouchTap, this._onCompoundBtnClick, this);
        this.customAttrDetailBtn.addListener(BtnEventType.OnTouchTap, this._onCustomAttrDetailBtnClick, this);
    }

    public onDisable(): void {
        this.compoundBtn.removeListener(BtnEventType.OnTouchTap, this._onCompoundBtnClick, this);
        this.customAttrDetailBtn.removeListener(BtnEventType.OnTouchTap, this._onCustomAttrDetailBtnClick, this);
    }

    private _onCompoundBtnClick(): void {
        let data = this.data;
        if (data?.code) {
            data.confirmCb?.(data.code);
        }
    }

    private _onCustomAttrDetailBtnClick(): void {
        if (this.data?.code) {
            let node = this.customAttrDetailBtn.node;
            let worldPos = node.parent.convertToWorldSpaceAR(node.position);
            let param: IRuneCombineCustomAttrPreviewViewData = {
                code: this.data.code,
                posInfo: new cc.Vec4(worldPos.x, worldPos.y, node.width, node.height)
            }
            UIMgr.Ins.open(RuneCombineCustomAttrPreviewView, UILayerType.Tooltip, param);
        }
    }
}