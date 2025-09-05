/*
 * @Author: yg
 * @Date: 2023/06/20
 * @Description: 护身符合成选择界面
 */

import { ScrollerListComponent } from "../../component/ui/list/ScrollerListComponent";
import { RuneCombineLO } from "../../config/RuneCombineLO";
import { BasePanel } from "../../core/view/compoment/BasePanel";
import { RefClass } from "../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../extension/components/GameBtn/BtnEventType";
import { GameButton } from "../../extension/game/GameButton";
import { IRuneCombineSelectViewItemData, RuneCombineSelectViewItem } from "./RuneCombineSelectViewItem";
import { RuneModule } from "./RuneModule";

export interface IRuneCombineSelectViewData {
    confirmCb: (code: number) => any;
}

@RefClass
export class RuneCombineSelectView extends BasePanel {
    private _runeScrollView: ScrollerListComponent<IRuneCombineSelectViewItemData>;
    private _closeBtn: GameButton;

    private _param: IRuneCombineSelectViewData;

    public constructor() {
        super();
        this.skinName = "rune/prefabs/runeCombineSelectView";
    }

    public init(root: cc.Node): void {
        super.init(root);
        this._runeScrollView = this.ResBase.getComponent("runeScrollView", ScrollerListComponent);
        this._runeScrollView.setItemComponent(RuneCombineSelectViewItem);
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

    public updateView(arg?: IRuneCombineSelectViewData): void {
        super.updateView(arg);
        this._param = arg;

        this._updateRuneList();
    }

    private _updateRuneList(): void {
        let listData: IRuneCombineSelectViewItemData[] = [];
        RuneCombineLO.store.foreach((code, cfg) => {
            listData.push({
                code: code,
                combineNum: RuneModule.Ins.calculateCompoundNum(code),
                combineNumTipsString: '可制作：',
                confirmCb: this._onConfirmBtnClick.bind(this) });
        });
        this._runeScrollView.dataProvider = listData;
    }

    private _onConfirmBtnClick(code: number): void {
        if (!code) return;

        this._param?.confirmCb?.(code);
        this.close();
    }
}