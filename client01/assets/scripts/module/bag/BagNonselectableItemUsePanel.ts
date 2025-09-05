/*
 * @Author: yg
 * @Date: 2022/06/02
 * @Description: 背包不可选择道具使用界面
 */

import { BaseItem } from "../../component/ui/item/BaseItem";
import { MultOptGroup } from "../../component/ui/item/MultOptGroup";
import { PopMgr } from "../../core/popMessage/PopMgr";
import { BasePanel } from "../../core/view/compoment/BasePanel";
import { RefClass } from "../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../extension/components/GameBtn/BtnEventType";
import { EItemUseType_Prop_Enum, EPropType_Prop_Enum } from "../../proxy/proto/PropProto";
import { BagProxy } from "../../proxy/proxy/BagProxy";
import { CommonButtonComponent } from "../common/component/CommonButtonComponent";
import { BagItemUseData } from "./BagItemUseView";
import { BagModule } from "./BagModule";
import { BagModuleEventType } from "./types/BagModuleEventType";

@RefClass
export class BagNonselectableItemUsePanel extends BasePanel {
    private _tipsLb: cc.RichText;
    private _costItem: BaseItem;
    private _optGroup: MultOptGroup;
    private _useBtn: CommonButtonComponent;
    private _itemDesc: cc.Label;
    private _data: BagItemUseData;

    public constructor() {
        super();
        this.skinName = "bag/prefabs/view/bagNonselectableItemUsePanel";
    }

    public init(root: cc.Node): void {
        super.init(root);
        this._tipsLb = this.ResBase.getComponent("tipsLb", cc.RichText);
        this._costItem = this.ResBase.getComponent("costItem", BaseItem);
        this._optGroup = this.ResBase.getComponent("optGroup", MultOptGroup);
        this._useBtn = this.ResBase.getComponent("useBtn", CommonButtonComponent);
        this._itemDesc = this.ResBase.getComponent("itemDesc", cc.Label);
    }

    protected addEvents(): void {
        super.addEvents();
        this._useBtn.addListener(BtnEventType.OnTouchTap, this._onClickUseBtn, this);

        BagModule.Ins.addListener(BagModuleEventType.UseBagItem, this._bagItemUseCallBack, this);
        BagModule.Ins.addListener(BagModuleEventType.CompoundBagItem, this._bagItemUseCallBack, this);
    }

    protected removeEvents(): void {
        super.removeEvents();

        this._useBtn.removeListener(BtnEventType.OnTouchTap, this._onClickUseBtn, this);

        BagModule.Ins.removeListener(BagModuleEventType.UseBagItem, this._bagItemUseCallBack, this);
        BagModule.Ins.removeListener(BagModuleEventType.CompoundBagItem, this._bagItemUseCallBack, this);
    }

    public updateView(arg: BagItemUseData): void {
        super.updateView(arg);
        this._data = arg;

        let loader = this._data.itemInfo;
        let maxNum = loader.hasNum;
        if (arg.maxNum != undefined) {
            ///为了显示
            maxNum = arg.maxNum <= 0 ? 1 : arg.maxNum
            this._optGroup.maxTips = i18n('已达到武器背包上限')
        }
        this._tipsLb.string = loader.desc //i18n`拥有${loader.name}<color=#ee473d>${maxNum}个</color>`;
        this._costItem.loader = this._data.itemInfo;
        this._costItem.isShowNameLabel = true
        //this._itemDesc.string = loader.desc

        /** 改造石碎片 */
        if (loader?.config?.type == EPropType_Prop_Enum.EPropTypeChip2) {
            let requestNum = loader.effectData?.compoundNum || 1;
            this._optGroup.min = 1;
            this._optGroup.max = Math.floor(maxNum / requestNum);
            this._optGroup.num = 1;
            this._useBtn.label.string = i18n('合成');
        } else {
            this._optGroup.min = 1;
            this._optGroup.max = maxNum;
            this._optGroup.num = 1;
            this._useBtn.label.string = i18n('使用');
        }
    }

    private _bagItemUseCallBack(): void {
        this.close();
    }

    private _onClickUseBtn(): void {
        let info = this._data.itemInfo;
        let num = this._optGroup.num;
        let code = info.code;
        let useType = info.config.useType;

        if (this._data.maxNum != undefined && this._data.maxNum <= 0) {
            PopMgr.Ins.show(i18n('已达到武器背包上限'))
            return
        }



        if (useType == EItemUseType_Prop_Enum.Direct && info.config.type == EPropType_Prop_Enum.EPropTypeSelectBox) return;



        if (this._data.customUseFunc) {
            this._data.customUseFunc(num);
            this.close();
        } else {
            if (useType == EItemUseType_Prop_Enum.Direct) {
                BagProxy.Ins.UsePropRequest({ code: code, num: num }, []);
            } else if (useType == EItemUseType_Prop_Enum.Compound) {
                BagProxy.Ins.CompoundRequest({ code: code, num: num }, []);
            }
        }
    }
}